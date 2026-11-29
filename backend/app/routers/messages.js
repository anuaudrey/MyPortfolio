const express = require('express');
const crypto = require('crypto');
const { rateLimit } = require('express-rate-limit');
const messagesController = require('../controllers/messages');

const router = express.Router();

const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many messages submitted. Please try again later.'
    }
});

const adminLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.'
    }
});

function requireMessageAccess(req, res, next) {
    const expectedKey = process.env.MESSAGE_ADMIN_KEY;
    const providedKey = req.get('X-Message-Admin-Key') || '';

    if (process.env.ENABLE_MESSAGE_ADMIN !== 'true' || !expectedKey) {
        return res.status(403).json({
            success: false,
            message: 'Message administration is currently disabled.'
        });
    }

    const expectedBuffer = Buffer.from(expectedKey);
    const providedBuffer = Buffer.from(providedKey);

    if (expectedBuffer.length !== providedBuffer.length || !crypto.timingSafeEqual(expectedBuffer, providedBuffer)) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized message access.'
        });
    }

    next();
}

router.post('/', contactLimiter, messagesController.processAdd);
router.get('/', adminLimiter, requireMessageAccess, messagesController.list);
router.get('/:id', adminLimiter, requireMessageAccess, messagesController.getByID);
router.put('/:id', adminLimiter, requireMessageAccess, messagesController.processEdit);
router.delete('/:id', adminLimiter, requireMessageAccess, messagesController.processDelete);

module.exports = router;