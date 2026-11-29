const express = require('express');
const router = express.Router();
const projectsController = require('../controllers/projects');
const { handleProjectUpload } = require('../middlewares/upload');

function allowProjectWrites(req, res, next) {
    if (process.env.ENABLE_PROJECT_WRITES !== 'true') {
        return res.status(403).json({
            success: false,
            message: 'Project modifications are currently disabled.'
        });
    }

    next();
}

router.post('/', allowProjectWrites, handleProjectUpload, projectsController.processAdd);
router.get('/:id', projectsController.getByID);
router.get('/', projectsController.projectsList);
router.put('/:id', allowProjectWrites, handleProjectUpload, projectsController.processEdit);
router.delete('/:id', allowProjectWrites, projectsController.processDelete);

module.exports = router;