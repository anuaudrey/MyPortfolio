/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 *This file contains the controller functions for handling services-related operations in the application. It provides functionality to add, list, retrieve, edit, and delete services.
 * The processAdd function validates the submitted service data and saves it to the database.
 * The servicesList function retrieves all services from the database and returns them in a sorted order.
*/

console.log("SERVICES CONTROLLER LOADED:", __filename);
const mongoose = require('mongoose');
const ServicesModel = require('../models/services');
const cloudinary = require('../../config/cloudinary');

function validationError(message) {
    const error = new Error(message);
    error.status = 400;
    return error;
}

function uploadImage(file) {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({
            folder: 'portfolio/services',
            resource_type: 'image'
        }, function (error, result) {
            if (error) {
                return reject(error);
            }

            resolve(result);
        });

        stream.end(file.buffer);
    });
}

async function deleteImage(publicId) {
    if (!publicId) return;

    try {
        await cloudinary.uploader.destroy(publicId, {
            resource_type: 'image'
        });
    } catch (error) {
        console.error('Cloudinary image deletion failed:', error.message);
    }
}

function getServiceData(body, isCreating = false) {
    const serviceData = {};
    const allowedFields = ['title', 'description'];

    allowedFields.forEach(field => {
        if (body[field] !== undefined) {
            if (typeof body[field] !== 'string') {
                throw validationError(`${field} must be a string.`);
            }

            serviceData[field] = body[field].trim();
        }
    });

    if ((isCreating || serviceData.title !== undefined) && !serviceData.title) {
        throw validationError('Service title is required.');
    }

    if ((isCreating || serviceData.description !== undefined) && !serviceData.description) {
        throw validationError('Service description is required.');
    }

    return serviceData;
}

module.exports.processAdd = async function (req, res, next) {
    let uploadedImage = null;
    let saved = false;

    try {
        console.log("Request body:", req.body);
        console.log("Uploaded file:", req.file?.originalname);

        const serviceData = getServiceData(req.body || {}, true);

        if (req.file) {
            uploadedImage = await uploadImage(req.file);

            serviceData.image = uploadedImage.secure_url;
            serviceData.imagePublicId = uploadedImage.public_id;
        }

        console.log("Final service data:", serviceData);
        console.log("Model schema fields:", Object.keys(ServicesModel.schema.paths));

        const newService = new ServicesModel(serviceData);

        console.log("Document before saving:", newService.toObject());

        const result = await newService.save();

        saved = true;

        console.log("Saved document:", result.toObject());
        console.log("JSON response:", result.toJSON());

        res.status(201).json({
            success: true,
            message: "Service added successfully.",
            data: result.toJSON()
        });

    } catch (error) {
        console.error("Service creation error:", error.message);

        if (uploadedImage && !saved) {
            await deleteImage(uploadedImage.public_id);
        }

        next(error);
    }
};

module.exports.getByID = async function (req, res, next) {
    try {
        const serviceId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(serviceId)) {
            throw validationError('Invalid service ID.');
        }

        const service = await ServicesModel.findById(serviceId);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service not found."
            });
        }

        res.json({
            success: true,
            message: "Service retrieved successfully.",
            data: service.toJSON()
        });

    } catch (error) {
        next(error);
    }
};

module.exports.servicesList = async function (req, res, next) {
    try {
        const list = await ServicesModel.find({});

        res.json({
            success: true,
            message: "Services list retrieved successfully.",
            data: list.map(service => service.toJSON())
        });

    } catch (error) {
        next(error);
    }
};

module.exports.processEdit = async function (req, res, next) {
    let uploadedImage = null;
    let saved = false;

    try {
        const serviceId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(serviceId)) {
            throw validationError('Invalid service ID.');
        }

        const existingService = await ServicesModel.findById(serviceId);

        if (!existingService) {
            return res.status(404).json({
                success: false,
                message: "Service not found."
            });
        }

        const body = req.body || {};
        const serviceData = getServiceData(body);
        const previousImageId = existingService.imagePublicId;
        const removeImage = body.removeImage === true || body.removeImage === 'true';

        if (req.file) {
            uploadedImage = await uploadImage(req.file);

            serviceData.image = uploadedImage.secure_url;
            serviceData.imagePublicId = uploadedImage.public_id;

        } else if (removeImage) {
            serviceData.image = "";
            serviceData.imagePublicId = "";
        }

        existingService.set(serviceData);

        const result = await existingService.save();

        saved = true;

        if (previousImageId && (uploadedImage || removeImage)) {
            await deleteImage(previousImageId);
        }

        res.json({
            success: true,
            message: "Service updated successfully.",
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
        const serviceId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(serviceId)) {
            throw validationError('Invalid service ID.');
        }

        const service = await ServicesModel.findByIdAndDelete(serviceId);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service not found."
            });
        }

        await deleteImage(service.imagePublicId);

        res.json({
            success: true,
            message: "Service deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};