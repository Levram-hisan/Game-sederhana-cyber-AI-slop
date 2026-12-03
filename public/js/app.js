import { ZONES, BIBO_SKINS } from './data.js';
import { SoundFX } from './audio.js';
import { CyberWorld3D } from './world3d.js';

const sfx = new SoundFX();

// State utama asesmen & permainan
const state = {
  started: false,
  startTime: null,
  student: { nama: '', kelas: '', absen: '', skin: 'cyan' },
  orbs: 0,
  totalOrbs: 20,
  answers: {},          // { [questionId]: { selected, correct, zoneId, domain } }
  completedZones: new Set(),
  currentZone: null,
  activeTab: 'materi',
  quizIndex: 0,
  scoreSubmitted: false
};

// Elemen DOM
const el = {
  canvasWrap: document.getElementById('canvas-container'),
  startOverlay: document.getElementById('start-overlay'),
  startForm: document.getElementById('start-form'),
  skinPicker: document.getElementById('skin-picker'),
  hud: document.getElementById('hud'),
  hudStudent: document.getElementById('hud-student'),
  hudScore: document.getElementById('hud-score'),
  hudProgress: document.getElementById('hud-progress'),
  hudOrbs: document.getElementById('hud-orbs'),
  interactPrompt: document.getElementById('interact-prompt'),
  interactZoneName: document.getElementById('interact-zone-name'),
  interactBtn: document.getElementById('interact-btn'),
  toastBox: document.getElementById('toast-box'),
  minimapCanvas: document.getElementById('minimap-canvas'),
  zoneNavList: document.getElementById('zone-nav-list'),
  btnSound: document.getElementById('btn-sound'),
  btnModul: document.getElementById('btn-modul'),
  btnReport: document.getElementById('btn-report'),

  // Modal Zona (Materi + Simulasi + Kuis)
  zoneModal: document.getElementById('zone-modal'),
  zoneModalIcon: document.getElementById('zone-modal-icon'),
  zoneModalTitle: document.getElementById('zone-modal-title'),
  zoneModalSubtitle: document.getElementById('zone-modal-subtitle'),
  zoneModalClose: document.getElementById('zone-modal-close'),
  zoneTabs: document.getElementById('zone-tabs'),
  zoneModalBody: document.getElementById('zone-modal-body'),

  // Modal Buku E-Modul Lengkap
  modulModal: document.getElementById('modul-modal'),
  modulBody: document.getElementById('modul-body'),
  modulClose: document.getElementById('modul-close'),

  // Modal Laporan Hasil Asesmen & Sertifikat
  reportModal: document.getElementById('report-modal'),
  reportBody: document.getElementById('report-body'),
  reportClose: document.getElementById('report-close')
};

let world = null;

// Inisialisasi pilihan warna karakter Bibo di layar awal
function renderSkinPicker() {
  el.skinPicker.innerHTML = '';
  BIBO_SKINS.forEach(skin => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `skin-btn ${skin.id === state.student.skin ? 'active' : ''}`;
    btn.innerHTML = `<span class="skin-dot" style="background:${skin.hex}"></span><span>${skin.name}</span>`;
    btn.addEventListener('click', () => {
      sfx.playClick();
      state.student.skin = skin.id;
      if (world) world.setSkin(skin.id);
      renderSkinPicker();
    });
    el.skinPicker.appendChild(btn);
  });
}

// Toast notifikasi edukatif & permainan
function showToast(message, type = 'info') {
  const item = document.createElement('div');
  item.className = `toast-item toast-${type}`;
  item.textContent = message;
  el.toastBox.appendChild(item);
  setTimeout(() => {
    item.classList.add('fade-out');
    setTimeout(() => item.remove(), 350);
  }, 4200);
}

// Hitung statistik nilai asesmen secara real-time
function computeStats() {
  const allQuestions = ZONES.flatMap(z => z.questions);
  const totalSoal = allQuestions.length; // 20 soal
  let benar = 0;
  let dijawab = 0;
  const rincianZona = {};

  ZONES.forEach(z => {
    let zBenar = 0;
    let zDijawab = 0;
    z.questions.forEach(q => {
      const ans = state.answers[q.id];
      if (ans) {
        dijawab++;
        zDijawab++;
        if (ans.correct) {
          benar++;
          zBenar++;
        }
      }
    });
    rincianZona[z.shortName] = {
      benar: zBenar,
      dijawab: zDijawab,
      total: z.questions.length,
      skor: Math.round((zBenar / z.questions.length) * 100)
    };
  });

  const nilaiAkhir = Math.round((benar / totalSoal) * 100);
  let predikat = 'Perlu Bimbingan';
  let gelar = 'Kadet Digital';
  if (nilaiAkhir >= 90) {
    predikat = 'Sangat Kompeten (A)';
    gelar = 'Grandmaster Penjaga Siber 🏆';
  } else if (nilaiAkhir >= 75) {
    predikat = 'Kompeten (B)';
    gelar = 'Ksatria Keamanan Digital 🛡️';
  } else if (nilaiAkhir >= 60) {
    predikat = 'Cukup Kompeten (C)';
    gelar = 'Penjelajah CyberByte 🌐';
  }

  return { totalSoal, benar, dijawab, nilaiAkhir, predikat, gelar, rincianZona };
}

