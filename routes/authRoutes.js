const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const protect = require('../middleware/protect');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe); // Захищений маршрут

module.exports = router;