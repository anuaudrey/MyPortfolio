const express = require('express');
const projectsController = require('../controllers/projects');
const { handleProjectUpload } = require('../middlewares/upload');
const { requireAuth } = require('../middlewares/auth');

const router = express.Router();

router.post('/', requireAuth, handleProjectUpload, projectsController.processAdd);
router.get('/', projectsController.projectsList);
router.get('/:id', projectsController.getByID);
router.put('/:id', requireAuth, handleProjectUpload, projectsController.processEdit);
router.delete('/:id', requireAuth, projectsController.processDelete);

module.exports = router;