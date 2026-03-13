<?php
$Name = htmlspecialchars($_POST['name']);
$Phone = htmlspecialchars($_POST['phone']);
$Mail = htmlspecialchars($_POST['email']);
$Interests = htmlspecialchars($_POST['interests']);
$Message = htmlspecialchars($_POST['message']);
$token = $_POST['token'];
$action = $_POST['action'];
$domainName = 'lunavalos.com';
// Colors
$Background = "#f9f9f9";
$Border = "#d9d9d9";
$Font = "#202122 !important";
$BtnColor = "#ffffff";
$BtnBg = "#123970";

$curlData = array(
    'secret' => '6Ld8jdYUAAAAAAGhXFjT421gfaS3ukO6wVp--a8R',
    'response' => $token
);

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'https://www.google.com/recaptcha/api/siteverify');
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($curlData));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$curlResponse = curl_exec($ch);
$captchaResponse = json_decode($curlResponse, true);

// var_dump($captchaResponse);
if($captchaResponse['success'] == 'true' && $captchaResponse['action'] == $action && $captchaResponse['score'] >= 0.5) {
    
    $body = "<div style='background: ".$Background."; max-width: 500px; border: 1px solid ".$Border."; border-radius: 6px; margin: 0 auto; font-family: Arial, Helvetica, sans-serif !important; padding: 20px 30px 60px; color: ".$Font."'> <div style='margin-bottom: 10px; text-align: center;'><img src='https://".$domainName."/images/mail-logo.png' stlye='display: block; width: 400px !important; height: auto !important; margin: 0 auto; font-size: 16px;'></div> <h3 style='text-align: center; padding: 0 0 10px; border-bottom: 1px solid ".$Border."; margin-bottom: 0; font-size: 20px '>Mensaje recibido desde ".$domainName."</h3> <div style='text-align: left; font-weight: bold; width: auto; font-size: 14px;'> <h3 style='margin-bottom: 0; font-size: 16px;'>Datos del usuario:</h3><br />Nombre: ".$Name."<br /> Email: ".$Mail."<br /> Teléfono: ".$Phone."<br /> Intereses: ".$Interests."</div> <div style='padding-top: 10px; margin-top: 20px; border-top: 1px solid ".$Border."'> <strong style='font-size: 16px;'>Mensaje:</strong><br> <p style='font-size: 16px;'>".$Message."</p> </div> <div style='margin-top: 24px; text-align: center;'> <a style='padding: 10px 18px; background-color: ".$BtnBg."; color: ".$BtnColor."; font-size: 14px; text-transform: uppercase; font-weight: bold; text-decoration: none;' href='mailto:".$Mail."'>Responder a ".$Name."</a> </div> </div>";

    $headers = "From: ".$Name." <webform@".$domainName.">\n";
    			$headers .= "X-Sender: < webform@".$domainName." >\n";
    			$headers .= "X-Priority: 1\n"; // Urgent message!
    			$headers .= "Return-Path: < webform@".$domainName." >\n";  // Return path for errors
    			$headers .= "X-Mailer: PHP/" . phpversion() . " \r\n";
    			$headers .= "Mime-Version: 1.0 \r\n";
    			$headers .= "Content-type: text/html; charset=utf-8\r\n";

    mail("contacto@lunavalos.com", "Mensaje recibido desde ".$domainName."", $body, $headers);

    echo "<p class='thank-you-msg' >Mensaje enviado. Redirigiendo...</p>";

} else {
    echo 'Ha ocurrido un error, por favor inténtalo más tarde';
}

?>