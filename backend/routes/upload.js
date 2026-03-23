const express = require('express');
const router = express.Router();
const { upload } = require('../middleware/upload');
const { protect } = require('../middleware/auth');

router.post('/video', protect, upload.single('file'), (req, res) => {
  res.json({ url: `/uploads/${req.file.filename}` });
});

router.post('/image', protect, upload.single('file'), (req, res) => {
  res.json({ url: `/uploads/${req.file.filename}` });
});

router.post('/document', protect, upload.single('file'), (req, res) => {
  res.json({ url: `/uploads/${req.file.filename}` });
});

module.exports = router;
