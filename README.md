# 🛡️ CyberByte Island 3D — Game Edukasi & Asesmen Informatika

Game 3D interaktif berbasis web (**Three.js + Node.js**) untuk mata pelajaran **Informatika** dengan materi **Dampak Sosial Informatika & Keamanan Siber**.

## ✨ Fitur Utama
- **Dunia Pulau 3D Interaktif ("Pulau CyberByte")** lengkap dengan ornamen informatika: lantai papan sirkuit (PCB), Menara Rak Server dengan LED berkedip, Pemancar Wi-Fi beranimasi, Monumen Chip CPU, Monumen Perisai Siber, pohon digital, simbol biner melayang, 20 Data Orbs, dan Glitch-Bot pemberi tips.
- **Karakter 3D Lucu & Ekspresif ("Bibo si Cyber-Bot")** yang bisa ganti 4 warna skin, berkedip otomatis, tersenyum `^ ^` saat benar, pusing `> <` saat salah, berjalan, dan melompat.
- **Media Pembelajaran Terintegrasi (4 Zona + E-Modul Lengkap)**:
  1. **Zona 1:** Dampak Sosial Informatika & Jejak Digital + *Simulator Jejak Digital*
  2. **Zona 2:** Etika Digital, Hoaks & HKI + *Lab Cek Fakta Interaktif*
  3. **Zona 3:** Ancaman Keamanan Siber (Malware, Phishing, Ransomware, DDoS) + *Detektor Phishing Interaktif*
  4. **Zona 4:** Proteksi Data, CIA Triad, Password, 2FA & Enkripsi + *Lab Kekuatan Password & Caesar Cipher*
  5. **Zona 5 (Portal Ujian Akhir):** 8 Soal Studi Kasus Komprehensif (HOTS)
- **Asesmen Otomatis (Total 20 Soal)** dengan pembahasan langsung, Sertifikat Digital (bisa cetak PDF), dan **Dashboard Guru (`/guru.html`)** yang bisa mengekspor rekap nilai ke CSV/Excel.

---

## 💻 Cara Menjalankan di VS Code (Lokal)
1. Ekstrak file `.zip` ini, lalu buka folder `cyberbyte-3d-game` di **VS Code**.
2. Buka Terminal di VS Code (`Ctrl + \``).
3. Jalankan perintah (tidak perlu `npm install` karena server menggunakan modul bawaan Node.js!):
   ```bash
   npm start
   ```
4. Buka browser dan kunjungi:
   - **Game Siswa:** `http://localhost:3000`
   - **Dashboard Guru:** `http://localhost:3000/guru.html` (PIN reset default: `1234`)

---

## 🚀 Cara Deploy ke Railway (Gratis & Cepat)
Project ini sudah disiapkan lengkap dengan `package.json`, `railway.json`, dan binding `0.0.0.0` + `process.env.PORT`.

1. Buat repository baru di **GitHub**, lalu upload/push isi folder `cyberbyte-3d-game` ke repo tersebut:
   ```bash
   git init
   git add .
   git commit -m "Deploy CyberByte 3D Informatics Game"
   git branch -M main
   git remote add origin https://github.com/USERNAME_KAMU/NAMA_REPO.git
   git push -u origin main
   ```
2. Masuk ke **[railway.app](https://railway.app)** → klik **New Project** → pilih **Deploy from GitHub repo**.
3. Pilih repository kamu. Railway akan otomatis mendeteksi Node.js dan menjalankan `npm start`.
4. Setelah status **Active**, buka tab **Settings → Networking → Generate Domain** untuk mendapatkan link publik (`https://xxxx.up.railway.app`).
5. *(Opsional)* Untuk mengganti PIN reset Dashboard Guru, tambahkan Environment Variable `TEACHER_PIN` di tab **Variables** pada Railway.

---

## ✏️ Cara Kustomisasi Materi / Soal
- Semua materi belajar dan 20 soal asesmen ada di file `public/js/data.js`. Kamu bisa mengedit teks, menambah soal, atau menyesuaikan level kelas SMP/SMA dengan sangat mudah!
