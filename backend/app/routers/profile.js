const express = require('express');
const profileController = require('../controllers/profile');
const { handleProfileUpload } = require('../middlewares/upload');
const { requireAuth } = require('../middlewares/auth');

const router = express.Router();

router.get('/', profileController.getProfile);
router.put('/', requireAuth, handleProfileUpload, profileController.processEdit);

module.exports = router;