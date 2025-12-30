const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

(function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, 'utf-8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx < 0) continue;
    const key = trimmed.slice(0, idx).trim();
    const value = trimmed.slice(idx + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
})();

const { config } = require('./config');
const { initDb } = require('./db');
const { publicRouter } = require('./routes/public');
const { checkoutRouter } = require('./routes/checkout');
const { adminRouter } = require('./routes/admin');
const { uploadsRouter, UPLOADS_DIR } = require('./routes/uploads');

async function main() {
  await initDb({ adminEmail: config.adminEmail, adminPassword: config.adminPassword });

  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

  const app = express();

  app.use(
    cors({
      origin: config.corsOrigin,
      credentials: true
    })
  );

  app.use(helmet());
  app.use(morgan('dev'));
  app.use(express.json({ limit: '1mb' }));

  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      limit: 300,
      standardHeaders: 'draft-7',
      legacyHeaders: false
    })
  );

  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

  const publicImgDir = path.join(__dirname, '..', '..', 'img');
  if (fs.existsSync(publicImgDir)) {
    app.use('/static', express.static(publicImgDir, { maxAge: '7d' }));
  }

  app.use('/api', publicRouter);
  app.use('/api', checkoutRouter);
  app.use('/api', adminRouter);
  app.use('/api', uploadsRouter);

  app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  });

  app.listen(config.port, () => {
    console.log(`Molayo backend listening on http://localhost:${config.port}`);
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
