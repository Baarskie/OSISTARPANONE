// =========================================================================
// SYSTEM DATA ANGGOTA OSIS TARPAN ONE (OTOMATIS SORTIR JABATAN)
// =========================================================================

// Master urutan jabatan sesuai request kamu (disesuaikan dengan singkatan KBB dan BPL)
const urutanJabatanMaster = [
    "sekretaris",
    "bendahara",
    "humas",
    "kerohanian",
    "olahraga",
    "bela negara",
    "kbb",
    "politik",
    "kewirausahaan (kwu)",
    "bpl",
    "bahasa",
    "ilmu teknologi (it)",
    "kesenian",
    "koordinator",
    "pengurus"
];

// Tempat menaruh list nama dan jabatan yang sudah bersih dan menggunakan singkatan KBB & BPL
const dataAnggotaMentah = {
    "2010": [
        { nama: "Megia Suhaeni", jabatan: "Sekretaris" },
        { nama: "Rita setiawati", jabatan: "Kerohanian" },
        { nama: "Lisma yunengsih", jabatan: "Bela Negara" },
        { nama: "Rika Rahmati", jabatan: "KBB" },
        { nama: "Amani", jabatan: "Politik" },
        { nama: "Neneng Yayu", jabatan: "Kewirausahaan" },
        { nama: "Hani Nurhayati", jabatan: "BPL" },
        { nama: "Cucu Ruswanti", jabatan: "Kesenian" },
        { nama: "Kustaman", jabatan: "Koordinator" },
        { nama: "Deni Permansyah", jabatan: "Olahraga" },
        { nama: "Devi Septiani", jabatan: "Pengurus" },
        { nama: "Friska Luke", jabatan: "Pengurus" },
        { nama: "Yolanda", jabatan: "Pengurus" }
    ],
    "2011": [
        { nama: "Wulan", jabatan: "Bendahara" },
        { nama: "Rika Setiana", jabatan: "Koordinator" },
        { nama: "Eviana Citra", jabatan: "Kewirausahaan" }
    ],
    "2012": [],
    "2013": [
        { nama: "Siti Jenab", jabatan: "Sekretaris" },
        { nama: "Nadia Aprilia", jabatan: "Bendahara" },
        { nama: "Dini Andriani", jabatan: "Kerohanian" },
        { nama: "Riyanti", jabatan: "Kewirausahaan" },
        { nama: "Dedeh Devi", jabatan: "Koordinator" },
        { nama: "Intan Ramadhan", jabatan: "Pengurus" },
        { nama: "Siska Andriani", jabatan: "Kesenian" },
        { nama: "Diana Fitri", jabatan: "Kesenian" }
    ],
    "2014": [
        { nama: "Asep Rudi", jabatan: "Sekretaris" },
        { nama: "Lina Septiana", jabatan: "Bendahara" },
        { nama: "Anjar", jabatan: "Kerohanian" },
        { nama: "Revina Findu", jabatan: "Bela Negara" },
        { nama: "Dimas Nurdewaka", jabatan: "KBB" },
        { nama: "Dandi", jabatan: "Olahraga" },
        { nama: "Kamelati", jabatan: "Kewirausahaan" },
        { nama: "Hana Agistiani", jabatan: "Koordinator" },
        { nama: "Aripin", jabatan: "Pengurus" },
        { nama: "Amir Hamzah", jabatan: "Pengurus" },
        { nama: "Kiki Triana", jabatan: "Pengurus" },
        { nama: "Dian Purnama", jabatan: "Pengurus" },
        { nama: "Diki", jabatan: "Pengurus" },
        { nama: "Rian", jabatan: "Pengurus" },
        { nama: "Listia Ningsih", jabatan: "Pengurus" },
        { nama: "Irma", jabatan: "Pengurus" },
        { nama: "Anita", jabatan: "Pengurus" },
        { nama: "Winda", jabatan: "Pengurus" },
        { nama: "Resti", jabatan: "Pengurus" },
        { nama: "Via Shakia", jabatan: "Pengurus" },
        { nama: "Sifa", jabatan: "Pengurus" },
        { nama: "Tantri", jabatan: "Pengurus" }
    ],
    "2015": [
        { nama: "Siti Hamidah", jabatan: "Sekretaris" },
        { nama: "Desmi Maedayanti", jabatan: "Bendahara" },
        { nama: "Sri Yayu", jabatan: "Kerohanian" },
        { nama: "Michlin Rasya", jabatan: "Kesenian" },
        { nama: "Cevy Ramdani", jabatan: "Pengurus" },
        { nama: "Dian Rusmiati", jabatan: "Pengurus" },
        { nama: "Resti", jabatan: "Pengurus" },
        { nama: "Gusniar", jabatan: "Pengurus" },
        { nama: "Santi", jabatan: "Pengurus" },
        { nama: "Hani", jabatan: "Pengurus" },
        { nama: "Risa Sadiah", jabatan: "Pengurus" },
        { nama: "Fahma", jabatan: "Pengurus" },
        { nama: "Yayan Haryani", jabatan: "Pengurus" },
        { nama: "Rena Novita", jabatan: "Pengurus" },
        { nama: "Rahmat Permana", jabatan: "Pengurus" },
        { nama: "Mira", jabatan: "Pengurus" }
    ],
    "2016": [
        { nama: "Euis Aan", jabatan: "Sekretaris" },
        { nama: "Widia Ningrum", jabatan: "Bendahara" },
        { nama: "Riska Rismawati", jabatan: "Politik" },
        { nama: "Novi", jabatan: "Kewirausahaan" },
        { nama: "Nia Ayuni", jabatan: "Kewirausahaan" },
        { nama: "Cici Sumiati", jabatan: "Kesenian" },
        { nama: "Ilham Nursofi", jabatan: "Koordinator" },
        { nama: "Siska", jabatan: "Pengurus" },
        { nama: "Fira", jabatan: "Pengurus" },
        { nama: "Riska Nurmala Sari", jabatan: "Pengurus" },
        { nama: "Egyl Yulianti", jabatan: "Pengurus" }
    ],
    "2017": [
        { nama: "Rega Anggareksa", jabatan: "Sekretaris" },
        { nama: "Siti Nurhaliza", jabatan: "Bendahara" },
        { nama: "Robby", jabatan: "Olahraga" },
        { nama: "Roddy", jabatan: "Olahraga" },
        { nama: "M Robby Firmansyah", jabatan: "Olahraga" },
        { nama: "Ela", jabatan: "KBB" },
        { nama: "Steven Y Gultom", jabatan: "Politik" },
        { nama: "Merry", jabatan: "Kewirausahaan" },
        { nama: "Nenden Asiani", jabatan: "Kewirausahaan" },
        { nama: "Neng Safitri", jabatan: "Kerohanian" },
        { nama: "Nanda Shifa", jabatan: "Kesenian" },
        { nama: "Dandi Rinaldi", jabatan: "Koordinator" },
        { nama: "Legita", jabatan: "Pengurus" },
        { nama: "Enda Sukmawati", jabatan: "Pengurus" }
    ],
    "2018": [
        { nama: "David Irlan", jabatan: "Sekretaris" },
        { nama: "Risma Juliana", jabatan: "Bendahara" },
        { nama: "Irsyan Maulana", jabatan: "Kerohanian" },
        { nama: "Asep Daud", jabatan: "Olahraga" },
        { nama: "M Rifki", jabatan: "Olahraga" },
        { nama: "Wulan Agna Sahna", jabatan: "KBB" },
        { nama: "Mira", jabatan: "Politik" },
        { nama: "Sella Anggraeni", jabatan: "Kewirausahaan" },
        { nama: "Sidik Romdon", jabatan: "BPL" },
        { nama: "Taufik Nurzaman", jabatan: "Koordinator" },
        { nama: "Risma Amelia", jabatan: "Pengurus" },
        { nama: "Ayu Saidah", jabatan: "Pengurus" }
    ],
    "2019": [
        { nama: "Elsa Saftiani", jabatan: "Bendahara" },
        { nama: "Ramdhani", jabatan: "Olahraga" },
        { nama: "Eca Salsabila", jabatan: "KBB" },
        { nama: "Randi Setiawan", jabatan: "Politik" },
        { nama: "Elis Safitri", jabatan: "Kewirausahaan" },
        { nama: "Femy Budiansyah", jabatan: "BPL" },
        { nama: "M Sofyan", jabatan: "Koordinator" },
        { nama: "Haditya Lesmana", jabatan: "Koordinator" },
        { nama: "Mina Julianti", jabatan: "Pengurus" },
        { nama: "Ane Ulvaida", jabatan: "Pengurus" },
        { nama: "Ihsan Rizaldi", jabatan: "Pengurus" },
        { nama: "Devi Awaliyah", jabatan: "Pengurus" },
        { nama: "Fadli Fadila Gimnastiar", jabatan: "Pengurus" }
    ],
    "2020": [
        { nama: "Irma", jabatan: "Bendahara" },
        { nama: "Resti Khoerunisa", jabatan: "Kerohanian" },
        { nama: "Lia Nurhaliza", jabatan: "Olahraga" },
        { nama: "Doni Firmasyah", jabatan: "BPL" },
        { nama: "Ardiansyah", jabatan: "Ilmu Teknologi (IT)" },
        { nama: "Siti Salamah", jabatan: "Koordinator" },
        { nama: "Soni Sapta", jabatan: "Koordinator" },
        { nama: "Lusi", jabatan: "Pengurus" },
        { nama: "Nadia", jabatan: "Pengurus" },
        { nama: "Hirni", jabatan: "Pengurus" },
        { nama: "Vina", jabatan: "Pengurus" },
        { nama: "Adelia", jabatan: "Pengurus" },
        { nama: "Seli", jabatan: "Pengurus" }
    ],
    "2021": [
        { nama: "Risma Aulia", jabatan: "Bendahara" },
        { nama: "Indah Pratiwi", jabatan: "Pengurus" },
        { nama: "Ashifa Ameliana", jabatan: "Pengurus" },
        { nama: "Sinta", jabatan: "Pengurus" },
        { nama: "Rifat Fitrah", jabatan: "Pengurus" }
    ],
    "2022": [
        { nama: "Anisa Amelia", jabatan: "Sekretaris" },
        { nama: "Ela Lisna", jabatan: "Bendahara" },
        { nama: "Dinda Mamudianti", jabatan: "Kerohanian" },
        { nama: "Putri Nur Halimah", jabatan: "Kewirausahaan" },
        { nama: "Aisyah", jabatan: "Pengurus" },
        { nama: "Eka Putra", jabatan: "Pengurus" },
        { nama: "Mita Lestari", jabatan: "Pengurus" }
    ],
    "2023": [
        { nama: "Alya Nur Oktaviani", jabatan: "Sekretaris" },
        { nama: "Fahira Zahra Fitriani", jabatan: "Bendahara" },
        { nama: "Rifki Aditya Permana", jabatan: "Olahraga" },
        { nama: "Ririn Indriani", jabatan: "Bela Negara" },
        { nama: "Bilqis Mega Wardani", jabatan: "Kewirausahaan" },
        { nama: "Saeful Azis", jabatan: "Pengurus" },
        { nama: "Eva Sri Rahayu", jabatan: "Pengurus" },
        { nama: "Yuni Anggraeni", jabatan: "Pengurus" },
        { nama: "Anisa Pebriyani Luciana Hanif", jabatan: "Pengurus" },
        { nama: "Afrizal Maulana", jabatan: "Pengurus" },
        { nama: "Wanda Amelia", jabatan: "Pengurus" }
    ],
    "2024": [
        { nama: "Saepul Rifki Anggara", jabatan: "Sekretaris" },
        { nama: "Ryka Fitriani", jabatan: "Sekretaris" },
        { nama: "Agung Permana", jabatan: "Humas" },
        { nama: "Desri", jabatan: "Kerohanian" },
        { nama: "Arrby Surya Mutaqin", jabatan: "Olahraga" },
        { nama: "Saepul Hayat", jabatan: "Bela Negara" },
        { nama: "Sefila", jabatan: "Bela Negara" },
        { nama: "Rinzany Khanza", jabatan: "KBB" },
        { nama: "Riska Akbar Ma ruf", jabatan: "Politik" },
        { nama: "Gina Afifah", jabatan: "Kewirausahaan" },
        { nama: "Prima Heza Mulya Indira Djava", jabatan: "Bahasa" },
        { nama: "Kesya Nur Aura", jabatan: "Bendahara" },
        { nama: "Chesilya Naezuela", jabatan: "Kesenian" },
        { nama: "Saepul Akbar", jabatan: "Pengurus" },
        { nama: "Ardimas Riko", jabatan: "Pengurus" },
        { nama: "Dani Permana", jabatan: "Pengurus" },
        { nama: "Fadli fadilah", jabatan: "Pengurus" },
        { nama: "Muhamad Nabil Malayka", jabatan: "Pengurus" },
        { nama: "Nur Hasanah", jabatan: "Pengurus" },
        { nama: "Muhamad Rehan", jabatan: "Pengurus" }
    ],
    "2025": [
        { nama: "Dinda Salwa Latifa", jabatan: "Sekretaris" },
        { nama: "Saepul Kamal", jabatan: "Sekretaris" },
        { nama: "Nadya Rizka Aulia", jabatan: "Bendahara" },
        { nama: "Ilyas Fauzi Firdaus", jabatan: "Humas" },
        { nama: "Cevy Firmansyah", jabatan: "Olahraga" },
        { nama: "Rapsanjani", jabatan: "Olahraga" },
        { nama: "Saeful Yusuf", jabatan: "Olahraga" },
        { nama: "Sesillia Fitri Oktaviani", jabatan: "Bela Negara" },
        { nama: "Sandi Setiawan", jabatan: "KBB" },
        { nama: "Fitria Ain Nur Zamzam", jabatan: "Politik" },
        { nama: "Ajeng Julianti", jabatan: "Kewirausahaan" },
        { nama: "Raran", jabatan: "Kewirausahaan" },
        { nama: "Setiana", jabatan: "Kewirausahaan" },
        { nama: "Neshabila Almanaura", jabatan: "Bahasa" },
        { nama: "Puja Nurul Rizqia", jabatan: "Bahasa" },
        { nama: "Reva Devi Widyanti", jabatan: "Ilmu Teknologi (IT)" },
        { nama: "Angel Beauty", jabatan: "Kesenian" },
        { nama: "Nadia Agustin", jabatan: "Kesenian" },
        { nama: "Shifa Nuraeni", jabatan: "Kesenian" },
        { nama: "Chaerunisa", jabatan: "Pengurus" }
    ],
    "2026": [
        { nama: "Rohmah Hermawati", jabatan: "Sekretaris" },
        { nama: "Kisty Azkhra Ramadani", jabatan: "Sekretaris" },
        { nama: "Ira Lisna Novianti", jabatan: "Bendahara" },
        { nama: "M.Akbar Maulana", jabatan: "Humas" },
        { nama: "Anisa Raudatun Zanah", jabatan: "Kerohanian" },
        { nama: "Nabila fikri", jabatan: "Kerohanian" },
        { nama: "Nazma Setia Wardani", jabatan: "Kerohanian" },
        { nama: "Qeyla Putri Azahra", jabatan: "Kerohanian" },
        { nama: "Ayustia Bagas Abdillah", jabatan: "Olahraga" },
        { nama: "Desta Fabiano", jabatan: "Olahraga" },
        { nama: "M.Rizki Nurfadilah", jabatan: "Olahraga" },
        { nama: "Ade Halimah Dwi Nur Rohaeni", jabatan: "Bela Negara" },
        { nama: "Lia Nur Fitriani", jabatan: "Bela Negara" },
        { nama: "Sinta Febriansyah", jabatan: "Bela Negara" },
        { nama: "Zaenal Darmawan", jabatan: "Bela Negara" },
        { nama: "Sartika Sari Dewi", jabatan: "KBB" },
        { nama: "Anissa Agustin", jabatan: "KBB" },
        { nama: "Deshtania Aneukeu Felicia", jabatan: "KBB" },
        { nama: "Rostriana Vatmala", jabatan: "Politik" },
        { nama: "Siti Amira Febriyani", jabatan: "Kewirausahaan" },
        { nama: "Krisna Aditya", jabatan: "Kewirausahaan" },
        { nama: "Aura Salsya", jabatan: "Kewirausahaan" },
        { nama: "Deca Sri Anjani", jabatan: "Kewirausahaan" },
        { nama: "Sulthaan Maulana Malik", jabatan: "BPL" },
        { nama: "Zaskia Aulianti", jabatan: "BPL" },
        { nama: "Zafira Pebiyanti", jabatan: "Bahasa" },
        { nama: "Salma Nurfadilah", jabatan: "Bahasa" },
        { nama: "Bintang Sandi Rofianysah", jabatan: "Ilmu Teknologi (IT)" },
        { nama: "Queensha Zalfaa Salsabila", jabatan: "Kesenian" },
        { nama: "Aprilia Dwi Maharani", jabatan: "Kesenian" },
        { nama: "Kaila Rabanni", jabatan: "Kesenian" },
        { nama: "Rafha Maulana Warandy", jabatan: "Kesenian" },
        { nama: "Naswa Dwi Davinia", jabatan: "Kesenian" }
    ],
    "2027": []
};