function updateHUD() {
  const stats = computeStats();
  el.hudScore.textContent = `${stats.nilaiAkhir}`;
  el.hudProgress.textContent = `${stats.dijawab}/${stats.totalSoal} Soal`;
  el.hudOrbs.textContent = `${state.orbs}/${state.totalOrbs}`;

  // Update daftar tombol navigasi cepat zona
  el.zoneNavList.innerHTML = '';
  ZONES.forEach(z => {
    const done = state.completedZones.has(z.id);
    const btn = document.createElement('button');
    btn.className = `zone-nav-btn ${done ? 'done' : ''}`;
    btn.innerHTML = `<span>${z.icon}</span><span>${z.shortName}</span>${done ? '<span class="check-badge">✓</span>' : ''}`;
    btn.title = `Pergi cepat ke ${z.title}`;
    btn.addEventListener('click', () => {
      sfx.playClick();
      if (world) world.teleportToZone(z.id);
      showToast(`🚀 Bibo meluncur ke ${z.title}!`, 'info');
    });
    el.zoneNavList.appendChild(btn);
  });
}

// Render Minimap / Radar 2D
function drawMinimap(playerPos, stations) {
  const canvas = el.minimapCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const scale = (w * 0.43) / 30;

  ctx.clearRect(0, 0, w, h);

  // Latar radar pulau
  ctx.fillStyle = 'rgba(11, 30, 54, 0.9)';
  ctx.beginPath();
  ctx.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Garis silang radar
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8);
  ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy);
  ctx.stroke();

  // Titik stasiun zona
  stations.forEach(st => {
    const sx = cx + st.zone.position.x * scale;
    const sy = cy + st.zone.position.z * scale;
    ctx.fillStyle = st.completed ? '#34d399' : st.zone.color;
    ctx.beginPath();
    ctx.arc(sx, sy, st.zone.isFinalBoss ? 6.5 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  // Posisi Bibo
  const px = cx + playerPos.x * scale;
  const py = cy + playerPos.z * scale;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(px, py, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.stroke();
}

// ========================================================
// MODAL ZONA: MEDIA PEMBELAJARAN + SIMULASI + ASESMEN
// ========================================================
function openZoneModal(zone) {
  sfx.playOpenZone();
  state.currentZone = zone;
  state.activeTab = zone.isFinalBoss ? 'kuis' : 'materi';
  state.quizIndex = 0;

  if (world) world.setPaused(true);

  el.zoneModalIcon.textContent = zone.icon;
  el.zoneModalTitle.textContent = zone.title;
  el.zoneModalSubtitle.textContent = zone.subtitle;

  renderZoneTabs();
  renderZoneContent();
  el.zoneModal.classList.remove('hidden');
}

function closeZoneModal() {
  sfx.playClick();
  el.zoneModal.classList.add('hidden');
  state.currentZone = null;
  if (world) world.setPaused(false);
}

function renderZoneTabs() {
  const z = state.currentZone;
  if (!z) return;

  if (z.isFinalBoss) {
    el.zoneTabs.innerHTML = `
      <button class="tab-btn active" data-tab="kuis">🏆 Ujian Akhir Studi Kasus (${z.questions.length} Soal)</button>
    `;
  } else {
    el.zoneTabs.innerHTML = `
      <button class="tab-btn ${state.activeTab === 'materi' ? 'active' : ''}" data-tab="materi">📘 Media Pembelajaran</button>
      <button class="tab-btn ${state.activeTab === 'simulasi' ? 'active' : ''}" data-tab="simulasi">🧪 Simulasi Interaktif</button>
      <button class="tab-btn ${state.activeTab === 'kuis' ? 'active' : ''}" data-tab="kuis">🎯 Misi Asesmen (${z.questions.length} Soal)</button>
    `;
  }

  el.zoneTabs.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sfx.playClick();
      state.activeTab = btn.dataset.tab;
      renderZoneTabs();
      renderZoneContent();
    });
  });
}

