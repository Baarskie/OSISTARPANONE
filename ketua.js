function ambilPimpinan(tahun) {
    // 1. Ini data default kalau tahunnya belum kamu setting
    let namaKetua = "Ketua OSIS";
    let namaWakil = "Wakil Ketua";
    let fotoKetua = "default-ketos.jpg"; 
    let fotoWakil = "default-waketos.jpg";

    // 2. Di sini tempat kamu ganti nama & file fotonya per angkatan
    if (tahun === "2010") {
        namaKetua = "Acep Irawan";
        fotoKetua = "ketos2010.jpg";
        namaWakil = "Deni Mulyana";
        fotoWakil = "waketos2010.jpg";
    } else if (tahun === "2011") {
        namaKetua = "Acep Irawan";
        fotoKetua = "ketos2010.jpg"; 
        namaWakil = "Deni Mulyana";
        fotoWakil = "waketos2010.jpg"; 
    } else if (tahun === "2012") {
        namaKetua = "Rian Subarna";
        fotoKetua = "ketos2012.jpg"; 
        namaWakil = "Dodi Darmawan";
        fotoWakil = "ketos2013.jpg";
    } else if (tahun === "2013") {
        namaKetua = "Dodi Darmawan";
        fotoKetua = "ketos2013.jpg";
        namaWakil = "Cecep Nurdiansyah";
        fotoWakil = "waketos2013.jpg";
    } else if (tahun === "2014") {
        namaKetua = "Ende Sobarnas";
        fotoKetua = "ketos2015.jpg";
        namaWakil = "";
        fotoWakil = "waketos-2014.jpg"; 
    } else if (tahun === "2015") {
        namaKetua = "Ende Sobarnas";
        fotoKetua = "ketos2015.jpg";
        namaWakil = "Rizal Nurdian";
        fotoWakil = "ketos2016.jpg";
    } else if (tahun === "2016") {
        namaKetua = "Rizal Nurdian";
        fotoKetua = "ketos2016.jpg";
        namaWakil = "Rita Rosita";
        fotoWakil = "ketos2017.jpg";
    } else if (tahun === "2017") {
        namaKetua = "Rita Rosita";
        fotoKetua = "ketos2017.jpg";
        namaWakil = "Dimas Bastian Rabani";
        fotoWakil = "ketos2018.jpg";
    } else if (tahun === "2018") {
        namaKetua = "Dimas Bastian Rabani";
        fotoKetua = "ketos2018.jpg";
        namaWakil = "Argi Fazriana";
        fotoWakil = "ketos2019.jpg";
    } else if (tahun === "2019") {
        namaKetua = "Argi Fazriana";
        fotoKetua = "ketos2019.jpg";
        namaWakil = "Maenari";
        fotoWakil = "ketos2020.jpg";
    } else if (tahun === "2020") {
        namaKetua = "Maenari";
        fotoKetua = "ketos2020.jpg";
        namaWakil = "Siti Raudatul Zanah";
        fotoWakil = "waketos2020.jpg";
    } else if (tahun === "2021") {
        namaKetua = "Siti Raudatul Zanah";
        fotoKetua = "ketos2021.jpg";
        namaWakil = "Ayu Lestari";
        fotoWakil = "ketos2022.jpg";
    } else if (tahun === "2022") {
        namaKetua = "Ayu Lestari";
        fotoKetua = "ketos2022.jpg";
        namaWakil = "Ayesa M Restu";
        fotoWakil = "waketos-2022.jpg";
    } else if (tahun === "2023") {
        namaKetua = "Ayesa M Restu";
        fotoKetua = "ketos-2023.jpg";
        namaWakil = "Amanda Lingga";
        fotoWakil = "ketos2024.jpg";
    } else if (tahun === "2024") {
        namaKetua = "Amanda Lingga";
        fotoKetua = "ketos2024.jpg";
        namaWakil = "Andhika Dwi Putra";
        fotoWakil = "ketos2025.jpg";
    } else if (tahun === "2025") {
        namaKetua = "Andhika Dwi Putra";
        fotoKetua = "ketos2025.jpg";
        namaWakil = "Sella Erika";
        fotoWakil = "ketos2026.jpg";
    } else if (tahun === "2026") {
        namaKetua = "Sella Erika";
        fotoKetua = "ketos2026.jpg";
        namaWakil = "Coming Soon";
        fotoWakil = "waketos-2026.jpg";
    } else if (tahun === "2027") {
        namaKetua = "Belum Ada";
        fotoKetua = "default-ketos.jpg";
        namaWakil = "Belum Ada";
        fotoWakil = "default-waketos.jpg";
    }

    // Mengirimkan data ke script.js
    return {
        ketuaNama: namaKetua,
        ketuaFoto: fotoKetua,
        wakilNama: namaWakil,
        wakilFoto: fotoWakil
    };
}
