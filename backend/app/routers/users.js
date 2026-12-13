const express = require('express');
const { rateLimit } = require('express-rate-limit');
const usersController = require('../controllers/users');
const { requireAuth } = require('../middlewares/auth');

const router = express.Router();

const registrationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many account creation requests. Please try again later.'
    }
});

router.post('/', registrationLimiter, usersController.processAdd);
router.get('/', usersController.usersList);
router.get('/:id', usersController.getByID);
router.put('/:id', requireAuth, usersController.processEdit);
router.delete('/:id', requireAuth, usersController.processDelete);

module.exports = router;