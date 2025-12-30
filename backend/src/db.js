const fs = require('fs');
const path = require('path');
const { buildSeed, defaultSite } = require('./seed');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readJson(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');
  if (!raw.trim()) return null;
  return JSON.parse(raw);
}

function writeJsonAtomic(filePath, data) {
  ensureDir(path.dirname(filePath));
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

async function initDb({ adminEmail, adminPassword }) {
  ensureDir(DATA_DIR);
  const existing = readJson(DB_PATH);
  if (existing) {
    if (!existing.site) {
      existing.site = defaultSite();
      writeJsonAtomic(DB_PATH, existing);
    }
    return;
  }
  const seeded = await buildSeed({ adminEmail, adminPassword });
  writeJsonAtomic(DB_PATH, seeded);
}

function getDb() {
  const db = readJson(DB_PATH);
  if (!db) {
    throw new Error('Database not initialized. Start the server to seed db.');
  }
  return db;
}

function saveDb(db) {
  writeJsonAtomic(DB_PATH, db);
}

module.exports = { initDb, getDb, saveDb, DB_PATH };
