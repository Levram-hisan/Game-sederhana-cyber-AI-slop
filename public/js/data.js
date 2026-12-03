// Kurikulum Informatika: Dampak Sosial Informatika & Keamanan Siber
// Terdiri dari 4 Zona Belajar + 1 Portal Ujian Akhir (Total 20 Soal Asesmen)

export const BIBO_SKINS = [
  { id: 'cyan', name: 'Cyber Cyan', primary: 0x38bdf8, accent: 0x06b6d4, hex: '#38bdf8' },
  { id: 'mint', name: 'Mint Matrix', primary: 0x34d399, accent: 0x10b981, hex: '#34d399' },
  { id: 'sakura', name: 'Sakura Byte', primary: 0xf472b6, accent: 0xec4899, hex: '#f472b6' },
  { id: 'solar', name: 'Solar Gold', primary: 0xfbbf24, accent: 0xf59e0b, hex: '#fbbf24' }
];

export const GLITCH_TIPS = [
  '💡 Tips Bibo: Jangan pernah klik file .APK dari nomor tidak dikenal (modus undangan nikah/resi paket)!',
  '🔐 Tips Bibo: Aktifkan 2FA (Two-Factor Authentication) agar akun tetap aman meski password bocor!',
  '🌐 Tips Bibo: Selalu cek ikon gembok HTTPS sebelum memasukkan password di sebuah website.',
  '🧠 Tips Bibo: Saring sebelum sharing! Cek sumber berita dulu agar tidak ikut menyebarkan hoaks.',
  '👣 Tips Bibo: Jejak digital bersifat permanen — berpikir dua kali sebelum mengunggah foto atau komentar.',
  '🛡️ Tips Bibo: Gunakan password berbeda untuk tiap akun penting dan hindari tanggal lahir sebagai sandi.'
];

