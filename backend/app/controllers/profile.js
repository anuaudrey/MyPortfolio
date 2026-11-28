const ProfileModel = require('../models/profile');
const cloudinary = require('../../config/cloudinary');
const createError = require('http-errors');

const PROFILE_KEY = 'portfolio';

// Fields that administrators are allowed to modify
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

// Helper function to upload files to Cloudinary
function uploadFile(file, folder, resourceType) {

    return new Promise(function (resolve, reject) {

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: folder,
                resource_type: resourceType,
                overwrite: false
            },
            function (error, result) {

                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        uploadStream.end(file.buffer);
    });
}

// Helper function to delete files from Cloudinary
async function deleteFile(publicId, resourceType) {

    if (!publicId) {
        return;
    }

    await cloudinary.uploader.destroy(publicId, {
        resource_type: resourceType,
        invalidate: true
    });
}

// Return only public profile information
function publicProfile(profile) {

    const data = profile.toObject();

    delete data.picturePublicId;
    delete data.resumePublicId;
    delete data.profileKey;
    delete data.__v;

    return data;
}

// GET: Retrieve the portfolio profile
module.exports.getProfile = async function (req, res, next) {

    try {

        const profile = await ProfileModel.findOne({
            profileKey: PROFILE_KEY
        });

        if (!profile) {
            return next(createError(
                404,
                'Portfolio profile not found.'
            ));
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

// PUT: Create or update the portfolio profile
module.exports.processEdit = async function (req, res, next) {

    // Track newly uploaded files for error cleanup
    const uploadedFiles = [];

    // Track previous files for deletion after saving
    const previousFiles = [];

    let databaseSaved = false;

    try {

        // Retrieve the existing profile
        const existingProfile = await ProfileModel.findOne({
            profileKey: PROFILE_KEY
        });

        // Prepare profile updates
        const updatedData = {};

        // Only accept permitted text fields
        allowedFields.forEach(function (field) {

            if (req.body[field] !== undefined) {

                if (typeof req.body[field] !== 'string') {
                    throw createError(
                        400,
                        `${field} must be a string.`
                    );
                }

                updatedData[field] = req.body[field].trim();
            }
        });

        // Validate full name
        const name = updatedData.name ?? existingProfile?.name;

        if (!name || !name.trim()) {
            throw createError(400, 'Full name is required.');
        }

        // Validate email
        if (
            updatedData.email &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updatedData.email)
        ) {
            throw createError(400, 'Invalid email address.');
        }

        // Validate professional URLs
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

        // Retrieve uploaded files
        const picture = req.files?.picture?.[0];
        const resume = req.files?.resume?.[0];

        // Determine whether existing files should be removed
        const removePicture =
            req.body.removePicture === 'true' ||
            req.body.removePicture === true;

        const removeResume =
            req.body.removeResume === 'true' ||
            req.body.removeResume === true;

        // Upload or replace profile picture
        if (picture) {

            const result = await uploadFile(
                picture,
                'portfolio/profile/pictures',
                'image'
            );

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

        // Upload or replace resume
        if (resume) {

            const result = await uploadFile(
                resume,
                'portfolio/profile/resumes',
                'raw'
            );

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

        // Create the profile if it does not exist,
        // otherwise update the existing profile
        const profile = await ProfileModel.findOneAndUpdate(
            {
                profileKey: PROFILE_KEY
            },
            {
                $set: updatedData
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        databaseSaved = true;

        // Delete old files only after MongoDB saves successfully
        const cleanupResults = await Promise.allSettled(
            previousFiles.map(function (file) {

                return deleteFile(
                    file.publicId,
                    file.resourceType
                );
            })
        );

        // Report unsuccessful cleanup without undoing the update
        cleanupResults.forEach(function (result) {

            if (result.status === 'rejected') {
                console.error(
                    'Previous file cleanup failed:',
                    result.reason.message
                );
            }
        });

        res.status(existingProfile ? 200 : 201).json({
            success: true,
            message: existingProfile
                ? 'Profile updated successfully.'
                : 'Profile created successfully.',
            data: publicProfile(profile)
        });

    } catch (error) {

        // Remove newly uploaded files if saving failed
        if (!databaseSaved) {

            await Promise.allSettled(
                uploadedFiles.map(function (file) {

                    return deleteFile(
                        file.publicId,
                        file.resourceType
                    );
                })
            );
        }

        next(error);
    }
};