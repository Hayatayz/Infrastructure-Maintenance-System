<?php
require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$body   = json_decode(file_get_contents('php://input'), true) ?? [];
$path   = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$parts  = explode('/', $path);
$action = end($parts);

// POST /api/auth/login
if ($method === 'POST' && $action === 'login') {
    if (empty($body['username']) || empty($body['password'])) {
        error('Username and password are required');
    }

    $db = getDB();
    $stmt = $db->prepare('SELECT * FROM users WHERE username = ? OR email = ?');
    $stmt->execute([$body['username'], $body['username']]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($body['password'], $user['password'])) {
        error('Invalid credentials', 401);
    }

    if ($user['status'] === 'inactive') {
        error('Account is inactive', 403);
    }

    $db->prepare('UPDATE users SET last_login = NOW() WHERE id = ?')->execute([$user['id']]);

    $token = generateJWT([
        'id'             => $user['id'],
        'username'       => $user['username'],
        'full_name'      => $user['full_name'],
        'role'           => $user['role'],
        'email'          => $user['email'],
        'assigned_block' => $user['assigned_block'],
    ]);

    respond([
        'token' => $token,
        'user'  => [
            'id'             => $user['id'],
            'username'       => $user['username'],
            'full_name'      => $user['full_name'],
            'role'           => $user['role'],
            'email'          => $user['email'],
            'department'     => $user['department'],
            'assigned_block' => $user['assigned_block'],
            'student_id_num' => $user['student_id_num'],
        ]
    ]);
}

// POST /api/auth/register
if ($method === 'POST' && $action === 'register') {
    $required = ['username', 'password', 'full_name', 'email', 'role'];
    foreach ($required as $field) {
        if (empty($body[$field])) error("Field '$field' is required");
    }

    $allowedRoles = ['student', 'teacher', 'proctor', 'key_officer'];
    if (!in_array($body['role'], $allowedRoles)) error('Invalid role');

    // Role-specific validation
    if ($body['role'] === 'student') {
        if (empty($body['student_id_num'])) error('Student ID is required');
        if (empty($body['phone']))          error('Phone number is required');
    }
    if ($body['role'] === 'proctor' || $body['role'] === 'key_officer') {
        if (empty($body['assigned_block'])) error('Block assignment is required');
    }

    $db = getDB();

    $stmt = $db->prepare('SELECT id FROM users WHERE username = ? OR email = ?');
    $stmt->execute([$body['username'], $body['email']]);
    if ($stmt->fetch()) error('Username or email already exists');

    $hash = password_hash($body['password'], PASSWORD_BCRYPT);

    try {
        $stmt = $db->prepare('
            INSERT INTO users
                (username, password, full_name, email, phone, role, department, assigned_block, student_id_num)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ');
        $stmt->execute([
            $body['username'],
            $hash,
            $body['full_name'],
            $body['email'],
            $body['phone']          ?? null,
            $body['role'],
            $body['department']     ?? null,
            $body['assigned_block'] ?? null,
            $body['student_id_num'] ?? null,
        ]);
    } catch (PDOException $e) {
        if (str_contains($e->getMessage(), 'role')) {
            error(
                'This role is not enabled in the database yet. Ask your administrator to run backend/migrations/001_add_key_officer_role.sql',
                500
            );
        }
        error('Registration failed: ' . $e->getMessage(), 500);
    }

    respond(['message' => 'Registration successful'], 201);
}

error('Not found', 404);