<?php
date_default_timezone_set("Africa/Lagos");

$response = [
    "server_time" => date("Y-m-d H:i:s"),
    "timestamp" => time()
];

header("Content-Type: application/json");
echo json_encode($response);
?>
