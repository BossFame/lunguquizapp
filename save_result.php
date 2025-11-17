<?php
// session_start();
// include "database.php";

// $json = file_get_contents("php://input");
// $data = json_decode($json, true);

// $response = [];

// if (!isset($_SESSION['matric']) || !isset($_SESSION['name'])) {
//     $response["error"] = "User not logged in.";
//     echo json_encode($response);
//     exit;
// }

// if (!isset($data['subject']) || !isset($data['score'])) {
//     $response["error"] = "Incomplete data.";
//     echo json_encode($response);
//     exit;
// }

// try {
//     $matric = $_SESSION['matric'];
//     $fullname = $_SESSION['name'];
//     $subject = trim($data['subject']);
//     $score = intval($data['score']);
//     $percentage = ($score / 10) * 100;

//     $stmt = $conn->prepare("INSERT INTO quiz_results VALUES (NULL, :fn, :mt, :sb, :sc, :pt, NOW())");
//     $stmt->bindParam(':fn', $fullname);
//     $stmt->bindParam(':mt', $matric);
//     $stmt->bindParam(':sb', $subject);
//     $stmt->bindParam(':sc', $score);
//     $stmt->bindParam(':pt', $percentage);
//     $stmt->execute();

//     $response['pass'] = true;
//     $response["success"] = "Result saved successfully!";
// } catch (Exception $e) {
//     $response["failed"] = "Error saving result: " . $e->getMessage();
// }

// echo $res = json_encode($response);



session_start();
include "database.php";

header("Content-Type: application/json");

$json = file_get_contents("php://input");
$data = json_decode($json, true);

$response = [];

if (!isset($_SESSION['matric']) || !isset($_SESSION['name'])) {
    $response["error"] = "User not logged in.";
    echo json_encode($response);
    exit;
}

if (
    !isset($data['subject']) ||
    !isset($data['score']) ||
    !isset($data['time_taken'])
) {
    $response["error"] = "Incomplete data.";
    echo json_encode($response);
    exit;
}

try {
    $matric = $_SESSION['matric'];
    $fullname = $_SESSION['name'];
    $subject = trim($data['subject']);
    $score = intval($data['score']);
    $percentage = ($score / 20) * 100;
    $time_taken = $data['time_taken']; // Format: HH:MM:SS

    $stmt = $conn->prepare("
        INSERT INTO quiz_results (fullname, matric, subject, score, percentage, time_taken)
        VALUES (:fn, :mt, :sb, :sc, :pt, :tt)
    ");

    $stmt->bindParam(':fn', $fullname);
    $stmt->bindParam(':mt', $matric);
    $stmt->bindParam(':sb', $subject);
    $stmt->bindParam(':sc', $score);
    $stmt->bindParam(':pt', $percentage);
    $stmt->bindParam(':tt', $time_taken);
    $stmt->execute();

    $response['success'] = true;
} catch (Exception $e) {
    $response["error"] = "Error saving result: " . $e->getMessage();
}

echo json_encode($response);
?>