function renderZoneContent() {
  const z = state.currentZone;
  if (!z) return;

  if (state.activeTab === 'materi') {
    el.zoneModalBody.innerHTML = buildMateriHTML(z) + `
      <div class="modal-cta-row">
        <button class="btn-secondary" id="cta-to-sim">🧪 Coba Simulasi Interaktif</button>
        <button class="btn-primary" id="cta-to-quiz">🎯 Lanjut ke Misi Asesmen →</button>
      </div>
    `;
    document.getElementById('cta-to-sim')?.addEventListener('click', () => {
      sfx.playClick();
      state.activeTab = 'simulasi';
      renderZoneTabs();
      renderZoneContent();
    });
    document.getElementById('cta-to-quiz')?.addEventListener('click', () => {
      sfx.playClick();
      state.activeTab = 'kuis';
      renderZoneTabs();
      renderZoneContent();
    });
  } else if (state.activeTab === 'simulasi') {
    renderInteractiveSimulation(z);
  } else {
    renderQuizView(z);
  }
}

function buildMateriHTML(zone) {
  let html = `<div class="materi-intro">${zone.materi.intro}</div>`;
  zone.materi.sections.forEach(sec => {
    html += `<div class="materi-section"><h4>${sec.heading}</h4>`;
    if (sec.body) html += `<p class="materi-p">${sec.body}</p>`;
    if (sec.cards) {
      html += `<div class="materi-grid">`;
      sec.cards.forEach(c => {
        html += `
          <div class="materi-card tone-${c.tone}">
            <span class="materi-badge">${c.badge}</span>
            <ul>${c.points.map(pt => `<li>${pt}</li>`).join('')}</ul>
          </div>
        `;
      });
      html += `</div>`;
    }
    if (sec.comparison) {
      html += `<div class="materi-grid">`;
      sec.comparison.forEach(cmp => {
        html += `
          <div class="materi-card tone-info">
            <h5>${cmp.title}</h5>
            <p>${cmp.desc}</p>
            <div class="materi-example">${cmp.example}</div>
          </div>
        `;
      });
      html += `</div>`;
    }
    if (sec.keyTakeaway) {
      html += `<div class="materi-takeaway">💡 <strong>Poin Penting:</strong> ${sec.keyTakeaway}</div>`;
    }
    html += `</div>`;
  });
  return html;
}

