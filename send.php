<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama = htmlspecialchars($_POST['nama']);
    $email = htmlspecialchars($_POST['email']);
    $pesan = htmlspecialchars($_POST['pesan']);

    // Ganti alamat email ini dengan email kamu
    $to = "sabrinanda123@gmail.com"; 
    $subject = "Pesan Baru dari Formulir Kontak Toko Parfum";
    
    $body = "Nama: $nama\n";
    $body .= "Email: $email\n\n";
    $body .= "Pesan:\n$pesan";

    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    // Mengirim email
    if (mail($to, $subject, $body, $headers)) {
        // redirect kembali ke contact.html dengan notifikasi sukses
        header("Location: contact.html?status=success");
        exit();
    } else {
        echo "Gagal mengirim pesan. Silakan coba lagi nanti.";
    }
}
?>
