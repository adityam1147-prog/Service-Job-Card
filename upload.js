const express = require('express');
const router = express.Router();

const multer = require('multer');
const cloudinary = require('../cloudinary');

const storage = multer.memoryStorage();

const upload = multer({
  storage: storage
});

router.post(
  '/',
  upload.single('file'),
  async (req, res) => {

    try {

      const result =
await cloudinary.uploader.upload(
`data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
{
  folder: 'epick-service-cards',
  resource_type: 'auto'
}
);
      res.json({
        url: result.secure_url
      });

    } catch (err) {

      res.status(500).json({
        error: err.message
      });

    }

  }
);

module.exports = router;