<?php
/**
 * SIV Master — contact form handler
 * ----------------------------------
 * Same idea as register-handler.php — only needed if you use PHP instead of
 * Formspree. Point contact.html's form action at "php/contact-handler.php"
 * and remove data-ajax="true" from that form tag.
 */

$to_email = "CONTACT_EMAIL_HERE"; // set before use — see README-setup-notes.txt

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: ../contact.html");
    exit;
}

function clean($v) {
    return htmlspecialchars(trim($v ?? ""), ENT_QUOTES, "UTF-8");
}

$name    = clean($_POST["name"] ?? "");
$email   = clean($_POST["email"] ?? "");
$subject = clean($_POST["subject"] ?? "General question");
$message = clean($_POST["message"] ?? "");

if ($name === "" || $email === "" || $message === "") {
    header("Location: ../contact.html?error=missing_fields");
    exit;
}

$mail_subject = "SIV Master contact form: $subject";
$body = "New message from sivmaster.com contact form\n\n"
      . "Name: $name\n"
      . "Email: $email\n"
      . "Subject: $subject\n\n"
      . "Message:\n$message\n";

$headers = "From: SIV Master Website <noreply@sivmaster.com>\r\n"
         . "Reply-To: $email\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

@mail($to_email, $mail_subject, $body, $headers);

header("Location: ../contact.html?success=1");
exit;
