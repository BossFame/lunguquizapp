<?php
session_start();
unset ($_SESSION['name']);
unset ($_SESSION['matric']);
// die();
session_destroy();

echo json_encode([
    'success' => true,
    'message' => 'Logged out successfully'
]);
exit;
?>
