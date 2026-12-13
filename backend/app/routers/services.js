const express = require('express');
const servicesController = require('../controllers/services');
const { handleServiceUpload } = require('../middlewares/upload');
const { requireAuth } = require('../middlewares/auth');

const router = express.Router();

router.post('/', requireAuth, handleServiceUpload, servicesController.processAdd);
router.get('/', servicesController.servicesList);
router.get('/:id', servicesController.getByID);
router.put('/:id', requireAuth, handleServiceUpload, servicesController.processEdit);
router.delete('/:id', requireAuth, servicesController.processDelete);

module.exports = router;