// ========================================================
// 4 SIMULASI INTERAKTIF DI DALAM MEDIA PEMBELAJARAN
// ========================================================
function renderInteractiveSimulation(zone) {
  if (zone.simType === 'footprint') {
    const actions = [
      { label: 'Mengunggah foto berlatar alamat rumah/seragam sekolah di medsos publik', type: 'Aktif', risk: 35, note: 'Berisiko membocorkan lokasi & identitas pribadi!' },
      { label: 'Menyetujui semua cookies pelacakan di situs web belanja', type: 'Pasif', risk: 20, note: 'Riwayat belanja & minat terekam otomatis untuk profil iklan.' },
      { label: 'Mengaktifkan lokasi GPS terus-menerus pada aplikasi kamera & medsos', type: 'Pasif', risk: 25, note: 'Metadata lokasi (EXIF) bisa menyimpan koordinat rumahmu.' },
      { label: 'Menulis komentar positif & portofolio karya belajar di blog edukasi', type: 'Aktif (Positif)', risk: -15, note: 'Membangun reputasi digital positif untuk masa depan!' }
    ];
    el.zoneModalBody.innerHTML = `
      <div class="sim-box">
        <h4>👣 Simulator Jejak Digital (Aktif vs Pasif)</h4>
        <p class="sim-desc">Centang aktivitas harian di bawah ini untuk melihat bagaimana jejak digitalmu terbentuk dan tingkat eksposur datanya!</p>
        <div class="sim-checklist" id="fp-list">
          ${actions.map((a, i) => `
            <label class="sim-check-item">
              <input type="checkbox" data-idx="${i}" ${i === 0 ? 'checked' : ''} />
              <div>
                <strong>${a.label}</strong>
                <div class="sim-tag-line"><span class="mini-pill">Jejak ${a.type}</span> <small>${a.note}</small></div>
              </div>
            </label>
          `).join('')}
        </div>
        <div class="meter-wrap">
          <div class="meter-label"><span>Tingkat Eksposur Data Pribadi:</span><strong id="fp-score-label">35% (Waspada)</strong></div>
          <div class="meter-bar"><div class="meter-fill" id="fp-fill" style="width:35%"></div></div>
        </div>
        <div class="modal-cta-row">
          <button class="btn-primary" id="sim-go-quiz">🎯 Siap Kerjakan Kuis Zona 1 →</button>
        </div>
      </div>
    `;
    const updateFP = () => {
      let score = 0;
      el.zoneModalBody.querySelectorAll('#fp-list input:checked').forEach(inp => {
        score += actions[Number(inp.dataset.idx)].risk;
      });
      score = Math.max(5, Math.min(100, score));
      const fill = document.getElementById('fp-fill');
      const lbl = document.getElementById('fp-score-label');
      fill.style.width = `${score}%`;
      if (score >= 60) {
        fill.style.background = '#fb7185';
        lbl.textContent = `${score}% (Tinggi — Kurangi Oversharing!)`;
      } else if (score >= 30) {
        fill.style.background = '#fbbf24';
        lbl.textContent = `${score}% (Sedang — Periksa Pengaturan Privasi)`;
      } else {
        fill.style.background = '#34d399';
        lbl.textContent = `${score}% (Aman & Reputasi Positif!)`;
      }
    };
    el.zoneModalBody.querySelectorAll('#fp-list input').forEach(inp => inp.addEventListener('change', () => { sfx.playClick(); updateFP(); }));
    updateFP();
  } else if (zone.simType === 'factcheck') {
    const cases = [
      {
        text: '"SEBARKAN SEGERA!! Minum air garam tengah malam otomatis membuat HP tidak bisa diretas hacker! Kirim ke 7 grup sekarang!"',
        verdict: 'hoaks',
        reason: 'Ciri hoaks klasik: klaim tidak ilmiah, menggunakan huruf kapital provokatif, dan memaksa diteruskan ke banyak grup.'
      },
      {
        text: '"Pengumuman resmi jadwal asesmen semester dirilis di situs web resmi sekolah (.sch.id) dan dikonfirmasi wali kelas."',
        verdict: 'fakta',
        reason: 'Sumber jelas, domain institusi resmi (.sch.id), dan dapat diverifikasi langsung ke pihak berwenang.'
      },
      {
        text: '"Unduh aplikasi desain pro versi CRACK gratis 100% tanpa bayar, tinggal matikan antivirusmu dulu!"',
        verdict: 'hoaks',
        reason: 'Selain melanggar HKI (pembajakan), menyuruh mematikan antivirus adalah tanda kuat jebakan malware/Trojan!'
      }
    ];
    el.zoneModalBody.innerHTML = `
      <div class="sim-box">
        <h4>🔎 Lab Cek Fakta & Etika Digital</h4>
        <p class="sim-desc">Analisis 3 contoh pesan internet berikut — tentukan apakah itu <strong>Aman/Fakta</strong> atau <strong>Hoaks/Berbahaya</strong>!</p>
        ${cases.map((c, idx) => `
          <div class="fact-card" id="fact-card-${idx}">
            <p class="fact-quote">${c.text}</p>
            <div class="fact-actions">
              <button class="btn-mini btn-good" data-idx="${idx}" data-pick="fakta">✅ Fakta / Aman</button>
              <button class="btn-mini btn-bad" data-idx="${idx}" data-pick="hoaks">🚨 Hoaks / Berbahaya</button>
            </div>
            <div class="fact-feedback hidden" id="fact-fb-${idx}"></div>
          </div>
        `).join('')}
        <div class="modal-cta-row">
          <button class="btn-primary" id="sim-go-quiz">🎯 Siap Kerjakan Kuis Zona 2 →</button>
        </div>
      </div>
    `;
    el.zoneModalBody.querySelectorAll('.fact-actions button').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const pick = btn.dataset.pick;
        const ok = pick === cases[idx].verdict;
        if (ok) sfx.playCorrect(); else sfx.playWrong();
        const fb = document.getElementById(`fact-fb-${idx}`);
        fb.classList.remove('hidden');
        fb.className = `fact-feedback ${ok ? 'fb-ok' : 'fb-err'}`;
        fb.innerHTML = `${ok ? '✅ Tepat!' : '❌ Kurang tepat!'} ${cases[idx].reason}`;
      });
    });
  } else if (zone.simType === 'phishing') {
    el.zoneModalBody.innerHTML = `
      <div class="sim-box">
        <h4>🕵️ Detektor Phishing Interaktif</h4>
        <p class="sim-desc">Klik <strong>3 bagian mencurigakan (Red Flags)</strong> pada pesan penipuan di bawah ini untuk melatih kewaspadaanmu!</p>
        <div class="phish-mockup">
          <div class="phish-header">
            <span>Dari: </span>
            <button type="button" class="phish-clue" data-clue="1">admin-hadiah@bank-resmi-verifikasi.xyz</button>
          </div>
          <div class="phish-body">
            <p>Yth. Nasabah Terpilih,</p>
            <p>Akun Anda akan <button type="button" class="phish-clue" data-clue="2">DIBLOKIR PERMANEN DALAM 10 MENIT</button> jika tidak segera melakukan verifikasi ulang!</p>
            <p>Segera buka lampiran berikut untuk mengaktifkan akun: <button type="button" class="phish-clue" data-clue="3">Formulir_Verifikasi_Resmi.apk</button></p>
          </div>
        </div>
        <div class="phish-status" id="phish-status">Red flags ditemukan: <strong>0 / 3</strong></div>
        <ul class="phish-notes" id="phish-notes"></ul>
        <div class="modal-cta-row">
          <button class="btn-primary" id="sim-go-quiz">🎯 Siap Kerjakan Kuis Zona 3 →</button>
        </div>
      </div>
    `;
    const found = new Set();
    const notes = {
      '1': '🚩 Domain pengirim palsu (.xyz) bukan domain resmi bank!',
      '2': '🚩 Taktik urgensi/panik (Social Engineering) agar korban tidak sempat berpikir kritis!',
      '3': '🚩 File .APK palsu! Aplikasi berbahaya ini bisa menyadap SMS & kode OTP!'
    };
    el.zoneModalBody.querySelectorAll('.phish-clue').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.clue;
        if (!found.has(id)) {
          found.add(id);
          btn.classList.add('found');
          sfx.playCorrect();
          document.getElementById('phish-status').innerHTML = `Red flags ditemukan: <strong>${found.size} / 3</strong> ${found.size === 3 ? '🎉 Semua jebakan phishing terdeteksi!' : ''}`;
          const li = document.createElement('li');
          li.textContent = notes[id];
          document.getElementById('phish-notes').appendChild(li);
        }
      });
    });
  } else if (zone.simType === 'crypto') {
    el.zoneModalBody.innerHTML = `
      <div class="sim-box">
        <h4>🔐 Lab Kekuatan Password & Enkripsi Caesar Cipher</h4>
        <div class="crypto-split">
          <div class="crypto-panel">
            <h5>1. Uji Kekuatan Password</h5>
            <input type="text" id="pw-test-input" class="sim-input" placeholder="Ketik contoh password (misal: Kucing#Biru2026!)" />
            <div class="meter-bar" style="margin-top:10px;"><div class="meter-fill" id="pw-fill" style="width:0%"></div></div>
            <p id="pw-feedback" class="sim-small">Ketik password untuk diuji secara lokal (tidak dikirim ke mana-mana).</p>
          </div>
          <div class="crypto-panel">
            <h5>2. Simulator Enkripsi Caesar Cipher</h5>
            <input type="text" id="cc-plain" class="sim-input" value="INFORMATIKA" maxlength="24" />
            <label class="sim-small">Pergeseran Kunci (Shift): <strong id="cc-shift-val">+3</strong></label>
            <input type="range" id="cc-shift" min="1" max="15" value="3" style="width:100%" />
            <div class="cipher-out">Ciphertext: <strong id="cc-out">LQIRUPDWIND</strong></div>
          </div>
        </div>
        <div class="modal-cta-row">
          <button class="btn-primary" id="sim-go-quiz">🎯 Siap Kerjakan Kuis Zona 4 →</button>
        </div>
      </div>
    `;
    const pwInput = document.getElementById('pw-test-input');
    const pwFill = document.getElementById('pw-fill');
    const pwFb = document.getElementById('pw-feedback');
    pwInput.addEventListener('input', () => {
      const v = pwInput.value;
      let s = 0;
      if (v.length >= 8) s += 25;
      if (v.length >= 12) s += 20;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s += 20;
      if (/\d/.test(v)) s += 15;
      if (/[^A-Za-z0-9]/.test(v)) s += 20;
      pwFill.style.width = `${s}%`;
      if (s >= 80) {
        pwFill.style.background = '#34d399';
        pwFb.textContent = '🛡️ Sangat Kuat! Panjang dan mengandung kombinasi huruf besar-kecil, angka, dan simbol.';
      } else if (s >= 50) {
        pwFill.style.background = '#fbbf24';
        pwFb.textContent = '⚠️ Cukup, tambahkan panjang ≥12 karakter dan simbol agar makin kebal brute-force.';
      } else {
        pwFill.style.background = '#fb7185';
        pwFb.textContent = '🚨 Lemah! Mudah ditebak dalam hitungan detik.';
      }
    });

    const ccPlain = document.getElementById('cc-plain');
    const ccShift = document.getElementById('cc-shift');
    const ccShiftVal = document.getElementById('cc-shift-val');
    const ccOut = document.getElementById('cc-out');
    const updateCipher = () => {
      const shift = Number(ccShift.value);
      ccShiftVal.textContent = `+${shift}`;
      const text = ccPlain.value.toUpperCase();
      let res = '';
      for (const ch of text) {
        const code = ch.charCodeAt(0);
        if (code >= 65 && code <= 90) {
          res += String.fromCharCode(((code - 65 + shift) % 26) + 65);
        } else {
          res += ch;
        }
      }
      ccOut.textContent = res || '-';
    };
    ccPlain.addEventListener('input', updateCipher);
    ccShift.addEventListener('input', updateCipher);
    updateCipher();
  }

  document.getElementById('sim-go-quiz')?.addEventListener('click', () => {
    sfx.playClick();
    state.activeTab = 'kuis';
    renderZoneTabs();
    renderZoneContent();
  });
}

