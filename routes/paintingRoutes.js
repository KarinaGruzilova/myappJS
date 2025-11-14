const express = require('express');
const router = express.Router();
const path = require('path');

const paintingController = require('../controllers/paintingController');
const validateQueryParams = require('../middleware/validateQueryParams');

// HTML страница с карточками
router.get('/view', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/paintings.html'));
});

// API маршруты (JSON)
router.get('/', validateQueryParams, paintingController.getAllPaintings);
router.get('/count', paintingController.getTotalCount);
router.get('/featured', paintingController.getFeaturedPaintings);
router.get('/genre/:genre', paintingController.getPaintingsByGenre);
router.get('/:id', paintingController.getPainting);

module.exports = router;