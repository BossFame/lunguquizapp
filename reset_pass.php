<?php
include 'database.php';

$feedback = '';

if (isset($_GET['token'])) {
    $token = $_GET['token'];

    $stmt = $conn->prepare("SELECT * FROM quiz_details WHERE reset_token = :token AND token_expiry > NOW()");
    $stmt->execute(['token' => $token]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($row) {
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $newPassword = $_POST['new_password'];
            $confirmPassword = $_POST['confirm_password'];

            if ($newPassword === $confirmPassword) {
                $hashed = password_hash($newPassword, PASSWORD_BCRYPT);

                // Update password & clear token
                $update = $conn->prepare("UPDATE quiz_details 
                    SET hash = :hash, reset_token = NULL, token_expiry = NULL 
                    WHERE reset_token = :token");
                $update->execute(['hash' => $hashed, 'token' => $token]);

                // Redirect to success page
                header("Location: success.html");
                exit;
            } else {
                $feedback = "Passwords do not match.";
            }
        }
    } else {
        $feedback = " Invalid or expired token.";
    }
} else {
    $feedback = "No token provided.";
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Reset Password</title>
    <style>
        body {
            font-family: Poppins, sans-serif;
            background: #eef2f7;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }
        .container {
            background: #fff;
            padding: 35px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
            width: 350px;
            text-align: center;
        }
        h2 {
            margin-bottom: 15px;
            color: #333;
        }
        input {
            width: 90%;
            padding: 10px;
            margin: 10px 0;
            border: 1px solid #ccc;
            border-radius: 5px;
        }
        button {
            background: #007bff;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            width: 95%;
        }
        button:hover {
            background: #0056b3;
        }
        .feedback {
            margin-top: 15px;
            font-size: 14px;
            color: #d9534f;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Reset Your Password</h2>

        <?php if ($feedback): ?>
            <div class="feedback"><?= $feedback ?></div>
        <?php endif; ?>

        <?php if (isset($row) && $row): ?>
        <form method="POST">
            <input type="password" name="new_password" placeholder="Enter new password" required><br>
            <input type="password" name="confirm_password" placeholder="Confirm new password" required><br>
            <button type="submit">Reset Password</button>
        </form>
        <?php endif; ?>
    </div>
</body>
</html>
