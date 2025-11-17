<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/src/Exception.php';
require 'phpmailer/src/PHPMailer.php';
require 'phpmailer/src/SMTP.php';
include 'database.php';

$message = '';

if (isset($_POST['email'])) {
    $email = trim($_POST['email']);

    $stmt = $conn->prepare("SELECT * FROM quiz_details WHERE email = :em");
    $stmt->execute(['em' => $email]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($row) {
        $token = bin2hex(openssl_random_pseudo_bytes(50));
        // $token = bin2hex(random_bytes(50));
        $resetLink = "http://13.50.215.168//reset_password.php?token=$token";
        // $resetLink = "http://localhost/quizApp/reset_pass.php?token=$token";


        $update = $conn->prepare("UPDATE quiz_details 
            SET reset_token = :token, token_expiry = DATE_ADD(NOW(), INTERVAL 15 MINUTE) 
            WHERE email = :em");
        $update->execute(['token' => $token, 'em' => $email]);

        $mail = new PHPMailer(true);

        try {
            $mail->isSMTP();
            $mail->Host = 'smtp.gmail.com';
            $mail->SMTPAuth = true;
            $mail->Username = 'famousfunso@gmail.com';
            $mail->Password = 'Bossfame001.';
            $mail->SMTPSecure = 'ssl';
            $mail->Port = 465;

            $mail->setFrom('famousfunso@gmail.com', 'Quiz Portal');
            $mail->addAddress($email);
            $mail->isHTML(true);
            $mail->Subject = "Password Reset Request";
            $mail->Body = "
                <h3>Hi {$row['fullname']},</h3>
                <p>You requested to reset your password. Click the link below:</p>
                <a href='$resetLink'>$resetLink</a>
                <p>This link will expire in 15 minutes.</p>
            ";

            $mail->send();
            $message = "A password reset link has been sent to your email address.";
        } catch (Exception $e) {
            $message = "Email could not be sent. Mailer Error: {$mail->ErrorInfo}";
        }
    } else {
        $message = " No account found with that email address.";
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Forgot Password</title>
    <link rel= "stylesheet"  href = "quiz.css" />
    <style>
        body { 
            font-family: Montserrat, sans-serif; 
            background: linear-gradient(to right top, #1d0447, #40034e, #5e0453, #7b0d56, #951c56); 
            display: block; 
            justify-content: center; 
            align-items: center; 
            height: 100vh; 
        }
        .contain { 
            background: white; 
            padding: 30px; 
            border-radius: 10px; 
            box-shadow: 0 0 15px rgba(0,0,0,0.1); 
            width: 28rem; 
            text-align: center; 
            justify-self: center;
        }

        input, button { width: 90%; padding: 10px; margin-top: 10px; border: 1px solid #ccc; border-radius: 5px; }
        button { background: #7b0d56; color: white; border: none; cursor: pointer; }
        button:hover { background: #8d4374ff; }
        .msg { 
            margin-top: 15px; 
            font-size: 14px; 
            color: #1d0447
        }
    </style>
</head>
<body>
      <div class="first active" id="first-screen">
    <div class="container-top">
      <h3 id="lungus"><a href="quizhome.html">LUNGU HILLS</a></h3>
      <p id="enter">School</p>
      <p id="enter">Level</p>
      <p id="enter">Library</p>
      <div class="right-top">
        <button id="quote">Get a quote</button>
        <button id="enter">Enter Code</button>
        <div id="signup" style="text-decoration: none;" ><a href="quizsignup.html">Sign up</a></div>
      </div>
    </div>
    <div class="contain">
        <h2 style="color:#1d0447" >Forgot Password</h2>
        <form method="POST">
            <input type="email" name="email" placeholder="Enter your email" required><br>
            <button type="submit">Send Reset Link</button>
        </form>
        <?php if($message) echo "<div class='msg'>$message</div>"; ?>
    </div>
</body>
</html>

