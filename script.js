// ==========================================
// 1. LOGIKA UTAMA (LOAD TAHUN ANGKATAN)
// ==========================================
function inisialisasiAngkatan() {
    const container = document.getElementById('containerTahun');
    if (container) {
        let htmlContent = "";
        for (let thn = 2010; thn <= 2027; thn++) {
            let labelTeks = "";
            
            // Logika kustom penamaan sesuai request
            if (thn >= 2023) {
                let jilidKe = thn - 2022; // 2023 = Jilid 1, 2024 = Jilid 2, dst.
                labelTeks = `ADIABI JILID ${jilidKe}`;
            } else {
                let angkatanKe = thn - 2009; // 2010 = Angkatan 1, 2011 = Angkatan 2, dst.
                labelTeks = `Angkatan ${angkatanKe}`;
            }
            
            htmlContent += `
                <div class="btn-angkatan-169" onclick="showAngkatan('${thn}', '${labelTeks}', this)">
                    <div class="img-container">
                        <img src="foto-${thn}.jpg" alt="${thn}" onerror="this.style.opacity='0';">
                        <div class="overlay-text">
                            <h3>${thn}</h3>
                            <p>${labelTeks}</p>
                        </div>
                    </div>
                </div>
            `;
        }
        container.innerHTML = htmlContent;
    }
}

// Jalankan saat halaman siap
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inisialisasiAngkatan);
} else {
    inisialisasiAngkatan();
}

// ==========================================
// 2. LOGIKA BANNER SLIDER (SWIPE & AUTOPLAY)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    const slider = document.getElementById("mainSlider");
    const dots = document.querySelectorAll(".dots-wrapper .dot");
    
    if (slider && dots.length > 0) {
        let isDown = false;
        let startX;
        let scrollLeft;

        const updateDots = () => {
            const index = Math.round(slider.scrollLeft / slider.clientWidth);
            dots.forEach((dot, i) => {
                if (i === index) dot.classList.add("active");
                else dot.classList.remove("active");
            });
        };

        slider.addEventListener("scroll", updateDots);

        slider.addEventListener("touchstart", (e) => {
            isDown = true;
            startX = e.touches[0].pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener("touchend", () => { isDown = false; });

        slider.addEventListener("touchmove", (e) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - slider.offsetLeft;
            const walk = (x - startX) * 1.4;
            slider.scrollLeft = scrollLeft - walk;
        });

        setInterval(() => {
            if (!isDown) {
                if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
                    slider.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    slider.scrollBy({ left: slider.clientWidth, behavior: 'smooth' });
                }
            }
        }, 4000);
    }
});

// ==========================================
// 3. LOGIKA TAMPILKAN ANGGOTA
// ==========================================
function showAngkatan(tahun, labelTeks, elemen) {
    const existingDetail = elemen.nextElementSibling;
    if (existingDetail && existingDetail.classList.contains('detail-container')) {
        existingDetail.remove();
        return; 
    }

    const allDetails = document.querySelectorAll('.detail-container');
    allDetails.forEach(d => d.remove());

    const detailBox = document.createElement('div');
    detailBox.className = 'detail-container';
    
    const pimpinan = ambilPimpinan(tahun);

    // Judul struktur otomatis mengikuti labelTeks (Struktur OSIS Angkatan X atau Struktur OSIS ADIABI JILID X)
    let listHtml = `
    <div class="detail-header">
        <h4>Struktur OSIS ${labelTeks} (${tahun})</h4>
    </div>
    
    <div class="foto-pimpinan-wrapper">
        <div class="foto-pimpinan-card">
            <div class="bingkai-foto">
                <img src="${pimpinan.ketuaFoto}" alt="Ketos" onerror="this.src='https://via.placeholder.com/150?text=No+Foto'">
            </div>
            <div class="info-pimpinan">
                <span class="nama-pimp-teks">${pimpinan.ketuaNama}</span>
                <span class="jabatan-pimp-teks">Ketua OSIS</span>
            </div>
        </div>
        
        <div class="foto-pimpinan-card">
            <div class="bingkai-foto">
                <img src="${pimpinan.wakilFoto}" alt="Waketos" onerror="this.src='https://via.placeholder.com/150?text=No+Foto'">
            </div>
            <div class="info-pimpinan">
                <span class="nama-pimp-teks">${pimpinan.wakilNama}</span>
                <span class="jabatan-pimp-teks">Wakil Ketua</span>
            </div>
        </div>
    </div>

    <div class="pembatas-anggota">
        <span>Anggota</span>
    </div>
    <div class="grid-anggota-3col">`;

    const listTahunIni = dataAnggota[tahun];

    if (listTahunIni) {
        for (let i = 0; i < listTahunIni.length; i++) {
            listHtml += `
                <div class="card-nama-mini">
                    <span class="text-nama">${listTahunIni[i].nama}</span>
                    <span class="text-jabatan">${listTahunIni[i].jabatan}</span>
                </div>`;
        }
    } else {
        for (let i = 1; i <= 34; i++) {
            listHtml += `
                <div class="card-nama-mini">
                    <span class="text-nama">Anggota ${i}</span>
                    <span class="text-jabatan">Jabatan</span>
                </div>`;
        }
    }
    
    listHtml += `
        </div>
        <button onclick="this.parentElement.remove()" class="btn-tutup-bawah">
            Tutup Daftar
        </button>`;
        
    detailBox.innerHTML = listHtml;
    elemen.after(detailBox);
    detailBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("bentoSlider");
    const filler = document.getElementById("bentoFiller");
    const slides = slider ? slider.querySelectorAll(".bento-block") : [];
    
    if (!slider || !filler || slides.length === 0) return;

    const slideWidth = slides[1].offsetLeft - slides[0].offsetLeft;
    
    // Posisi awal ke Slide 1 asli
    slider.scrollLeft = slideWidth;

    slider.addEventListener("scroll", () => {
        const currentScroll = slider.scrollLeft;
        const maxScroll = slider.scrollWidth - slider.clientWidth;

        // FIX ANTI-STUCK KANAN & KIRI: Pakai hitungan presisi murni
        if (currentScroll <= 2) {
            // Pas mentok kiri, lempar ke Slide 3 asli
            slider.scrollLeft = slideWidth * 3;
        } else if (currentScroll >= maxScroll - 2) {
            // Pas mentok kanan, lempar ke Slide 1 asli
            slider.scrollLeft = slideWidth;
        }

        // GERAKIN TANDA MERAH DI GARIS UTUH
        // Menghitung halaman aktif (0, 1, atau 2)
        const activeIndex = Math.round(slider.scrollLeft / slideWidth) - 1;
        const normalizedIndex = (activeIndex + 3) % 3; 
        
        // Geser penunjuk merahnya (0px, 40px, atau 80px) di dalam garis
        filler.style.transform = `translateX(${normalizedIndex * 40}px)`;
    });
});