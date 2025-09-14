const express = require('express');
const userController = require('../controllers/authController');
const authMiddleware = require('../midlwares/authMidlwares');

const router = express.Router();

// Register va login
router.post('/register', userController.register);
router.post('/login', userController.login);

// User ma'lumotlarini olish (token bo‘lsa)
router.get('/me', authMiddleware, userController.getMe);

// Barcha userlarni olish (admin uchun)
router.get('/users', authMiddleware, userController.getAllUsers);

module.exports = router;
