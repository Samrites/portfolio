<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$siteEmail = 'samrites2008@yahoo.com';

function sendResponse(int $status, bool $success, string $message): void
{
    http_response_code($status);

    echo json_encode([
        'success' => $success,
        'message' => $message
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');

    sendResponse(405, false, 'Method not allowed');
}

$rawJson = file_get_contents('php://input');

if ($rawJson === false) {
    sendResponse(400, false, 'Invalid request');
}

$data = json_decode($rawJson, true);

if (!is_array($data)) {
    sendResponse(400, false, 'Invalid JSON');
}

if (($data['privacy'] ?? false) !== true) {
    sendResponse(400, false, 'Privacy consent required');
}

$name = $data['name'] ?? '';
$email = $data['email'] ?? '';
$message = $data['message'] ?? '';

if (
    !is_string($name) ||
    !is_string($email) ||
    !is_string($message)
) {
    sendResponse(400, false, 'Invalid input');
}

$name = trim($name);
$email = trim($email);
$message = trim($message);

if (
    strlen($name) < 2 ||
    strlen($name) > 100 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    strlen($message) < 10 ||
    strlen($message) > 5000
) {
    sendResponse(400, false, 'Invalid input data');
}

if (preg_match('/[\r\n]/', $email)) {
    sendResponse(400, false, 'Invalid email address');
}

if (!function_exists('mail')) {
    error_log('Portfolio: PHP mail function unavailable');

    sendResponse(500, false, 'Mail service unavailable');
}

$subject = 'Neue Nachricht vom Portfolio';

$mailBody =
    "Neue Nachricht über dein Portfolio\n\n" .
    "Name: " . $name . "\n" .
    "E-Mail: " . $email . "\n\n" .
    "Nachricht:\n" . $message;

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Reply-To: ' . $email
];

try {
    $success = mail(
        $siteEmail,
        $subject,
        $mailBody,
        implode("\r\n", $headers)
    );

    if (!$success) {
        error_log('Portfolio: Mail delivery failed');

        sendResponse(500, false, 'Mail delivery failed');
    }

    sendResponse(200, true, 'Message sent successfully');

} catch (Throwable $error) {
    error_log('Portfolio mail error: ' . $error->getMessage());

    sendResponse(500, false, 'Server mail error');
}