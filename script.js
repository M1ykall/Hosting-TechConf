// SOAL A1 Tombol 'Daftar Sekarang' Tidak Bisa Diklik
// baris yang menyebabkan eror = ('.register-buttons');
// baris yang diperbaiki = ('.register-btn');
const btnDaftar = document.querySelector('.register-btn');

btnDaftar.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Terima kasih! Pendaftaran TechConf 2024 segera dibuka.');
});

// SOAL A2 Teks Hero Tidak Berubah
// karena alamat salah jadi tidak bisa mengubah teks hero. 
// teks hero yang benar adalah ('.hero-text h1') bukan ('.hero-heading')
const heading = document.querySelector('.hero-text h1');
heading.innerText = 'TechConf 2024 – Edisi Spesial';

// Soal A3 – Counter Stat Tidak Bertambah
// tambahkan tombol ini di section .stats sebelum mengerjakan: // <button id="btn-tambah" style= "margin-top:16px">+ Tambah Peserta</button>
// document.querySelector('.stat-numbers'); > .stat-number
// tidak ada konversi string ke integer, jadi harus menggunakan parseInt() untuk mengubah nilai string menjadi angka sebelum menambahkannya.
const pesertaEl = document.querySelector('.stat-number');
const btnTambah = document.getElementById('btn-tambah');
btnTambah.addEventListener('click', function() {
    let nilaiStr = pesertaEl.innerText;
    let nilai = parseInt(nilaiStr);
    nilai = nilai + 1;
    pesertaEl.innerText = nilai + "+";
});

// SOAL B = Tombol 'Dapatkan Tiket' Dinamis (Manipulasi DOM)
const btnTik = document.querySelector('.cta-button');

btnTik.addEventListener('click', function() {
    btnTik.innerText = 'Memproses...';
    btnTik.style.backgroundColor = '#94a3b8';

    setTimeout(function() {
        btnTik.innerText = 'Dapatkan Tiket';
        btnTik.style.backgroundColor = '#e94560';
    }, 2000)
});

// SOAL B2
const plhSpeaker = document.querySelectorAll('.speaker');

plhSpeaker.forEach(function(speaker) {
    speaker.addEventListener("click", function() {
        plhSpeaker.forEach(function(n) {
            n.classList.remove("active");
        });
        this.classList.add("active");
    });
});

// SOAL B3
const ktkNama = document.getElementById('nama-peserta');
const btnDaftarPsr = document.getElementById('btn-daftar');
const pesan = document.getElementById('pesan-daftar');

btnDaftarPsr.addEventListener("click", function() {
    const nama = ktkNama.value.trim();
    if (nama === "") {
        pesan.innerText = "Nama tidak boleh kosong!";
        pesan.style.color = "#ef4444";
    } else if (nama.length < 3) {
        pesan.innerText = "Nama minimal 3 karakter!";
        pesan.style.color = "#f97316";
    } else {
        pesan.innerText = `Halo, ${nama}! Kamu terdaftar di TechConf 2024.`;
        pesan.style.color = "#22c55e";
        ktkNama.value = "";
    }
});

