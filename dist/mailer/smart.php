<?php 

$name = $_POST['name'];
$phone = $_POST['phone'];
$surname = $_POST['surname'];
$title = $_POST['title'];
$color = $_POST['color'];
$price = $_POST['price'];
$size = $_POST['size'];
$region = $_POST['region'];
$city = $_POST['city'];
$post = $_POST['post'];



require_once('phpmailer/PHPMailerAutoload.php');
$mail = new PHPMailer;
$mail->CharSet = 'utf-8';

// $mail->SMTPDebug = 3;                               // Enable verbose debug output

$mail->isSMTP();                                      // Set mailer to use SMTP
$mail->Host = '';  // Specify main and backup SMTP servers
$mail->SMTPAuth = true;                               // Enable SMTP authentication
$mail->Username = '';                 // Наш логин
$mail->Password = '';                           // Наш пароль от ящика
$mail->SMTPSecure = 'ssl';                            // Enable TLS encryption, `ssl` also accepted
$mail->Port = 465;                                    // TCP port to connect to
 
$mail->setFrom();   // От кого письмо 
$mail->addAddress();     // Add a recipient
//$mail->addAddress('ellen@example.com');               // Name is optional
//$mail->addReplyTo('info@example.com', 'Information');
//$mail->addCC('cc@example.com');
//$mail->addBCC('bcc@example.com');
//$mail->addAttachment('/var/tmp/file.tar.gz');         // Add attachments
//$mail->addAttachment('/tmp/image.jpg', 'new.jpg');    // Optional name
$mail->isHTML(true);                                  // Set email format to HTML

$mail->Subject = 'Замовлення на піжаму';
$mail->Body    = '
		Дані покупця <br> 
	Імʼя: ' . $name . ' <br>
	Фамілія: ' . $surname . ' <br>
	Номер телефону: ' . $phone . '<br>
		Товар <br>
	Наіменування: ' . $title . '<br>
	Розмір: ' . $size . '<br>
	Колір: ' . $color . '<br>
	Ціна: ' . $price .  '<br>
		Доставка <br>
	Область: ' . $region . '<br>
	Місто: ' . $city . '<br>
	Відділення Нової пошти: ' . $post . '';

if(!$mail->send()) {
    return false;
} else {
    return true;
}

?>