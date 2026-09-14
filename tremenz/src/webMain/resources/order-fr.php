<?php
if(isset($_POST['mushs'])) {

    $email_to = "jerome@tremenz.com";
    $email_subject = "Bon de commande";
 
    function died($error) {
        echo "Nous sommes d&eacute;sol&eacute;s, mais il semble y avoir une ou des erreurs dans le formulaire.<br><br>";
        echo $error."<br><br>";
        echo "Veuillez r&eacute;viser le formulaire. Merci!.<br><br>";
        die();
    }
 
    if (!isset($_POST['name']) ||
        !isset($_POST['mail']) ||
        !isset($_POST['cell']) ||
        !isset($_POST['date']) ||
        !isset($_POST['area']) ||
        !isset($_POST['genre']) ||
		!isset($_POST['start']) ||
		!isset($_POST['close']) ||
        !isset($_POST['mushs']) ||
        !isset($_POST['washs']) ||
        !isset($_POST['video']) ||
        !isset($_POST['emcee']) ||
        !isset($_POST['km_in'])) {
        died('Nous sommes d&eacute;sol&eacute;s, mais il semble y avoir un probl&egrave;me avec le formulaire envoy&eacute;.');       
    }
 
	$name = $_POST['name']; // required
    $email = $_POST['mail']; // required
    $cell = $_POST['cell']; // not required
    $date = $_POST['date']; // required
    $area = $_POST['area']; // required
    $genre = $_POST['genre'];
    $start = $_POST['start'];
    $close = $_POST['close'];
    $mushs = $_POST['mushs'];
    $washs = $_POST['washs'];
    $video = $_POST['video'];
    $emcee = $_POST['emcee'];
    $km_in = $_POST['km_in'];
	
    $error_message = "";
    $email_exp = '/^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/';
	
  if(!preg_match($email_exp,$email)) {
    $error_message .= 'Cette adresse courriel ne semble pas &ecirc;tre valide.<br>';
  }
 
    $string_exp = "/^[A-Za-z .'-]+$/";
 
  if(!preg_match($string_exp,$name)) {
    $error_message .= 'Le nom ne semble pas &ecirc;tre valide.<br>';
  }
	
   if(strlen($error_message) > 0) {
    died($error_message);
  }
 
    $email_message = "Détails du formulaire ci-dessous.\n\n";
     
    function clean_string($string) {
      $bad = array("content-type","bcc:","to:","cc:","href");
      return str_replace($bad,"",$string);
    }
	
	$email_message .= "Nom: ".clean_string($name)."\n";
    $email_message .= "Courriel: ".clean_string($email)."\n";
    $email_message .= "Téléphone: ".clean_string($cell)."\n";
    $email_message .= "Date: ".clean_string($date)."\n";
    $email_message .= "Lieu: ".clean_string($area)."\n";
    $email_message .= "Genre: ".clean_string($genre)."\n";
    $email_message .= "Start: ".clean_string($start)."\n";
    $email_message .= "Close: ".clean_string($close)."\n";
    $email_message .= "Audio: console Pioneer Serato avec enceintes\n";
	if($mushs!="0") { $email_message .= "Light: kit autonome de type « mushrooms »\n"; }
	if($washs!="0") { $email_message .= "Light: kit autonome de type « led-wallwashers »\n"; }
    if($video!="0") { $email_message .= "Video: ".clean_string($video)."\n"; }
    if($emcee!="0") { $email_message .= "Emcee: ".clean_string($emcee)."\n"; }
    $email_message .= "Going: ".clean_string($km_in)."\n";
 
$headers = 'From: '.$email."\r\n".
'Reply-To: '.$email."\r\n" .
'X-Mailer: PHP/' . phpversion();
@mail($email_to, $email_subject, $email_message, $headers);  
?>
Merci d'avoir command&eacute;! Nous vous r&eacute;pondrons sous peu.
<?php
}
?>
