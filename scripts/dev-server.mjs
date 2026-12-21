import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const STAGES_DIR = path.join(ROOT, 'assets', 'stages');
const MANIFEST_PATH = path.join(STAGES_DIR, 'index.json');
const PORT = Number(process.env.PORT || 4173);
const HOST = '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

fs.mkdirSync(STAGES_DIR, { recursive: true });

function sanitizeId(raw) {
  return String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

const CAMPAIGN_PATH = path.join(STAGES_DIR, 'campaign.json');

function sendCampaignJson(res, status, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function handleCampaignApi(req, res, pathname) {
  if (req.method === 'GET' && pathname === '/api/campaign') {
    try {
      if (!fs.existsSync(CAMPAIGN_PATH)) {
        sendCampaignJson(res, 200, { ok: true, graph: null });
        return true;
      }
      const raw = fs.readFileSync(CAMPAIGN_PATH, 'utf8');
      const graph = JSON.parse(raw);
      sendCampaignJson(res, 200, { ok: true, graph });
    } catch (err) {
      sendCampaignJson(res, 500, { ok: false, error: String(err) });
    }
    return true;
  }

  if (req.method === 'POST' && pathname === '/api/campaign/save') {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total <= 2 * 1024 * 1024) chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        if (total > 2 * 1024 * 1024) {
          sendCampaignJson(res, 413, { ok: false, error: 'Payload too large' });
          return;
        }
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const graph = parsed && parsed.graph ? parsed.graph : parsed;
        if (!graph || !Array.isArray(graph.nodes)) {
          sendCampaignJson(res, 400, { ok: false, error: 'Invalid campaign graph payload' });
          return;
        }
        fs.mkdirSync(STAGES_DIR, { recursive: true });
        fs.writeFileSync(CAMPAIGN_PATH, JSON.stringify(graph, null, 2) + '\n', 'utf8');
        sendCampaignJson(res, 200, { ok: true, path: 'assets/stages/campaign.json', count: graph.nodes.length });
      } catch (err) {
        sendCampaignJson(res, 400, { ok: false, error: String(err) });
      }
    });
    return true;
  }

  return false;
}

function readStageFiles() {
  fs.mkdirSync(STAGES_DIR, { recursive: true });
  const entries = fs.readdirSync(STAGES_DIR, { withFileTypes: true });
  const files = [];
  const stages = [];
  for (const ent of entries) {
    if (!ent.isFile()) continue;
    if (!ent.name.toLowerCase().endsWith('.json')) continue;
    if (ent.name === 'index.json' || ent.name === 'campaign.json') continue;
    const full = path.join(STAGES_DIR, ent.name);
    try {
      const stat = fs.statSync(full);
      const raw = fs.readFileSync(full, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && typeof parsed.gridSize === 'number') {
        files.push({
          id: sanitizeId(parsed.id) || path.basename(ent.name, '.json'),
          name: typeof parsed.name === 'string' ? parsed.name : ent.name,
          fileName: ent.name,
          updatedAt: stat.mtime.toISOString(),
        });
        stages.push(parsed);
      }
    } catch {
      // skip invalid JSON file
    }
  }
  files.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  return { files, stages };
}

function writeManifest(files) {
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify({ files }, null, 2) + '\n', 'utf8');
}

function readBody(req, limitBytes = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > limitBytes) {
        reject(new Error('Payload muito grande (máx 25 MB).'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url || '/', `http://${HOST}:${PORT}`);
    const pathname = decodeURIComponent(urlObj.pathname);

    if (handleCampaignApi(req, res, pathname)) return;
    if (req.method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, { ok: true, diskSave: true, stagesDir: 'assets/stages' });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/stages') {
      const data = readStageFiles();
      writeManifest(data.files);
      sendJson(res, 200, data);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/stages/save') {
      const body = await readBody(req);
      const payload = JSON.parse(body || '{}');
      const stage = payload.stage ?? payload;
      if (!stage || typeof stage !== 'object' || typeof stage.gridSize !== 'number') {
        sendJson(res, 400, { ok: false, error: 'Dados da fase inválidos.' });
        return;
      }
      const id = sanitizeId(stage.id) || `fase-${Date.now().toString(36)}`;
      stage.id = id;
      const fileName = `${id}.json`;
      const targetPath = path.resolve(STAGES_DIR, fileName);
      if (!targetPath.startsWith(STAGES_DIR + path.sep)) {
        sendJson(res, 400, { ok: false, error: 'Nome de arquivo inválido.' });
        return;
      }
      fs.writeFileSync(targetPath, JSON.stringify(stage, null, 2) + '\n', 'utf8');
      const { files } = readStageFiles();
      writeManifest(files);
      sendJson(res, 200, { ok: true, id, fileName, path: `assets/stages/${fileName}`, files });
      return;
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/stages/')) {
      const id = sanitizeId(pathname.slice('/api/stages/'.length));
      if (!id) {
        sendJson(res, 400, { ok: false, error: 'ID inválido.' });
        return;
      }
      const targetPath = path.resolve(STAGES_DIR, `${id}.json`);
      if (!targetPath.startsWith(STAGES_DIR + path.sep)) {
        sendJson(res, 400, { ok: false, error: 'Caminho inválido.' });
        return;
      }
      if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath);
      const { files } = readStageFiles();
      writeManifest(files);
      sendJson(res, 200, { ok: true, id, files });
      return;
    }

    // Static files
    const relPath = pathname === '/' ? '/index.html' : pathname;
    const safePath = path.resolve(ROOT, '.' + relPath);
    if (!safePath.startsWith(ROOT + path.sep) && safePath !== ROOT) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    if (!fs.existsSync(safePath) || fs.statSync(safePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(safePath).pipe(res);
  } catch (err) {
    sendJson(res, 500, { ok: false, error: err instanceof Error ? err.message : 'Erro interno.' });
  }
});

// Ensure manifest exists on startup
writeManifest(readStageFiles().files);

server.listen(PORT, HOST, () => {
  console.log(`\n  Crônicas de Juno — Dev Server ativo!`);
  console.log(`  Jogo:   http://${HOST}:${PORT}/index.html`);
  console.log(`  Editor: http://${HOST}:${PORT}/editor.html`);
  console.log(`  Fases salvas em: assets/stages/*.json\n`);
});
