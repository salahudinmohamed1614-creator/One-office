<?php
/**
 * Router for PHP's built-in server so clean URLs (/about -> about.php) work like on Apache.
 * Usage (from the project folder):  php -S 127.0.0.1:8088 tools/router.php
 */
$root = dirname(__DIR__);
$path = rawurldecode((string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

if (preg_match('~(^|/)(includes|database)(/|$)|(^|/)config\.php$|\.(sql|md)$~', $path) || str_contains($path, '..')) {
    http_response_code(403);
    exit('Forbidden');
}
if ($path !== '/' && is_file($root . $path)) {
    return false; // real file (css, js, images, *.php)
}
$dir = rtrim($path, '/');
if (is_dir($root . $path) && is_file($root . $dir . '/index.php')) {
    $script = $dir . '/index.php';
} elseif (is_file($root . $dir . '.php')) {
    $script = $dir . '.php';
} else {
    http_response_code(404);
    exit('Not found');
}
$_SERVER['SCRIPT_NAME'] = $script;
$_SERVER['SCRIPT_FILENAME'] = $root . $script;
chdir(dirname($root . $script));
require $root . $script;
