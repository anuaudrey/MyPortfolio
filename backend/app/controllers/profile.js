/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 *This file contains the controller functions for handling profile-related operations in the application. It provides functionality to retrieve and update the portfolio profile.
 * The getProfile function retrieves the current portfolio profile from the database and returns it in a public format.
 * The processEdit function updates the portfolio profile with the provided data, including handling file uploads and deletions.
 * The controller uses the ProfileModel to interact with the database and perform the necessary operations. It handles errors appropriately and returns JSON responses indicating the success or failure of the operations.
 *
*/

const ProfileModel = require('../models/profile');
const cloudinary = require('../../config/cloudinary');
const createError = require('http-errors');
const crypto = require('crypto');

const PROFILE_KEY = 'portfolio';

const allowedFields = [
    'name',
    'title',
    'email',
    'location',
    'welcomeStatement',
    'about',
    'mission',
    'linkedinUrl',
    'githubUrl'
];

function uploadFile(file, folder, resourceType) {
    return new Promise(function (resolve, reject) {
        const options = {
            folder: folder,
            resource_type: resourceType,
            overwrite: false
        };

        if (resourceType === 'raw') {
            options.public_id = `${crypto.randomUUID()}.pdf`;
        }

        const uploadStream = cloudinary.uploader.upload_stream(options, function (error, result) {
            if (error) {
                return reject(error);
            }

            resolve(result);
        });

        uploadStream.end(file.buffer);
    });
}

async function deleteFile(publicId, resourceType) {
    if (!publicId) {
        return;
    }

    await cloudinary.uploader.destroy(publicId, {
        resource_type: resourceType,
        invalidate: true
    });
}

function publicProfile(profile) {
    const data = profile.toObject();

    delete data.picturePublicId;
    delete data.resumePublicId;
    delete data.profileKey;
    delete data.__v;

    return data;
}

module.exports.getProfile = async function (req, res, next) {
    try {
        const profile = await ProfileModel.findOne({ profileKey: PROFILE_KEY });

        if (!profile) {
            return next(createError(404, 'Portfolio profile not found.'));
        }

        res.status(200).json({
            success: true,
            message: 'Profile retrieved successfully.',
            data: publicProfile(profile)
        });

    } catch (error) {
        next(error);
    }
};

module.exports.processEdit = async function (req, res, next) {
    const uploadedFiles = [];
    const previousFiles = [];
    let databaseSaved = false;

    try {
        const existingProfile = await ProfileModel.findOne({ profileKey: PROFILE_KEY });
        const updatedData = {};

        allowedFields.forEach(function (field) {
            if (req.body[field] !== undefined) {
                if (typeof req.body[field] !== 'string') {
                    throw createError(400, `${field} must be a string.`);
                }

                updatedData[field] = req.body[field].trim();
            }
        });

        const name = updatedData.name ?? existingProfile?.name;

        if (!name || !name.trim()) {
            throw createError(400, 'Full name is required.');
        }

        if (updatedData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updatedData.email)) {
            throw createError(400, 'Invalid email address.');
        }

        for (const field of ['linkedinUrl', 'githubUrl']) {
            if (updatedData[field]) {
                let url;

                try {
                    url = new URL(updatedData[field]);
                } catch {
                    throw createError(400, `Invalid ${field}.`);
                }

                if (!['http:', 'https:'].includes(url.protocol)) {
                    throw createError(400, `Invalid ${field}.`);
                }
            }
        }

        const picture = req.files?.picture?.[0];
        const resume = req.files?.resume?.[0];

        const removePicture = req.body.removePicture === 'true' || req.body.removePicture === true;
        const removeResume = req.body.removeResume === 'true' || req.body.removeResume === true;

        if (picture) {
            const result = await uploadFile(picture, 'portfolio/profile/pictures', 'image');

            uploadedFiles.push({
                publicId: result.public_id,
                resourceType: 'image'
            });

            updatedData.picture = result.secure_url;
            updatedData.picturePublicId = result.public_id;

            if (existingProfile?.picturePublicId) {
                previousFiles.push({
                    publicId: existingProfile.picturePublicId,
                    resourceType: 'image'
                });
            }

        } else if (removePicture) {
            updatedData.picture = '';
            updatedData.picturePublicId = '';

            if (existingProfile?.picturePublicId) {
                previousFiles.push({
                    publicId: existingProfile.picturePublicId,
                    resourceType: 'image'
                });
            }
        }

        if (resume) {
            const result = await uploadFile(resume, 'portfolio/profile/resumes', 'raw');

            uploadedFiles.push({
                publicId: result.public_id,
                resourceType: 'raw'
            });

            updatedData.resumeUrl = result.secure_url;
            updatedData.resumePublicId = result.public_id;
            updatedData.resumeFileName = resume.originalname;

            if (existingProfile?.resumePublicId) {
                previousFiles.push({
                    publicId: existingProfile.resumePublicId,
                    resourceType: 'raw'
                });
            }

        } else if (removeResume) {
            updatedData.resumeUrl = '';
            updatedData.resumePublicId = '';
            updatedData.resumeFileName = '';

            if (existingProfile?.resumePublicId) {
                previousFiles.push({
                    publicId: existingProfile.resumePublicId,
                    resourceType: 'raw'
                });
            }
        }

        const profile = await ProfileModel.findOneAndUpdate(
            { profileKey: PROFILE_KEY },
            { $set: updatedData },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        databaseSaved = true;

        const cleanupResults = await Promise.allSettled(previousFiles.map(function (file) {
            return deleteFile(file.publicId, file.resourceType);
        }));

        cleanupResults.forEach(function (result) {
            if (result.status === 'rejected') {
                console.error('Previous file cleanup failed:', result.reason.message);
            }
        });

        res.status(existingProfile ? 200 : 201).json({
            success: true,
            message: existingProfile ? 'Profile updated successfully.' : 'Profile created successfully.',
            data: publicProfile(profile)
        });

    } catch (error) {
        if (!databaseSaved) {
            await Promise.allSettled(uploadedFiles.map(function (file) {
                return deleteFile(file.publicId, file.resourceType);
            }));
        }

        next(error);
    }
};