// ========================================================
// MESIN KUIS & ASESMEN PER ZONA
// ========================================================
function renderQuizView(zone) {
  const qList = zone.questions;
  const q = qList[state.quizIndex];
  const saved = state.answers[q.id];

  const answeredInZone = qList.filter(item => state.answers[item.id]).length;

  let html = `
    <div class="quiz-header-bar">
      <span>Soal <strong>${state.quizIndex + 1}</strong> dari ${qList.length}</span>
      <span class="quiz-domain-pill">${q.domain}</span>
      <span>Selesai di zona ini: ${answeredInZone}/${qList.length}</span>
    </div>
    <div class="quiz-question-card">
      <p class="quiz-question-text">${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => {
          let cls = 'quiz-opt';
          if (saved) {
            if (idx === q.answer) cls += ' opt-correct';
            else if (idx === saved.selected && !saved.correct) cls += ' opt-wrong';
          }
          const letter = String.fromCharCode(65 + idx);
          return `
            <button class="${cls}" data-opt="${idx}" ${saved ? 'disabled' : ''}>
              <span class="opt-letter">${letter}</span>
              <span>${opt}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  if (saved) {
    html += `
      <div class="quiz-explanation ${saved.correct ? 'exp-ok' : 'exp-err'}">
        <div class="exp-title">${saved.correct ? '🎉 Hebat! Jawabanmu Benar!' : '💡 Belum Tepat — Yuk Pelajari Pembahasannya:'}</div>
        <p>${q.explanation}</p>
      </div>
    `;
  }

  const isLast = state.quizIndex === qList.length - 1;
  const allZoneDone = answeredInZone === qList.length;

  html += `
    <div class="modal-cta-row">
      <button class="btn-secondary" id="q-prev" ${state.quizIndex === 0 ? 'disabled' : ''}>← Soal Sebelumnya</button>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        ${!isLast
          ? `<button class="btn-primary" id="q-next">Soal Berikutnya →</button>`
          : (allZoneDone
              ? `<button class="btn-success" id="q-finish-zone">${zone.isFinalBoss ? '🏆 Selesaikan & Lihat Laporan Asesmen!' : '✅ Selesaikan Zona & Kembali ke Pulau 3D'}</button>`
              : `<button class="btn-secondary" disabled>Jawab semua soal untuk menyelesaikan zona</button>`)
        }
      </div>
    </div>
  `;

  el.zoneModalBody.innerHTML = html;

  el.zoneModalBody.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const pick = Number(btn.dataset.opt);
      const isCorrect = pick === q.answer;
      state.answers[q.id] = {
        selected: pick,
        correct: isCorrect,
        zoneId: zone.id,
        domain: q.domain
      };
      if (isCorrect) {
        sfx.playCorrect();
        if (world) world.setExpression('happy', 2.5);
      } else {
        sfx.playWrong();
        if (world) world.setExpression('wrong', 2.2);
      }

      // Cek apakah semua soal di zona ini sudah dijawab
      const nowDone = zone.questions.every(item => state.answers[item.id]);
      if (nowDone) {
        state.completedZones.add(zone.id);
        if (world) world.markZoneCompleted(zone.id);
      }
      updateHUD();
      renderQuizView(zone);
    });
  });

  document.getElementById('q-prev')?.addEventListener('click', () => {
    sfx.playClick();
    state.quizIndex = Math.max(0, state.quizIndex - 1);
    renderQuizView(zone);
  });

  document.getElementById('q-next')?.addEventListener('click', () => {
    sfx.playClick();
    state.quizIndex = Math.min(qList.length - 1, state.quizIndex + 1);
    renderQuizView(zone);
  });

  document.getElementById('q-finish-zone')?.addEventListener('click', () => {
    sfx.playVictory();
    const wasBoss = zone.isFinalBoss;
    closeZoneModal();
    if (wasBoss || computeStats().dijawab === computeStats().totalSoal) {
      openReportModal(true);
    } else {
      showToast(`🌟 ${zone.shortName} selesai! Lanjutkan petualangan ke zona berikutnya!`, 'success');
    }
  });
}

