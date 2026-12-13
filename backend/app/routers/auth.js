const express = require('express');
const { rateLimit } = require('express-rate-limit');
const authController = require('../controllers/auth');
const { requireAuth } = require('../middlewares/auth');

const router = express.Router();

const signinLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many sign-in attempts. Please try again later.'
    }
});

router.post('/signin', signinLimiter, authController.signin);
router.get('/me', requireAuth, authController.getCurrentUser);

module.exports = router;