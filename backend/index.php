<?php
require_once __DIR__ . '/config.php';

$path  = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$parts = explode('/', $path);

// Find the "api" segment and get what comes after
$apiIndex = array_search('api', $parts);

if ($apiIndex === false) {
    respond(['message' => 'AASTU Maintenance API is running!']);
}

$endpoint = $parts[$apiIndex + 1] ?? '';

switch ($endpoint) {
    case 'auth':
        require __DIR__ . '/api/auth.php';
        break;
    case 'reports':
        require __DIR__ . '/api/reports.php';
        break;
    case 'rooms':
    case 'buildings':
    case 'users':
    case 'stats':
    case 'notifications':
        require __DIR__ . '/api/misc.php';
        break;
    default:
        error('Endpoint not found', 404);
}