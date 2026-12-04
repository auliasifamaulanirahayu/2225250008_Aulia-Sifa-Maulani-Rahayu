# Desain Pembelajaran — MATH-MISSION

## 1. Kurikulum

**Kurikulum Merdeka, Fase D (kelas VII–IX), elemen Aljabar.** Capaian Pembelajaran pada elemen ini mencakup
kemampuan menyatakan situasi ke dalam bentuk aljabar dan menyelesaikan persamaan linear satu variabel.
Rujukan buku: *Matematika SMP/MTs Kelas VII* (Dicky Susanto, dkk., 2022, Kemdikbudristek), bagian PLSV.

> Sebelum dipakai dalam skripsi/laporan, kutip rumusan CP resmi terbaru dari keputusan BSKAP yang berlaku
> secara utuh, dan sesuaikan nomor halaman buku.

### Tujuan pembelajaran (TP) dan indikator

| TP | Tujuan | Indikator | Misi |
|---|---|---|---|
| TP1 | Mengenali bentuk PLSV dan memahami persamaan sebagai keseimbangan | Membedakan PLSV dan bukan PLSV; menentukan operasi yang menjaga timbangan seimbang | 01 |
| TP2 | Memahami variabel sebagai wakil bilangan yang belum diketahui | Menyatakan "suatu bilangan ditambah 3 hasilnya 10" sebagai x + 3 = 10 | 02 |
| TP3 | Mengidentifikasi informasi yang diketahui dan ditanyakan | Memilih informasi yang relevan, termasuk mengabaikan informasi tak terpakai | 03 |
| TP4 | Memodelkan masalah kontekstual menjadi PLSV | Menentukan variabel dan menyusun persamaan | 04 |
| TP5 | Menyelesaikan PLSV bentuk ax + b = c dan variabel di kedua ruas | Operasi pada kedua ruas; mengumpulkan suku sejenis | 05 |
| TP6 | Memahami perubahan tanda | Menyelesaikan persamaan dengan bilangan negatif; menjelaskan pindah ruas sebagai hasil operasi kedua ruas | 06 |
| TP7 | Menyelesaikan PLSV dengan kurung dan pecahan; memecahkan masalah literasi dan menilai kewajaran | Sifat distributif, mengalikan dengan KPK, menafsirkan jawaban | 07 |

## 2. Model pembelajaran: Rigorous Mathematical Thinking (RMT)

Model pembelajaran MATH-MISSION adalah **RMT** (Kinard & Kozulin, 2008; arahan dosen pembimbing, menggantikan PBL).
RMT memadukan teori sosiokultural **Vygotsky** (alat psikologis, konsep ilmiah, Learning Activity) dengan **Feuerstein**
(fungsi kognitif, Mediated Learning Experience). Ringkasan teori dan rincian penerapan: [RMT.md](RMT.md).

### 2.1 Fase fungsi kognitif dan siklus penyelidikan dalam Misi Utama

| Tahap | Fase kognitif | Aktivitas RMT |
|---|---|---|
| Pahami | **Input** | Analisis tugas: diketahui, ditanya, informasi tak terpakai |
| Modelkan | **Elaborasi** | Representasi: memisalkan x, menyusun persamaan |
| Selesaikan | **Elaborasi** | Manipulasi & perencanaan tindakan: pilih operasi pada kedua ruas sebelum menghitung |
| Periksa (→ Tafsirkan) | **Output** | Validasi: substitusi, kewajaran, makna di dunia nyata |
| Jelaskan | **Output** | Bahasa matematika yang presisi |
| Refleksi (layar Hasil) | — | Refleksi & metakognisi → Jurnal Belajar |

### 2.2 Mediated Learning Experience (MLE)

| Kriteria | Wujud di aplikasi |
|---|---|
| Intensionalitas & resiprositas | Tujuan pembelajaran di halaman misi; siswa merespons setiap tahap dan mendapat umpan balik "mengapa" |
| Makna | "💡 Mengapa penting?" per misi, mengaitkan konsep sehari-hari dengan konsep ilmiah |
| Transendensi | "🔁 Aturan umum" per misi, ditampilkan lagi di layar Hasil setiap soal |
| Mediasi bertahap | Petunjuk bertingkat berupa pertanyaan terpimpin; AI Tutor sebagai mediator; guru memakai diagnosis fase |

### 2.3 Fungsi kognitif yang dilatih secara khusus
- **Input**: membaca cerita per potong dan menandai diketahui/ditanya.
- **Elaborasi**: model timbangan untuk hubungan kesepadanan; memilih operasi sebelum menghitung.
- **Output**: substitusi wajib; menjelaskan alasan; **menghindari coba-coba**. Dua jawaban salah cepat berturut-turut
  (< 8 detik) memunculkan pertanyaan mediasi "berhenti sejenak".

### 2.4 Diagnosis dan asesmen dinamis
- Guru melihat tingkat kesalahan per fase Input/Elaborasi/Output dan saran mediasi untuk fase terlemah.
- Petunjuk bertingkat selama mengerjakan (pola *cake*); pre-test → aplikasi → post-test (pola *sandwich*).

## 3. Literasi matematika (kerangka PISA 2022)

| Proses literasi | Tahap misi | Contoh aktivitas |
|---|---|---|
| **Merumuskan** situasi secara matematis | Pahami, Modelkan | Menentukan apa yang dimisalkan x, memilih persamaan yang sesuai cerita |
| **Menerapkan** konsep, fakta, prosedur | Selesaikan | Operasi pada kedua ruas di timbangan |
| **Menafsirkan & mengevaluasi** hasil | Periksa | "Apakah harga buku Rp7.000 masuk akal?", substitusi ke cerita |
| **Penalaran matematis** (inti) | Jelaskan ke temanmu | Memberi alasan tiap langkah |

