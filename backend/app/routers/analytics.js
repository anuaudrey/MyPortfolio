const express = require('express');
const router = express.Router();

const { rateLimit } = require('express-rate-limit');

const analyticsController =
    require('../controllers/analytics');

const trackingLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many tracking requests."
    }
});

router.post('/track',trackingLimiter,analyticsController.trackVisit
);

router.get('/',analyticsController.getAnalytics);

module.exports = router;