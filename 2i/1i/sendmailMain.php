<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';
require 'phpmailer/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'rajeswariaa3@gmail.com';
    $mail->Password = 'ryfhbfarvidvtqod';  // Your latest app password
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('rajeswariaa3@gmail.com', 'Website Inquiry');
    $mail->addAddress('rajeswariaa3@gmail.com', 'Rajeswari');

    // Map by actual field names
    if (isset($_POST['inquiryType'])) {
        // QUICK INQUIRY (index.html)
        $mail->Subject = 'Quick Inquiry Form Submission';
        $body = "Name: " . ($_POST['name'] ?? '') . "\n";
        $body .= "Contact: " . ($_POST['contact'] ?? '') . "\n";
        $body .= "Inquiry Type: " . ($_POST['inquiryType'] ?? '') . "\n";
    } elseif (isset($_POST['message'])) {
        // GET IN TOUCH (contact.html)
        $mail->Subject = 'Get in Touch Form Submission';
        $body = "Name: " . ($_POST['name'] ?? '') . "\n";
        $body .= "Contact: " . ($_POST['contact'] ?? '') . "\n";
        $body .= "Email: " . ($_POST['email'] ?? '') . "\n";
        $body .= "Message: " . ($_POST['message'] ?? '') . "\n";
    } else {
        $mail->Subject = 'Unknown Form Submission';
        $body = "No recognized fields from form.";
    }

    $mail->Body = $body;

    if (!$mail->send()) {
        echo 'Mailer Error: ' . $mail->ErrorInfo;
    } else {
        echo 'Message has been sent!';
    }

} catch (Exception $e) {
    echo 'Message could not be sent. Mailer Exception: ', $mail->ErrorInfo;
}
?>
