const express = require('express');
const router = express.Router();
const AuthController = require('../Controllers/AuthController');

router.post('/signup', AuthController.signup);
router.post('/login', AuthController.login);
router.post('/verify', AuthController.verify);
router.get('/refresh-token', AuthController.refreshToken);

module.exports = router;