// ========================================================
// BUKU E-MODUL LENGKAP (REFERENSI CEPAT KAPAN SAJA)
// ========================================================
function openModulModal() {
  sfx.playOpenZone();
  if (world) world.setPaused(true);
  const learningZones = ZONES.filter(z => !z.isFinalBoss);
  el.modulBody.innerHTML = learningZones.map(z => `
    <div class="emodul-chapter">
      <h3>${z.icon} ${z.title}</h3>
      ${buildMateriHTML(z)}
    </div>
  `).join('');
  el.modulModal.classList.remove('hidden');
}

function closeModulModal() {
  sfx.playClick();
  el.modulModal.classList.add('hidden');
  if (world) world.setPaused(false);
}

// ========================================================
// LAPORAN ASESMEN, SERTIFIKAT & SUBMIT KE SERVER RAILWAY
// ========================================================
async function submitScoreToServer(stats) {
  if (state.scoreSubmitted || stats.dijawab === 0) return;
  const durasiDetik = state.startTime ? Math.round((Date.now() - state.startTime) / 1000) : 0;
  try {
    const res = await fetch('/api/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama: state.student.nama,
        kelas: state.student.kelas,
        absen: state.student.absen,
        nilaiAkhir: stats.nilaiAkhir,
        predikat: stats.predikat,
        benar: stats.benar,
        totalSoal: stats.totalSoal,
        orbs: state.orbs,
        durasiDetik,
        rincianZona: stats.rincianZona
      })
    });
    if (res.ok) {
      state.scoreSubmitted = true;
      showToast('☁️ Hasil asesmen berhasil tersimpan ke Dashboard Guru!', 'success');
    }
  } catch (err) {
    // Jika dibuka tanpa backend, tetap berjalan normal
    console.warn('Mode lokal tanpa server:', err);
  }
}

