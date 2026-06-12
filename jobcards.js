const express = require('express');
const router = express.Router();

const ServiceJobCard =
require('../models/ServiceJobCard');

router.post('/', async (req, res) => {
  try {
    const card = new ServiceJobCard(req.body);
    await card.save();

    res.status(201).json(card);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

router.get('/', async (req, res) => {
  const cards =
  await ServiceJobCard.find()
  .sort({createdAt:-1});

  res.json(cards);
});

module.exports = router;