export const ZONES = [
  {
    id: 'zona1',
    shortName: 'Zona 1: Jejak Digital',
    title: 'Menara Literasi & Jejak Digital',
    subtitle: 'Dampak Sosial Informatika & Jejak Digital',
    icon: '🌐',
    color: '#38bdf8',
    colorHex: 0x38bdf8,
    position: { x: -16, z: -13 },
    simType: 'footprint',
    materi: {
      intro: 'Perkembangan informatika mengubah cara kita belajar, bekerja, berbelanja, dan bersosialisasi. Memahami dampak positif, dampak negatif, serta jejak digital membantu kita menjadi warga digital yang cerdas.',
      sections: [
        {
          heading: '1. Dampak Positif & Negatif Informatika',
          cards: [
            {
              badge: 'Dampak Positif',
              tone: 'good',
              points: [
                'Akses pendidikan luas (e-learning, perpustakaan digital, simulasi interaktif).',
                'Kolaborasi lintas wilayah secara real-time (cloud document, video conference).',
                'Efisiensi ekonomi digital (UMKM go-digital, pembayaran non-tunai QRIS).',
                'Kemudahan layanan publik berbasis sistem informasi.'
              ]
            },
            {
              badge: 'Dampak Negatif',
              tone: 'warn',
              points: [
                'Kecanduan gawai & FOMO (Fear of Missing Out) yang mengganggu fokus belajar.',
                'Kesenjangan digital (digital divide) akibat perbedaan akses internet/perangkat.',
                'Penyebaran disinformasi/hoaks secara masif dan cepat.',
                'Risiko pelanggaran privasi data pribadi & kejahatan siber.'
              ]
            }
          ]
        },
        {
          heading: '2. Jejak Digital (Digital Footprint)',
          body: 'Jejak digital adalah rekam jejak data yang kita tinggalkan saat beraktivitas di internet. Jejak digital dibagi menjadi dua jenis:',
          comparison: [
            {
              title: 'Jejak Digital Aktif',
              desc: 'Data yang kita bagikan secara sadar dan sengaja.',
              example: 'Contoh: Unggahan Instagram/TikTok, komentar publik, mengisi formulir online, mengirim email.'
            },
            {
              title: 'Jejak Digital Pasif',
              desc: 'Data yang terekam otomatis tanpa kita sadari secara langsung.',
              example: 'Contoh: Alamat IP, cookies browser, riwayat pencarian, lokasi GPS, durasi menonton video.'
            }
          ],
          keyTakeaway: 'Ingat! Sekali data terunggah ke internet, salinannya (screenshot, cache, arsip) bisa tetap ada meski postingan asli sudah dihapus. Bangun reputasi digital positif sejak dini!'
        }
      ]
    },
    questions: [
      {
        id: 'z1_q1',
        domain: 'Dampak Sosial & Jejak Digital',
        question: 'Saat Rina membuka situs belanja online tanpa membuat akun atau berkomentar, situs tersebut tetap menampilkan iklan sepatu yang baru saja ia cari kemarin. Data yang digunakan situs tersebut termasuk jenis...',
        options: [
          'Jejak digital aktif karena Rina mengunggah ulasan produk',
          'Jejak digital pasif yang terekam otomatis melalui cookies dan riwayat penelusuran',
          'Serangan ransomware pada browser Rina',
          'Pelanggaran hak cipta perangkat lunak'
        ],
        answer: 1,
        explanation: 'Jejak digital pasif adalah data yang terekam otomatis di latar belakang (seperti cookies, riwayat pencarian, dan alamat IP) tanpa pengguna secara eksplisit memposting sesuatu.'
      },
      {
        id: 'z1_q2',
        domain: 'Dampak Sosial & Jejak Digital',
        question: 'Tidak meratanya akses internet berkecepatan tinggi dan kepemilikan perangkat komputer antara daerah perkotaan dan daerah terpencil merupakan contoh dampak sosial informatika yang disebut...',
        options: [
          'Digital footprint (jejak digital)',
          'Digital divide (kesenjangan digital)',
          'Social engineering (rekayasa sosial)',
          'Cloud computing (komputasi awan)'
        ],
        answer: 1,
        explanation: 'Kesenjangan digital (digital divide) adalah ketimpangan akses terhadap teknologi informasi, internet, serta literasi digital antar kelompok masyarakat atau wilayah.'
      },
      {
        id: 'z1_q3',
        domain: 'Dampak Sosial & Jejak Digital',
        question: 'Dimas pernah mengunggah status bernada kasar di media sosial, lalu menghapusnya 10 menit kemudian. Mengapa tindakan itu tetap berisiko merusak reputasi digitalnya di masa depan?',
        options: [
          'Karena tombol hapus di media sosial tidak berfungsi sama sekali',
          'Karena informasi digital mudah disalin (screenshot), diarsipkan, atau sudah tersebar sebelum dihapus',
          'Karena semua status media sosial otomatis dicetak menjadi koran',
          'Karena perangkat lunak antivirus akan mempublikasikannya kembali'
        ],
        answer: 1,
        explanation: 'Sifat jejak digital cenderung permanen. Dalam hitungan detik, orang lain bisa mengambil tangkapan layar (screenshot) atau menyebarkan ulang konten sebelum dihapus.'
      }
    ]
  },
  {
    id: 'zona2',
    shortName: 'Zona 2: Etika & HKI',
    title: 'Taman Etika, Hoaks & HKI',
    subtitle: 'Netiket, Literasi Informasi & Hak Kekayaan Intelektual',
    icon: '⚖️',
    color: '#a78bfa',
    colorHex: 0xa78bfa,
    position: { x: 16, z: -13 },
    simType: 'factcheck',
    materi: {
      intro: 'Ruang digital adalah ruang publik bersama. Kita perlu menerapkan netiket, mampu menyaring hoaks, dan menghargai Hak Kekayaan Intelektual (HKI) atas karya digital orang lain.',
      sections: [
        {
          heading: '1. Netiket & Pencegahan Cyberbullying',
          cards: [
            {
              badge: 'Prinsip Netiket (THINK)',
              tone: 'good',
              points: [
                'True (Benar): Pastikan informasi yang dibagikan faktual.',
                'Helpful (Bermanfaat): Beri kontribusi positif dalam diskusi.',
                'Inspiring & Necessary: Hindari spam dan ujaran kebencian.',
                'Kind (Santun): Hormati privasi; dilarang melakukan doxing (menyebar data pribadi orang lain tanpa izin).'
              ]
            },
            {
              badge: 'Waspada Hoaks & Disinformasi',
              tone: 'warn',
              points: [
                'Misinformasi: Informasi keliru yang disebarkan tanpa niat menipu.',
                'Disinformasi (Hoaks): Informasi palsu yang sengaja dibuat untuk menyesatkan.',
                'Ciri hoaks: Judul provokatif/CAPSLOCK, sumber tidak jelas, memaksa "segera sebarkan!", tidak ada di media kredibel.'
              ]
            }
          ]
        },
        {
          heading: '2. Hak Kekayaan Intelektual (HKI) & Lisensi Digital',
          body: 'Karya digital (kode program, ilustrasi, musik, foto, artikel) dilindungi oleh Hak Cipta. Menggunakan karya orang lain tanpa izin atau tanpa atribusi yang sesuai termasuk pelanggaran HKI/plagiarisme.',
          comparison: [
            {
              title: 'Lisensi Proprietary (Berbayar/Tertutup)',
              desc: 'Kode sumber tertutup; pengguna wajib membeli lisensi resmi dan dilarang membajak/menggandakan ilegal.',
              example: 'Contoh: Aplikasi desain/kantoran berbayar komersial (dilarang memakai crack/bajakan).'
            },
            {
              title: 'Open Source & Creative Commons (CC)',
              desc: 'Boleh digunakan secara legal sesuai syarat lisensi (misalnya CC BY: wajib mencantumkan nama pencipta).',
              example: 'Contoh: Linux, Blender, Python, Krita, serta aset berlisensi Creative Commons.'
            }
          ],
          keyTakeaway: 'Menghargai karya digital berarti tidak memakai software bajakan, selalu mencantumkan sumber referensi/kredit pembuat, dan mematuhi aturan lisensi.'
        }
      ]
    },
    questions: [
      {
        id: 'z2_q1',
        domain: 'Etika Digital, Hoaks & HKI',
        question: 'Seseorang dengan sengaja menyebarkan alamat rumah, nomor HP, dan foto kartu pelajar milik teman sekelasnya di forum publik untuk mempermalukannya. Pelanggaran etika digital ini disebut...',
        options: [
          'Doxing',
          'Backup data',
          'Open source',
          'Enkripsi'
        ],
        answer: 0,
        explanation: 'Doxing adalah tindakan mengumpulkan dan mempublikasikan informasi pribadi seseorang secara online tanpa izin dengan tujuan mengintimidasi atau mempermalukan korban.'
      },
      {
        id: 'z2_q2',
        domain: 'Etika Digital, Hoaks & HKI',
        question: 'Kamu menerima pesan berantai di grup keluarga: "DARURAT!! Besok semua kuota internet gratis 100GB, wajib klik link ini dan teruskan ke 10 grup sebelum tengah malam!". Langkah literasi digital paling tepat adalah...',
        options: [
          'Langsung meneruskan ke grup kelas agar teman-teman tidak ketinggalan',
          'Mengklik link tersebut lalu mengisi nomor HP dan kode OTP',
          'Tidak mengklik link, memeriksa kebenaran informasi lewat situs resmi/kanal cek fakta, dan mengingatkan pengirim dengan santun',
          'Menghapus seluruh aplikasi pesan dari ponsel'
        ],
        answer: 2,
        explanation: 'Pesan berantai dengan nada mendesak, iming-iming hadiah tidak masuk akal, dan permintaan meneruskan pesan adalah ciri khas hoaks/phishing. Selalu verifikasi lewat sumber resmi.'
      },
      {
        id: 'z2_q3',
        domain: 'Etika Digital, Hoaks & HKI',
        question: 'Untuk tugas presentasi sekolah, Sinta mengambil ilustrasi dari internet yang memiliki lisensi Creative Commons Attribution (CC BY). Kewajiban utama Sinta agar tetap mematuhi HKI adalah...',
        options: [
          'Menghapus watermark pembuat agar slide terlihat rapi',
          'Mencantumkan nama pencipta/sumber asli ilustrasi tersebut pada slide',
          'Mengklaim gambar tersebut sebagai karya orisinal miliknya',
          'Membayar royalti jutaan rupiah sebelum menampilkannya di kelas'
        ],
        answer: 1,
        explanation: 'Lisensi Creative Commons Attribution (CC BY) memperbolehkan penggunaan dan pembagian karya secara gratis selama pengguna memberikan atribusi (kredit/nama pencipta dan sumber) dengan layak.'
      }
    ]
  },
  {
    id: 'zona3',
    shortName: 'Zona 3: Ancaman Siber',
    title: 'Benteng Ancaman Siber',
    subtitle: 'Malware, Phishing, Social Engineering & Serangan Jaringan',
    icon: '👾',
    color: '#fb7185',
    colorHex: 0xfb7185,
    position: { x: -16, z: 13 },
    simType: 'phishing',
    materi: {
      intro: 'Mengenali jenis ancaman siber adalah langkah pertama untuk bertahan. Mayoritas serangan modern bukan hanya menyerang celah mesin, tetapi juga memanipulasi psikologi manusia!',
      sections: [
        {
          heading: '1. Jenis-Jenis Malware (Malicious Software)',
          cards: [
            {
              badge: 'Malware Perusak & Penyamar',
              tone: 'warn',
              points: [
                'Virus & Worm: Menginfeksi file/sistem; Worm mampu menyebar otomatis lewat jaringan tanpa perlu inang file.',
                'Trojan Horse: Menyamar sebagai aplikasi berguna/game gratis/file undangan, padahal membuka celah bagi penyerang.',
                'Spyware / Keylogger: Diam-diam memata-matai aktivitas dan merekam ketikan password.'
              ]
            },
            {
              badge: 'Ransomware & Serangan Jaringan',
              tone: 'danger',
              points: [
                'Ransomware: Mengenkripsi/mengunci seluruh file korban lalu meminta uang tebusan agar file bisa dibuka.',
                'DDoS (Distributed Denial of Service): Membanjiri server dengan trafik palsu massal hingga website lumpuh.',
                'Man-in-the-Middle (MITM): Penyusup menyadap komunikasi data, sering terjadi pada Wi-Fi publik tanpa enkripsi.'
              ]
            }
          ]
        },
        {
          heading: '2. Phishing & Social Engineering (Rekayasa Sosial)',
          body: 'Social engineering adalah teknik memanipulasi psikologi korban (rasa panik, takut, atau tergiur hadiah) agar korban secara sukarela menyerahkan data rahasia seperti password, PIN, atau kode OTP.',
          comparison: [
            {
              title: 'Modus Phishing Link Palsu',
              desc: 'Menggunakan domain tiruan (typosquatting) agar tampak seperti situs asli.',
              example: 'Contoh: "bannk-resmi-login.xyz" alih-alih domain resmi instansi (.go.id / .ac.id / resmi).'
            },
            {
              title: 'Modus File .APK Palsu',
              desc: 'Penipu mengirim file aplikasi Android (.apk) berkedok "Undangan Pernikahan.apk" atau "Foto Paket Kurir.apk".',
              example: 'Dampak: Jika dipasang, malware dapat membaca SMS masuk termasuk kode OTP perbankan!'
            }
          ],
          keyTakeaway: 'Aturan emas: Pihak resmi bank, sekolah, atau platform digital TIDAK PERNAH meminta kode OTP atau password kamu melalui chat/telepon!'
        }
      ]
    },
    questions: [
      {
        id: 'z3_q1',
        domain: 'Ancaman Keamanan Siber',
        question: 'Komputer di sebuah kantor tiba-tiba tidak bisa membuka dokumen kerja karena semua file berubah ekstensi menjadi terkunci, lalu muncul layar merah yang meminta pembayaran sejumlah uang agar file dikembalikan. Serangan ini adalah...',
        options: [
          'Adware',
          'Ransomware',
          'Firewall',
          'Cookie tracking'
        ],
        answer: 1,
        explanation: 'Ransomware adalah jenis malware yang mengenkripsi (mengunci) data korban dan menuntut tebusan (ransom) untuk kunci dekripsinya.'
      },
      {
        id: 'z3_q2',
        domain: 'Ancaman Keamanan Siber',
        question: 'Seorang penipu mengirim pesan WhatsApp mengaku sebagai kurir ekspedisi dan melampirkan file bernama "Lihat_Resi_Paket.apk" agar korban segera menginstalnya. Modus ini merupakan kombinasi dari...',
        options: [
          'Enkripsi simetris dan kompresi file',
          'Social engineering (rekayasa sosial) dan Trojan/malware',
          'DDoS dan pembaruan sistem operasi',
          'Lisensi Open Source dan backup cloud'
        ],
        answer: 1,
        explanation: 'Penipu memanipulasi rasa penasaran/panik korban (social engineering) agar memasang file .apk berbahaya yang menyamar sebagai resi paket (Trojan) untuk mencuri SMS/OTP.'
      },
      {
        id: 'z3_q3',
        domain: 'Ancaman Keamanan Siber',
        question: 'Sebuah portal pengumuman nilai sekolah tiba-tiba tidak dapat diakses siswa karena dibanjiri jutaan permintaan akses palsu secara bersamaan dari ribuan komputer bot. Serangan ini disebut...',
        options: [
          'DDoS (Distributed Denial of Service)',
          'Phishing email',
          'Plagiarisme digital',
          'Two-Factor Authentication'
        ],
        answer: 0,
        explanation: 'DDoS bertujuan melumpuhkan ketersediaan (Availability) layanan/server dengan membanjirinya menggunakan lalu lintas data palsu dari banyak perangkat secara serentak.'
      }
    ]
  },
  {
    id: 'zona4',
    shortName: 'Zona 4: Kriptografi & Proteksi',
    title: 'Brankas Kriptografi & Autentikasi',
    subtitle: 'CIA Triad, Password Kuat, 2FA, Enkripsi & Backup',
    icon: '🔐',
    color: '#34d399',
    colorHex: 0x34d399,
    position: { x: 16, z: 13 },
    simType: 'crypto',
    materi: {
      intro: 'Bagaimana cara melindungi data kita dari ancaman siber? Kenali tiga pilar keamanan informasi (CIA Triad), autentikasi berlapis, enkripsi, dan kebiasaan digital aman!',
      sections: [
        {
          heading: '1. Pilar Keamanan Informasi (CIA Triad)',
          cards: [
            {
              badge: 'C - I - A Triad',
              tone: 'good',
              points: [
                'Confidentiality (Kerahasiaan): Data hanya boleh diakses oleh pihak yang berhak (contoh: password, enkripsi).',
                'Integrity (Integritas): Data tetap akurat, utuh, dan tidak diubah secara tidak sah (contoh: checksum, tanda tangan digital).',
                'Availability (Ketersediaan): Sistem dan data selalu siap diakses saat dibutuhkan oleh pengguna sah (contoh: backup, anti-DDoS).'
              ]
            },
            {
              badge: 'Kebiasaan Pertahanan Harian',
              tone: 'good',
              points: [
                'Password kuat: Minimal 12 karakter, kombinasi huruf besar-kecil, angka, simbol, dan unik per akun.',
                'Aktifkan 2FA/MFA: Tambahan verifikasi (Authenticator App / biometrik / OTP) selain password.',
                'Update rutin sistem & aplikasi untuk menutup celah keamanan (security patch).',
                'Backup berkala (aturan 3-2-1) agar data tetap selamat jika terkena ransomware atau kerusakan perangkat.'
              ]
            }
          ]
        },
        {
          heading: '2. Enkripsi & HTTPS',
          body: 'Enkripsi adalah proses mengubah pesan asli yang dapat dibaca (plaintext) menjadi kode acak yang tidak bisa dibaca penyadap (ciphertext) menggunakan algoritma & kunci rahasia.',
          comparison: [
            {
              title: 'HTTP vs HTTPS',
              desc: 'HTTPS menggunakan protokol TLS/SSL untuk mengenkripsi data antara browser dan server.',
              example: 'Hindari login atau transaksi di situs HTTP (tanpa S) atau melalui Wi-Fi publik tanpa perlindungan.'
            },
            {
              title: 'End-to-End Encryption (E2EE)',
              desc: 'Hanya pengirim dan penerima yang memiliki kunci untuk membaca isi pesan — bahkan server perantara tidak bisa membacanya.',
              example: 'Diterapkan pada aplikasi pesan modern untuk menjaga kerahasiaan percakapan.'
            }
          ],
          keyTakeaway: 'Coba langsung Simulator Kekuatan Password & Enkripsi Caesar Cipher di tab simulasi bawah sebelum mengerjakan kuis zona!'
        }
      ]
    },
    questions: [
      {
        id: 'z4_q1',
        domain: 'Proteksi Data & Kriptografi',
        question: 'Dalam prinsip CIA Triad keamanan informasi, memastikan bahwa nilai rapor siswa pada sistem sekolah tidak dapat dimanipulasi atau diubah oleh pihak yang tidak berwenang merupakan penerapan aspek...',
        options: [
          'Availability (Ketersediaan)',
          'Integrity (Integritas)',
          'Publicity (Publisitas)',
          'Connectivity (Konektivitas)'
        ],
        answer: 1,
        explanation: 'Integrity (Integritas) menjamin keutuhan, keakuratan, dan keaslian data agar tidak diubah atau dirusak tanpa otorisasi.'
      },
      {
        id: 'z4_q2',
        domain: 'Proteksi Data & Kriptografi',
        question: 'Manakah di antara pilihan kata sandi (password) berikut yang PALING KUAT terhadap serangan tebak sandi (brute-force)?',
        options: [
          'andi2009',
          'password12345',
          'Kopi#Langit94!Biru',
          'qwertyuiop'
        ],
        answer: 2,
        explanation: '"Kopi#Langit94!Biru" panjang (18 karakter), tidak berbasis informasi pribadi yang mudah ditebak, dan menggabungkan huruf besar, huruf kecil, angka, serta simbol.'
      },
      {
        id: 'z4_q3',
        domain: 'Proteksi Data & Kriptografi',
        question: 'Mengapa mengaktifkan 2FA (Two-Factor Authentication) sangat dianjurkan pada akun email dan media sosial?',
        options: [
          'Agar pengguna tidak perlu mengingat password lagi selamanya',
          'Memberikan lapisan keamanan kedua sehingga penyerang tetap tidak bisa masuk meski mengetahui password kita',
          'Mempercepat koneksi internet hingga dua kali lipat',
          'Menghapus seluruh jejak digital secara otomatis'
        ],
        answer: 1,
        explanation: '2FA menggabungkan dua faktor bukti identitas (misalnya sesuatu yang kamu tahu = password, dan sesuatu yang kamu miliki = kode di aplikasi Authenticator), sehingga jauh lebih tahan pembobolan.'
      }
    ]
  },
  {
    id: 'zona5',
    shortName: 'Portal Ujian Akhir',
    title: 'Portal Asesmen Penjaga Siber',
    subtitle: 'Ujian Studi Kasus Komprehensif (HOTS — 8 Soal)',
    icon: '🏆',
    color: '#fbbf24',
    colorHex: 0xfbbf24,
    position: { x: 0, z: -22 },
    isFinalBoss: true,
    materi: {
      intro: 'Selamat datang di Portal Ujian Penjaga Siber! Di sini kamu akan menghadapi 8 soal studi kasus nyata yang menggabungkan Dampak Sosial Informatika, Etika Digital, HKI, Ancaman Siber, dan Kriptografi.',
      sections: []
    },
    questions: [
      {
        id: 'boss_q1',
        domain: 'Studi Kasus Komprehensif',
        question: '[Studi Kasus 1] Saat mengerjakan tugas di kafe menggunakan Wi-Fi publik gratis tanpa password ("Free_Cafe_WiFi"), Budi hendak login ke mobile banking dan akun email utamanya. Risiko siber utama yang mengancam Budi dan langkah pencegahannya adalah...',
        options: [
          'Risiko kesenjangan digital; solusinya meningkatkan kecerahan layar',
          'Risiko penyadapan Man-in-the-Middle (MITM); solusinya gunakan paket data seluler pribadi atau pastikan koneksi terenkripsi/VPN dan hindari transaksi sensitif di Wi-Fi publik',
          'Risiko hak cipta; solusinya cantumkan nama kafe di halaman login',
          'Tidak ada risiko apa pun selama Budi menggunakan mode gelap (dark mode)'
        ],
        answer: 1,
        explanation: 'Wi-Fi publik terbuka sangat rawan serangan Man-in-the-Middle (MITM) atau Evil Twin hotspot. Transaksi sensitif sebaiknya dilakukan melalui jaringan seluler pribadi.'
      },
      {
        id: 'boss_q2',
        domain: 'Studi Kasus Komprehensif',
        question: '[Studi Kasus 2] Kamu mendapat email pengumuman beasiswa dari alamat "panitia.beasiswa@gmail-verifikasi.xyz" dengan isi: "Selamat! Segera login menggunakan akun email & password sekolah Anda di http://klaim-beasiswa-cepat.info dalam 15 menit!". Manakah kombinasi tanda bahaya (red flags) yang paling akurat?',
        options: [
          'Domain pengirim bukan domain resmi, menggunakan protokol HTTP tidak terenkripsi, meminta password, dan menciptakan rasa panik/mendesak',
          'Email dikirim menggunakan bahasa Indonesia yang baku dan rapi',
          'Pengumuman menyebutkan waktu 15 menit yang terlalu lama',
          'Email tidak melampirkan musik latar belakang'
        ],
        answer: 0,
        explanation: 'Keempat ciri tersebut adalah indikator klasik serangan Phishing: domain tiruan, tautan HTTP tidak aman, permintaan kredensial/password, serta urgensi buatan (social engineering).'
      },
      {
        id: 'boss_q3',
        domain: 'Studi Kasus Komprehensif',
        question: '[Studi Kasus 3] Sebuah lab komputer sekolah terkena serangan ransomware yang mengunci data proyek siswa. Agar dampak kerusakan data di masa depan dapat diminimalkan dan sistem cepat pulih (Availability terjaga), strategi pertahanan PALING efektif adalah...',
        options: [
          'Membayar uang tebusan setiap kali komputer terkunci',
          'Menerapkan backup data berkala secara offline/terpisah (aturan 3-2-1), memperbarui OS/antivirus rutin, dan melatih warga sekolah mengenali phishing',
          'Menonaktifkan seluruh password akun komputer lab agar lebih mudah diakses',
          'Mengganti warna wallpaper seluruh komputer menjadi hitam'
        ],
        answer: 1,
        explanation: 'Backup terpisah (offline/immutable) memungkinkan pemulihan data tanpa membayar tebusan, sementara update rutin & edukasi pengguna menutup celah masuknya ransomware.'
      },
      {
        id: 'boss_q4',
        domain: 'Studi Kasus Komprehensif',
        question: '[Studi Kasus 4] Tim OSIS ingin membuat video promosi kegiatan sekolah di YouTube. Mereka mengunduh lagu hits populer berhak cipta tanpa izin dan aplikasi editing bajakan (crack) dari situs ilegal. Dampak dan risiko ganda dari tindakan ini adalah...',
        options: [
          'Video akan otomatis masuk trending karena memakai lagu populer',
          'Pelanggaran HKI (video bisa terkena klaim hak cipta/takedown) sekaligus risiko keamanan siber tinggi karena software crack sering disisipi malware/Trojan',
          'Tidak ada masalah karena video dibuat oleh pelajar untuk sekolah',
          'Hanya memperlambat kecepatan mouse komputer'
        ],
        answer: 1,
        explanation: 'Software bajakan/crack adalah jalur penyebaran malware (Trojan/stealer) yang sangat umum, dan penggunaan musik berhak cipta tanpa izin melanggar HKI.'
      },
      {
        id: 'boss_q5',
        domain: 'Studi Kasus Komprehensif',
        question: '[Studi Kasus 5] Sebuah pesan asli (plaintext) "AMAN" dienkripsi menggunakan Caesar Cipher dengan pergeseran maju +3 huruf (A→D, B→E, dst.). Hasil ciphertext yang benar adalah...',
        options: [
          'DPDQ',
          'BNBO',
          'ZLZL',
          'DQDP'
        ],
        answer: 0,
        explanation: 'Dengan geser +3: A(+3)=D, M(+3)=P, A(+3)=D, N(+3)=Q. Jadi "AMAN" menjadi "DPDQ". Ini adalah konsep dasar substitusi dalam kriptografi!'
      },
      {
        id: 'boss_q6',
        domain: 'Studi Kasus Komprehensif',
        question: '[Studi Kasus 6] Temanmu mengalami cyberbullying di kolom komentar media sosial oleh akun anonim. Sebagai warga digital yang beretika dan bertanggung jawab, tindakan terbaik yang kamu lakukan adalah...',
        options: [
          'Ikut membalas dengan kata-kata lebih kasar agar temanmu terlihat kuat',
          'Membagikan tangkapan layar hinaan tersebut sebagai bahan bercanda di grup lain',
          'Mendukung temanmu, mendokumentasikan bukti (screenshot), melaporkan & memblokir akun pelaku, serta melapor ke guru/orang tua jika berlanjut',
          'Menyuruh temanmu menyerahkan password akunnya ke akun anonim tersebut'
        ],
        answer: 2,
        explanation: 'Menangani cyberbullying dilakukan dengan tidak membalas kebencian, menyimpan bukti digital, memanfaatkan fitur report & block platform, serta memberi dukungan kepada korban.'
      },
      {
        id: 'boss_q7',
        domain: 'Studi Kasus Komprehensif',
        question: '[Studi Kasus 7] Dina menggunakan satu password yang persis sama ("dina1234") untuk akun game, media sosial, e-commerce, dan email sekolah. Suatu hari situs game tersebut mengalami kebocoran data (data breach). Apa ancaman lanjutan yang paling mungkin terjadi?',
        options: [
          'Credential stuffing: penyerang mencoba kombinasi email & password yang bocor tersebut untuk membobol akun media sosial, e-commerce, dan email Dina lainnya',
          'Koneksi Wi-Fi rumah Dina otomatis berubah menjadi 5G',
          'Semua akun Dina otomatis terenkripsi oleh sistem operasi',
          'Hanya akun game saja yang terpengaruh, akun lain 100% aman'
        ],
        answer: 0,
        explanation: 'Pemakaian ulang password (password reuse) memungkinkan serangan credential stuffing: satu situs bocor, semua akun lain ikut terancam dibobol.'
      },
      {
        id: 'boss_q8',
        domain: 'Studi Kasus Komprehensif',
        question: '[Studi Kasus 8] Dalam sebuah sistem informasi perpustakaan digital sekolah, admin memasang enkripsi SSL/HTTPS untuk melindungi data login siswa, melakukan validasi input agar data peminjaman tidak rusak, serta menyediakan server cadangan saat jam sibuk. Urutan pilar CIA Triad yang diterapkan tersebut adalah...',
        options: [
          'Availability → Confidentiality → Integrity',
          'Confidentiality → Integrity → Availability',
          'Integrity → Availability → Confidentiality',
          'Confidentiality → Availability → Integrity'
        ],
        answer: 1,
        explanation: 'Enkripsi login menjaga kerahasiaan (Confidentiality), validasi agar data tidak rusak menjaga keutuhan (Integrity), dan server cadangan menjaga ketersediaan layanan (Availability).'
      }
    ]
  }
];