function openReportModal(autoSubmit = false) {
  sfx.playOpenZone();
  if (world) world.setPaused(true);

  const stats = computeStats();
  if (autoSubmit && stats.dijawab > 0) {
    submitScoreToServer(stats);
  }

  const durasiDetik = state.startTime ? Math.round((Date.now() - state.startTime) / 1000) : 0;
  const menit = Math.floor(durasiDetik / 60);
  const detik = durasiDetik % 60;

  let zoneRows = '';
  Object.entries(stats.rincianZona).forEach(([zName, info]) => {
    zoneRows += `
      <tr>
        <td>${zName}</td>
        <td>${info.benar} / ${info.total}</td>
        <td>
          <div class="mini-bar"><div style="width:${info.skor}%; background:${info.skor >= 75 ? '#34d399' : (info.skor >= 50 ? '#fbbf24' : '#fb7185')}"></div></div>
        </td>
        <td><strong>${info.skor}%</strong></td>
      </tr>
    `;
  });

  el.reportBody.innerHTML = `
    <div class="cert-card" id="printable-cert">
      <div class="cert-top">
        <span class="cert-pill">LAPORAN HASIL ASESMEN INFORMATIKA</span>
        <h3>Dampak Sosial Informatika & Keamanan Siber</h3>
        <p class="cert-student"><strong>${state.student.nama}</strong> • Kelas ${state.student.kelas} • Absen ${state.student.absen}</p>
      </div>

      <div class="cert-metrics">
        <div class="metric-box highlight">
          <div class="m-val">${stats.nilaiAkhir}</div>
          <div class="m-lbl">Nilai Akhir (0-100)</div>
        </div>
        <div class="metric-box">
          <div class="m-val">${stats.benar}/${stats.totalSoal}</div>
          <div class="m-lbl">Jawaban Benar</div>
        </div>
        <div class="metric-box">
          <div class="m-val">${state.orbs}/${state.totalOrbs}</div>
          <div class="m-lbl">Data Orbs Eksplorasi</div>
        </div>
        <div class="metric-box">
          <div class="m-val">${menit}m ${detik}d</div>
          <div class="m-lbl">Durasi Belajar</div>
        </div>
      </div>

      <div class="cert-badge-banner">
        <div>Predikat: <strong>${stats.predikat}</strong></div>
        <div>Gelar Penjaga Digital: <strong>${stats.gelar}</strong></div>
      </div>

      <h4 style="margin-top:16px;">📊 Rincian Penguasaan Materi per Zona</h4>
      <table class="report-table">
        <thead>
          <tr><th>Zona Kompetensi</th><th>Benar</th><th>Penguasaan</th><th>Skor</th></tr>
        </thead>
        <tbody>${zoneRows}</tbody>
      </table>
    </div>

    <div class="modal-cta-row">
      <button class="btn-secondary" id="btn-submit-manual">☁️ Kirim / Perbarui ke Dashboard Guru</button>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn-secondary" id="btn-print-cert">🖨️ Cetak / Simpan PDF</button>
        <button class="btn-primary" id="btn-back-world">🌐 Lanjut Jelajahi Pulau 3D</button>
      </div>
    </div>
  `;

  document.getElementById('btn-submit-manual')?.addEventListener('click', () => {
    state.scoreSubmitted = false;
    submitScoreToServer(computeStats());
  });
  document.getElementById('btn-print-cert')?.addEventListener('click', () => {
    window.print();
  });
  document.getElementById('btn-back-world')?.addEventListener('click', () => {
    closeReportModal();
  });

  el.reportModal.classList.remove('hidden');
}

