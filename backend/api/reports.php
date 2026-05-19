<?php
require_once __DIR__ . '/../config.php';

$method   = $_SERVER['REQUEST_METHOD'];
$body     = json_decode(file_get_contents('php://input'), true) ?? [];
$path     = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$parts    = explode('/', $path);
$db       = getDB();

$reportId = null;
foreach ($parts as $i => $part) {
    if ($part === 'reports' && isset($parts[$i + 1]) && is_numeric($parts[$i + 1])) {
        $reportId = (int)$parts[$i + 1];
    }
}

// ─── GET /api/reports ─────────────────────────────────────────────────────
if ($method === 'GET' && !$reportId) {
    $user = requireAuth();

    if ($user['role'] === 'student' || $user['role'] === 'teacher') {
        $stmt = $db->prepare('
            SELECT mr.*, u.full_name AS reporter_name, u.student_id_num
            FROM maintenance_requests mr
            JOIN users u ON mr.reported_by = u.id
            WHERE mr.reported_by = ?
            ORDER BY mr.reported_at DESC
        ');
        $stmt->execute([$user['id']]);

    } elseif ($user['role'] === 'proctor') {
        $stmt = $db->prepare('
            SELECT mr.*, u.full_name AS reporter_name, u.student_id_num
            FROM maintenance_requests mr
            JOIN users u ON mr.reported_by = u.id
            WHERE mr.block = ?
            ORDER BY mr.reported_at DESC
        ');
        $stmt->execute([$user['assigned_block']]);

    } elseif ($user['role'] === 'key_officer') {
        $block = $user['assigned_block'];
        $stmt = $db->prepare('
            SELECT mr.*, u.full_name AS reporter_name, u.department
            FROM maintenance_requests mr
            JOIN users u ON mr.reported_by = u.id
            WHERE u.role = "teacher"
              AND (mr.building_name = ? OR mr.building_name LIKE ? OR mr.building_name LIKE ?)
            ORDER BY mr.reported_at DESC
        ');
        $likeBlock = '%Block ' . $block . '%';
        $likeNum   = '%' . $block . '%';
        $stmt->execute([$block, $likeBlock, $likeNum]);

    } else {
        $stmt = $db->prepare('
            SELECT mr.*, u.full_name AS reporter_name,
                   u.student_id_num, u.role AS reporter_role,
                   a.full_name AS assignee_name
            FROM maintenance_requests mr
            JOIN users u ON mr.reported_by = u.id
            LEFT JOIN users a ON mr.assigned_to = a.id
            ORDER BY mr.reported_at DESC
        ');
        $stmt->execute();
    }

    respond(['reports' => $stmt->fetchAll()]);
}

// ─── GET /api/reports/{id} ────────────────────────────────────────────────
if ($method === 'GET' && $reportId) {
    $user = requireAuth();

    $stmt = $db->prepare('
        SELECT mr.*, u.full_name AS reporter_name,
               a.full_name AS assignee_name
        FROM maintenance_requests mr
        JOIN users u ON mr.reported_by = u.id
        LEFT JOIN users a ON mr.assigned_to = a.id
        WHERE mr.id = ?
    ');
    $stmt->execute([$reportId]);
    $report = $stmt->fetch();
    if (!$report) error('Report not found', 404);

    $logStmt = $db->prepare('
        SELECT ml.*, u.full_name AS performed_by_name
        FROM maintenance_logs ml
        JOIN users u ON ml.performed_by = u.id
        WHERE ml.request_id = ?
        ORDER BY ml.created_at ASC
    ');
    $logStmt->execute([$reportId]);
    $report['logs'] = $logStmt->fetchAll();

    respond(['report' => $report]);
}

// ─── POST /api/reports ────────────────────────────────────────────────────
if ($method === 'POST' && !$reportId) {
    $user = requireAuth();

    $required = ['title', 'category'];
    foreach ($required as $field) {
        if (empty($body[$field])) error("Field '$field' is required");
    }

    // Student must provide block + room
    if ($user['role'] === 'student') {
        if (empty($body['block']))       error('Block number is required');
        if (empty($body['room_number'])) error('Room number is required');
    }

    // Teacher must provide building + room code
    if ($user['role'] === 'teacher') {
        if (empty($body['building_name'])) error('Building name is required');
        if (empty($body['room_number']))   error('Room code is required');
    }

    $code = 'REQ-' . date('Ymd') . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT);

    // Use room_id = NULL since we're using free text now
    $stmt = $db->prepare('
        INSERT INTO maintenance_requests
            (request_code, reported_by, room_id, title, description,
             category, priority, block, room_number, building_name)
        VALUES (?, ?, NULL, ?, ?, ?, ?, ?, ?, ?)
    ');
    $stmt->execute([
        $code,
        $user['id'],
        $body['title'],
        $body['description']  ?? null,
        $body['category'],
        $body['priority']     ?? 'Medium',
        $body['block']        ?? null,
        $body['room_number']  ?? null,
        $body['building_name'] ?? null,
    ]);

    $newId = $db->lastInsertId();

    $db->prepare('
        INSERT INTO maintenance_logs (request_id, action, performed_by, notes)
        VALUES (?, "Request Created", ?, ?)
    ')->execute([$newId, $user['id'], 'Submitted by ' . $user['full_name']]);

    respond(['message' => 'Report submitted successfully', 'request_code' => $code], 201);
}

// ─── DELETE /api/reports/{id} ─ Student cancels own report ───────────────
if ($method === 'DELETE' && $reportId) {
    $user = requireAuth();

    $stmt = $db->prepare('SELECT * FROM maintenance_requests WHERE id = ?');
    $stmt->execute([$reportId]);
    $report = $stmt->fetch();

    if (!$report) error('Report not found', 404);
    if ($report['reported_by'] != $user['id']) error('Forbidden', 403);
    if (!in_array($report['status'], ['Pending', 'Rejected'])) {
        error('You can only cancel pending or rejected reports');
    }

    $db->prepare('DELETE FROM maintenance_logs WHERE request_id = ?')->execute([$reportId]);
    $db->prepare('DELETE FROM maintenance_requests WHERE id = ?')->execute([$reportId]);

    respond(['message' => 'Report cancelled successfully']);
}

// ─── PUT /api/reports/{id} ─ update status ───────────────────────────────
if ($method === 'PUT' && $reportId) {
    $user = requireAuth();

    if (empty($body['status'])) error('Status is required');

    $allowed = ['Pending', 'Assigned', 'In Progress', 'Completed', 'Rejected'];
    if (!in_array($body['status'], $allowed)) error('Invalid status');

    $stmt = $db->prepare('SELECT * FROM maintenance_requests WHERE id = ?');
    $stmt->execute([$reportId]);
    $report = $stmt->fetch();
    if (!$report) error('Report not found', 404);

    if (!canUpdateReport($user, $report, $db)) {
        error('Forbidden', 403);
    }

    $stmt = $db->prepare('
        UPDATE maintenance_requests
        SET status        = ?,
            assigned_to   = ?,
            assigned_date = ?,
            resolved_date = ?,
            resolved_by   = ?
        WHERE id = ?
    ');
    $stmt->execute([
        $body['status'],
        $body['assigned_to']    ?? $report['assigned_to'],
        $body['status'] === 'Assigned'  ? date('Y-m-d H:i:s') : $report['assigned_date'],
        $body['status'] === 'Completed' ? date('Y-m-d H:i:s') : $report['resolved_date'],
        $body['status'] === 'Completed' ? $user['id'] : $report['resolved_by'],
        $reportId,
    ]);

    $db->prepare('
        INSERT INTO maintenance_logs (request_id, action, performed_by, notes)
        VALUES (?, ?, ?, ?)
    ')->execute([
        $reportId,
        'Status changed to ' . $body['status'],
        $user['id'],
        $body['notes'] ?? null,
    ]);

    respond(['message' => 'Report updated successfully']);
}

function canUpdateReport(array $user, array $report, PDO $db): bool {
    $role = $user['role'];
    if (in_array($role, ['admin', 'technician', 'facility_manager'])) {
        return true;
    }
    if ($role === 'proctor') {
        return (string)$report['block'] === (string)$user['assigned_block'];
    }
    if ($role === 'key_officer') {
        $reporter = $db->prepare('SELECT role FROM users WHERE id = ?');
        $reporter->execute([$report['reported_by']]);
        $reporterRole = $reporter->fetchColumn();
        if ($reporterRole !== 'teacher') return false;
        $block = (string)$user['assigned_block'];
        $building = (string)($report['building_name'] ?? '');
        return $building === $block
            || str_contains($building, 'Block ' . $block)
            || str_contains($building, $block);
    }
    return false;
}

error('Not found', 404);