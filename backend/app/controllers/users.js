const mongoose = require('mongoose');
const UsersModel = require('../models/users');
const createError = require('http-errors');

function validatePassword(password) {
    if (typeof password !== 'string' || !password.trim() || password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
        throw createError(400, 'Password must contain at least 8 characters and must not exceed 72 bytes.');
    }
}

function handleUserError(error, next) {
    if (error.code === 11000) {
        return next(createError(409, 'An account with this email already exists.'));
    }

    if (error.name === 'ValidationError') {
        const message = Object.values(error.errors).map(item => item.path === 'password' ? 'Invalid password.' : item.message).join(' ');
        return next(createError(400, message));
    }

    if (error.name === 'VersionError') {
        return next(createError(409, 'This account was modified by another request. Please try again.'));
    }

    next(error);
}

module.exports.processAdd = async function (req, res, next) {
    try {
        const { firstname, lastname, email, password } = req.body || {};

        if ([firstname, lastname, email].some(value => typeof value !== 'string' || !value.trim())) {
            throw createError(400, 'First name, last name and email are required.');
        }

        validatePassword(password);

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await UsersModel.findOne({ email: normalizedEmail });

        if (existingUser) {
            throw createError(409, 'An account with this email already exists.');
        }

        const newUser = new UsersModel({
            firstname: firstname.trim(),
            lastname: lastname.trim(),
            email: normalizedEmail,
            password
        });

        const result = await newUser.save();

        res.status(201).json({
            success: true,
            message: 'User added successfully.',
            data: result.toJSON()
        });
    } catch (error) {
        handleUserError(error, next);
    }
};

module.exports.getByID = async function (req, res, next) {
    try {
        const userId = req.params.id;

        if (!mongoose.isValidObjectId(userId)) {
            throw createError(400, 'Invalid user ID.');
        }

        const user = await UsersModel.findById(userId);

        if (!user) {
            throw createError(404, 'User not found.');
        }

        res.json({
            success: true,
            message: 'User retrieved successfully.',
            data: user.toJSON()
        });
    } catch (error) {
        next(error);
    }
};

module.exports.usersList = async function (req, res, next) {
    try {
        const list = await UsersModel.find({});

        res.json({
            success: true,
            message: 'Users list retrieved successfully.',
            data: list.map(user => user.toJSON())
        });
    } catch (error) {
        next(error);
    }
};

module.exports.processEdit = async function (req, res, next) {
    try {
        const userId = req.params.id;
        const { firstname, lastname, email, password } = req.body || {};

        if (!mongoose.isValidObjectId(userId)) {
            throw createError(400, 'Invalid user ID.');
        }

        const user = await UsersModel.findById(userId).select('+password');

        if (!user) {
            throw createError(404, 'User not found.');
        }

        if (firstname !== undefined) {
            if (typeof firstname !== 'string' || !firstname.trim()) {
                throw createError(400, 'Invalid first name.');
            }

            user.firstname = firstname.trim();
        }

        if (lastname !== undefined) {
            if (typeof lastname !== 'string' || !lastname.trim()) {
                throw createError(400, 'Invalid last name.');
            }

            user.lastname = lastname.trim();
        }

        if (email !== undefined) {
            if (typeof email !== 'string' || !email.trim()) {
                throw createError(400, 'Invalid email address.');
            }

            const normalizedEmail = email.trim().toLowerCase();
            const existingUser = await UsersModel.findOne({ email: normalizedEmail, _id: { $ne: userId } });

            if (existingUser) {
                throw createError(409, 'This email is already in use.');
            }

            user.email = normalizedEmail;
        }

        if (password !== undefined && password !== '') {
            validatePassword(password);
            user.password = password;
        }

        const result = await user.save();

        res.json({
            success: true,
            message: 'User updated successfully.',
            data: result.toJSON()
        });
    } catch (error) {
        handleUserError(error, next);
    }
};

module.exports.processDelete = async function (req, res, next) {
    try {
        const userId = req.params.id;

        if (!mongoose.isValidObjectId(userId)) {
            throw createError(400, 'Invalid user ID.');
        }

        const result = await UsersModel.findByIdAndDelete(userId);

        if (!result) {
            throw createError(404, 'User not found.');
        }

        res.json({
            success: true,
            message: 'User deleted successfully.',
            data: null
        });
    } catch (error) {
        next(error);
    }
};