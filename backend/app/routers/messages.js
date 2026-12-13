const express = require('express');
const { rateLimit } = require('express-rate-limit');
const messagesController = require('../controllers/messages');
const { requireAuth } = require('../middlewares/auth');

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

router.post('/', contactLimiter, messagesController.processAdd);
router.get('/', adminLimiter, requireAuth, messagesController.list);
router.get('/:id', adminLimiter, requireAuth, messagesController.getByID);
router.put('/:id', adminLimiter, requireAuth, messagesController.processEdit);
router.delete('/:id', adminLimiter, requireAuth, messagesController.processDelete);

module.exports = router;