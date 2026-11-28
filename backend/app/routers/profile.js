const express = require('express');
const router = express.Router();

const profileController = require('../controllers/profile');

const {
    handleProfileUpload
} = require('../middlewares/upload');

// Temporary development protection
function allowProfileWrites(req, res, next) {

    if (process.env.ENABLE_PROFILE_WRITES !== 'true') {

        return res.status(403).json({
            success: false,
            message: 'Profile modifications are currently disabled.'
        });
    }

    next();
}

// Retrieve the portfolio profile
router.get(
    '/',
    profileController.getProfile
);

// Create or update the portfolio profile
router.put(
    '/',
    allowProfileWrites,
    handleProfileUpload,
    profileController.processEdit
);

module.exports = router;