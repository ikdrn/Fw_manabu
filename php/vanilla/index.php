<?php
$items = [['id' => 1, 'name' => 'sample']];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

header('Content-Type: application/json; charset=utf-8');

if ($path === '/customers' && $method === 'GET') {
    echo json_encode($items);
    exit;
}

http_response_code(404);
echo json_encode(['message' => 'Not Found']);
