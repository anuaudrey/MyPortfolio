const express = require('express');
const referencesController = require('../controllers/references');
const { requireAuth } = require('../middlewares/auth');

const router = express.Router();

router.post('/', requireAuth, referencesController.processAdd);
router.get('/', referencesController.referencesList);
router.get('/:id', referencesController.getByID);
router.put('/:id', requireAuth, referencesController.processEdit);
router.delete('/:id', requireAuth, referencesController.processDelete);

module.exports = router;