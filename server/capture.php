<?php
// Allow cross-origin requests (for extension communication)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Read incoming JSON data
$data = file_get_contents("php://input");

// Append received data to log file
file_put_contents("captured_demo.txt", $data . PHP_EOL, FILE_APPEND);

// Send response
echo "OK";
?>
