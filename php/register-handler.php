<?php
/**
 * SIV Master — registration form handler
 * ---------------------------------------
 * Only needed if your hosting.com.tr plan supports PHP and you'd rather NOT
 * use Formspree. Steps:
 *   1. Set $to_email below (already filled in with your address).
 *   2. In register.html, change the <form action="..."> to "php/register-handler.php".
 *   3. Remove data-ajax="true" from that form tag (this simple version does a normal
 *      page redirect instead of AJAX — simpler and works everywhere).
 *   4. Upload this whole "php" folder to your hosting alongside the other files.
 *
 * Note: many shared hosts require a real "From" address on the same domain
 * (e.g. noreply@sivmaster.com) for mail() to avoid being marked as spam.
 * If mail() doesn't arrive, ask hosting.com.tr support to confirm PHP mail()
 * is enabled, or use Formspree instead (no server config needed).
 */

$to_email = "CONTACT_EMAIL_HERE"; // set before use — see README-setup-notes.txt

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: ../register.html");
    exit;
}

function clean($v) {
    return htmlspecialchars(trim($v ?? ""), ENT_QUOTES, "UTF-8");
}

$course      = clean($_POST["course"] ?? "");
$dates       = clean($_POST["dates"] ?? "");
$name        = clean($_POST["name"] ?? "");
$surname     = clean($_POST["surname"] ?? "");
$dob         = clean($_POST["date_of_birth"] ?? "");
$phone       = clean($_POST["phone"] ?? "");
$email       = clean($_POST["email"] ?? "");
$emergency   = clean($_POST["emergency_contact"] ?? "");
$started     = clean($_POST["started_flying"] ?? "");
$flights     = clean($_POST["flights_last_12mo"] ?? "");
$hours       = clean($_POST["hours_last_12mo"] ?? "");
$glider      = clean($_POST["glider"] ?? "");
$harness     = clean($_POST["harness"] ?? "");
$reserve     = clean($_POST["reserve"] ?? "");
$repack      = clean($_POST["reserve_repack_date"] ?? "");
$health      = clean($_POST["health_safety"] ?? "");
$goal        = clean($_POST["goal"] ?? "");

if ($name === "" || $email === "" || $course === "") {
    header("Location: ../register.html?error=missing_fields");
    exit;
}

$subject = "New SIV Master registration: $name $surname ($course" . ($dates !== "" ? ", $dates" : "") . ")";
$body = "New course registration from sivmaster.com\n\n"
      . "Course: $course\n"
      . "Dates: $dates\n\n"
      . "01 -- PERSONAL INFORMATION\n"
      . "Name: $name\n"
      . "Surname: $surname\n"
      . "Date of birth: $dob\n"
      . "Phone: $phone\n"
      . "Email: $email\n"
      . "Emergency contact: $emergency\n\n"
      . "02 -- PARAGLIDING EXPERIENCE\n"
      . "Started paragliding: $started\n"
      . "Flights in last 12 months: $flights\n"
      . "Hours flown in last 12 months: $hours\n\n"
      . "03 -- EQUIPMENT\n"
      . "Glider: $glider\n"
      . "Harness: $harness\n"
      . "Reserve: $reserve\n"
      . "Last reserve repack: $repack\n\n"
      . "04 -- HEALTH & SAFETY\n"
      . "$health\n\n"
      . "05 -- GOAL FOR THIS COURSE\n"
      . "$goal\n";

$headers = "From: SIV Master Website <noreply@sivmaster.com>\r\n"
         . "Reply-To: $email\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

@mail($to_email, $subject, $body, $headers);

header("Location: ../register.html?success=1");
exit;