Konteks PISA yang dipakai: **pribadi** (jajan, umur), **pekerjaan** (pedagang, tukang), **sosial** (kegiatan kelas,
iuran), **ilmiah** (suhu, jarak). Setiap soal diberi tag proses dan konteks (lihat CONTENT_BANK).

## 4. Strategi Cognitive Load Theory

### 4.1 Beban intrinsik (IL) — dikelola, bukan dihilangkan
Temuan: siswa harus memahami cerita, memodelkan, dan memindahkan ruas sekaligus (A2).

- **Segmentasi**: soal dipecah menjadi 4 tahap, satu tahap per layar. Hasil tahap sebelumnya tetap tampil
  ringkas di atas layar agar siswa tidak perlu mengingatnya.
- **Urutan sederhana ke kompleks**: bentuk & makna (Mission 01–02), konkret → abstrak (timbangan di Mission 01–02
  sebelum simbol murni), memahami & memodelkan cerita (Mission 03–04) sebelum menyelesaikan bentuk sulit, satu langkah → banyak langkah, cerita pendek → panjang (A4).
- **Pra-pelatihan**: istilah *variabel, ruas, koefisien, konstanta* dikenalkan dengan kartu bergambar sebelum dipakai.
- **Pemanasan prasyarat** bilangan bulat (A3), karena salah tanda sering berasal dari operasi bilangan negatif.

### 4.2 Beban ekstrinsik (EL) — dikurangi
- Instruksi ≤ 2 kalimat (D3); kalimat cerita tampil per potong dengan tombol "Lanjut".
- **Prinsip kedekatan (contiguity)**: label dan angka ditempel langsung pada timbangan, bukan di legenda terpisah.
- **Prinsip koherensi**: tidak ada animasi/hiasan di layar soal; ilustrasi hanya di kartu cerita.
- **Keypad khusus** (angka, x, +, −, =, pecahan) agar tidak bergulat dengan keyboard HP.
- Navigasi konsisten: tombol utama selalu di bawah, satu aksi utama per layar.

### 4.3 Beban germane (GL) — didorong
- **Worked example → faded example** (K2, C5): langkah contoh dikosongkan satu per satu.
- **Variasi konteks** setelah pola dikuasai (B1), agar siswa tidak hanya meniru contoh.
- **Self-explanation**: "Jelaskan ke temanmu" — memilih alasan tiap langkah (C1, C4).
- **Cek mandiri**: substitusi dan pertanyaan kewajaran (C2).
- **Belajar bersama**: Tantangan Tim (C3).
- **Expertise reversal**: siswa yang benar 3 kali berturut-turut tanpa petunjuk langsung melompati worked example
  dan diberi soal lebih menantang.

## 5. Model Timbangan Seimbang

- Ruas kiri dan kanan = dua piring timbangan. Variabel = **kotak misteri** (berlabel x), bilangan = **beban**.
- Bilangan negatif = **balon** (menarik ke atas), sehingga "−5" punya makna fisik.
- Siswa memilih operasi (tambah/kurang/kali/bagi dengan bilangan) yang **selalu diterapkan ke kedua piring**.
- Jika siswa hanya menulis operasi di satu ruas (di mode simbol), timbangan **miring** dan umpan balik muncul.
- Setelah Mission 02, timbangan menjadi opsional (tombol "Lihat timbangan") agar tidak menjadi beban berlebih.
- Jembatan ke "pindah ruas" (mulai Mission 06): animasi menunjukkan bahwa "+5 di kiri hilang dan −5 muncul di kanan" adalah
  hasil mengurangi 5 dari kedua ruas.

## 6. Miskonsepsi PLSV yang dideteksi

| Kode | Miskonsepsi | Contoh | Umpan balik |
|---|---|---|---|
| M1 | Tanda tidak berubah saat memindahkan suku | 3x − 5 = 16 → 3x = 16 − 5 | "Kita mengurangi 5 atau menambah 5 di kedua ruas? Cek timbangannya." |
| M2 | Operasi hanya di satu ruas | x + 7 = 15 → x = 15 | "Ruas kanan juga harus dikurangi 7 agar tetap seimbang." |
| M3 | Membagi hanya sebagian suku | 2x + 4 = 10 → x + 4 = 5 | "Saat membagi, semua suku di ruas itu ikut dibagi." |
| M4 | Mengurangkan koefisien alih-alih membagi | 3x = 21 → x = 18 | "3x artinya 3 dikali x. Lawan dari kali adalah bagi." |
| M5 | Menggabungkan suku tidak sejenis | 5x + 2 = 7x | "5x dan 2 tidak sejenis, jadi tidak bisa dijumlahkan." |
| M6 | Distributif tidak lengkap | 2(x + 3) = 2x + 3 | "Angka 2 dikalikan ke x dan ke 3." |
| M7 | Variabel dimaknai sebagai label benda | "3b berarti 3 buku" | "x adalah **harga** satu buku, bukan bukunya." |
| M8 | Jawaban tidak ditafsirkan ke konteks | menjawab "x = 7" saja | "Jadi, berapa harga satu buku? Tulis dengan satuannya." |

Miskonsepsi dikenali dengan membandingkan jawaban siswa dengan hasil penerapan "langkah salah" yang
didaftarkan per soal (lihat field `misconceptions` di CONTENT_BANK).

## 7. Asesmen
- **Formatif** di aplikasi: bintang per soal (1 = selesai, 2 = petunjuk ≤ 1, 3 = tanpa petunjuk dan benar di
  percobaan pertama), data tahap mana yang salah.
- **Sumatif** di luar aplikasi untuk penelitian: pre-test dan post-test literasi matematika PLSV (lihat TEST_PLAN).
