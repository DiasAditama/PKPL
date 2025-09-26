document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ Website Rute Malang loaded!");

  const form = document.getElementById("formTestimoni");
  const listContainer = document.getElementById("listTestimoni");

  const namaInput = document.getElementById("nama");
  const paketInput = document.getElementById("paket_liburan");
  const emailInput = document.getElementById("email");
  const isiInput = document.getElementById("isi_testimoni");

  // 🧪 Tambahkan log elemen
  console.log("🔍 form:", form);
  console.log("🔍 listContainer:", listContainer);
  console.log("🔍 namaInput:", namaInput);
  console.log("🔍 paketInput:", paketInput);
  console.log("🔍 emailInput:", emailInput);
  console.log("🔍 isiInput:", isiInput);

  if (!form || !listContainer || !namaInput || !paketInput || !emailInput || !isiInput) {
    console.error("❌ Form atau salah satu elemen input tidak ditemukan.");
    return;
  }

  // Ambil data dari form
  function getFormData() {
    return {
      nama: namaInput.value.trim(),
      paket_liburan: paketInput.value.trim(),
      email: emailInput.value.trim(),
      isi_testimoni: isiInput.value.trim()
    };
  }

  // Kirim data ke server
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = getFormData();

    if (!data.nama || !data.paket_liburan || !data.email || !data.isi_testimoni) {
      alert("⚠️ Semua kolom wajib diisi!");
      return;
    }

    console.log("📦 Mengirim data:", data);

    fetch("/RPL/backend/create.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
      .then((res) => res.json())
      .then((response) => {
        if (response.status === "success") {
          alert("✅ Testimoni berhasil dikirim!");
          form.reset();
          loadTestimoni();
        } else {
          alert("❌ Gagal mengirim testimoni: " + response.message);
        }
      })
      .catch((error) => {
        console.error("❌ Fetch error:", error);
        alert("❌ Tidak dapat terhubung ke server.");
      });
  });

  // Ambil data testimoni dari server
 function loadTestimoni() {
  fetch("/RPL/backend/read.php")
    .then((res) => res.json())
    .then((data) => {
      listContainer.innerHTML = "";

      if (!Array.isArray(data) || data.length === 0) {
        listContainer.innerHTML = "<p>Belum ada testimoni.</p>";
        return;
      }

      data.forEach((item) => {
        const box = document.createElement("div");
        box.className = "box-testi";
        box.innerHTML = `
          <h4>${item.nama} - <small>${item.paket_liburan}</small></h4>
          <p>${item.isi_testimoni}</p>
          <small>${item.tanggal_kirim}</small>
        `;
        listContainer.appendChild(box);
      });
    })
    .catch((error) => {
      console.error("❌ Gagal memuat testimoni:", error);
      listContainer.innerHTML = "<p>Gagal menampilkan testimoni.</p>";
    });
}

  // Panggil saat halaman dimuat
  loadTestimoni();
});
