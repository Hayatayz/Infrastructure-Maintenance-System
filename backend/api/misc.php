<?php
require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$path   = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$parts  = explode('/', $path);
$last   = end($parts);
$db     = getDB();

// ─── GET /api/rooms ───────────────────────────────────────────────────────
if ($method === 'GET' && $last === 'rooms') {
    requireAuth();
    $type = $_GET['type'] ?? null;

    if ($type) {
        $stmt = $db->prepare('
            SELECT r.*, b.name AS building_name, b.type AS building_type
            FROM rooms r
            JOIN buildings b ON r.building_id = b.id
            WHERE b.type = ?
            ORDER BY b.name, r.room_number
        ');
        $stmt->execute([$type]);
    } else {
        $stmt = $db->query('
            SELECT r.*, b.name AS building_name, b.type AS building_type
            FROM rooms r
            JOIN buildings b ON r.building_id = b.id
            ORDER BY b.name, r.room_number
        ');
    }
    respond(['rooms' => $stmt->fetchAll()]);
}

// ─── GET /api/buildings ───────────────────────────────────────────────────
if ($method === 'GET' && $last === 'buildings') {
    requireAuth();
    $stmt = $db->query('SELECT * FROM buildings WHERE status = "active" ORDER BY name');
    respond(['buildings' => $stmt->fetchAll()]);
}

// ─── GET /api/users ─ Admin only ──────────────────────────────────────────
if ($method === 'GET' && $last === 'users') {
    $user = requireAuth();
    if (!in_array($user['role'], ['admin', 'technician', 'facility_manager'])) error('Forbidden', 403);
    $stmt = $db->query('
        SELECT id, username, full_name, email, phone, role, department, assigned_block, status, created_at, last_login
        FROM users ORDER BY created_at DESC
    ');
    respond(['users' => $stmt->fetchAll()]);
}

// ─── GET /api/stats ───────────────────────────────────────────────────────
if ($method === 'GET' && $last === 'stats') {
    requireAuth();
    $total     = $db->query("SELECT COUNT(*) FROM maintenance_requests")->fetchColumn();
    $pending   = $db->query("SELECT COUNT(*) FROM maintenance_requests WHERE status='Pending'")->fetchColumn();
    $assigned  = $db->query("SELECT COUNT(*) FROM maintenance_requests WHERE status='Assigned'")->fetchColumn();
    $progress  = $db->query("SELECT COUNT(*) FROM maintenance_requests WHERE status='In Progress'")->fetchColumn();
    $completed = $db->query("SELECT COUNT(*) FROM maintenance_requests WHERE status='Completed'")->fetchColumn();
    $rejected  = $db->query("SELECT COUNT(*) FROM maintenance_requests WHERE status='Rejected'")->fetchColumn();

    respond([
        'total'       => (int)$total,
        'pending'     => (int)$pending,
        'assigned'    => (int)$assigned,
        'in_progress' => (int)$progress,
        'completed'   => (int)$completed,
        'rejected'    => (int)$rejected,
    ]);
}

// ─── GET /api/notifications ───────────────────────────────────────────────
if ($method === 'GET' && $last === 'notifications') {
    $user = requireAuth();
    $stmt = $db->prepare('
        SELECT * FROM notifications
        WHERE user_id = ?
        ORDER BY created_at DESC
        LIMIT 20
    ');
    $stmt->execute([$user['id']]);
    respond(['notifications' => $stmt->fetchAll()]);
}

// ─── PUT /api/notifications/read ─────────────────────────────────────────
if ($method === 'PUT' && $last === 'read') {
    $user = requireAuth();
    $db->prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?')->execute([$user['id']]);
    respond(['message' => 'Notifications marked as read']);
}

error('Not found', 404);