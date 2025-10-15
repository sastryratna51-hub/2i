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
    $mail->Username = 'designzscope.pvt.ltd@gmail.com';
    $mail->Password = 'shonszmdrylmppgg';  // Your app password
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('designzscope.pvt.ltd@gmail.com', 'Website Inquiry');
    $mail->addAddress('designzscope.pvt.ltd@gmail.com','Kiran');
    //$mail->addAddress('receiver@example.com', 'Receiver Name');
    //$mail->addAddress('admin@example.com', 'Admin');
    //$mail->addAddress('sales@example.com', 'Sales Team');



    // Decide form type
    if (isset($_POST['inquiryType'])) {
        // QUICK INQUIRY (index.html)
        $mail->Subject = 'Quick Inquiry Form Submission';
        $body = "Name: " . ($_POST['name'] ?? '') . "\n";
        $body .= "Contact: " . ($_POST['contact'] ?? '') . "\n";
        $body .= "Inquiry Type: " . ($_POST['inquiryType'] ?? '') . "\n";
        $mail->Body = $body;

        if (!$mail->send()) {
            header("Location: index.html?status=error");
            exit;
        } else {
            header("Location: index.html?status=success");
            exit;
        }
    } elseif (isset($_POST['message'])) {
        // GET IN TOUCH (contact.html)
        $mail->Subject = 'Get in Touch Form Submission';
        $body = "Name: " . ($_POST['name'] ?? '') . "\n";
        $body .= "Contact: " . ($_POST['contact'] ?? '') . "\n";
        $body .= "Email: " . ($_POST['email'] ?? '') . "\n";
        $body .= "Message: " . ($_POST['message'] ?? '') . "\n";
        $mail->Body = $body;

        if (!$mail->send()) {
            header("Location: contact.html?status=error");
            exit;
        } else {
            header("Location: contact.html?status=success");
            exit;
        }
    } else {
        // Unknown/other form
        $mail->Subject = 'Unknown Form Submission';
        $mail->Body = "No recognized fields from form.";
        if (!$mail->send()) {
            echo 'Mailer Error: ' . $mail->ErrorInfo;
        } else {
            echo 'Message has been sent!';
        }
    }
} catch (Exception $e) {
    echo 'Message could not be sent. Mailer Exception: ', $mail->ErrorInfo;
}
?>