function closeReportModal() {
  sfx.playClick();
  el.reportModal.classList.add('hidden');
  if (world) world.setPaused(false);
}

// ========================================================
// KONTROL LAYAR SENTUH (HP / TABLET)
// ========================================================
function setupTouchControls() {
  const dpadBtns = document.querySelectorAll('.dpad-btn');
  dpadBtns.forEach(btn => {
    const dx = Number(btn.dataset.x || 0);
    const dz = Number(btn.dataset.z || 0);
    const start = e => {
      e.preventDefault();
      if (world) world.setVirtualMove(dx, dz);
    };
    const end = e => {
      e.preventDefault();
      if (world) world.setVirtualMove(0, 0);
    };
    btn.addEventListener('pointerdown', start);
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointerleave', end);
    btn.addEventListener('pointercancel', end);
  });

  document.getElementById('touch-jump')?.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (world) world.triggerJump();
  });
}

// ========================================================
// INISIALISASI UTAMA
// ========================================================
function init() {
  renderSkinPicker();
  setupTouchControls();

  // Muat dunia 3D langsung di belakang layar login agar langsung memukau!
  world = new CyberWorld3D(el.canvasWrap, {
    onJump: () => sfx.playJump(),
    onCollectOrb: () => {
      sfx.playOrb();
      state.orbs++;
      updateHUD();
      showToast(`✨ +1 Data Orb terkumpul! (${state.orbs}/${state.totalOrbs})`, 'info');
    },
    onGlitchTip: tip => {
      sfx.playGlitchPop();
      showToast(tip, 'tip');
    },
    onNearbyZoneChange: zone => {
      if (zone && state.started) {
        el.interactZoneName.textContent = `${zone.icon} ${zone.title}`;
        el.interactPrompt.classList.remove('hidden');
      } else {
        el.interactPrompt.classList.add('hidden');
      }
    },
    onInteractZone: zone => {
      if (!state.started) return;
      openZoneModal(zone);
    },
    onFrame: (playerPos, stations) => {
      if (state.started) drawMinimap(playerPos, stations);
    }
  });
  world.setPaused(true);

  // Submit form identitas siswa
  el.startForm.addEventListener('submit', e => {
    e.preventDefault();
    sfx.init();
    sfx.playVictory();
    state.student.nama = document.getElementById('input-nama').value.trim() || 'Siswa Penjelajah';
    state.student.kelas = document.getElementById('input-kelas').value.trim() || 'Umum';
    state.student.absen = document.getElementById('input-absen').value.trim() || '-';
    state.started = true;
    state.startTime = Date.now();

    el.hudStudent.textContent = `🤖 ${state.student.nama} (${state.student.kelas})`;
    el.startOverlay.classList.add('hidden');
    el.hud.classList.remove('hidden');
    world.setSkin(state.student.skin);
    world.setPaused(false);
    world.setExpression('happy', 2.4);
    updateHUD();
    showToast(`Selamat datang, ${state.student.nama}! Jelajahi 4 Zona Materi & Portal Ujian Akhir!`, 'success');
  });

  el.interactBtn.addEventListener('click', () => {
    if (world && world.nearbyZone) {
      openZoneModal(world.nearbyZone);
    }
  });

  el.zoneModalClose.addEventListener('click', closeZoneModal);
  el.btnModul.addEventListener('click', openModulModal);
  el.modulClose.addEventListener('click', closeModulModal);
  el.btnReport.addEventListener('click', () => openReportModal(false));
  el.reportClose.addEventListener('click', closeReportModal);

  el.btnSound.addEventListener('click', () => {
    const on = sfx.toggle();
    el.btnSound.textContent = on ? '🔊 Suara' : '🔇 Bisu';
  });
}

init();
