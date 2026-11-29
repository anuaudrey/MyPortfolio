const multer = require('multer');

const storage = multer.memoryStorage();

const allowedImageTypes = [
    'image/jpeg',
    'image/png',
    'image/webp'
];

function fileFilter(req, file, cb) {
    if (file.fieldname === 'picture' || file.fieldname === 'image') {
        if (!allowedImageTypes.includes(file.mimetype)) {
            return cb(new Error('Only JPG, PNG and WebP images are allowed.'));
        }
    } else if (file.fieldname === 'resume') {
        if (file.mimetype !== 'application/pdf') {
            return cb(new Error('The resume must be a PDF file.'));
        }
    } else {
        return cb(new Error('Invalid upload field.'));
    }

    cb(null, true);
}

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 2,
        fields: 20,
        fieldSize: 64 * 1024
    }
});

const profileUpload = upload.fields([
    { name: 'picture', maxCount: 1 },
    { name: 'resume', maxCount: 1 }
]);

const imageUpload = upload.single('image');

function isValidImage(buffer) {
    const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;

    const isPng = buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));

    const isWebp = buffer.subarray(0, 4).toString() === 'RIFF' && buffer.subarray(8, 12).toString() === 'WEBP';

    return isJpeg || isPng || isWebp;
}

function validateProfileFiles(req, res, next) {
    const picture = req.files?.picture?.[0];
    const resume = req.files?.resume?.[0];

    if (picture) {
        if (picture.size > 1024 * 1024) {
            return res.status(400).json({
                success: false,
                message: 'The profile picture must not exceed 1 MB.'
            });
        }

        if (!isValidImage(picture.buffer)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid image file.'
            });
        }
    }

    if (resume) {
        const isPdf = resume.buffer.subarray(0, 5).toString() === '%PDF-';

        if (!isPdf) {
            return res.status(400).json({
                success: false,
                message: 'Invalid PDF file.'
            });
        }
    }

    next();
}

function validateImageFile(req, res, next) {
    const image = req.file;

    if (image && !isValidImage(image.buffer)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid image file.'
        });
    }

    next();
}

function handleProfileUpload(req, res, next) {
    profileUpload(req, res, function (err) {
        if (err) {
            return res.status(400).json({
                success: false,
                message: err.message
            });
        }

        validateProfileFiles(req, res, next);
    });
}

function handleImageUpload(req, res, next) {
    imageUpload(req, res, function (err) {
        if (err) {
            return res.status(400).json({
                success: false,
                message: err.message
            });
        }

        validateImageFile(req, res, next);
    });
}

module.exports = {
    handleProfileUpload,
    handleImageUpload,
    handleProjectUpload: handleImageUpload,
    handleServiceUpload: handleImageUpload
};