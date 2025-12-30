const express = require('express');
const path = require('path');
const multer = require('multer');
const { uid } = require('../utils/ids');
const { config } = require('../config');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

const UPLOADS_DIR = path.join(__dirname, '..', '..', 'uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '').slice(0, 10) || '';
    cb(null, `${uid('img')}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

router.post('/admin/upload', requireAdmin, upload.single('file'), (req, res) => {
  const rel = `/uploads/${req.file.filename}`;
  const url = `${config.publicBaseUrl}${rel}`;
  res.status(201).json({ url, path: rel });
});

module.exports = { uploadsRouter: router, UPLOADS_DIR };
