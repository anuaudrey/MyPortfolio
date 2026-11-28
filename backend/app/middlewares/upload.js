const multer = require('multer');

// Temporarily store uploaded files in memory
const storage = multer.memoryStorage();

// Validate uploaded file types
function fileFilter(req, file, cb) {

    // Profile picture validation
    if (file.fieldname === 'picture') {

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return cb(
                new Error('Only JPG, PNG and WebP images are allowed.')
            );
        }
    }

    // Resume validation
    if (file.fieldname === 'resume') {

        if (file.mimetype !== 'application/pdf') {
            return cb(
                new Error('The resume must be a PDF file.')
            );
        }
    }

    cb(null, true);
}

// Configure Multer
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

// Receive a profile picture and a resume
const profileUpload = upload.fields([
    {
        name: 'picture',
        maxCount: 1
    },
    {
        name: 'resume',
        maxCount: 1
    }
]);

// Validate individual file sizes and basic file signatures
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

        const buffer = picture.buffer;

        const isJpeg =
            buffer[0] === 0xff &&
            buffer[1] === 0xd8 &&
            buffer[2] === 0xff;

        const isPng = buffer.subarray(0, 8).equals(
            Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
        );

        const isWebp =
            buffer.subarray(0, 4).toString() === 'RIFF' &&
            buffer.subarray(8, 12).toString() === 'WEBP';

        if (!isJpeg && !isPng && !isWebp) {
            return res.status(400).json({
                success: false,
                message: 'Invalid image file.'
            });
        }
    }

    if (resume) {

        const isPdf =
            resume.buffer.subarray(0, 5).toString() === '%PDF-';

        if (!isPdf) {
            return res.status(400).json({
                success: false,
                message: 'Invalid PDF file.'
            });
        }
    }

    next();
}

// Handle upload errors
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

module.exports = {
    handleProfileUpload
};