<?php
session_start();
include "database.php";

$json = file_get_contents("php://input");
$array = json_decode($json, true);

$response = array();

if (!isset($array['matric']) || !isset($array['password'])) {
    $response['error'] = "Invalid request. Missing credentials.";
    exit;
}

$matric = trim($array['matric']);
$password = trim($array['password']);

try{

$statement = $conn -> prepare("SELECT * FROM quiz_details WHERE matric = :mt");
$statement -> bindParam(":mt", $matric);
$statement -> execute();

$row = $statement -> fetch(PDO::FETCH_ASSOC);
if($statement->rowCount() > 0 && password_verify($password, $row['hash'])){
    $_SESSION['name'] = $row['fullname'];
    $_SESSION['matric'] = $row['matric'];
    
    $response['pass'] = true;
    $response['matric'] = $row['matric'];
    $response['name'] = $row['fullname'];
    $response['success'] = "Dear {$row['matric']}, your Login Successful";
}else{
    $response['error'] = "Either Matric No. or Password Incorrect";
}
}catch(Exception $e){
    $response["failed"] = "Something went wrong, kindly contact the admin for retification";
}

echo $res = json_encode($response);
?>
