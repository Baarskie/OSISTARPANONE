// =========================================================================
// PENGATURAN KONEKSI SAKELAR GOOGLE SHEETS (SUDAH DISESUAIKAN)
// =========================================================================
const SPREADSHEET_ID = "1lYKpV9a71vmQfcw6GAtFlLdyHcHcnZqcV7YSnaMeXgI"; 
const NAMA_SHEET = "Status"; // Nama tab sheet buat buka/tutup

// Variabel status default web
let statusWebSekarang = "BUKA"; 

// Fungsi otomatis untuk ngecek status ke Google Sheets saat siswa buka web
document.addEventListener("DOMContentLoaded", function() {
    const urlCekStatus = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=${NAMA_SHEET}`;

    fetch(urlCekStatus)
    .then(res => res.text())
    .then(data => {
        // Membersihkan teks hasil bacaan spreadsheet dari tanda kutip
        const statusDariSheet = data.replace(/"/g, "").trim().toUpperCase();
        statusWebSekarang = statusDariSheet;

        // Jika di Google Sheets tulisannya TUTUP, langsung kunci webnya!
        if (statusWebSekarang === "TUTUP") {
            kunciFormulirAspirasi();
        }
    })
    .catch(err => {
        console.error("Gagal membaca sakelar Google Sheets, default: BUKA", err);
    });
});

// Fungsi untuk mengunci tampilan web secara otomatis
function kunciFormulirAspirasi() {
    const namaInput = document.getElementById('namaSiswa');
    const kelasInput = document.getElementById('kelasSiswa');
    const pesanInput = document.getElementById('isiAspirasi');
    const tombolKirim = document.querySelector('.btn-glow-kirim');

    if (namaInput) { namaInput.disabled = true; namaInput.placeholder = "🔒 Ditutup"; }
    if (kelasInput) { kelasInput.disabled = true; kelasInput.placeholder = "🔒 Ditutup"; }
    if (pesanInput) { 
        pesanInput.disabled = true; 
        pesanInput.placeholder = "🔒 Maaf, Kotak Aspirasi Suara Tarpan saat ini sedang ditutup sementara oleh pengurus OSIS."; 
    }
    if (tombolKirim) {
        tombolKirim.style.background = "#d1d1d6";
        tombolKirim.style.boxShadow = "none";
        tombolKirim.style.cursor = "not-allowed";
        tombolKirim.innerHTML = "<span>Kotak Aspirasi Sedang Ditutup</span> 🔒";
    }
}

// Fungsi utama kirim chat aspirasi
function kirimAspirasiLangsung() {
    // Cek status terakhir, kalau TUTUP batalkan proses kirim
    if (statusWebSekarang === "TUTUP") {
        alert("Gagal mengirim! Kotak aspirasi saat ini sedang ditutup sementara oleh OSIS.");
        return;
    }

    let nama = document.getElementById('namaSiswa').value;
    let kelas = document.getElementById('kelasSiswa').value;
    const teksAspirasi = document.getElementById('isiAspirasi').value;

    if (teksAspirasi.trim() === "") {
        alert("Unek-uneknya diisi dulu yaa, jangan dikosongkan!");
        return;
    }

    if (nama.trim() === "") nama = "Anonim";
    if (kelas.trim() === "") kelas = "-";

    // LINK GOOGLE FORM RESMI KAMU (Sudah diubah ujungnya jadi /formResponse)
    const formURL = "https://docs.google.com/forms/d/e/1FAIpQLSdpeenj11E3jb47IFFNn73YD8HNODb2ExcugDm3zRJsNuvKxg/formResponse";
    
    // ID RAHASIA FORM KAMU (Sudah otomatis disesuaikan!)
    const entryNama = "entry.489445332";   
    const entryKelas = "entry.591643068";  
    const entryPesan = "entry.1835428222";  

    const formData = new FormData();
    formData.append(entryNama, nama);
    formData.append(entryKelas, kelas);
    formData.append(entryPesan, teksAspirasi);

    fetch(formURL, {
        method: "POST",
        mode: "no-cors",
        body: formData
    })
    .then(() => {
        alert("Terima kasih! Aspirasimu sudah terkirim langsung dan tercatat di Spreadsheet OSIS Tarpan One.");
        document.getElementById('namaSiswa').value = "";
        document.getElementById('kelasSiswa').value = "";
        document.getElementById('isiAspirasi').value = "";
    })
    .catch((error) => {
        alert("Waduh, koneksi internet terganggu. Coba kirim lagi ya!");
        console.error(error);
    });
}
