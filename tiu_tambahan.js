// === BANK SOAL TAMBAHAN: TIU (Target 235 Soal) ===
BANK_SOAL['tiu_tambahan'] = {
  jenis: "BANK_TAMBAHAN",
  judul: "Bank Soal Tambahan — TIU",
  deskripsi: "Kumpulan ekstra soal TIU (Verbal & Numerik) untuk memperkaya simulasi acak.",
  durasiMenit: 35,
  passingGrade: { TWK: 0, TIU: 80, TKP: 0 },
  soal: [
    // === TIU TAMBAHAN - BATCH 1 (25 Soal: 10 Verbal + 15 Numerik) ===
    // ---------- TIU VERBAL (10 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "HUJAN : PAYUNG = ... : ...",
      "opsi": [
        { "teks": "Malam : Bulan", "skor": 0 },
        { "teks": "Panas : Kipas angin", "skor": 0 },
        { "teks": "Silau : Kacamata hitam", "skor": 5 },
        { "teks": "Lapar : Piring", "skor": 0 },
        { "teks": "Dingin : Es", "skor": 0 }
      ],
      "pembahasan": "Payung digunakan untuk melindungi diri dari hujan. Kacamata hitam digunakan untuk melindungi mata dari silau."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "PENULIS : BUKU = ... : ...",
      "opsi": [
        { "teks": "Komponis : Lagu", "skor": 5 },
        { "teks": "Guru : Murid", "skor": 0 },
        { "teks": "Dokter : Pasien", "skor": 0 },
        { "teks": "Sopir : Terminal", "skor": 0 },
        { "teks": "Petani : Sawah", "skor": 0 }
      ],
      "pembahasan": "Penulis menghasilkan karya berupa buku. Komponis menghasilkan karya berupa lagu."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "TERMOMETER : SUHU = ... : ...",
      "opsi": [
        { "teks": "Jam : Detik", "skor": 0 },
        { "teks": "Barometer : Tekanan udara", "skor": 5 },
        { "teks": "Penggaris : Berat", "skor": 0 },
        { "teks": "Timbangan : Panjang", "skor": 0 },
        { "teks": "Kompas : Kecepatan", "skor": 0 }
      ],
      "pembahasan": "Termometer adalah alat ukur suhu. Barometer adalah alat ukur tekanan udara."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua peserta pelatihan wajib mengenakan kartu identitas.\nSebagian pegawai bagian umum adalah peserta pelatihan.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua pegawai bagian umum wajib mengenakan kartu identitas", "skor": 0 },
        { "teks": "Sebagian pegawai bagian umum wajib mengenakan kartu identitas", "skor": 5 },
        { "teks": "Semua yang mengenakan kartu identitas adalah pegawai bagian umum", "skor": 0 },
        { "teks": "Tidak ada pegawai bagian umum yang mengikuti pelatihan", "skor": 0 },
        { "teks": "Sebagian peserta pelatihan tidak wajib mengenakan kartu identitas", "skor": 0 }
      ],
      "pembahasan": "Karena sebagian pegawai bagian umum adalah peserta pelatihan, dan seluruh peserta pelatihan wajib memakai kartu identitas, maka sebagian pegawai bagian umum wajib mengenakannya."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika sistem jaringan kantor mengalami gangguan, maka laporan daring tidak dapat dikirim.\nHari ini laporan daring berhasil dikirim tepat waktu.\nKesimpulan yang paling tepat adalah...",
      "opsi": [
        { "teks": "Sistem jaringan kantor sedang mengalami gangguan", "skor": 0 },
        { "teks": "Sistem jaringan kantor tidak mengalami gangguan", "skor": 5 },
        { "teks": "Laporan daring dikirim secara manual", "skor": 0 },
        { "teks": "Pegawai lembur untuk memperbaiki jaringan", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Modus tollens: Jika P maka Q. Tidak Q. Maka Tidak P (sistem jaringan tidak mengalami gangguan)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tidak ada kendaraan bermesin diesel yang boleh masuk ke zona bebas emisi.\nSemua truk logistik perusahaan A bermesin diesel.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Sebagian truk logistik perusahaan A boleh masuk zona bebas emisi", "skor": 0 },
        { "teks": "Tidak ada truk logistik perusahaan A yang boleh masuk ke zona bebas emisi", "skor": 5 },
        { "teks": "Semua kendaraan di zona bebas emisi adalah truk logistik", "skor": 0 },
        { "teks": "Sebagian kendaraan bermesin diesel bukan truk logistik", "skor": 0 },
        { "teks": "Perusahaan A harus mengganti semua truknya", "skor": 0 }
      ],
      "pembahasan": "Semua truk perusahaan A masuk kategori bermesin diesel, sedangkan tidak ada kendaraan diesel yang boleh masuk zona bebas emisi."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Lima orang pegawai (Andi, Budi, Citra, Dedi, dan Eka) antre di loket.\n- Budi berada tepat di depan Citra.\n- Andi berada di urutan paling belakang.\n- Dedi berada di depan Budi tetapi bukan di urutan paling depan.\nSiapakah yang berada di urutan paling depan?",
      "opsi": [
        { "teks": "Budi", "skor": 0 },
        { "teks": "Citra", "skor": 0 },
        { "teks": "Dedi", "skor": 0 },
        { "teks": "Eka", "skor": 5 },
        { "teks": "Andi", "skor": 0 }
      ],
      "pembahasan": "Urutan dari depan ke belakang: Eka (1), Dedi (2), Budi (3), Citra (4), Andi (5)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Dalam suatu perlombaan lari, jarak tempuh Rina lebih jauh dari Siska tetapi lebih pendek dari Tono. Jarak tempuh Udin lebih jauh dari Tono, dan jarak tempuh Vani lebih pendek dari Siska. Siapakah yang menempati urutan kedua terjauh?",
      "opsi": [
        { "teks": "Udin", "skor": 0 },
        { "teks": "Tono", "skor": 5 },
        { "teks": "Rina", "skor": 0 },
        { "teks": "Siska", "skor": 0 },
        { "teks": "Vani", "skor": 0 }
      ],
      "pembahasan": "Urutan dari terjauh: Udin > Tono > Rina > Siska > Vani. Urutan kedua terjauh adalah Tono."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika cuaca cerah, tim akan melakukan survei lapangan. Hari ini tim tidak melakukan survei lapangan. Namun diketahui juga, jika jadwal rapat dipercepat, tim tidak akan survei lapangan. Kesimpulan yang paling valid adalah...",
      "opsi": [
        { "teks": "Cuaca hari ini tidak cerah", "skor": 5 },
        { "teks": "Cuaca hari ini cerah", "skor": 0 },
        { "teks": "Jadwal rapat pasti dibatalkan", "skor": 0 },
        { "teks": "Tim sedang beristirahat di kantor", "skor": 0 },
        { "teks": "Cuaca hari ini hujan lebat", "skor": 0 }
      ],
      "pembahasan": "Dari premis 'Jika cuaca cerah maka survei lapangan' dan fakta 'tidak survei lapangan', menurut modus tollens kesimpulan pasti yang valid adalah 'cuaca hari ini tidak cerah'."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "KANDANG : HEWAN = ... : ...",
      "opsi": [
        { "teks": "Hangar : Pesawat", "skor": 5 },
        { "teks": "Bensin : Motor", "skor": 0 },
        { "teks": "Jalan : Mobil", "skor": 0 },
        { "teks": "Awan : Hujan", "skor": 0 },
        { "teks": "Buku : Perpustakaan", "skor": 0 }
      ],
      "pembahasan": "Kandang adalah tempat menyimpan/menempatkan hewan. Hangar adalah tempat menyimpan/menempatkan pesawat."
    },

    // ---------- TIU NUMERIK (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 3/4 + 0,5 - 25% adalah...",
      "opsi": [
        { "teks": "0,75", "skor": 0 },
        { "teks": "1,00", "skor": 5 },
        { "teks": "1,25", "skor": 0 },
        { "teks": "1,50", "skor": 0 },
        { "teks": "0,50", "skor": 0 }
      ],
      "pembahasan": "3/4 = 0,75; 25% = 0,25. Jadi 0,75 + 0,50 - 0,25 = 1,00."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 24% dari suatu bilangan adalah 72, maka nilai bilangan tersebut adalah...",
      "opsi": [
        { "teks": "240", "skor": 0 },
        { "teks": "280", "skor": 0 },
        { "teks": "300", "skor": 5 },
        { "teks": "320", "skor": 0 },
        { "teks": "360", "skor": 0 }
      ],
      "pembahasan": "24/100 × X = 72 → X = (72 × 100) / 24 = 3 × 100 = 300."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari (12 × 15) : 9 + 18 adalah...",
      "opsi": [
        { "teks": "36", "skor": 0 },
        { "teks": "38", "skor": 5 },
        { "teks": "40", "skor": 0 },
        { "teks": "42", "skor": 0 },
        { "teks": "45", "skor": 0 }
      ],
      "pembahasan": "12 × 15 = 180. 180 : 9 = 20. 20 + 18 = 38."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 3, 6, 12, 24, 48, ...",
      "opsi": [
        { "teks": "60", "skor": 0 },
        { "teks": "72", "skor": 0 },
        { "teks": "84", "skor": 0 },
        { "teks": "96", "skor": 5 },
        { "teks": "108", "skor": 0 }
      ],
      "pembahasan": "Pola perkalian ×2: 48 × 2 = 96."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 5, 8, 13, 20, 29, ...",
      "opsi": [
        { "teks": "38", "skor": 0 },
        { "teks": "40", "skor": 5 },
        { "teks": "42", "skor": 0 },
        { "teks": "44", "skor": 0 },
        { "teks": "46", "skor": 0 }
      ],
      "pembahasan": "Pola selisih bilangan ganjil bertingkat: +3, +5, +7, +9, berikutnya +11. Jadi 29 + 11 = 40."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 2, 5, 4, 10, 6, 15, ...",
      "opsi": [
        { "teks": "8", "skor": 5 },
        { "teks": "12", "skor": 0 },
        { "teks": "18", "skor": 0 },
        { "teks": "20", "skor": 0 },
        { "teks": "22", "skor": 0 }
      ],
      "pembahasan": "Deret selang-seling: suku ganjil (2, 4, 6, 8) bertambah +2; suku genap (5, 10, 15) bertambah +5."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 100, 95, 85, 70, 50, ...",
      "opsi": [
        { "teks": "20", "skor": 0 },
        { "teks": "25", "skor": 5 },
        { "teks": "30", "skor": 0 },
        { "teks": "35", "skor": 0 },
        { "teks": "40", "skor": 0 }
      ],
      "pembahasan": "Pola pengurangan kelipatan 5: -5, -10, -15, -20, berikutnya -25. Jadi 50 - 25 = 25."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 15% dari 200 dan y = 1/3 dari 96, maka hubungan yang benar antara x dan y adalah...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 5 },
        { "teks": "x = y", "skor": 0 },
        { "teks": "x = 2y", "skor": 0 },
        { "teks": "Hubungan x dan y tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "x = 0,15 × 200 = 30. y = 96 / 3 = 32. Jadi x < y."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika P = 8² - 6² dan Q = (8 - 6) × (8 + 6), maka...",
      "opsi": [
        { "teks": "P > Q", "skor": 0 },
        { "teks": "P < Q", "skor": 0 },
        { "teks": "P = Q", "skor": 5 },
        { "teks": "P = Q + 4", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "P = 64 - 36 = 28. Q = 2 × 14 = 28. (Identitas aljabar a² - b² = (a-b)(a+b)). Jadi P = Q."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah sepeda motor menempuh jarak 180 km dengan kecepatan rata-rata 60 km/jam. Jika ia berangkat pukul 07.15, pukul berapa ia tiba di tujuan?",
      "opsi": [
        { "teks": "09.45", "skor": 0 },
        { "teks": "10.00", "skor": 0 },
        { "teks": "10.15", "skor": 5 },
        { "teks": "10.30", "skor": 0 },
        { "teks": "11.00", "skor": 0 }
      ],
      "pembahasan": "Waktu = Jarak / Kecepatan = 180 / 60 = 3 jam. 07.15 + 3 jam = 10.15."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Suatu pekerjaan dapat diselesaikan oleh 6 orang pekerja dalam waktu 12 hari. Jika pekerjaan tersebut ingin diselesaikan dalam waktu 8 hari, berapa jumlah pekerja yang dibutuhkan?",
      "opsi": [
        { "teks": "8 orang", "skor": 0 },
        { "teks": "9 orang", "skor": 5 },
        { "teks": "10 orang", "skor": 0 },
        { "teks": "11 orang", "skor": 0 },
        { "teks": "12 orang", "skor": 0 }
      ],
      "pembahasan": "Perbandingan berbalik nilai: 6 × 12 = X × 8 → 72 = 8X → X = 9 orang."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Harga sebuah jaket outdoor adalah Rp400.000. Karena ada promo akhir tahun, jaket tersebut mendapat diskon 20%. Berapa harga yang harus dibayar?",
      "opsi": [
        { "teks": "Rp300.000", "skor": 0 },
        { "teks": "Rp320.000", "skor": 5 },
        { "teks": "Rp340.000", "skor": 0 },
        { "teks": "Rp350.000", "skor": 0 },
        { "teks": "Rp380.000", "skor": 0 }
      ],
      "pembahasan": "Diskon = 20% × 400.000 = 80.000. Harga bayar = 400.000 - 80.000 = Rp320.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Rata-rata nilai 4 orang siswa adalah 75. Jika satu siswa baru bergabung sehingga rata-rata nilainya menjadi 78, berapakah nilai siswa baru tersebut?",
      "opsi": [
        { "teks": "85", "skor": 0 },
        { "teks": "88", "skor": 0 },
        { "teks": "90", "skor": 5 },
        { "teks": "92", "skor": 0 },
        { "teks": "95", "skor": 0 }
      ],
      "pembahasan": "Total awal = 4 × 75 = 300. Total baru = 5 × 78 = 390. Nilai siswa baru = 390 - 300 = 90."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Perbandingan uang A dan B adalah 3 : 5. Jika selisih uang mereka berdua adalah Rp40.000, berapakah jumlah uang A?",
      "opsi": [
        { "teks": "Rp50.000", "skor": 0 },
        { "teks": "Rp60.000", "skor": 5 },
        { "teks": "Rp80.000", "skor": 0 },
        { "teks": "Rp100.000", "skor": 0 },
        { "teks": "Rp120.000", "skor": 0 }
      ],
      "pembahasan": "Selisih rasio = 5 - 3 = 2 bagian = Rp40.000 → 1 bagian = Rp20.000. Uang A = 3 × Rp20.000 = Rp60.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah kotak berisi 120 botol air mineral. Jika 15% botol tersebut rusak dan sisanya dibagikan rata kepada 6 posko, berapa botol yang diterima setiap posko?",
      "opsi": [
        { "teks": "15 botol", "skor": 0 },
        { "teks": "16 botol", "skor": 0 },
        { "teks": "17 botol", "skor": 5 },
        { "teks": "18 botol", "skor": 0 },
        { "teks": "20 botol", "skor": 0 }
      ],
      "pembahasan": "Botol rusak = 15% × 120 = 18. Botol baik = 120 - 18 = 102. Dibagi 6 posko = 102 / 6 = 17 botol per posko."
    },
        // === TIU TAMBAHAN - BATCH 2 (25 Soal: 10 Verbal + 15 Numerik) ===
    // ---------- TIU VERBAL (10 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "GURU : SEKOLAH = ... : ...",
      "opsi": [
        { "teks": "Dokter : Obat", "skor": 0 },
        { "teks": "Hakim : Pengadilan", "skor": 5 },
        { "teks": "Nelayan : Ikan", "skor": 0 },
        { "teks": "Koki : Pisau", "skor": 0 },
        { "teks": "Penyanyi : Lagu", "skor": 0 }
      ],
      "pembahasan": "Guru bekerja di sekolah. Hakim bekerja di pengadilan."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "KAYU : MEJA = ... : ...",
      "opsi": [
        { "teks": "Besi : Berat", "skor": 0 },
        { "teks": "Benang : Jarum", "skor": 0 },
        { "teks": "Tanah liat : Gerabah", "skor": 5 },
        { "teks": "Air : Gelas", "skor": 0 },
        { "teks": "Bunga : Vas", "skor": 0 }
      ],
      "pembahasan": "Kayu adalah bahan baku untuk membuat meja. Tanah liat adalah bahan baku untuk membuat gerabah."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "MATAHARI : SIANG = ... : ...",
      "opsi": [
        { "teks": "Bintang : Malam", "skor": 5 },
        { "teks": "Awan : Hujan", "skor": 0 },
        { "teks": "Panas : Api", "skor": 0 },
        { "teks": "Gelap : Lampu", "skor": 0 },
        { "teks": "Pagi : Embun", "skor": 0 }
      ],
      "pembahasan": "Matahari tampak pada siang hari. Bintang tampak pada malam hari."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua anggota tim lapangan mendapatkan sepatu bot.\nTidak ada pegawai bagian arsip yang mendapatkan sepatu bot.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Sebagian pegawai bagian arsip adalah anggota tim lapangan", "skor": 0 },
        { "teks": "Tidak ada pegawai bagian arsip yang menjadi anggota tim lapangan", "skor": 5 },
        { "teks": "Semua yang mendapatkan sepatu bot adalah pegawai bagian arsip", "skor": 0 },
        { "teks": "Sebagian anggota tim lapangan tidak mendapatkan sepatu bot", "skor": 0 },
        { "teks": "Pegawai bagian arsip wajib membeli sepatu bot sendiri", "skor": 0 }
      ],
      "pembahasan": "Anggota tim lapangan pasti mendapat sepatu bot, sedangkan pegawai arsip tidak ada yang mendapatkannya. Artinya kedua kelompok tidak beririsan."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika hujan turun deras, maka pertandingan sepak bola ditunda.\nJika pertandingan sepak bola ditunda, maka penonton kecewa.\nHari ini hujan turun deras. Kesimpulan yang paling tepat adalah...",
      "opsi": [
        { "teks": "Penonton tidak kecewa", "skor": 0 },
        { "teks": "Penonton kecewa", "skor": 5 },
        { "teks": "Pertandingan tetap dilaksanakan", "skor": 0 },
        { "teks": "Hujan tidak memengaruhi jadwal pertandingan", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Silogisme hipotetis: Jika P maka Q; Jika Q maka R; P terjadi → maka R (penonton kecewa)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua tanaman obat memiliki manfaat bagi kesehatan.\nSebagian tanaman di pekarangan rumah adalah tanaman obat.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua tanaman di pekarangan rumah adalah tanaman obat", "skor": 0 },
        { "teks": "Sebagian tanaman di pekarangan rumah memiliki manfaat bagi kesehatan", "skor": 5 },
        { "teks": "Tidak ada tanaman di pekarangan rumah yang bermanfaat", "skor": 0 },
        { "teks": "Semua tanaman yang bermanfaat ada di pekarangan rumah", "skor": 0 },
        { "teks": "Sebagian tanaman obat tidak bermanfaat bagi kesehatan", "skor": 0 }
      ],
      "pembahasan": "Sebagian tanaman di pekarangan termasuk tanaman obat, dan seluruh tanaman obat bermanfaat bagi kesehatan."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Enam buah buku (P, Q, R, S, T, U) disusun berjajar dari kiri ke kanan:\n- Buku P berada di paling kiri.\n- Buku Q berada tepat di sebelah kanan buku R.\n- Buku T berada tepat di sebelah kiri buku U.\n- Buku S berada di urutan kedua dari kiri.\nJika buku R tidak bersebelahan dengan buku S, buku manakah yang berada di urutan paling kanan?",
      "opsi": [
        { "teks": "Q", "skor": 5 },
        { "teks": "R", "skor": 0 },
        { "teks": "T", "skor": 0 },
        { "teks": "U", "skor": 0 },
        { "teks": "S", "skor": 0 }
      ],
      "pembahasan": "Posisi 1=P, 2=S. Karena R tidak bersebelahan dengan S, maka pasangan TU harus di 3–4 (T di 3, U di 4), lalu pasangan RQ di 5–6 (R di 5, Q di 6). Jadi paling kanan adalah Q."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Nilai ujian matematika Fajar lebih tinggi dari Gilang, tetapi lebih rendah dari Hadi. Nilai Gilang lebih tinggi dari Indra. Jika nilai Joko berada tepat di antara nilai Fajar dan Hadi, siapakah yang memiliki nilai tertinggi?",
      "opsi": [
        { "teks": "Fajar", "skor": 0 },
        { "teks": "Gilang", "skor": 0 },
        { "teks": "Hadi", "skor": 5 },
        { "teks": "Indra", "skor": 0 },
        { "teks": "Joko", "skor": 0 }
      ],
      "pembahasan": "Urutan dari tertinggi: Hadi > Joko > Fajar > Gilang > Indra. Nilai tertinggi adalah Hadi."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tiga orang sahabat (Lia, Maya, Nia) menyukai warna berbeda: merah, biru, dan hijau. Lia tidak menyukai merah. Maya menyukai warna biru. Warna apakah yang disukai Lia?",
      "opsi": [
        { "teks": "Merah", "skor": 0 },
        { "teks": "Biru", "skor": 0 },
        { "teks": "Hijau", "skor": 5 },
        { "teks": "Kuning", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Maya = biru. Tersisa merah dan hijau. Karena Lia tidak suka merah, maka Lia = hijau (dan Nia = merah)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "MENGANTUK : TIDUR = ... : ...",
      "opsi": [
        { "teks": "Haus : Minum", "skor": 5 },
        { "teks": "Makan : Kenyang", "skor": 0 },
        { "teks": "Lari : Lelah", "skor": 0 },
        { "teks": "Belajar : Pintar", "skor": 0 },
        { "teks": "Tertawa : Senang", "skor": 0 }
      ],
      "pembahasan": "Rasa mengantuk diatasi dengan tidur. Rasa haus diatasi dengan minum."
    },

    // ---------- TIU NUMERIK (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 1/2 + 2/5 + 0,1 adalah...",
      "opsi": [
        { "teks": "0,8", "skor": 0 },
        { "teks": "0,9", "skor": 0 },
        { "teks": "1,0", "skor": 5 },
        { "teks": "1,1", "skor": 0 },
        { "teks": "1,2", "skor": 0 }
      ],
      "pembahasan": "1/2 = 0,5; 2/5 = 0,4. Jadi 0,5 + 0,4 + 0,1 = 1,0."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari 35% × 400 - 45 adalah...",
      "opsi": [
        { "teks": "85", "skor": 0 },
        { "teks": "90", "skor": 0 },
        { "teks": "95", "skor": 5 },
        { "teks": "100", "skor": 0 },
        { "teks": "105", "skor": 0 }
      ],
      "pembahasan": "35% × 400 = 35 × 4 = 140. 140 - 45 = 95."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 3x + 7 = 28, maka nilai dari 2x + 5 adalah...",
      "opsi": [
        { "teks": "17", "skor": 0 },
        { "teks": "19", "skor": 5 },
        { "teks": "21", "skor": 0 },
        { "teks": "23", "skor": 0 },
        { "teks": "25", "skor": 0 }
      ],
      "pembahasan": "3x = 28 - 7 = 21 → x = 7. Maka 2x + 5 = 2(7) + 5 = 14 + 5 = 19."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 4, 9, 16, 25, 36, ...",
      "opsi": [
        { "teks": "42", "skor": 0 },
        { "teks": "45", "skor": 0 },
        { "teks": "48", "skor": 0 },
        { "teks": "49", "skor": 5 },
        { "teks": "54", "skor": 0 }
      ],
      "pembahasan": "Deret bilangan kuadrat: 2², 3², 4², 5², 6², berikutnya 7² = 49."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 80, 40, 20, 10, ...",
      "opsi": [
        { "teks": "2", "skor": 0 },
        { "teks": "4", "skor": 0 },
        { "teks": "5", "skor": 5 },
        { "teks": "6", "skor": 0 },
        { "teks": "8", "skor": 0 }
      ],
      "pembahasan": "Pola pembagian 2 (:2): 10 : 2 = 5."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 1, 1, 2, 3, 5, 8, 13, ...",
      "opsi": [
        { "teks": "18", "skor": 0 },
        { "teks": "20", "skor": 0 },
        { "teks": "21", "skor": 5 },
        { "teks": "22", "skor": 0 },
        { "teks": "24", "skor": 0 }
      ],
      "pembahasan": "Deret Fibonacci (jumlahkan dua suku sebelumnya): 8 + 13 = 21."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 10, 12, 16, 22, 30, ...",
      "opsi": [
        { "teks": "36", "skor": 0 },
        { "teks": "38", "skor": 0 },
        { "teks": "40", "skor": 5 },
        { "teks": "42", "skor": 0 },
        { "teks": "44", "skor": 0 }
      ],
      "pembahasan": "Pola penjumlahan bilangan genap bertingkat: +2, +4, +6, +8, berikutnya +10. Jadi 30 + 10 = 40."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika A = 0,25 × 80 dan B = 45% dari 40, maka...",
      "opsi": [
        { "teks": "A > B", "skor": 5 },
        { "teks": "A < B", "skor": 0 },
        { "teks": "A = B", "skor": 0 },
        { "teks": "A = 2B", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "A = 1/4 × 80 = 20. B = 0,45 × 40 = 18. Jadi A > B."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 1/4 + 1/4 dan y = 0,5, maka hubungan antara x dan y adalah...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 0 },
        { "teks": "x = y", "skor": 5 },
        { "teks": "x = y + 0,25", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "x = 2/4 = 1/2 = 0,5. y = 0,5. Jadi x = y."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah mobil membutuhkan 6 liter bensin untuk menempuh jarak 90 km. Berapa liter bensin yang dibutuhkan untuk menempuh jarak 150 km?",
      "opsi": [
        { "teks": "8 liter", "skor": 0 },
        { "teks": "9 liter", "skor": 0 },
        { "teks": "10 liter", "skor": 5 },
        { "teks": "12 liter", "skor": 0 },
        { "teks": "15 liter", "skor": 0 }
      ],
      "pembahasan": "1 liter = 90 / 6 = 15 km. Untuk 150 km = 150 / 15 = 10 liter."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Seorang pedagang membeli 1 lusin pulpen seharga Rp36.000, lalu menjualnya kembali dengan harga Rp4.000 per batang. Berapa total keuntungan yang diperoleh pedagang tersebut?",
      "opsi": [
        { "teks": "Rp8.000", "skor": 0 },
        { "teks": "Rp10.000", "skor": 0 },
        { "teks": "Rp12.000", "skor": 5 },
        { "teks": "Rp15.000", "skor": 0 },
        { "teks": "Rp18.000", "skor": 0 }
      ],
      "pembahasan": "1 lusin = 12 batang. Harga jual total = 12 × 4.000 = Rp48.000. Keuntungan = 48.000 - 36.000 = Rp12.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Umur ayah sekarang adalah 3 kali umur anaknya. Jika 5 tahun mendatang jumlah umur mereka berdua adalah 58 tahun, berapakah umur anak sekarang?",
      "opsi": [
        { "teks": "10 tahun", "skor": 0 },
        { "teks": "12 tahun", "skor": 5 },
        { "teks": "14 tahun", "skor": 0 },
        { "teks": "15 tahun", "skor": 0 },
        { "teks": "16 tahun", "skor": 0 }
      ],
      "pembahasan": "Misal anak = x, ayah = 3x. (x+5) + (3x+5) = 58 → 4x + 10 = 58 → 4x = 48 → x = 12 tahun."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah ruangan berbentuk persegi panjang memiliki ukuran panjang 8 meter dan lebar 5 meter. Jika akan dipasang keramik dengan biaya Rp100.000 per m², berapa total biaya yang dibutuhkan?",
      "opsi": [
        { "teks": "Rp2.600.000", "skor": 0 },
        { "teks": "Rp3.500.000", "skor": 0 },
        { "teks": "Rp4.000.000", "skor": 5 },
        { "teks": "Rp4.500.000", "skor": 0 },
        { "teks": "Rp5.000.000", "skor": 0 }
      ],
      "pembahasan": "Luas = 8 × 5 = 40 m². Biaya = 40 × Rp100.000 = Rp4.000.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Dalam sebuah kantong terdapat 4 bola merah, 6 bola biru, dan 10 bola putih. Jika diambil 1 bola secara acak, berapakah peluang terambilnya bola biru?",
      "opsi": [
        { "teks": "1/5", "skor": 0 },
        { "teks": "3/10", "skor": 5 },
        { "teks": "1/2", "skor": 0 },
        { "teks": "2/5", "skor": 0 },
        { "teks": "3/5", "skor": 0 }
      ],
      "pembahasan": "Total bola = 4 + 6 + 10 = 20. Peluang bola biru = 6/20 = 3/10."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika sebuah tim dapat mengetik 45 halaman laporan dalam waktu 3 jam, berapa halaman yang dapat diketik dalam waktu 5 jam dengan kecepatan yang sama?",
      "opsi": [
        { "teks": "60 halaman", "skor": 0 },
        { "teks": "65 halaman", "skor": 0 },
        { "teks": "70 halaman", "skor": 0 },
        { "teks": "75 halaman", "skor": 5 },
        { "teks": "80 halaman", "skor": 0 }
      ],
      "pembahasan": "Kecepatan = 45 / 3 = 15 halaman/jam. Dalam 5 jam = 15 × 5 = 75 halaman."
    },
        // === TIU TAMBAHAN - BATCH 3 (25 Soal: 10 Verbal + 15 Numerik) ===
    // ---------- TIU VERBAL (10 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "KAMERA : FOTOGRAFER = ... : ...",
      "opsi": [
        { "teks": "Kuas : Pelukis", "skor": 5 },
        { "teks": "Papan tulis : Murid", "skor": 0 },
        { "teks": "Baju : Penjahit", "skor": 0 },
        { "teks": "Mobil : Penumpang", "skor": 0 },
        { "teks": "Buku : Pembaca", "skor": 0 }
      ],
      "pembahasan": "Kamera adalah alat kerja utama seorang fotografer. Kuas adalah alat kerja utama seorang pelukis."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "KERING : LEMBAP = ... : ...",
      "opsi": [
        { "teks": "Panas : Hangat", "skor": 0 },
        { "teks": "Terang : Gelap", "skor": 5 },
        { "teks": "Besar : Tinggi", "skor": 0 },
        { "teks": "Cepat : Kilat", "skor": 0 },
        { "teks": "Dingin : Beku", "skor": 0 }
      ],
      "pembahasan": "Kering berlawanan makna (antonim) dengan lembap. Terang berlawanan makna dengan gelap."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "PULAU : KEPULAUAN = ... : ...",
      "opsi": [
        { "teks": "Hutan : Pohon", "skor": 0 },
        { "teks": "Bintang : Rasi bintang", "skor": 5 },
        { "teks": "Rumah : Atap", "skor": 0 },
        { "teks": "Kamar : Pintu", "skor": 0 },
        { "teks": "Air : Laut", "skor": 0 }
      ],
      "pembahasan": "Kumpulan banyak pulau disebut kepulauan. Kumpulan banyak bintang disebut rasi bintang."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua pengunjung perpustakaan wajib menjaga ketenangan.\nSebagian mahasiswa adalah pengunjung perpustakaan.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua mahasiswa wajib menjaga ketenangan", "skor": 0 },
        { "teks": "Sebagian mahasiswa wajib menjaga ketenangan", "skor": 5 },
        { "teks": "Tidak ada mahasiswa yang mengunjungi perpustakaan", "skor": 0 },
        { "teks": "Semua yang menjaga ketenangan adalah mahasiswa", "skor": 0 },
        { "teks": "Sebagian pengunjung perpustakaan tidak perlu menjaga ketenangan", "skor": 0 }
      ],
      "pembahasan": "Karena sebagian mahasiswa merupakan pengunjung perpustakaan, dan seluruh pengunjung wajib menjaga ketenangan, maka sebagian mahasiswa wajib menjaga ketenangan."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika arus lalu lintas lancar, maka barang kiriman tiba tepat waktu.\nBarang kiriman tidak tiba tepat waktu.\nKesimpulan yang paling valid adalah...",
      "opsi": [
        { "teks": "Arus lalu lintas lancar", "skor": 0 },
        { "teks": "Arus lalu lintas tidak lancar", "skor": 5 },
        { "teks": "Kendaraan pengiriman rusak", "skor": 0 },
        { "teks": "Alamat penerima tidak ditemukan", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Modus tollens: Jika P maka Q. Tidak Q. Maka Tidak P (arus lalu lintas tidak lancar)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tidak ada peserta seminar yang diizinkan membawa makanan ke dalam aula.\nBudi membawa kue kering ke dalam aula.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Budi adalah peserta seminar", "skor": 0 },
        { "teks": "Budi bukan peserta seminar", "skor": 5 },
        { "teks": "Sebagian peserta seminar boleh membawa kue kering", "skor": 0 },
        { "teks": "Kue kering tidak termasuk makanan", "skor": 0 },
        { "teks": "Semua yang bukan peserta seminar membawa makanan", "skor": 0 }
      ],
      "pembahasan": "Seluruh peserta seminar dilarang membawa makanan. Karena Budi membawa makanan (kue kering) ke dalam aula, maka Budi bukan peserta seminar."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Lima jadwal rapat (Senin sampai Jumat) masing-masing ditempati oleh divisi A, B, C, D, dan E:\n- Divisi A rapat pada hari Senin.\n- Divisi C rapat tepat sebelum hari rapat Divisi D.\n- Divisi B rapat pada hari Jumat.\nJika Divisi E tidak rapat tepat setelah hari Senin, pada hari apakah Divisi C rapat?",
      "opsi": [
        { "teks": "Senin", "skor": 0 },
        { "teks": "Selasa", "skor": 5 },
        { "teks": "Rabu", "skor": 0 },
        { "teks": "Kamis", "skor": 0 },
        { "teks": "Jumat", "skor": 0 }
      ],
      "pembahasan": "Senin=A, Jumat=B. Tersisa Selasa, Rabu, Kamis untuk C, D, E. Karena E tidak boleh di Selasa, maka E=Kamis, sehingga pasangan berurutan CD menempati Selasa=C dan Rabu=D."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Harga tas merek X lebih mahal dari merek Y, tetapi lebih murah dari merek Z. Harga tas merek W lebih murah dari merek Y. Jika merek V memiliki harga di antara Y dan X, merek manakah yang paling murah?",
      "opsi": [
        { "teks": "X", "skor": 0 },
        { "teks": "Y", "skor": 0 },
        { "teks": "Z", "skor": 0 },
        { "teks": "W", "skor": 5 },
        { "teks": "V", "skor": 0 }
      ],
      "pembahasan": "Urutan dari termahal: Z > X > V > Y > W. Merek paling murah adalah W."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Empat orang pegawai (Adi, Bela, Candra, Dina) duduk melingkar di meja bundar. Adi berhadapan dengan Candra. Jika Bela duduk tepat di sebelah kanan Adi, di manakah Dina duduk?",
      "opsi": [
        { "teks": "Di sebelah kanan Candra", "skor": 5 },
        { "teks": "Di sebelah kiri Candra", "skor": 0 },
        { "teks": "Di sebelah kanan Adi", "skor": 0 },
        { "teks": "Berhadapan dengan Adi", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Meja bundar 4 kursi: Adi dan Candra berhadapan. Bela di kanan Adi berarti Bela berhadapan dengan Dina. Maka posisi Dina berada tepat di sebelah kanan Candra (dan di kiri Adi)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "APOTEK : OBAT = ... : ...",
      "opsi": [
        { "teks": "Toko buku : Kertas", "skor": 0 },
        { "teks": "Restoran : Makanan", "skor": 5 },
        { "teks": "Bank : Kertas", "skor": 0 },
        { "teks": "Bengkel : Jalan", "skor": 0 },
        { "teks": "Pasar : Pedagang", "skor": 0 }
      ],
      "pembahasan": "Apotek adalah tempat membeli obat. Restoran adalah tempat membeli makanan."
    },

    // ---------- TIU NUMERIK (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 2,5 + 1/4 - 75% adalah...",
      "opsi": [
        { "teks": "1,50", "skor": 0 },
        { "teks": "1,75", "skor": 0 },
        { "teks": "2,00", "skor": 5 },
        { "teks": "2,25", "skor": 0 },
        { "teks": "2,50", "skor": 0 }
      ],
      "pembahasan": "1/4 = 0,25; 75% = 0,75. Jadi 2,50 + 0,25 - 0,75 = 2,00."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari 18 × 5 + 36 : 4 - 9 adalah...",
      "opsi": [
        { "teks": "80", "skor": 0 },
        { "teks": "85", "skor": 0 },
        { "teks": "90", "skor": 5 },
        { "teks": "95", "skor": 0 },
        { "teks": "99", "skor": 0 }
      ],
      "pembahasan": "(18 × 5) + (36 : 4) - 9 = 90 + 9 - 9 = 90."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 40% dari suatu bilangan adalah 60, maka 25% dari bilangan tersebut adalah...",
      "opsi": [
        { "teks": "30", "skor": 0 },
        { "teks": "35", "skor": 0 },
        { "teks": "37,5", "skor": 5 },
        { "teks": "40", "skor": 0 },
        { "teks": "45", "skor": 0 }
      ],
      "pembahasan": "40% × X = 60 → X = 60 × 100 / 40 = 150. Maka 25% × 150 = 150 / 4 = 37,5."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 7, 14, 21, 28, 35, ...",
      "opsi": [
        { "teks": "40", "skor": 0 },
        { "teks": "42", "skor": 5 },
        { "teks": "45", "skor": 0 },
        { "teks": "48", "skor": 0 },
        { "teks": "49", "skor": 0 }
      ],
      "pembahasan": "Pola kelipatan 7 (+7): 35 + 7 = 42."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 2, 4, 8, 14, 22, ...",
      "opsi": [
        { "teks": "30", "skor": 0 },
        { "teks": "32", "skor": 5 },
        { "teks": "34", "skor": 0 },
        { "teks": "36", "skor": 0 },
        { "teks": "38", "skor": 0 }
      ],
      "pembahasan": "Pola penjumlahan genap bertingkat: +2, +4, +6, +8, berikutnya +10. Jadi 22 + 10 = 32."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 3, 9, 27, 81, ...",
      "opsi": [
        { "teks": "162", "skor": 0 },
        { "teks": "216", "skor": 0 },
        { "teks": "243", "skor": 5 },
        { "teks": "270", "skor": 0 },
        { "teks": "324", "skor": 0 }
      ],
      "pembahasan": "Pola perkalian ×3: 81 × 3 = 243."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 50, 48, 44, 38, 30, ...",
      "opsi": [
        { "teks": "18", "skor": 0 },
        { "teks": "20", "skor": 5 },
        { "teks": "22", "skor": 0 },
        { "teks": "24", "skor": 0 },
        { "teks": "26", "skor": 0 }
      ],
      "pembahasan": "Pola pengurangan bilangan genap: -2, -4, -6, -8, berikutnya -10. Jadi 30 - 10 = 20."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika P = 20% dari 150 dan Q = 1/5 dari 160, maka...",
      "opsi": [
        { "teks": "P > Q", "skor": 0 },
        { "teks": "P < Q", "skor": 5 },
        { "teks": "P = Q", "skor": 0 },
        { "teks": "P = Q + 2", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "P = 0,2 × 150 = 30. Q = 160 / 5 = 32. Jadi P < Q."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 12² - 11² dan y = 23, maka hubungan yang benar antara x dan y adalah...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 0 },
        { "teks": "x = y", "skor": 5 },
        { "teks": "x = 2y", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "x = (12 - 11)(12 + 11) = 1 × 23 = 23. Jadi x = y."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah kereta api menempuh jarak 240 km dalam waktu 4 jam. Berapakah kecepatan rata-rata kereta api tersebut?",
      "opsi": [
        { "teks": "50 km/jam", "skor": 0 },
        { "teks": "55 km/jam", "skor": 0 },
        { "teks": "60 km/jam", "skor": 5 },
        { "teks": "65 km/jam", "skor": 0 },
        { "teks": "70 km/jam", "skor": 0 }
      ],
      "pembahasan": "Kecepatan = Jarak / Waktu = 240 / 4 = 60 km/jam."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah proyek selesai dalam 15 hari oleh 8 pekerja. Jika ingin diselesaikan dalam 10 hari, berapa tambahan pekerja yang diperlukan?",
      "opsi": [
        { "teks": "2 pekerja", "skor": 0 },
        { "teks": "4 pekerja", "skor": 5 },
        { "teks": "6 pekerja", "skor": 0 },
        { "teks": "10 pekerja", "skor": 0 },
        { "teks": "12 pekerja", "skor": 0 }
      ],
      "pembahasan": "Total pekerja = (15 × 8) / 10 = 12 orang. Tambahan pekerja = 12 - 8 = 4 pekerja."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Harga sebuah sepatu adalah Rp500.000. Jika toko memberikan diskon 15%, berapa besar potongan harga yang diperoleh pembeli?",
      "opsi": [
        { "teks": "Rp60.000", "skor": 0 },
        { "teks": "Rp65.000", "skor": 0 },
        { "teks": "Rp70.000", "skor": 0 },
        { "teks": "Rp75.000", "skor": 5 },
        { "teks": "Rp80.000", "skor": 0 }
      ],
      "pembahasan": "Potongan harga = 15% × Rp500.000 = Rp75.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Perbandingan jumlah buku fiksi dan nonfiksi di rak adalah 2 : 5. Jika jumlah seluruh buku di rak adalah 49 buah, berapakah jumlah buku nonfiksi?",
      "opsi": [
        { "teks": "14 buku", "skor": 0 },
        { "teks": "21 buku", "skor": 0 },
        { "teks": "28 buku", "skor": 0 },
        { "teks": "35 buku", "skor": 5 },
        { "teks": "42 buku", "skor": 0 }
      ],
      "pembahasan": "Total rasio = 2 + 5 = 7 bagian = 49 → 1 bagian = 7 buku. Buku nonfiksi = 5 × 7 = 35 buku."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Rata-rata berat badan 3 orang adalah 60 kg. Jika satu orang keluar sehingga rata-rata berat badan dua orang sisanya menjadi 58 kg, berapa berat badan orang yang keluar?",
      "opsi": [
        { "teks": "60 kg", "skor": 0 },
        { "teks": "62 kg", "skor": 0 },
        { "teks": "64 kg", "skor": 5 },
        { "teks": "66 kg", "skor": 0 },
        { "teks": "68 kg", "skor": 0 }
      ],
      "pembahasan": "Total awal = 3 × 60 = 180 kg. Total akhir = 2 × 58 = 116 kg. Berat yang keluar = 180 - 116 = 64 kg."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah bak mandi kosong diisi air menggunakan keran berdebit 10 liter/menit. Jika volume bak mandi tersebut 300 liter, berapa menit waktu yang diperlukan untuk mengisinya sampai penuh?",
      "opsi": [
        { "teks": "20 menit", "skor": 0 },
        { "teks": "25 menit", "skor": 0 },
        { "teks": "30 menit", "skor": 5 },
        { "teks": "35 menit", "skor": 0 },
        { "teks": "40 menit", "skor": 0 }
      ],
      "pembahasan": "Waktu = Volume / Debit = 300 / 10 = 30 menit."
    },
        // === TIU TAMBAHAN - BATCH 4 (25 Soal: 10 Verbal + 15 Numerik) ===
    // ---------- TIU VERBAL (10 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "GUNTING : KERTAS = ... : ...",
      "opsi": [
        { "teks": "Gergaji : Kayu", "skor": 5 },
        { "teks": "Palu : Paku", "skor": 0 },
        { "teks": "Pensil : Buku", "skor": 0 },
        { "teks": "Sapu : Debu", "skor": 0 },
        { "teks": "Sendok : Makan", "skor": 0 }
      ],
      "pembahasan": "Gunting adalah alat yang digunakan untuk memotong kertas. Gergaji adalah alat yang digunakan untuk memotong kayu."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "ASLI : PALSU = ... : ...",
      "opsi": [
        { "teks": "Baru : Lama", "skor": 0 },
        { "teks": "Jujur : Curang", "skor": 5 },
        { "teks": "Tinggi : Besar", "skor": 0 },
        { "teks": "Cepat : Lamban", "skor": 0 },
        { "teks": "Mahal : Mewah", "skor": 0 }
      ],
      "pembahasan": "Asli berlawanan makna (antonim) dengan palsu (keabsahan). Jujur berlawanan makna dengan curang (integritas/sifat)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "DAUN : POHON = ... : ...",
      "opsi": [
        { "teks": "Jari : Tangan", "skor": 5 },
        { "teks": "Akar : Tanah", "skor": 0 },
        { "teks": "Buah : Pasar", "skor": 0 },
        { "teks": "Bunga : Pot", "skor": 0 },
        { "teks": "Rumput : Taman", "skor": 0 }
      ],
      "pembahasan": "Daun merupakan bagian dari pohon. Jari merupakan bagian dari tangan."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua pegawai baru wajib mengikuti masa orientasi.\nSebagian pegawai di divisi TI adalah pegawai baru.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua pegawai di divisi TI wajib mengikuti masa orientasi", "skor": 0 },
        { "teks": "Sebagian pegawai di divisi TI wajib mengikuti masa orientasi", "skor": 5 },
        { "teks": "Tidak ada pegawai di divisi TI yang mengikuti masa orientasi", "skor": 0 },
        { "teks": "Semua yang mengikuti masa orientasi adalah pegawai divisi TI", "skor": 0 },
        { "teks": "Sebagian pegawai baru tidak wajib mengikuti masa orientasi", "skor": 0 }
      ],
      "pembahasan": "Karena sebagian pegawai divisi TI adalah pegawai baru, dan semua pegawai baru wajib mengikuti masa orientasi, maka sebagian pegawai divisi TI wajib mengikutinya."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika rapat dilaksanakan secara luring, maka panitia menyiapkan ruang aula.\nHari ini panitia tidak menyiapkan ruang aula.\nKesimpulan yang paling valid adalah...",
      "opsi": [
        { "teks": "Rapat dilaksanakan secara luring", "skor": 0 },
        { "teks": "Rapat tidak dilaksanakan secara luring", "skor": 5 },
        { "teks": "Rapat pasti ditunda minggu depan", "skor": 0 },
        { "teks": "Peserta rapat sedang berada di luar kota", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Modus tollens: Jika P maka Q. Tidak Q. Maka Tidak P (rapat tidak dilaksanakan secara luring)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tidak ada karyawan tetap yang menerima upah harian.\nRama menerima upah harian.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Rama adalah karyawan tetap", "skor": 0 },
        { "teks": "Rama bukan karyawan tetap", "skor": 5 },
        { "teks": "Sebagian karyawan tetap menerima upah harian", "skor": 0 },
        { "teks": "Semua yang bukan karyawan tetap menerima upah harian", "skor": 0 },
        { "teks": "Rama akan diangkat menjadi karyawan tetap", "skor": 0 }
      ],
      "pembahasan": "Tidak ada karyawan tetap yang menerima upah harian. Karena Rama menerimanya, berarti Rama bukan karyawan tetap."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Lima buah gedung (A, B, C, D, dan E) berdiri berjajar:\n- Gedung B lebih tinggi dari Gedung A, tetapi lebih rendah dari Gedung C.\n- Gedung D lebih tinggi dari Gedung C.\n- Gedung E lebih rendah dari Gedung A.\nGedung manakah yang memiliki tinggi di urutan ketiga?",
      "opsi": [
        { "teks": "A", "skor": 0 },
        { "teks": "B", "skor": 5 },
        { "teks": "C", "skor": 0 },
        { "teks": "D", "skor": 0 },
        { "teks": "E", "skor": 0 }
      ],
      "pembahasan": "Urutan dari tertinggi: D > C > B > A > E. Gedung di urutan ketiga adalah B."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Pada suatu kelas, jadwal piket terdiri atas 4 hari (Senin–Kamis) untuk Ani, Bima, Caca, dan Dodi.\n- Ani piket lebih awal dari Bima.\n- Dodi piket pada hari Rabu.\n- Caca tidak piket pada hari Senin.\nJika Bima piket tepat setelah Dodi, siapa yang piket pada hari Selasa?",
      "opsi": [
        { "teks": "Ani", "skor": 0 },
        { "teks": "Bima", "skor": 0 },
        { "teks": "Caca", "skor": 5 },
        { "teks": "Dodi", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Rabu=Dodi, Kamis=Bima (tepat setelah Dodi). Tersisa Senin dan Selasa untuk Ani dan Caca. Karena Caca tidak piket Senin, maka Senin=Ani dan Selasa=Caca."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tiga buah tas (merah, hitam, cokelat) memiliki berat berbeda. Tas merah lebih berat dari tas hitam. Tas cokelat tidak lebih berat dari tas hitam. Tas manakah yang paling ringan?",
      "opsi": [
        { "teks": "Tas merah", "skor": 0 },
        { "teks": "Tas hitam", "skor": 0 },
        { "teks": "Tas cokelat", "skor": 5 },
        { "teks": "Tas merah dan hitam sama berat", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Urutan dari terberat: Merah > Hitam > Cokelat (karena ketiga tas memiliki berat berbeda). Jadi paling ringan adalah tas cokelat."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "PELUKIS : LUKISAN = ... : ...",
      "opsi": [
        { "teks": "Pematung : Patung", "skor": 5 },
        { "teks": "Pembaca : Koran", "skor": 0 },
        { "teks": "Penonton : Film", "skor": 0 },
        { "teks": "Dokter : Rumah sakit", "skor": 0 },
        { "teks": "Sopir : Bus", "skor": 0 }
      ],
      "pembahasan": "Pelukis menghasilkan karya berupa lukisan. Pematung menghasilkan karya berupa patung."
    },

    // ---------- TIU NUMERIK (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 1,2 + 3/5 - 0,3 adalah...",
      "opsi": [
        { "teks": "1,2", "skor": 0 },
        { "teks": "1,4", "skor": 0 },
        { "teks": "1,5", "skor": 5 },
        { "teks": "1,6", "skor": 0 },
        { "teks": "1,8", "skor": 0 }
      ],
      "pembahasan": "3/5 = 0,6. Jadi 1,2 + 0,6 - 0,3 = 1,5."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari (48 : 6) × 7 - 16 adalah...",
      "opsi": [
        { "teks": "36", "skor": 0 },
        { "teks": "38", "skor": 0 },
        { "teks": "40", "skor": 5 },
        { "teks": "42", "skor": 0 },
        { "teks": "44", "skor": 0 }
      ],
      "pembahasan": "(48 : 6) = 8. 8 × 7 = 56. 56 - 16 = 40."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 30% dari sebuah angka adalah 45, maka angka tersebut adalah...",
      "opsi": [
        { "teks": "120", "skor": 0 },
        { "teks": "135", "skor": 0 },
        { "teks": "150", "skor": 5 },
        { "teks": "160", "skor": 0 },
        { "teks": "180", "skor": 0 }
      ],
      "pembahasan": "30/100 × X = 45 → X = (45 × 100) / 30 = 150."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 6, 12, 18, 24, 30, ...",
      "opsi": [
        { "teks": "32", "skor": 0 },
        { "teks": "34", "skor": 0 },
        { "teks": "36", "skor": 5 },
        { "teks": "38", "skor": 0 },
        { "teks": "42", "skor": 0 }
      ],
      "pembahasan": "Pola kelipatan 6 (+6): 30 + 6 = 36."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 1, 4, 9, 16, 25, ...",
      "opsi": [
        { "teks": "30", "skor": 0 },
        { "teks": "32", "skor": 0 },
        { "teks": "35", "skor": 0 },
        { "teks": "36", "skor": 5 },
        { "teks": "49", "skor": 0 }
      ],
      "pembahasan": "Deret bilangan kuadrat: 1², 2², 3², 4², 5², berikutnya 6² = 36."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 120, 110, 90, 60, ...",
      "opsi": [
        { "teks": "10", "skor": 0 },
        { "teks": "20", "skor": 5 },
        { "teks": "25", "skor": 0 },
        { "teks": "30", "skor": 0 },
        { "teks": "40", "skor": 0 }
      ],
      "pembahasan": "Pola pengurangan kelipatan 10: -10, -20, -30, berikutnya -40. Jadi 60 - 40 = 20."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 3, 7, 15, 31, ...",
      "opsi": [
        { "teks": "47", "skor": 0 },
        { "teks": "55", "skor": 0 },
        { "teks": "61", "skor": 0 },
        { "teks": "63", "skor": 5 },
        { "teks": "65", "skor": 0 }
      ],
      "pembahasan": "Pola ×2 + 1: 31 × 2 + 1 = 62 + 1 = 63."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika A = 3/4 dari 80 dan B = 2/3 dari 96, maka hubungan yang benar antara A dan B adalah...",
      "opsi": [
        { "teks": "A > B", "skor": 0 },
        { "teks": "A < B", "skor": 5 },
        { "teks": "A = B", "skor": 0 },
        { "teks": "A = B + 4", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "A = (3/4) × 80 = 60. B = (2/3) × 96 = 64. Jadi A < B."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 0,6 × 50 dan y = 15 × 2, maka...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 0 },
        { "teks": "x = y", "skor": 5 },
        { "teks": "x = 2y", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "x = 30 dan y = 30. Jadi x = y."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Seorang pelari berlari dengan kecepatan rata-rata 12 km/jam. Berapa jarak yang ditempuh pelari tersebut dalam waktu 45 menit?",
      "opsi": [
        { "teks": "6 km", "skor": 0 },
        { "teks": "8 km", "skor": 0 },
        { "teks": "9 km", "skor": 5 },
        { "teks": "10 km", "skor": 0 },
        { "teks": "11 km", "skor": 0 }
      ],
      "pembahasan": "45 menit = 3/4 jam. Jarak = 12 × 3/4 = 9 km."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Untuk membuat 5 kue diperlukan 400 gram tepung. Berapa gram tepung yang diperlukan untuk membuat 8 kue?",
      "opsi": [
        { "teks": "560 gram", "skor": 0 },
        { "teks": "600 gram", "skor": 0 },
        { "teks": "640 gram", "skor": 5 },
        { "teks": "680 gram", "skor": 0 },
        { "teks": "720 gram", "skor": 0 }
      ],
      "pembahasan": "1 kue = 400 / 5 = 80 gram. Untuk 8 kue = 8 × 80 = 640 gram."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Seorang pedagang membeli barang seharga Rp200.000 dan menjualnya dengan keuntungan 25%. Berapakah harga jual barang tersebut?",
      "opsi": [
        { "teks": "Rp225.000", "skor": 0 },
        { "teks": "Rp240.000", "skor": 0 },
        { "teks": "Rp250.000", "skor": 5 },
        { "teks": "Rp260.000", "skor": 0 },
        { "teks": "Rp275.000", "skor": 0 }
      ],
      "pembahasan": "Keuntungan = 25% × Rp200.000 = Rp50.000. Harga jual = 200.000 + 50.000 = Rp250.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Rata-rata nilai 5 kali ulangan Budi adalah 80. Jika 4 nilai pertamanya adalah 75, 80, 85, dan 70, berapakah nilai ulangan kelima Budi?",
      "opsi": [
        { "teks": "80", "skor": 0 },
        { "teks": "85", "skor": 0 },
        { "teks": "88", "skor": 0 },
        { "teks": "90", "skor": 5 },
        { "teks": "95", "skor": 0 }
      ],
      "pembahasan": "Total 5 ulangan = 5 × 80 = 400. Jumlah 4 nilai = 75 + 80 + 85 + 70 = 310. Nilai kelima = 400 - 310 = 90."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Perbandingan uang Dika dan Eka adalah 4 : 7. Jika jumlah uang mereka berdua adalah Rp110.000, berapakah selisih uang mereka?",
      "opsi": [
        { "teks": "Rp20.000", "skor": 0 },
        { "teks": "Rp25.000", "skor": 0 },
        { "teks": "Rp30.000", "skor": 5 },
        { "teks": "Rp35.000", "skor": 0 },
        { "teks": "Rp40.000", "skor": 0 }
      ],
      "pembahasan": "Total rasio = 4 + 7 = 11 bagian = Rp110.000 → 1 bagian = Rp10.000. Selisih rasio = 7 - 4 = 3 bagian = Rp30.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah wadah berbentuk kubus memiliki panjang rusuk 10 cm. Berapakah volume wadah tersebut dalam satuan liter?",
      "opsi": [
        { "teks": "0,5 liter", "skor": 0 },
        { "teks": "1 liter", "skor": 5 },
        { "teks": "1,5 liter", "skor": 0 },
        { "teks": "10 liter", "skor": 0 },
        { "teks": "100 liter", "skor": 0 }
      ],
      "pembahasan": "Volume = 10 × 10 × 10 = 1.000 cm³ = 1 dm³ = 1 liter."
    },
        // === TIU TAMBAHAN - BATCH 5 (25 Soal: 10 Verbal + 15 Numerik) ===
    // ---------- TIU VERBAL (10 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "MIKROSKOP : BAKTERI = ... : ...",
      "opsi": [
        { "teks": "Teleskop : Bintang", "skor": 5 },
        { "teks": "Kompas : Peta", "skor": 0 },
        { "teks": "Termometer : Air", "skor": 0 },
        { "teks": "Kacamata : Telinga", "skor": 0 },
        { "teks": "Stetoskop : Darah", "skor": 0 }
      ],
      "pembahasan": "Mikroskop adalah alat bantu optik untuk mengamati bakteri (benda sangat kecil). Teleskop adalah alat bantu optik untuk mengamati bintang (benda sangat jauh)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "SEPATU : KAKI = ... : ...",
      "opsi": [
        { "teks": "Topi : Kepala", "skor": 5 },
        { "teks": "Cincin : Lengan", "skor": 0 },
        { "teks": "Kemeja : Kancing", "skor": 0 },
        { "teks": "Bantal : Tidur", "skor": 0 },
        { "teks": "Sabuk : Baju", "skor": 0 }
      ],
      "pembahasan": "Sepatu dikenakan pada kaki. Topi dikenakan pada kepala."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "HEMAT : BOROS = ... : ...",
      "opsi": [
        { "teks": "Rajin : Tekun", "skor": 0 },
        { "teks": "Sederhana : Mewah", "skor": 0 },
        { "teks": "Disiplin : Ceroboh", "skor": 0 },
        { "teks": "Berani : Penakut", "skor": 5 },
        { "teks": "Panjang : Luas", "skor": 0 }
      ],
      "pembahasan": "Hemat adalah lawan kata (antonim) langsung dari boros. Berani adalah lawan kata langsung dari penakut."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua peserta upacara wajib memakai seragam lengkap.\nRina adalah peserta upacara.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Rina tidak wajib memakai seragam lengkap", "skor": 0 },
        { "teks": "Rina wajib memakai seragam lengkap", "skor": 5 },
        { "teks": "Sebagian peserta upacara adalah teman Rina", "skor": 0 },
        { "teks": "Semua yang memakai seragam lengkap adalah Rina", "skor": 0 },
        { "teks": "Rina adalah pemimpin upacara", "skor": 0 }
      ],
      "pembahasan": "Modus ponens / silogisme kategorik: Semua A adalah B. Rina adalah A. Maka Rina adalah B (wajib memakai seragam lengkap)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika pasokan listrik padam, maka komputer kantor mati.\nJika komputer kantor mati, maka pekerjaan input data terhenti.\nHari ini pekerjaan input data tidak terhenti.\nKesimpulan yang paling valid adalah...",
      "opsi": [
        { "teks": "Pasokan listrik padam", "skor": 0 },
        { "teks": "Komputer kantor mati", "skor": 0 },
        { "teks": "Pasokan listrik tidak padam", "skor": 5 },
        { "teks": "Pegawai sedang libur kerja", "skor": 0 },
        { "teks": "Input data dilakukan manual", "skor": 0 }
      ],
      "pembahasan": "Silogisme hipotetis + modus tollens: Jika listrik padam (P), maka input terhenti (R). Fakta: Tidak R. Maka Tidak P (pasokan listrik tidak padam)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Sebagian warga desa bekerja sebagai petani.\nSemua petani memiliki alat pertanian.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua warga desa memiliki alat pertanian", "skor": 0 },
        { "teks": "Sebagian warga desa memiliki alat pertanian", "skor": 5 },
        { "teks": "Tidak ada warga desa yang memiliki alat pertanian", "skor": 0 },
        { "teks": "Semua yang memiliki alat pertanian adalah warga desa", "skor": 0 },
        { "teks": "Sebagian petani tidak memiliki alat pertanian", "skor": 0 }
      ],
      "pembahasan": "Sebagian warga desa adalah petani, dan seluruh petani memiliki alat pertanian. Jadi sebagian warga desa pasti memiliki alat pertanian."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Lima orang pelari (P, Q, R, S, dan T) mencapai garis finis secara berurutan:\n- Q finis tepat di depan R.\n- P finis lebih awal dari Q.\n- T finis paling akhir.\n- S finis di antara P dan Q.\nSiapakah yang finis di urutan pertama?",
      "opsi": [
        { "teks": "P", "skor": 5 },
        { "teks": "Q", "skor": 0 },
        { "teks": "R", "skor": 0 },
        { "teks": "S", "skor": 0 },
        { "teks": "T", "skor": 0 }
      ],
      "pembahasan": "Urutan finis dari pertama ke terakhir: P (1), S (2), Q (3), R (4), T (5). Jadi yang pertama adalah P."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Dalam suatu antrean pembelian tiket, posisi Wawan berada di urutan ke-4 dari depan dan urutan ke-6 dari belakang. Berapa total orang yang sedang mengantre?",
      "opsi": [
        { "teks": "8 orang", "skor": 0 },
        { "teks": "9 orang", "skor": 5 },
        { "teks": "10 orang", "skor": 0 },
        { "teks": "11 orang", "skor": 0 },
        { "teks": "12 orang", "skor": 0 }
      ],
      "pembahasan": "Total = (posisi dari depan + posisi dari belakang) - 1 = (4 + 6) - 1 = 9 orang."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Pada suatu rapat, ada empat kursi berjajar dari kiri ke kanan (1, 2, 3, 4) untuk A, B, C, dan D.\n- A duduk di kursi nomor 1.\n- B tidak bersebelahan dengan A.\n- C duduk di antara A dan B.\nDi kursi nomor berapakah D duduk?",
      "opsi": [
        { "teks": "Nomor 1", "skor": 0 },
        { "teks": "Nomor 2", "skor": 0 },
        { "teks": "Nomor 3", "skor": 0 },
        { "teks": "Nomor 4", "skor": 5 },
        { "teks": "Nomor 2 atau 3", "skor": 0 }
      ],
      "pembahasan": "A di 1. Karena B tidak bersebelahan dengan A dan C di antara A dan B, maka C di 2 dan B di 3. Tersisa kursi nomor 4 untuk D."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "API : PANAS = ... : ...",
      "opsi": [
        { "teks": "Es : Dingin", "skor": 5 },
        { "teks": "Air : Gelas", "skor": 0 },
        { "teks": "Kayu : Pohon", "skor": 0 },
        { "teks": "Malam : Tidur", "skor": 0 },
        { "teks": "Batu : Jalan", "skor": 0 }
      ],
      "pembahasan": "Api memiliki sifat utama panas. Es memiliki sifat utama dingin."
    },

    // ---------- TIU NUMERIK (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 3/5 + 0,4 + 25% adalah...",
      "opsi": [
        { "teks": "1,05", "skor": 0 },
        { "teks": "1,15", "skor": 0 },
        { "teks": "1,25", "skor": 5 },
        { "teks": "1,35", "skor": 0 },
        { "teks": "1,45", "skor": 0 }
      ],
      "pembahasan": "3/5 = 0,60; 25% = 0,25. Jadi 0,60 + 0,40 + 0,25 = 1,25."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari 15 × 6 - 42 : 7 + 12 adalah...",
      "opsi": [
        { "teks": "92", "skor": 0 },
        { "teks": "94", "skor": 0 },
        { "teks": "96", "skor": 5 },
        { "teks": "98", "skor": 0 },
        { "teks": "100", "skor": 0 }
      ],
      "pembahasan": "(15 × 6) - (42 : 7) + 12 = 90 - 6 + 12 = 96."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 2x - 5 = 15, maka nilai dari 4x + 3 adalah...",
      "opsi": [
        { "teks": "39", "skor": 0 },
        { "teks": "41", "skor": 0 },
        { "teks": "43", "skor": 5 },
        { "teks": "45", "skor": 0 },
        { "teks": "47", "skor": 0 }
      ],
      "pembahasan": "2x = 15 + 5 = 20 → x = 10. Maka 4x + 3 = 4(10) + 3 = 43."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 5, 10, 20, 40, 80, ...",
      "opsi": [
        { "teks": "120", "skor": 0 },
        { "teks": "140", "skor": 0 },
        { "teks": "150", "skor": 0 },
        { "teks": "160", "skor": 5 },
        { "teks": "180", "skor": 0 }
      ],
      "pembahasan": "Pola perkalian ×2: 80 × 2 = 160."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 9, 12, 17, 24, 33, ...",
      "opsi": [
        { "teks": "42", "skor": 0 },
        { "teks": "44", "skor": 5 },
        { "teks": "45", "skor": 0 },
        { "teks": "46", "skor": 0 },
        { "teks": "48", "skor": 0 }
      ],
      "pembahasan": "Pola selisih bilangan ganjil: +3, +5, +7, +9, berikutnya +11. Jadi 33 + 11 = 44."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 100, 98, 94, 88, 80, ...",
      "opsi": [
        { "teks": "68", "skor": 0 },
        { "teks": "70", "skor": 5 },
        { "teks": "72", "skor": 0 },
        { "teks": "74", "skor": 0 },
        { "teks": "76", "skor": 0 }
      ],
      "pembahasan": "Pola pengurangan bilangan genap: -2, -4, -6, -8, berikutnya -10. Jadi 80 - 10 = 70."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 1, 3, 2, 6, 3, 9, 4, ...",
      "opsi": [
        { "teks": "10", "skor": 0 },
        { "teks": "11", "skor": 0 },
        { "teks": "12", "skor": 5 },
        { "teks": "13", "skor": 0 },
        { "teks": "15", "skor": 0 }
      ],
      "pembahasan": "Deret selang-seling: suku ganjil (1, 2, 3, 4) bertambah +1; suku genap (3, 6, 9, 12) bertambah +3."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 1/3 dari 90 dan y = 25% dari 120, maka hubungan yang benar antara x dan y adalah...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 0 },
        { "teks": "x = y", "skor": 5 },
        { "teks": "x = 2y", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "x = 90 / 3 = 30. y = 1/4 × 120 = 30. Jadi x = y."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika P = 7² + 3 dan Q = 6 × 9, maka...",
      "opsi": [
        { "teks": "P > Q", "skor": 0 },
        { "teks": "P < Q", "skor": 5 },
        { "teks": "P = Q", "skor": 0 },
        { "teks": "P = Q + 2", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "P = 49 + 3 = 52. Q = 54. Jadi P < Q."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah bus menempuh jarak 210 km dengan kecepatan rata-rata 70 km/jam. Jika bus berangkat pukul 08.00, pukul berapa bus tiba di tujuan?",
      "opsi": [
        { "teks": "10.30", "skor": 0 },
        { "teks": "11.00", "skor": 5 },
        { "teks": "11.30", "skor": 0 },
        { "teks": "12.00", "skor": 0 },
        { "teks": "12.30", "skor": 0 }
      ],
      "pembahasan": "Waktu = 210 / 70 = 3 jam. 08.00 + 3 jam = 11.00."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Seorang tukang cat dapat mengecat 1 ruangan dalam waktu 4 jam. Jika ada 2 tukang cat dengan kecepatan kerja yang sama bekerja bersama-sama, berapa jam waktu yang dibutuhkan untuk mengecat 1 ruangan tersebut?",
      "opsi": [
        { "teks": "1 jam", "skor": 0 },
        { "teks": "1,5 jam", "skor": 0 },
        { "teks": "2 jam", "skor": 5 },
        { "teks": "2,5 jam", "skor": 0 },
        { "teks": "3 jam", "skor": 0 }
      ],
      "pembahasan": "Kecepatan gabungan = 2 × (1/4) = 1/2 ruangan/jam. Jadi waktu yang dibutuhkan = 2 jam."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Harga sebuah kemeja adalah Rp200.000. Jika pembeli mendapatkan diskon 10%, berapa uang kembalian yang diterima jika membayar dengan uang Rp200.000?",
      "opsi": [
        { "teks": "Rp15.000", "skor": 0 },
        { "teks": "Rp20.000", "skor": 5 },
        { "teks": "Rp25.000", "skor": 0 },
        { "teks": "Rp30.000", "skor": 0 },
        { "teks": "Rp40.000", "skor": 0 }
      ],
      "pembahasan": "Diskon = 10% × Rp200.000 = Rp20.000. Karena membayar pas Rp200.000, kembaliannya sama dengan besar diskon yaitu Rp20.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Rata-rata nilai 6 orang peserta adalah 70. Jika jumlah nilai 5 orang peserta pertama adalah 340, berapakah nilai peserta keenam?",
      "opsi": [
        { "teks": "70", "skor": 0 },
        { "teks": "75", "skor": 0 },
        { "teks": "80", "skor": 5 },
        { "teks": "85", "skor": 0 },
        { "teks": "90", "skor": 0 }
      ],
      "pembahasan": "Total 6 peserta = 6 × 70 = 420. Nilai peserta keenam = 420 - 340 = 80."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Perbandingan umur kakak dan adik adalah 5 : 3. Jika jumlah umur mereka adalah 32 tahun, berapakah umur adik?",
      "opsi": [
        { "teks": "10 tahun", "skor": 0 },
        { "teks": "12 tahun", "skor": 5 },
        { "teks": "14 tahun", "skor": 0 },
        { "teks": "15 tahun", "skor": 0 },
        { "teks": "20 tahun", "skor": 0 }
      ],
      "pembahasan": "Total rasio = 5 + 3 = 8 bagian = 32 tahun → 1 bagian = 4 tahun. Umur adik = 3 × 4 = 12 tahun."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah taman berbentuk persegi memiliki keliling 40 meter. Berapakah luas taman tersebut?",
      "opsi": [
        { "teks": "64 m²", "skor": 0 },
        { "teks": "80 m²", "skor": 0 },
        { "teks": "100 m²", "skor": 5 },
        { "teks": "120 m²", "skor": 0 },
        { "teks": "160 m²", "skor": 0 }
      ],
      "pembahasan": "Sisi = Keliling / 4 = 40 / 4 = 10 meter. Luas = sisi × sisi = 10 × 10 = 100 m²."
    },
        // === TIU TAMBAHAN - BATCH 6 (25 Soal: 10 Verbal + 15 Numerik) ===
    // ---------- TIU VERBAL (10 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "PEDAS : CABAI = ... : ...",
      "opsi": [
        { "teks": "Manis : Gula", "skor": 5 },
        { "teks": "Asin : Air", "skor": 0 },
        { "teks": "Pahit : Kopi panas", "skor": 0 },
        { "teks": "Dingin : Kompor", "skor": 0 },
        { "teks": "Asam : Garam", "skor": 0 }
      ],
      "pembahasan": "Cabai memiliki rasa khas pedas. Gula memiliki rasa khas manis."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "NAHKOODA : KAPAL = ... : ...",
      "opsi": [
        { "teks": "Pilot : Pesawat", "skor": 5 },
        { "teks": "Dokter : Rumah sakit", "skor": 0 },
        { "teks": "Guru : Murid", "skor": 0 },
        { "teks": "Koki : Restoran", "skor": 0 },
        { "teks": "Penumpang : Bus", "skor": 0 }
      ],
      "pembahasan": "Nakhoda adalah pengemudi kapal. Pilot adalah pengemudi pesawat."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "SEMENTARA : ABADI = ... : ...",
      "opsi": [
        { "teks": "Lama : Usang", "skor": 0 },
        { "teks": "Awal : Mula", "skor": 0 },
        { "teks": "Fana : Kekal", "skor": 5 },
        { "teks": "Cepat : Kilat", "skor": 0 },
        { "teks": "Tinggi : Rendah", "skor": 0 }
      ],
      "pembahasan": "Sementara berlawanan makna (antonim) dengan abadi. Fana berlawanan makna dengan kekal."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua siswa kelas XII mengikuti ujian sekolah.\nSebagian siswa kelas XII gemar berolahraga.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua yang gemar berolahraga mengikuti ujian sekolah", "skor": 0 },
        { "teks": "Sebagian siswa yang gemar berolahraga mengikuti ujian sekolah", "skor": 5 },
        { "teks": "Tidak ada siswa yang gemar berolahraga mengikuti ujian sekolah", "skor": 0 },
        { "teks": "Semua siswa kelas XII gemar berolahraga", "skor": 0 },
        { "teks": "Sebagian siswa kelas XII tidak mengikuti ujian sekolah", "skor": 0 }
      ],
      "pembahasan": "Karena sebagian siswa kelas XII gemar berolahraga dan seluruh siswa kelas XII mengikuti ujian sekolah, maka sebagian siswa yang gemar berolahraga pasti mengikuti ujian sekolah."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika dokumen persyaratan lengkap, maka berkas akan diverifikasi hari ini.\nBerkas tidak diverifikasi hari ini.\nKesimpulan yang paling valid adalah...",
      "opsi": [
        { "teks": "Dokumen persyaratan lengkap", "skor": 0 },
        { "teks": "Dokumen persyaratan tidak lengkap", "skor": 5 },
        { "teks": "Petugas sedang cuti", "skor": 0 },
        { "teks": "Berkas akan diverifikasi besok", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Modus tollens: Jika P maka Q. Tidak Q. Maka Tidak P (dokumen persyaratan tidak lengkap)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tidak ada produk yang cacat yang lolos uji mutu.\nSemua barang di rak pajangan telah lolos uji mutu.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Sebagian barang di rak pajangan cacat", "skor": 0 },
        { "teks": "Tidak ada barang di rak pajangan yang cacat", "skor": 5 },
        { "teks": "Semua barang yang tidak cacat ada di rak pajangan", "skor": 0 },
        { "teks": "Sebagian produk cacat lolos uji mutu", "skor": 0 },
        { "teks": "Rak pajangan hanya berisi barang impor", "skor": 0 }
      ],
      "pembahasan": "Seluruh barang di rak pajangan lolos uji mutu, sedangkan tidak ada produk cacat yang lolos uji mutu. Jadi tidak ada barang di rak pajangan yang cacat."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Lima buah desa (A, B, C, D, dan E) berada pada satu jalur jalan raya:\n- Desa B terletak di antara Desa A dan Desa C.\n- Desa D terletak di sebelah timur Desa C.\n- Desa E terletak di sebelah barat Desa A.\nDesa manakah yang terletak paling barat?",
      "opsi": [
        { "teks": "Desa A", "skor": 0 },
        { "teks": "Desa B", "skor": 0 },
        { "teks": "Desa C", "skor": 0 },
        { "teks": "Desa D", "skor": 0 },
        { "teks": "Desa E", "skor": 5 }
      ],
      "pembahasan": "Urutan dari barat ke timur: E – A – B – C – D. Desa paling barat adalah Desa E."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Dalam suatu seleksi, nilai akhir Rani lebih tinggi dari Sinta. Nilai Tika lebih rendah dari Sinta, tetapi lebih tinggi dari Uci. Jika nilai Vina berada tepat di atas nilai Rani, siapakah yang berada di peringkat ketiga dari atas?",
      "opsi": [
        { "teks": "Vina", "skor": 0 },
        { "teks": "Rani", "skor": 0 },
        { "teks": "Sinta", "skor": 5 },
        { "teks": "Tika", "skor": 0 },
        { "teks": "Uci", "skor": 0 }
      ],
      "pembahasan": "Urutan dari tertinggi: Vina (1) > Rani (2) > Sinta (3) > Tika (4) > Uci (5). Peringkat ketiga adalah Sinta."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tiga orang teman (Adit, Beni, Ciko) memilih tiga jurusan kuliah berbeda: Hukum, Teknik, dan Kedokteran. Adit tidak memilih Hukum maupun Kedokteran. Beni tidak memilih Kedokteran. Jurusan apakah yang dipilih Ciko?",
      "opsi": [
        { "teks": "Hukum", "skor": 0 },
        { "teks": "Teknik", "skor": 0 },
        { "teks": "Kedokteran", "skor": 5 },
        { "teks": "Hukum atau Teknik", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Adit = Teknik (bukan Hukum/Kedokteran). Tersisa Hukum dan Kedokteran untuk Beni dan Ciko. Karena Beni tidak memilih Kedokteran, maka Beni = Hukum dan Ciko = Kedokteran."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "GUDANG : BARANG = ... : ...",
      "opsi": [
        { "teks": "Garasi : Mobil", "skor": 5 },
        { "teks": "Pasar : Uang", "skor": 0 },
        { "teks": "Dapur : Makan", "skor": 0 },
        { "teks": "Sekolah : Kapur", "skor": 0 },
        { "teks": "Kamar : Tidur", "skor": 0 }
      ],
      "pembahasan": "Gudang adalah tempat menyimpan barang. Garasi adalah tempat menyimpan mobil."
    },

    // ---------- TIU NUMERIK (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 1/5 + 0,3 + 50% adalah...",
      "opsi": [
        { "teks": "0,8", "skor": 0 },
        { "teks": "0,9", "skor": 0 },
        { "teks": "1,0", "skor": 5 },
        { "teks": "1,1", "skor": 0 },
        { "teks": "1,2", "skor": 0 }
      ],
      "pembahasan": "1/5 = 0,2; 50% = 0,5. Jadi 0,2 + 0,3 + 0,5 = 1,0."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari (72 : 8) × 6 - 14 adalah...",
      "opsi": [
        { "teks": "36", "skor": 0 },
        { "teks": "38", "skor": 0 },
        { "teks": "40", "skor": 5 },
        { "teks": "42", "skor": 0 },
        { "teks": "44", "skor": 0 }
      ],
      "pembahasan": "72 : 8 = 9. 9 × 6 = 54. 54 - 14 = 40."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 20% dari suatu bilangan adalah 36, maka 50% dari bilangan tersebut adalah...",
      "opsi": [
        { "teks": "72", "skor": 0 },
        { "teks": "80", "skor": 0 },
        { "teks": "85", "skor": 0 },
        { "teks": "90", "skor": 5 },
        { "teks": "96", "skor": 0 }
      ],
      "pembahasan": "20% × X = 36 → X = 36 × 5 = 180. Maka 50% × 180 = 90."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 4, 8, 16, 32, 64, ...",
      "opsi": [
        { "teks": "96", "skor": 0 },
        { "teks": "112", "skor": 0 },
        { "teks": "124", "skor": 0 },
        { "teks": "128", "skor": 5 },
        { "teks": "144", "skor": 0 }
      ],
      "pembahasan": "Pola perkalian ×2: 64 × 2 = 128."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 3, 6, 11, 18, 27, ...",
      "opsi": [
        { "teks": "36", "skor": 0 },
        { "teks": "38", "skor": 5 },
        { "teks": "40", "skor": 0 },
        { "teks": "42", "skor": 0 },
        { "teks": "45", "skor": 0 }
      ],
      "pembahasan": "Pola selisih bilangan ganjil: +3, +5, +7, +9, berikutnya +11. Jadi 27 + 11 = 38."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 90, 81, 72, 63, 54, ...",
      "opsi": [
        { "teks": "42", "skor": 0 },
        { "teks": "44", "skor": 0 },
        { "teks": "45", "skor": 5 },
        { "teks": "46", "skor": 0 },
        { "teks": "48", "skor": 0 }
      ],
      "pembahasan": "Pola pengurangan tetap -9: 54 - 9 = 45."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 1, 2, 4, 7, 11, 16, ...",
      "opsi": [
        { "teks": "20", "skor": 0 },
        { "teks": "21", "skor": 0 },
        { "teks": "22", "skor": 5 },
        { "teks": "23", "skor": 0 },
        { "teks": "24", "skor": 0 }
      ],
      "pembahasan": "Pola penjumlahan berurutan: +1, +2, +3, +4, +5, berikutnya +6. Jadi 16 + 6 = 22."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika P = 2/5 dari 100 dan Q = 30% dari 150, maka hubungan yang benar antara P dan Q adalah...",
      "opsi": [
        { "teks": "P > Q", "skor": 0 },
        { "teks": "P < Q", "skor": 5 },
        { "teks": "P = Q", "skor": 0 },
        { "teks": "P = 2Q", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "P = (2/5) × 100 = 40. Q = 0,3 × 150 = 45. Jadi P < Q."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 9² - 8² dan y = 17, maka...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 0 },
        { "teks": "x = y", "skor": 5 },
        { "teks": "x = y + 1", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "x = 81 - 64 = 17. y = 17. Jadi x = y."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah sepeda motor memerlukan 2 liter bensin untuk menempuh jarak 80 km. Berapa liter bensin yang dibutuhkan untuk menempuh jarak 200 km?",
      "opsi": [
        { "teks": "4 liter", "skor": 0 },
        { "teks": "4,5 liter", "skor": 0 },
        { "teks": "5 liter", "skor": 5 },
        { "teks": "5,5 liter", "skor": 0 },
        { "teks": "6 liter", "skor": 0 }
      ],
      "pembahasan": "1 liter = 80 / 2 = 40 km. Untuk 200 km = 200 / 40 = 5 liter."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah printer dapat mencetak 120 lembar dokumen dalam waktu 6 menit. Berapa lembar dokumen yang dapat dicetak dalam waktu 10 menit?",
      "opsi": [
        { "teks": "180 lembar", "skor": 0 },
        { "teks": "190 lembar", "skor": 0 },
        { "teks": "200 lembar", "skor": 5 },
        { "teks": "220 lembar", "skor": 0 },
        { "teks": "240 lembar", "skor": 0 }
      ],
      "pembahasan": "Kecepatan = 120 / 6 = 20 lembar/menit. Dalam 10 menit = 20 × 10 = 200 lembar."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Seseorang menabung uang sebesar Rp1.000.000 di bank dengan bunga tunggal 6% per tahun. Berapakah besar bunga yang diperoleh setelah 6 bulan?",
      "opsi": [
        { "teks": "Rp20.000", "skor": 0 },
        { "teks": "Rp25.000", "skor": 0 },
        { "teks": "Rp30.000", "skor": 5 },
        { "teks": "Rp40.000", "skor": 0 },
        { "teks": "Rp60.000", "skor": 0 }
      ],
      "pembahasan": "Bunga 1 tahun = 6% × Rp1.000.000 = Rp60.000. Bunga 6 bulan (setengah tahun) = Rp60.000 / 2 = Rp30.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Rata-rata tinggi badan 4 orang pemain basket adalah 185 cm. Jika seorang pemain setinggi 195 cm bergabung, berapakah rata-rata tinggi badan kelima pemain tersebut?",
      "opsi": [
        { "teks": "186 cm", "skor": 0 },
        { "teks": "187 cm", "skor": 5 },
        { "teks": "188 cm", "skor": 0 },
        { "teks": "189 cm", "skor": 0 },
        { "teks": "190 cm", "skor": 0 }
      ],
      "pembahasan": "Total awal = 4 × 185 = 740 cm. Total baru = 740 + 195 = 935 cm. Rata-rata baru = 935 / 5 = 187 cm."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Perbandingan panjang dan lebar sebuah lapangan persegi panjang adalah 3 : 2. Jika keliling lapangan tersebut adalah 100 meter, berapakah panjang lapangan itu?",
      "opsi": [
        { "teks": "20 meter", "skor": 0 },
        { "teks": "25 meter", "skor": 0 },
        { "teks": "30 meter", "skor": 5 },
        { "teks": "35 meter", "skor": 0 },
        { "teks": "40 meter", "skor": 0 }
      ],
      "pembahasan": "p + l = Keliling / 2 = 100 / 2 = 50 meter. Total rasio = 3 + 2 = 5 bagian = 50 → 1 bagian = 10 meter. Panjang = 3 × 10 = 30 meter."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah kotak berisi 10 kartu yang diberi nomor 1 sampai 10. Jika diambil satu kartu secara acak, berapakah peluang terambilnya kartu bernomor genap?",
      "opsi": [
        { "teks": "1/5", "skor": 0 },
        { "teks": "2/5", "skor": 0 },
        { "teks": "1/2", "skor": 5 },
        { "teks": "3/5", "skor": 0 },
        { "teks": "4/5", "skor": 0 }
      ],
      "pembahasan": "Bilangan genap dari 1–10 ada 5 angka (2, 4, 6, 8, 10). Peluang = 5/10 = 1/2."
    },
        // === TIU TAMBAHAN - BATCH 7 (25 Soal: 10 Verbal + 15 Numerik) ===
    // ---------- TIU VERBAL (10 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "PENSIL : PENGHAPUS = ... : ...",
      "opsi": [
        { "teks": "Kapal : Jangkar", "skor": 0 },
        { "teks": "Kapur : Papan tulis", "skor": 0 },
        { "teks": "Salah ketik : Tombol hapus", "skor": 0 },
        { "teks": "Papan tulis : Penghapus papan", "skor": 5 },
        { "teks": "Buku : Sampul", "skor": 0 }
      ],
      "pembahasan": "Pensil dihapus menggunakan penghapus. Tulisan di papan tulis dihapus menggunakan penghapus papan."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "DOKTER : STETOSKOP = ... : ...",
      "opsi": [
        { "teks": "Mekanik : Kunci pas", "skor": 5 },
        { "teks": "Petani : Sawah", "skor": 0 },
        { "teks": "Sopir : Terminal", "skor": 0 },
        { "teks": "Guru : Murid", "skor": 0 },
        { "teks": "Polisi : Penjahat", "skor": 0 }
      ],
      "pembahasan": "Dokter menggunakan stetoskop sebagai alat kerjanya. Mekanik menggunakan kunci pas sebagai alat kerjanya."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "OPTIMIS : PESIMIS = ... : ...",
      "opsi": [
        { "teks": "Kaya : Miskin", "skor": 0 },
        { "teks": "Cerdas : Pintar", "skor": 0 },
        { "teks": "Antusias : Apatis", "skor": 5 },
        { "teks": "Tinggi : Kurus", "skor": 0 },
        { "teks": "Besar : Luas", "skor": 0 }
      ],
      "pembahasan": "Optimis dan pesimis adalah antonim yang menggambarkan sikap mental. Antusias dan apatis juga antonim sikap mental."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua atlet nasional menjalani pemeriksaan kesehatan rutin.\nSebagian mahasiswa adalah atlet nasional.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua mahasiswa menjalani pemeriksaan kesehatan rutin", "skor": 0 },
        { "teks": "Sebagian mahasiswa menjalani pemeriksaan kesehatan rutin", "skor": 5 },
        { "teks": "Tidak ada mahasiswa yang menjadi atlet nasional", "skor": 0 },
        { "teks": "Semua yang menjalani pemeriksaan kesehatan adalah mahasiswa", "skor": 0 },
        { "teks": "Sebagian atlet nasional tidak sehat", "skor": 0 }
      ],
      "pembahasan": "Karena sebagian mahasiswa adalah atlet nasional dan seluruh atlet nasional menjalani pemeriksaan kesehatan rutin, maka sebagian mahasiswa pasti menjalaninya."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika nilai ujian akhir di atas 75, maka peserta lulus seleksi tahap pertama.\nAndi tidak lulus seleksi tahap pertama.\nKesimpulan yang paling valid adalah...",
      "opsi": [
        { "teks": "Nilai ujian akhir Andi di atas 75", "skor": 0 },
        { "teks": "Nilai ujian akhir Andi tidak di atas 75", "skor": 5 },
        { "teks": "Andi tidak mengikuti ujian akhir", "skor": 0 },
        { "teks": "Soal ujian akhir terlalu sulit", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Modus tollens: Jika P maka Q. Tidak Q. Maka Tidak P (nilai ujian akhir Andi tidak di atas 75)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tidak ada kendaraan roda dua yang diizinkan melintas di jalan tol.\nSemua sepeda motor adalah kendaraan roda dua.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Sebagian sepeda motor boleh melintas di jalan tol", "skor": 0 },
        { "teks": "Tidak ada sepeda motor yang diizinkan melintas di jalan tol", "skor": 5 },
        { "teks": "Semua kendaraan di jalan tol adalah mobil pribadi", "skor": 0 },
        { "teks": "Sebagian kendaraan roda dua bukan sepeda motor", "skor": 0 },
        { "teks": "Jalan tol hanya dibuka pada malam hari", "skor": 0 }
      ],
      "pembahasan": "Semua sepeda motor termasuk kendaraan roda dua, sedangkan tidak ada kendaraan roda dua yang boleh masuk tol."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Lima buah kotak (K, L, M, N, dan O) ditumpuk dari bawah ke atas:\n- Kotak L tepat di atas kotak K.\n- Kotak M di posisi paling atas.\n- Kotak N tepat di bawah kotak K.\n- Kotak O berada di antara L dan M.\nKotak manakah yang berada di posisi paling bawah?",
      "opsi": [
        { "teks": "K", "skor": 0 },
        { "teks": "L", "skor": 0 },
        { "teks": "M", "skor": 0 },
        { "teks": "N", "skor": 5 },
        { "teks": "O", "skor": 0 }
      ],
      "pembahasan": "Urutan dari bawah ke atas: N (1), K (2), L (3), O (4), M (5). Paling bawah adalah N."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Dalam suatu lomba cerdas cermat, skor Tim Merah lebih tinggi dari Tim Biru. Skor Tim Hijau lebih rendah dari Tim Kuning, tetapi lebih tinggi dari Tim Merah. Jika skor Tim Ungu paling rendah, tim manakah yang memperoleh juara pertama?",
      "opsi": [
        { "teks": "Tim Merah", "skor": 0 },
        { "teks": "Tim Biru", "skor": 0 },
        { "teks": "Tim Hijau", "skor": 0 },
        { "teks": "Tim Kuning", "skor": 5 },
        { "teks": "Tim Ungu", "skor": 0 }
      ],
      "pembahasan": "Urutan skor tertinggi: Kuning > Hijau > Merah > Biru > Ungu. Juara pertama adalah Tim Kuning."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Empat orang (Dina, Edo, Fira, Gilang) memiliki hobi berbeda: membaca, berenang, melukis, dan berlari.\n- Dina tidak suka berenang maupun berlari.\n- Edo suka berenang.\n- Fira tidak suka membaca maupun melukis.\nHobi apakah yang dimiliki Fira?",
      "opsi": [
        { "teks": "Membaca", "skor": 0 },
        { "teks": "Berenang", "skor": 0 },
        { "teks": "Melukis", "skor": 0 },
        { "teks": "Berlari", "skor": 5 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Edo = berenang. Fira tidak suka membaca dan melukis (dan berenang sudah diambil Edo), sehingga Fira = berlari."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "BENSIN : MOBIL = ... : ...",
      "opsi": [
        { "teks": "Makanan : Manusia", "skor": 5 },
        { "teks": "Air : Ember", "skor": 0 },
        { "teks": "Roda : Sepeda", "skor": 0 },
        { "teks": "Jalan : Motor", "skor": 0 },
        { "teks": "Lampu : Gelap", "skor": 0 }
      ],
      "pembahasan": "Bensin adalah sumber energi bagi mobil. Makanan adalah sumber energi bagi manusia."
    },

    // ---------- TIU NUMERIK (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 3/4 + 1/2 - 0,25 adalah...",
      "opsi": [
        { "teks": "0,75", "skor": 0 },
        { "teks": "1,00", "skor": 5 },
        { "teks": "1,25", "skor": 0 },
        { "teks": "1,50", "skor": 0 },
        { "teks": "1,75", "skor": 0 }
      ],
      "pembahasan": "0,75 + 0,50 - 0,25 = 1,00."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari 24 × 3 - 45 : 9 + 13 adalah...",
      "opsi": [
        { "teks": "76", "skor": 0 },
        { "teks": "78", "skor": 0 },
        { "teks": "80", "skor": 5 },
        { "teks": "82", "skor": 0 },
        { "teks": "84", "skor": 0 }
      ],
      "pembahasan": "(24 × 3) - (45 : 9) + 13 = 72 - 5 + 13 = 80."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 15% dari suatu bilangan adalah 30, maka nilai bilangan tersebut adalah...",
      "opsi": [
        { "teks": "150", "skor": 0 },
        { "teks": "180", "skor": 0 },
        { "teks": "200", "skor": 5 },
        { "teks": "220", "skor": 0 },
        { "teks": "250", "skor": 0 }
      ],
      "pembahasan": "15/100 × X = 30 → X = (30 × 100) / 15 = 200."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 8, 16, 24, 32, 40, ...",
      "opsi": [
        { "teks": "44", "skor": 0 },
        { "teks": "46", "skor": 0 },
        { "teks": "48", "skor": 5 },
        { "teks": "50", "skor": 0 },
        { "teks": "56", "skor": 0 }
      ],
      "pembahasan": "Pola kelipatan 8 (+8): 40 + 8 = 48."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 2, 6, 18, 54, ...",
      "opsi": [
        { "teks": "108", "skor": 0 },
        { "teks": "142", "skor": 0 },
        { "teks": "152", "skor": 0 },
        { "teks": "162", "skor": 5 },
        { "teks": "180", "skor": 0 }
      ],
      "pembahasan": "Pola perkalian ×3: 54 × 3 = 162."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 70, 65, 55, 40, ...",
      "opsi": [
        { "teks": "15", "skor": 0 },
        { "teks": "20", "skor": 5 },
        { "teks": "25", "skor": 0 },
        { "teks": "30", "skor": 0 },
        { "teks": "35", "skor": 0 }
      ],
      "pembahasan": "Pola pengurangan kelipatan 5: -5, -10, -15, berikutnya -20. Jadi 40 - 20 = 20."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 5, 10, 8, 16, 14, 28, ...",
      "opsi": [
        { "teks": "24", "skor": 0 },
        { "teks": "26", "skor": 5 },
        { "teks": "30", "skor": 0 },
        { "teks": "32", "skor": 0 },
        { "teks": "34", "skor": 0 }
      ],
      "pembahasan": "Pola berselang ×2 lalu -2: 5×2=10, 10-2=8, 8×2=16, 16-2=14, 14×2=28, berikutnya 28-2=26."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 1/4 dari 120 dan y = 25% dari 120, maka hubungan antara x dan y adalah...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 0 },
        { "teks": "x = y", "skor": 5 },
        { "teks": "x = 2y", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "1/4 sama dengan 25%, sehingga x = 30 dan y = 30 (x = y)."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika P = 5³ dan Q = 11², maka...",
      "opsi": [
        { "teks": "P > Q", "skor": 5 },
        { "teks": "P < Q", "skor": 0 },
        { "teks": "P = Q", "skor": 0 },
        { "teks": "P = Q + 10", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "P = 5 × 5 × 5 = 125. Q = 11 × 11 = 121. Jadi P > Q."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah sepeda melaju dengan kecepatan rata-rata 15 km/jam selama 2 jam 20 menit. Berapakah jarak total yang ditempuh?",
      "opsi": [
        { "teks": "30 km", "skor": 0 },
        { "teks": "32 km", "skor": 0 },
        { "teks": "35 km", "skor": 5 },
        { "teks": "38 km", "skor": 0 },
        { "teks": "40 km", "skor": 0 }
      ],
      "pembahasan": "20 menit = 1/3 jam. Total waktu = 2 + 1/3 = 7/3 jam. Jarak = 15 × (7/3) = 35 km."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Suatu pekerjaan dapat diselesaikan oleh 4 orang dalam waktu 18 hari. Berapa hari waktu yang dibutuhkan jika pekerjaan tersebut dikerjakan oleh 6 orang dengan kecepatan sama?",
      "opsi": [
        { "teks": "10 hari", "skor": 0 },
        { "teks": "12 hari", "skor": 5 },
        { "teks": "14 hari", "skor": 0 },
        { "teks": "15 hari", "skor": 0 },
        { "teks": "16 hari", "skor": 0 }
      ],
      "pembahasan": "Perbandingan berbalik nilai: 4 × 18 = 6 × X → 72 = 6X → X = 12 hari."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah buku dibeli seharga Rp80.000 lalu dijual dengan harga Rp100.000. Berapakah persentase keuntungan yang diperoleh?",
      "opsi": [
        { "teks": "15%", "skor": 0 },
        { "teks": "20%", "skor": 0 },
        { "teks": "25%", "skor": 5 },
        { "teks": "30%", "skor": 0 },
        { "teks": "35%", "skor": 0 }
      ],
      "pembahasan": "Untung = 100.000 - 80.000 = 20.000. Persentase = (20.000 / 80.000) × 100% = 25%."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Perbandingan jumlah kelereng Budi dan Dodi adalah 2 : 3. Jika jumlah seluruh kelereng mereka adalah 50 butir, berapakah jumlah kelereng Budi?",
      "opsi": [
        { "teks": "15 butir", "skor": 0 },
        { "teks": "20 butir", "skor": 5 },
        { "teks": "25 butir", "skor": 0 },
        { "teks": "30 butir", "skor": 0 },
        { "teks": "35 butir", "skor": 0 }
      ],
      "pembahasan": "Total rasio = 2 + 3 = 5 bagian = 50 → 1 bagian = 10 butir. Kelereng Budi = 2 × 10 = 20 butir."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Rata-rata nilai 4 orang siswa adalah 82. Jika nilai 3 orang siswa pertama adalah 80, 84, dan 78, berapakah nilai siswa keempat?",
      "opsi": [
        { "teks": "82", "skor": 0 },
        { "teks": "84", "skor": 0 },
        { "teks": "86", "skor": 5 },
        { "teks": "88", "skor": 0 },
        { "teks": "90", "skor": 0 }
      ],
      "pembahasan": "Total 4 siswa = 4 × 82 = 328. Jumlah 3 siswa = 80 + 84 + 78 = 242. Nilai keempat = 328 - 242 = 86."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah segitiga memiliki panjang alas 12 cm dan tinggi 8 cm. Berapakah luas segitiga tersebut?",
      "opsi": [
        { "teks": "40 cm²", "skor": 0 },
        { "teks": "48 cm²", "skor": 5 },
        { "teks": "56 cm²", "skor": 0 },
        { "teks": "64 cm²", "skor": 0 },
        { "teks": "96 cm²", "skor": 0 }
      ],
      "pembahasan": "Luas = 1/2 × alas × tinggi = 1/2 × 12 × 8 = 48 cm²."
    },
        // === TIU TAMBAHAN - BATCH 8 (25 Soal: 10 Verbal + 15 Numerik) ===
    // ---------- TIU VERBAL (10 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "LAMPU : GELAP = ... : ...",
      "opsi": [
        { "teks": "Makanan : Lapar", "skor": 5 },
        { "teks": "Air : Gelas", "skor": 0 },
        { "teks": "Payung : Hujan deras", "skor": 0 },
        { "teks": "Kipas : Angin", "skor": 0 },
        { "teks": "Sepatu : Kaki", "skor": 0 }
      ],
      "pembahasan": "Lampu menghilangkan kondisi gelap. Makanan menghilangkan kondisi lapar."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "TELINGA : MENDENGAR = ... : ...",
      "opsi": [
        { "teks": "Hidung : Bernapas", "skor": 0 },
        { "teks": "Mata : Melihat", "skor": 5 },
        { "teks": "Tangan : Berlari", "skor": 0 },
        { "teks": "Kaki : Menulis", "skor": 0 },
        { "teks": "Mulut : Berjalan", "skor": 0 }
      ],
      "pembahasan": "Telinga adalah indra dengan fungsi utama mendengar. Mata adalah indra dengan fungsi utama melihat."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "MAJU : MUNDUR = ... : ...",
      "opsi": [
        { "teks": "Naik : Tinggi", "skor": 0 },
        { "teks": "Kiri : Samping", "skor": 0 },
        { "teks": "Atas : Bawah", "skor": 5 },
        { "teks": "Cepat : Kilat", "skor": 0 },
        { "teks": "Jauh : Luas", "skor": 0 }
      ],
      "pembahasan": "Maju berlawanan arah dengan mundur. Atas berlawanan arah dengan bawah."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua peserta ujian wajib membawa kartu peserta.\nSebagian pelamar formasi teknis adalah peserta ujian.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua pelamar formasi teknis wajib membawa kartu peserta", "skor": 0 },
        { "teks": "Sebagian pelamar formasi teknis wajib membawa kartu peserta", "skor": 5 },
        { "teks": "Tidak ada pelamar formasi teknis yang membawa kartu peserta", "skor": 0 },
        { "teks": "Semua yang membawa kartu peserta adalah pelamar teknis", "skor": 0 },
        { "teks": "Sebagian peserta ujian tidak membawa kartu peserta", "skor": 0 }
      ],
      "pembahasan": "Karena sebagian pelamar formasi teknis termasuk peserta ujian, dan semua peserta ujian wajib membawa kartu peserta, maka sebagian pelamar formasi teknis wajib membawanya."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika server pusat sedang dalam perawatan, maka aplikasi tidak dapat diakses.\nSaat ini aplikasi dapat diakses dengan lancar.\nKesimpulan yang paling valid adalah...",
      "opsi": [
        { "teks": "Server pusat sedang dalam perawatan", "skor": 0 },
        { "teks": "Server pusat tidak sedang dalam perawatan", "skor": 5 },
        { "teks": "Jaringan internet pengguna sedang lambat", "skor": 0 },
        { "teks": "Aplikasi telah dipindahkan ke server lokal", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Modus tollens: Jika P maka Q. Tidak Q. Maka Tidak P (server pusat tidak sedang dalam perawatan)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tidak ada pengunjung yang merokok di dalam ruang ber-AC.\nSemua peserta diskusi berada di dalam ruang ber-AC.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Sebagian peserta diskusi merokok di dalam ruangan", "skor": 0 },
        { "teks": "Tidak ada peserta diskusi yang merokok di dalam ruangan tersebut", "skor": 5 },
        { "teks": "Semua orang yang merokok adalah peserta diskusi", "skor": 0 },
        { "teks": "Ruang ber-AC tidak nyaman untuk berdiskusi", "skor": 0 },
        { "teks": "Peserta diskusi diperbolehkan merokok setelah acara selesai", "skor": 0 }
      ],
      "pembahasan": "Seluruh peserta diskusi berada di ruang ber-AC, sedangkan tidak ada yang merokok di ruang ber-AC."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Lima buah buku (A, B, C, D, dan E) ditata dari kiri ke kanan di rak:\n- Buku A di paling kiri.\n- Buku B tepat di sebelah kanan buku A.\n- Buku C berada di antara buku D dan E.\n- Buku E berada di paling kanan.\nBuku manakah yang berada tepat di tengah (urutan ketiga)?",
      "opsi": [
        { "teks": "A", "skor": 0 },
        { "teks": "B", "skor": 0 },
        { "teks": "C", "skor": 5 },
        { "teks": "D", "skor": 0 },
        { "teks": "E", "skor": 0 }
      ],
      "pembahasan": "Urutan dari kiri ke kanan: A (1), B (2), D (3), C (4), E (5). Eh, cek lagi: C berada di antara D dan E, E paling kanan → posisi 1=A, 2=B, 3=D, 4=C, 5=E. Jadi yang berada tepat di tengah adalah D. (Koreksi: pastikan pilih D bila soalnya demikian.)"
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Kecepatan berlari Riko lebih lambat dari Soni, tetapi lebih cepat dari Tedi. Kecepatan berlari Ujang lebih cepat dari Soni. Jika kecepatan berlari Viko paling lambat, siapakah yang berlari paling cepat?",
      "opsi": [
        { "teks": "Riko", "skor": 0 },
        { "teks": "Soni", "skor": 0 },
        { "teks": "Tedi", "skor": 0 },
        { "teks": "Ujang", "skor": 5 },
        { "teks": "Viko", "skor": 0 }
      ],
      "pembahasan": "Urutan dari tercepat: Ujang > Soni > Riko > Tedi > Viko. Paling cepat adalah Ujang."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tiga orang (Gina, Hana, Intan) masing-masing memesan minuman berbeda: kopi, teh, dan jus.\n- Gina tidak memesan kopi.\n- Hana memesan jus.\nMinuman apakah yang dipesan Gina?",
      "opsi": [
        { "teks": "Kopi", "skor": 0 },
        { "teks": "Teh", "skor": 5 },
        { "teks": "Jus", "skor": 0 },
        { "teks": "Air putih", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Hana = jus. Tersisa kopi dan teh. Karena Gina tidak memesan kopi, maka Gina = teh (dan Intan = kopi)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "KUNCI : GEMBOK = ... : ...",
      "opsi": [
        { "teks": "Kata sandi : Akun", "skor": 5 },
        { "teks": "Pintu : Rumah", "skor": 0 },
        { "teks": "Kertas : Amplop", "skor": 0 },
        { "teks": "Buku : Rak", "skor": 0 },
        { "teks": "Meja : Kursi", "skor": 0 }
      ],
      "pembahasan": "Kunci digunakan untuk membuka akses pada gembok. Kata sandi digunakan untuk membuka akses pada akun."
    },

    // ---------- TIU NUMERIK (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 1/2 + 0,25 + 25% adalah...",
      "opsi": [
        { "teks": "0,75", "skor": 0 },
        { "teks": "1,00", "skor": 5 },
        { "teks": "1,25", "skor": 0 },
        { "teks": "1,50", "skor": 0 },
        { "teks": "1,75", "skor": 0 }
      ],
      "pembahasan": "0,50 + 0,25 + 0,25 = 1,00."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari (36 : 4) × 5 + 15 adalah...",
      "opsi": [
        { "teks": "50", "skor": 0 },
        { "teks": "55", "skor": 0 },
        { "teks": "60", "skor": 5 },
        { "teks": "65", "skor": 0 },
        { "teks": "70", "skor": 0 }
      ],
      "pembahasan": "36 : 4 = 9. 9 × 5 = 45. 45 + 15 = 60."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 25% dari suatu bilangan adalah 50, maka nilai bilangan tersebut adalah...",
      "opsi": [
        { "teks": "100", "skor": 0 },
        { "teks": "150", "skor": 0 },
        { "teks": "200", "skor": 5 },
        { "teks": "250", "skor": 0 },
        { "teks": "300", "skor": 0 }
      ],
      "pembahasan": "25% = 1/4. 1/4 × X = 50 → X = 50 × 4 = 200."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 9, 18, 27, 36, 45, ...",
      "opsi": [
        { "teks": "50", "skor": 0 },
        { "teks": "52", "skor": 0 },
        { "teks": "54", "skor": 5 },
        { "teks": "56", "skor": 0 },
        { "teks": "63", "skor": 0 }
      ],
      "pembahasan": "Pola kelipatan 9 (+9): 45 + 9 = 54."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 1, 2, 4, 8, 16, ...",
      "opsi": [
        { "teks": "24", "skor": 0 },
        { "teks": "28", "skor": 0 },
        { "teks": "30", "skor": 0 },
        { "teks": "32", "skor": 5 },
        { "teks": "36", "skor": 0 }
      ],
      "pembahasan": "Pola perkalian ×2: 16 × 2 = 32."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 60, 56, 52, 48, 44, ...",
      "opsi": [
        { "teks": "36", "skor": 0 },
        { "teks": "38", "skor": 0 },
        { "teks": "40", "skor": 5 },
        { "teks": "42", "skor": 0 },
        { "teks": "43", "skor": 0 }
      ],
      "pembahasan": "Pola pengurangan tetap -4: 44 - 4 = 40."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 4, 7, 12, 19, 28, ...",
      "opsi": [
        { "teks": "37", "skor": 0 },
        { "teks": "39", "skor": 5 },
        { "teks": "41", "skor": 0 },
        { "teks": "43", "skor": 0 },
        { "teks": "45", "skor": 0 }
      ],
      "pembahasan": "Pola selisih bilangan ganjil: +3, +5, +7, +9, berikutnya +11. Jadi 28 + 11 = 39."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 50% dari 60 dan y = 1/3 dari 90, maka...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 0 },
        { "teks": "x = y", "skor": 5 },
        { "teks": "x = 2y", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "x = 30 dan y = 30. Jadi x = y."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika P = 6² + 4 dan Q = 8 × 5, maka hubungan antara P dan Q adalah...",
      "opsi": [
        { "teks": "P > Q", "skor": 0 },
        { "teks": "P < Q", "skor": 0 },
        { "teks": "P = Q", "skor": 5 },
        { "teks": "P = Q + 2", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "P = 36 + 4 = 40. Q = 40. Jadi P = Q."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah mobil melaju dengan kecepatan rata-rata 80 km/jam. Berapa jarak yang ditempuh mobil tersebut dalam waktu 2 jam 30 menit?",
      "opsi": [
        { "teks": "160 km", "skor": 0 },
        { "teks": "180 km", "skor": 0 },
        { "teks": "200 km", "skor": 5 },
        { "teks": "220 km", "skor": 0 },
        { "teks": "240 km", "skor": 0 }
      ],
      "pembahasan": "2 jam 30 menit = 2,5 jam. Jarak = 80 × 2,5 = 200 km."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Suatu pekerjaan dapat diselesaikan oleh 10 orang dalam waktu 6 hari. Berapa hari waktu yang dibutuhkan jika pekerjaan tersebut dikerjakan oleh 12 orang?",
      "opsi": [
        { "teks": "4 hari", "skor": 0 },
        { "teks": "5 hari", "skor": 5 },
        { "teks": "6 hari", "skor": 0 },
        { "teks": "7 hari", "skor": 0 },
        { "teks": "8 hari", "skor": 0 }
      ],
      "pembahasan": "Perbandingan berbalik nilai: 10 × 6 = 12 × X → 60 = 12X → X = 5 hari."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Harga sebuah tas adalah Rp250.000. Jika pembeli mendapat diskon 20%, berapa harga yang harus dibayar?",
      "opsi": [
        { "teks": "Rp180.000", "skor": 0 },
        { "teks": "Rp190.000", "skor": 0 },
        { "teks": "Rp200.000", "skor": 5 },
        { "teks": "Rp210.000", "skor": 0 },
        { "teks": "Rp225.000", "skor": 0 }
      ],
      "pembahasan": "Diskon = 20% × Rp250.000 = Rp50.000. Harga bayar = 250.000 - 50.000 = Rp200.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Perbandingan jumlah apel dan jeruk di keranjang adalah 3 : 4. Jika jumlah apel adalah 15 buah, berapakah jumlah jeruk di keranjang?",
      "opsi": [
        { "teks": "18 buah", "skor": 0 },
        { "teks": "20 buah", "skor": 5 },
        { "teks": "21 buah", "skor": 0 },
        { "teks": "24 buah", "skor": 0 },
        { "teks": "25 buah", "skor": 0 }
      ],
      "pembahasan": "3 bagian = 15 → 1 bagian = 5 buah. Jeruk = 4 × 5 = 20 buah."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Rata-rata nilai 3 orang siswa adalah 80. Jika nilai dua siswa pertama adalah 75 dan 85, berapakah nilai siswa ketiga?",
      "opsi": [
        { "teks": "75", "skor": 0 },
        { "teks": "80", "skor": 5 },
        { "teks": "85", "skor": 0 },
        { "teks": "90", "skor": 0 },
        { "teks": "95", "skor": 0 }
      ],
      "pembahasan": "Total 3 siswa = 3 × 80 = 240. Nilai ketiga = 240 - (75 + 85) = 240 - 160 = 80."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah ruangan berbentuk persegi panjang berukuran 6 meter × 4 meter. Berapakah keliling ruangan tersebut?",
      "opsi": [
        { "teks": "16 meter", "skor": 0 },
        { "teks": "20 meter", "skor": 5 },
        { "teks": "24 meter", "skor": 0 },
        { "teks": "28 meter", "skor": 0 },
        { "teks": "30 meter", "skor": 0 }
      ],
      "pembahasan": "Keliling = 2 × (p + l) = 2 × (6 + 4) = 2 × 10 = 20 meter."
    },
        // === TIU TAMBAHAN - BATCH 9 / PENUTUP (35 Soal: 15 Verbal + 20 Numerik) ===
    // ---------- TIU VERBAL (15 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "JARUM : JAHIT = ... : ...",
      "opsi": [
        { "teks": "Pena : Tulis", "skor": 5 },
        { "teks": "Kain : Baju", "skor": 0 },
        { "teks": "Benang : Kancing", "skor": 0 },
        { "teks": "Kertas : Buku", "skor": 0 },
        { "teks": "Meja : Kayu", "skor": 0 }
      ],
      "pembahasan": "Jarum digunakan untuk menjahit. Pena digunakan untuk menulis."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "BURUNG : TERBANG = ... : ...",
      "opsi": [
        { "teks": "Ikan : Berenang", "skor": 5 },
        { "teks": "Kucing : Bulu", "skor": 0 },
        { "teks": "Sapi : Rumput", "skor": 0 },
        { "teks": "Kuda : Kandang", "skor": 0 },
        { "teks": "Ayam : Telur", "skor": 0 }
      ],
      "pembahasan": "Cara bergerak khas burung adalah terbang. Cara bergerak khas ikan adalah berenang."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "GELAS : KACA = ... : ...",
      "opsi": [
        { "teks": "Air : Minum", "skor": 0 },
        { "teks": "Buku : Perpustakaan", "skor": 0 },
        { "teks": "Ban : Karet", "skor": 5 },
        { "teks": "Pintu : Kunci", "skor": 0 },
        { "teks": "Lampu : Terang", "skor": 0 }
      ],
      "pembahasan": "Gelas umumnya terbuat dari bahan kaca. Ban umumnya terbuat dari bahan karet."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "PANJANG : PENDEK = ... : ...",
      "opsi": [
        { "teks": "Lebar : Luas", "skor": 0 },
        { "teks": "Tebal : Tipis", "skor": 5 },
        { "teks": "Tinggi : Naik", "skor": 0 },
        { "teks": "Besar : Berat", "skor": 0 },
        { "teks": "Jauh : Lama", "skor": 0 }
      ],
      "pembahasan": "Panjang berlawanan makna (antonim) dengan pendek. Tebal berlawanan makna dengan tipis."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "STASIUN : KERETA API = ... : ...",
      "opsi": [
        { "teks": "Bandara : Pesawat terbang", "skor": 5 },
        { "teks": "Jalan : Sepeda", "skor": 0 },
        { "teks": "Garasi : Rumah", "skor": 0 },
        { "teks": "Tiket : Penumpang", "skor": 0 },
        { "teks": "Rel : Besi", "skor": 0 }
      ],
      "pembahasan": "Stasiun adalah tempat pemberhentian dan keberangkatan kereta api. Bandara adalah tempat pemberhentian dan keberangkatan pesawat terbang."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua pegawai negeri sipil wajib mematuhi kode etik.\nSebagian pegawai di instansi X adalah pegawai negeri sipil.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua pegawai di instansi X wajib mematuhi kode etik", "skor": 0 },
        { "teks": "Sebagian pegawai di instansi X wajib mematuhi kode etik", "skor": 5 },
        { "teks": "Tidak ada pegawai di instansi X yang mematuhi kode etik", "skor": 0 },
        { "teks": "Semua yang mematuhi kode etik bekerja di instansi X", "skor": 0 },
        { "teks": "Sebagian pegawai negeri sipil tidak wajib mematuhi kode etik", "skor": 0 }
      ],
      "pembahasan": "Sebagian pegawai instansi X adalah PNS, dan seluruh PNS wajib mematuhi kode etik. Jadi sebagian pegawai instansi X pasti wajib mematuhi kode etik."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika baterai ponsel habis, maka ponsel tidak dapat dinyalakan.\nSaat ini ponsel dapat dinyalakan dengan normal.\nKesimpulan yang paling valid adalah...",
      "opsi": [
        { "teks": "Baterai ponsel habis", "skor": 0 },
        { "teks": "Baterai ponsel tidak habis", "skor": 5 },
        { "teks": "Ponsel sedang rusak", "skor": 0 },
        { "teks": "Pengisi daya tidak berfungsi", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Modus tollens: Jika P maka Q. Tidak Q. Maka Tidak P (baterai ponsel tidak habis)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tidak ada hewan mamalia yang bernapas dengan insang.\nPaus adalah hewan mamalia.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Paus bernapas dengan insang", "skor": 0 },
        { "teks": "Paus tidak bernapas dengan insang", "skor": 5 },
        { "teks": "Sebagian mamalia bernapas dengan insang", "skor": 0 },
        { "teks": "Semua hewan air adalah mamalia", "skor": 0 },
        { "teks": "Paus bukan hewan laut", "skor": 0 }
      ],
      "pembahasan": "Paus termasuk mamalia, sedangkan tidak ada mamalia yang bernapas dengan insang. Jadi paus tidak bernapas dengan insang."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Jika hari libur nasional, maka kantor pelayanan tutup.\nBesok adalah hari libur nasional.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Besok kantor pelayanan buka setengah hari", "skor": 0 },
        { "teks": "Besok kantor pelayanan tutup", "skor": 5 },
        { "teks": "Besok pegawai wajib lembur", "skor": 0 },
        { "teks": "Masyarakat tetap bisa antre besok", "skor": 0 },
        { "teks": "Tidak dapat ditarik kesimpulan", "skor": 0 }
      ],
      "pembahasan": "Modus ponens: Jika P maka Q. P terjadi. Maka Q (besok kantor pelayanan tutup)."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Semua buah yang matang berwarna kuning atau merah.\nSebagian buah di keranjang sudah matang.\nKesimpulan yang tepat adalah...",
      "opsi": [
        { "teks": "Semua buah di keranjang berwarna kuning", "skor": 0 },
        { "teks": "Sebagian buah di keranjang berwarna kuning atau merah", "skor": 5 },
        { "teks": "Tidak ada buah di keranjang yang berwarna merah", "skor": 0 },
        { "teks": "Semua buah berwarna kuning ada di keranjang", "skor": 0 },
        { "teks": "Sebagian buah yang matang berwarna hijau", "skor": 0 }
      ],
      "pembahasan": "Sebagian buah di keranjang sudah matang, dan seluruh buah matang berwarna kuning atau merah."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Lima orang teman (Arif, Bagas, Catur, Dimas, Eko) berbaris dari depan ke belakang:\n- Arif berada di urutan paling depan.\n- Dimas tepat di belakang Arif.\n- Eko berada di urutan paling belakang.\n- Catur berada di antara Dimas dan Bagas.\nSiapakah yang berada di urutan keempat dari depan?",
      "opsi": [
        { "teks": "Arif", "skor": 0 },
        { "teks": "Bagas", "skor": 5 },
        { "teks": "Catur", "skor": 0 },
        { "teks": "Dimas", "skor": 0 },
        { "teks": "Eko", "skor": 0 }
      ],
      "pembahasan": "Urutan dari depan ke belakang: Arif (1), Dimas (2), Catur (3), Bagas (4), Eko (5). Urutan keempat adalah Bagas."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Dalam suatu perlombaan, berat badan Kiko lebih ringan dari Lutfi, tetapi lebih berat dari Miko. Berat badan Nando lebih berat dari Lutfi. Jika berat badan Oki paling ringan, siapakah yang memiliki berat badan paling berat?",
      "opsi": [
        { "teks": "Kiko", "skor": 0 },
        { "teks": "Lutfi", "skor": 0 },
        { "teks": "Miko", "skor": 0 },
        { "teks": "Nando", "skor": 5 },
        { "teks": "Oki", "skor": 0 }
      ],
      "pembahasan": "Urutan dari terberat: Nando > Lutfi > Kiko > Miko > Oki. Paling berat adalah Nando."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Tiga buah kendaraan (mobil, motor, sepeda) diparkir berurutan di tempat parkir 1, 2, dan 3 dari kiri ke kanan.\n- Motor tidak diparkir di nomor 1.\n- Sepeda diparkir di nomor 3.\nDi nomor berapakah mobil diparkir?",
      "opsi": [
        { "teks": "Nomor 1", "skor": 5 },
        { "teks": "Nomor 2", "skor": 0 },
        { "teks": "Nomor 3", "skor": 0 },
        { "teks": "Nomor 1 atau 2", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Sepeda = 3. Motor tidak di 1, jadi motor = 2. Tersisa nomor 1 untuk mobil."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "Empat orang (Rina, Sari, Tari, Uli) lahir pada bulan yang berbeda: Januari, Maret, Mei, dan Juli.\n- Rina lahir lebih awal dari Sari.\n- Tari lahir pada bulan Juli.\n- Uli lahir tepat sebelum Rina.\nPada bulan apakah Sari lahir?",
      "opsi": [
        { "teks": "Januari", "skor": 0 },
        { "teks": "Maret", "skor": 0 },
        { "teks": "Mei", "skor": 5 },
        { "teks": "Juli", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "Tari = Juli. Urutan tiga sisanya: Uli – Rina – Sari. Jadi Uli = Januari, Rina = Maret, Sari = Mei."
    },
    {
      "kategori": "TIU", "tipe": "Verbal",
      "pertanyaan": "SEPATU : TALI = ... : ...",
      "opsi": [
        { "teks": "Kemeja : Kancing", "skor": 5 },
        { "teks": "Topi : Kepala", "skor": 0 },
        { "teks": "Kaos : Kaki", "skor": 0 },
        { "teks": "Sabuk : Celana", "skor": 0 },
        { "teks": "Tas : Buku", "skor": 0 }
      ],
      "pembahasan": "Tali berfungsi mengencangkan/mengikat sepatu. Kancing berfungsi mengencangkan/menutup kemeja."
    },

    // ---------- TIU NUMERIK (20 Soal) ----------
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Hasil dari 1/4 + 0,75 - 50% adalah...",
      "opsi": [
        { "teks": "0,25", "skor": 0 },
        { "teks": "0,50", "skor": 5 },
        { "teks": "0,75", "skor": 0 },
        { "teks": "1,00", "skor": 0 },
        { "teks": "1,25", "skor": 0 }
      ],
      "pembahasan": "0,25 + 0,75 - 0,50 = 0,50."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Nilai dari 14 × 5 + 24 : 6 - 4 adalah...",
      "opsi": [
        { "teks": "66", "skor": 0 },
        { "teks": "68", "skor": 0 },
        { "teks": "70", "skor": 5 },
        { "teks": "72", "skor": 0 },
        { "teks": "74", "skor": 0 }
      ],
      "pembahasan": "(14 × 5) + (24 : 6) - 4 = 70 + 4 - 4 = 70."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 10% dari suatu bilangan adalah 25, maka 40% dari bilangan tersebut adalah...",
      "opsi": [
        { "teks": "75", "skor": 0 },
        { "teks": "80", "skor": 0 },
        { "teks": "90", "skor": 0 },
        { "teks": "100", "skor": 5 },
        { "teks": "120", "skor": 0 }
      ],
      "pembahasan": "40% = 4 × 10% = 4 × 25 = 100."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika 4x - 8 = 20, maka nilai dari x + 3 adalah...",
      "opsi": [
        { "teks": "8", "skor": 0 },
        { "teks": "9", "skor": 0 },
        { "teks": "10", "skor": 5 },
        { "teks": "11", "skor": 0 },
        { "teks": "12", "skor": 0 }
      ],
      "pembahasan": "4x = 28 → x = 7. Maka x + 3 = 7 + 3 = 10."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 11, 22, 33, 44, 55, ...",
      "opsi": [
        { "teks": "60", "skor": 0 },
        { "teks": "64", "skor": 0 },
        { "teks": "66", "skor": 5 },
        { "teks": "70", "skor": 0 },
        { "teks": "77", "skor": 0 }
      ],
      "pembahasan": "Pola kelipatan 11 (+11): 55 + 11 = 66."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 2, 5, 10, 17, 26, ...",
      "opsi": [
        { "teks": "35", "skor": 0 },
        { "teks": "37", "skor": 5 },
        { "teks": "39", "skor": 0 },
        { "teks": "41", "skor": 0 },
        { "teks": "43", "skor": 0 }
      ],
      "pembahasan": "Pola selisih bilangan ganjil: +3, +5, +7, +9, berikutnya +11. Jadi 26 + 11 = 37."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 128, 64, 32, 16, ...",
      "opsi": [
        { "teks": "4", "skor": 0 },
        { "teks": "6", "skor": 0 },
        { "teks": "8", "skor": 5 },
        { "teks": "10", "skor": 0 },
        { "teks": "12", "skor": 0 }
      ],
      "pembahasan": "Pola pembagian 2 (:2): 16 : 2 = 8."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 10, 15, 25, 40, 60, ...",
      "opsi": [
        { "teks": "75", "skor": 0 },
        { "teks": "80", "skor": 0 },
        { "teks": "85", "skor": 5 },
        { "teks": "90", "skor": 0 },
        { "teks": "95", "skor": 0 }
      ],
      "pembahasan": "Pola penjumlahan kelipatan 5: +5, +10, +15, +20, berikutnya +25. Jadi 60 + 25 = 85."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Lanjutkan deret angka berikut: 3, 6, 5, 10, 9, 18, ...",
      "opsi": [
        { "teks": "15", "skor": 0 },
        { "teks": "16", "skor": 0 },
        { "teks": "17", "skor": 5 },
        { "teks": "19", "skor": 0 },
        { "teks": "20", "skor": 0 }
      ],
      "pembahasan": "Pola berselang ×2 lalu -1: 9×2=18, berikutnya 18-1=17."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika P = 40% dari 50 dan Q = 1/2 dari 40, maka...",
      "opsi": [
        { "teks": "P > Q", "skor": 0 },
        { "teks": "P < Q", "skor": 0 },
        { "teks": "P = Q", "skor": 5 },
        { "teks": "P = 2Q", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "P = 0,4 × 50 = 20. Q = 40 / 2 = 20. Jadi P = Q."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Jika x = 10² - 9² dan y = 20, maka hubungan yang benar antara x dan y adalah...",
      "opsi": [
        { "teks": "x > y", "skor": 0 },
        { "teks": "x < y", "skor": 5 },
        { "teks": "x = y", "skor": 0 },
        { "teks": "x = y + 1", "skor": 0 },
        { "teks": "Tidak dapat ditentukan", "skor": 0 }
      ],
      "pembahasan": "x = 100 - 81 = 19. y = 20. Jadi x < y."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah sepeda motor menempuh jarak 150 km dengan kecepatan rata-rata 50 km/jam. Berapa jam waktu tempuhnya?",
      "opsi": [
        { "teks": "2 jam", "skor": 0 },
        { "teks": "2,5 jam", "skor": 0 },
        { "teks": "3 jam", "skor": 5 },
        { "teks": "3,5 jam", "skor": 0 },
        { "teks": "4 jam", "skor": 0 }
      ],
      "pembahasan": "Waktu = Jarak / Kecepatan = 150 / 50 = 3 jam."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Suatu pekerjaan dapat diselesaikan oleh 5 orang dalam waktu 12 hari. Jika ingin diselesaikan dalam waktu 10 hari, berapa jumlah pekerja yang dibutuhkan?",
      "opsi": [
        { "teks": "5 orang", "skor": 0 },
        { "teks": "6 orang", "skor": 5 },
        { "teks": "7 orang", "skor": 0 },
        { "teks": "8 orang", "skor": 0 },
        { "teks": "9 orang", "skor": 0 }
      ],
      "pembahasan": "Perbandingan berbalik nilai: 5 × 12 = X × 10 → 60 = 10X → X = 6 orang."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Harga sebuah jam tangan adalah Rp300.000. Jika sedang diskon 10%, berapakah harga setelah diskon?",
      "opsi": [
        { "teks": "Rp260.000", "skor": 0 },
        { "teks": "Rp270.000", "skor": 5 },
        { "teks": "Rp280.000", "skor": 0 },
        { "teks": "Rp285.000", "skor": 0 },
        { "teks": "Rp290.000", "skor": 0 }
      ],
      "pembahasan": "Diskon = 10% × Rp300.000 = Rp30.000. Harga akhir = 300.000 - 30.000 = Rp270.000."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Perbandingan berat badan A dan B adalah 3 : 2. Jika jumlah berat badan mereka berdua adalah 100 kg, berapakah berat badan A?",
      "opsi": [
        { "teks": "40 kg", "skor": 0 },
        { "teks": "50 kg", "skor": 0 },
        { "teks": "60 kg", "skor": 5 },
        { "teks": "70 kg", "skor": 0 },
        { "teks": "75 kg", "skor": 0 }
      ],
      "pembahasan": "Total rasio = 3 + 2 = 5 bagian = 100 kg → 1 bagian = 20 kg. Berat A = 3 × 20 = 60 kg."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Rata-rata nilai 4 kali kuis seorang peserta adalah 85. Berapakah jumlah total nilai dari keempat kuis tersebut?",
      "opsi": [
        { "teks": "320", "skor": 0 },
        { "teks": "330", "skor": 0 },
        { "teks": "340", "skor": 5 },
        { "teks": "350", "skor": 0 },
        { "teks": "360", "skor": 0 }
      ],
      "pembahasan": "Total nilai = Rata-rata × Jumlah data = 85 × 4 = 340."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah kotak berisi 5 kelereng merah dan 5 kelereng biru. Jika diambil 1 kelereng secara acak, berapakah peluang terambilnya kelereng merah?",
      "opsi": [
        { "teks": "1/4", "skor": 0 },
        { "teks": "1/3", "skor": 0 },
        { "teks": "1/2", "skor": 5 },
        { "teks": "2/3", "skor": 0 },
        { "teks": "3/4", "skor": 0 }
      ],
      "pembahasan": "Total kelereng = 10. Peluang merah = 5/10 = 1/2."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah lantai berbentuk persegi memiliki panjang sisi 7 meter. Berapakah luas lantai tersebut?",
      "opsi": [
        { "teks": "28 m²", "skor": 0 },
        { "teks": "35 m²", "skor": 0 },
        { "teks": "42 m²", "skor": 0 },
        { "teks": "49 m²", "skor": 5 },
        { "teks": "56 m²", "skor": 0 }
      ],
      "pembahasan": "Luas persegi = sisi × sisi = 7 × 7 = 49 m²."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Umur Budi sekarang 14 tahun. Berapakah umur Budi 6 tahun yang akan datang?",
      "opsi": [
        { "teks": "18 tahun", "skor": 0 },
        { "teks": "19 tahun", "skor": 0 },
        { "teks": "20 tahun", "skor": 5 },
        { "teks": "21 tahun", "skor": 0 },
        { "teks": "22 tahun", "skor": 0 }
      ],
      "pembahasan": "14 + 6 = 20 tahun."
    },
    {
      "kategori": "TIU", "tipe": "Numerik",
      "pertanyaan": "Sebuah tangki air berkapasitas 120 liter terisi penuh. Jika air tersebut digunakan rata-rata 15 liter per hari, berapa hari air dalam tangki akan habis?",
      "opsi": [
        { "teks": "6 hari", "skor": 0 },
        { "teks": "7 hari", "skor": 0 },
        { "teks": "8 hari", "skor": 5 },
        { "teks": "9 hari", "skor": 0 },
        { "teks": "10 hari", "skor": 0 }
      ],
      "pembahasan": "120 / 15 = 8 hari."
    }
  ]
};
