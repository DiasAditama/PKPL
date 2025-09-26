<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";

// Ambil semua testimoni yang statusnya 'tampil'
$sql = "SELECT nama, paket_liburan, isi_testimoni, tanggal_kirim 
        FROM testimoni 
        WHERE status_tampil = 'tampil'
        ORDER BY tanggal_kirim DESC";

$result = $conn->query($sql);
$data = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

echo json_encode($data);
?>
