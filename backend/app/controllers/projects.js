/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 *This file contains the controller functions for handling project-related operations in the application. It provides functionality to add, retrieve, update, and delete projects from the database.
 * The processAdd function creates a new project entry in the database, including handling file uploads for project images.
 * The getByID function retrieves a specific project by its ID from the database.
 * The controller uses the ProjectsModel to interact with the database and perform the necessary operations. It handles errors appropriately and returns JSON responses indicating the success or failure of the operations.
 *
*/
const mongoose = require('mongoose');
const ProjectsModel = require('../models/projects');
const cloudinary = require('../../config/cloudinary');

function validationError(message) {
    const error = new Error(message);
    error.status = 400;
    return error;
}

function uploadImage(file) {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({
            folder: 'portfolio/projects',
            resource_type: 'image'
        }, function (error, result) {
            if (error) return reject(error);
            resolve(result);
        });

        stream.end(file.buffer);
    });
}

async function deleteImage(publicId) {
    if (!publicId) return;

    try {
        await cloudinary.uploader.destroy(publicId, {
            resource_type: 'image',
            invalidate: true
        });
    } catch (error) {
        console.error('Unable to delete project image:', error.message);
    }
}

function getProjectData(body, isCreating = false) {
    const data = {};

    const textFields = ['title', 'description', 'role', 'outcome'];

    textFields.forEach(field => {
        if (body[field] !== undefined) {
            if (typeof body[field] !== 'string') {
                throw validationError(`${field} must be a string.`);
            }

            data[field] = body[field].trim();
        }
    });

    if (isCreating || data.title !== undefined) {
        if (!data.title) {
            throw validationError('Project title is required.');
        }
    }

    if (isCreating || data.description !== undefined) {
        if (!data.description) {
            throw validationError('Project description is required.');
        }
    }

    if (body.completion !== undefined) {
        if (body.completion === '' || body.completion === null) {
            data.completion = null;
        } else {
            const date = new Date(body.completion);

            if (Number.isNaN(date.getTime())) {
                throw validationError('Invalid completion date.');
            }

            data.completion = date;
        }
    }

    if (body.technologies !== undefined) {
        let technologies = body.technologies;

        if (typeof technologies === 'string') {
            technologies = technologies.trim();

            if (technologies.startsWith('[')) {
                try {
                    technologies = JSON.parse(technologies);
                } catch {
                    throw validationError('Invalid technologies format.');
                }
            } else {
                technologies = technologies.split(',');
            }
        }

        if (!Array.isArray(technologies) || !technologies.every(tech => typeof tech === 'string')) {
            throw validationError('Technologies must be an array of strings.');
        }

        data.technologies = [...new Set(technologies.map(tech => tech.trim()).filter(Boolean))];
    }

    return data;
}

module.exports.processAdd = async function (req, res, next) {
    let uploadedImage = null;
    let saved = false;

    try {
        console.log("Request body:", req.body);
        console.log("Uploaded file:", req.file?.originalname);

        const projectData = getProjectData(req.body || {}, true);

        if (req.file) {
            uploadedImage = await uploadImage(req.file);

            projectData.image = uploadedImage.secure_url;
            projectData.imagePublicId = uploadedImage.public_id;
        }

        console.log("Final project data:", projectData);
        console.log("Model schema fields:", Object.keys(ProjectsModel.schema.paths));

        const newProject = new ProjectsModel(projectData);

        console.log("Document before saving:", newProject.toObject());

        const result = await newProject.save();

        saved = true;

        console.log("Saved document:", result.toObject());
        console.log("JSON response:", result.toJSON());

        res.status(201).json({
            success: true,
            message: "Project added successfully.",
            data: result.toJSON()
        });

    } catch (error) {
        if (uploadedImage && !saved) {
            await deleteImage(uploadedImage.public_id);
        }

        next(error);
    }
};

module.exports.getByID = async function (req, res, next) {
    try {
        const projectId = req.params.id;

        if (!mongoose.isValidObjectId(projectId)) {
            throw validationError('Invalid project ID.');
        }

        const project = await ProjectsModel.findById(projectId);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found."
            });
        }

        res.json({
            success: true,
            message: "Project retrieved successfully.",
            data: project.toJSON()
        });

    } catch (error) {
        next(error);
    }
};

module.exports.projectsList = async function (req, res, next) {
    try {
        const list = await ProjectsModel.find({});

        res.json({
            success: true,
            message: "Projects list retrieved successfully.",
            data: list.map(project => project.toJSON())
        });

    } catch (error) {
        next(error);
    }
};

module.exports.processEdit = async function (req, res, next) {
    let uploadedImage = null;
    let saved = false;

    try {
        const projectId = req.params.id;

        if (!mongoose.isValidObjectId(projectId)) {
            throw validationError('Invalid project ID.');
        }

        const existingProject = await ProjectsModel.findById(projectId);

        if (!existingProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found."
            });
        }

        const projectData = getProjectData(req.body || {});
        const previousImageId = existingProject.imagePublicId;
        const removeImage = req.body?.removeImage === true || req.body?.removeImage === 'true';

        if (req.file) {
            uploadedImage = await uploadImage(req.file);

            projectData.image = uploadedImage.secure_url;
            projectData.imagePublicId = uploadedImage.public_id;

        } else if (removeImage) {
            projectData.image = "";
            projectData.imagePublicId = "";
        }

        existingProject.set(projectData);

        const result = await existingProject.save();

        saved = true;

        if ((uploadedImage || removeImage) && previousImageId) {
            await deleteImage(previousImageId);
        }

        res.json({
            success: true,
            message: "Project updated successfully.",
            data: result.toJSON()
        });

    } catch (error) {
        if (uploadedImage && !saved) {
            await deleteImage(uploadedImage.public_id);
        }

        next(error);
    }
};

module.exports.processDelete = async function (req, res, next) {
    try {
        const projectId = req.params.id;

        if (!mongoose.isValidObjectId(projectId)) {
            throw validationError('Invalid project ID.');
        }

        const deletedProject = await ProjectsModel.findByIdAndDelete(projectId);

        if (!deletedProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found."
            });
        }

        await deleteImage(deletedProject.imagePublicId);

        res.json({
            success: true,
            message: "Project deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};