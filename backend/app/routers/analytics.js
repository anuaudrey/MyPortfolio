const express = require('express');
const { rateLimit } = require('express-rate-limit');
const analyticsController = require('../controllers/analytics');
const { requireAuth } = require('../middlewares/auth');

const router = express.Router();

const trackingLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many tracking requests.'
    }
});

router.post('/track', trackingLimiter, analyticsController.trackVisit);
router.get('/', requireAuth, analyticsController.getAnalytics);

module.exports = router;