// =========================================================================
// LOGIKA MESIN PROSES (Jangan diubah agar susunan otomatis rapi di website)
// =========================================================================
const dataAnggota = {};

Object.keys(dataAnggotaMentah).forEach(tahun => {
    let listAnggota = dataAnggotaMentah[tahun];
    
    if (listAnggota && listAnggota.length > 0) {
        dataAnggota[tahun] = listAnggota.sort((a, b) => {
            let jabatanA = a.jabatan.toLowerCase().trim();
            let jabatanB = b.jabatan.toLowerCase().trim();
            
            // Standarisasi pencocokan kata kunci agar masuk ke urutan master
            if (jabatanA.includes("sekretaris")) jabatanA = "sekretaris";
            if (jabatanB.includes("sekretaris")) jabatanB = "sekretaris";
            if (jabatanA.includes("bendahara")) jabatanA = "bendahara";
            if (jabatanB.includes("bendahara")) jabatanB = "bendahara";
            if (jabatanA.includes("kwu") || jabatanA.includes("kewirausahaan")) jabatanA = "kewirausahaan (kwu)";
            if (jabatanB.includes("kwu") || jabatanB.includes("kewirausahaan")) jabatanB = "kewirausahaan (kwu)";
            if (jabatanA.includes("bpl") || jabatanA.includes("budi pekerti")) jabatanA = "bpl";
            if (jabatanB.includes("bpl") || jabatanB.includes("budi pekerti")) jabatanB = "bpl";
            if (jabatanA.includes("it") || jabatanA.includes("ilmu teknologi")) jabatanA = "ilmu teknologi (it)";
            if (jabatanB.includes("it") || jabatanB.includes("ilmu teknologi")) jabatanB = "ilmu teknologi (it)";
            if (jabatanA.includes("kbb") || jabatanA.includes("berbangsa")) jabatanA = "kbb";
            if (jabatanB.includes("kbb") || jabatanB.includes("berbangsa")) jabatanB = "kbb";
            
            let indexA = urutanJabatanMaster.indexOf(jabatanA);
            let indexB = urutanJabatanMaster.indexOf(jabatanB);
            
            if (indexA === -1) indexA = urutanJabatanMaster.length - 1;
            if (indexB === -1) indexB = urutanJabatanMaster.length - 1;
            
            return indexA - indexB;
        });
    } else {
        dataAnggota[tahun] = null;
    }
});
