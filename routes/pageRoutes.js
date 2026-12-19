const express = require('express');
const pageController = require('../controllers/pageController');

const router = express.Router();

router.get('/', pageController.getHome);
router.get('/about', pageController.getAbout);
router.get('/search', pageController.getSearch);
router.get('/item/:id', pageController.getItem);

module.exports = router;
