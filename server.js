const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const SCORES_FILE = path.join(DATA_DIR, 'scores.json');

// Pastikan folder dan file data tersedia
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(SCORES_FILE)) {
  fs.writeFileSync(SCORES_FILE, '[]', 'utf-8');
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function readScores() {
  try {
    const raw = fs.readFileSync(SCORES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function writeScores(scores) {
  try {
    fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Gagal menyimpan skor:', err.message);
    return false;
  }
}

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload));
}

function sanitizeText(val, maxLen = 80) {
  if (typeof val !== 'string') return '';
  return val.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = reqUrl.pathname;

  // CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  // Healthcheck untuk Railway
  if (pathname === '/health' && req.method === 'GET') {
    return sendJSON(res, 200, { status: 'ok', app: 'CyberByte 3D Informatics Game' });
  }

  // API: Ambil daftar nilai siswa
  if (pathname === '/api/scores' && req.method === 'GET') {
    const scores = readScores();
    return sendJSON(res, 200, { success: true, data: scores });
  }

  // API: Simpan hasil asesmen siswa
  if (pathname === '/api/scores' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 1e6) {
        req.socket.destroy();
      }
    });
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const record = {
          id: 'AS-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
          nama: sanitizeText(data.nama, 60) || 'Siswa Anonim',
          kelas: sanitizeText(data.kelas, 30) || '-',
          absen: sanitizeText(data.absen, 20) || '-',
          nilaiAkhir: Number(data.nilaiAkhir) || 0,
          predikat: sanitizeText(data.predikat, 40) || '-',
          benar: Number(data.benar) || 0,
          totalSoal: Number(data.totalSoal) || 20,
          orbs: Number(data.orbs) || 0,
          durasiDetik: Number(data.durasiDetik) || 0,
          rincianZona: data.rincianZona || {},
          waktu: new Date().toISOString()
        };
        const scores = readScores();
        scores.unshift(record);
        // Batasi 1000 entri terbaru
        writeScores(scores.slice(0, 1000));
        return sendJSON(res, 201, { success: true, record });
      } catch (err) {
        return sendJSON(res, 400, { success: false, message: 'Format data tidak valid.' });
      }
    });
    return;
  }

  // API: Hapus semua data (khusus dashboard guru dengan PIN default 1234)
  if (pathname === '/api/scores' && req.method === 'DELETE') {
    const pin = reqUrl.searchParams.get('pin');
    const teacherPin = process.env.TEACHER_PIN || '1234';
    if (pin !== teacherPin) {
      return sendJSON(res, 403, { success: false, message: 'PIN Guru salah.' });
    }
    writeScores([]);
    return sendJSON(res, 200, { success: true, message: 'Semua data nilai berhasil direset.' });
  }

  // Static file server
  let filePath = pathname === '/' ? '/index.html' : pathname;
  filePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(PUBLIC_DIR, filePath);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end('<h1>404 - Halaman tidak ditemukan</h1><p><a href="/">Kembali ke CyberByte 3D</a></p>');
    }
    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(fullPath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`🚀 CyberByte 3D Informatics Game berjalan di http://localhost:${PORT}`);
  console.log(`📊 Dashboard Guru tersedia di http://localhost:${PORT}/guru.html`);
});
