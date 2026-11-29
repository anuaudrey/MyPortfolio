const express = require('express');
const router = express.Router();
const servicesController = require('../controllers/services');
const { handleServiceUpload } = require('../middlewares/upload');

function allowServiceWrites(req, res, next) {
    if (process.env.ENABLE_SERVICE_WRITES !== 'true') {
        return res.status(403).json({
            success: false,
            message: 'Service modifications are currently disabled.'
        });
    }

    next();
}

router.post('/', allowServiceWrites, handleServiceUpload, servicesController.processAdd);

router.get('/:id', servicesController.getByID);
router.get('/', servicesController.servicesList);

router.put('/:id', allowServiceWrites, handleServiceUpload, servicesController.processEdit);

router.delete('/:id', allowServiceWrites, servicesController.processDelete);

module.exports = router;