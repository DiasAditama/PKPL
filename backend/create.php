<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";

// Ambil input JSON dari request body
$json = file_get_contents("php://input");
$data = json_decode($json, true);

// Cek jika data lengkap
if (
    isset($data['nama']) &&
    isset($data['paket_liburan']) &&
    isset($data['email']) &&
    isset($data['isi_testimoni'])
) {
    $nama   = $conn->real_escape_string(trim($data['nama']));
    $paket  = $conn->real_escape_string(trim($data['paket_liburan']));
    $email  = $conn->real_escape_string(trim($data['email']));
    $isi    = $conn->real_escape_string(trim($data['isi_testimoni']));

    $sql = "INSERT INTO testimoni (nama, paket_liburan, email, isi_testimoni, status_tampil)
            VALUES ('$nama', '$paket', '$email', '$isi', 'tampil')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode([
            "status" => "success",
            "message" => "Testimoni berhasil dikirim"
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Gagal menyimpan ke database: " . $conn->error
        ]);
    }
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Data tidak lengkap"
    ]);
}
?>
