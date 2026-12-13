const UsersModel = require('../models/users');
const jwt = require('jsonwebtoken');
const createError = require('http-errors');

module.exports.signin = async function (req, res, next) {
    try {
        const { email, password } = req.body || {};

        if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
            throw createError(400, 'Email and password are required.');
        }

        const user = await UsersModel.findOne({ email: email.trim().toLowerCase() }).select('+password');

        if (!user || !(await user.authenticate(password))) {
            throw createError(401, 'Invalid email or password.');
        }

        const token = jwt.sign({
            id: user._id.toString(),
            tokenVersion: user.tokenVersion
        }, process.env.JWT_SECRET, {
            algorithm: 'HS512',
            expiresIn: process.env.JWT_EXPIRES_IN || '1h'
        });

        res.set('Cache-Control', 'no-store');

        res.json({
            success: true,
            message: 'Signed in successfully.',
            data: {
                token,
                user: user.toJSON()
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports.getCurrentUser = function (req, res, next) {
    res.set('Cache-Control', 'no-store');

    res.json({
        success: true,
        message: 'Authenticated user retrieved successfully.',
        data: req.user.toJSON()
    });
};