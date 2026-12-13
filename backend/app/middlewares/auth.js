const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const UsersModel = require('../models/users');
const createError = require('http-errors');

module.exports.requireAuth = async function (req, res, next) {
    const authorization = req.headers.authorization;
    const match = typeof authorization === 'string' ? authorization.match(/^Bearer\s+(\S+)$/i) : null;

    if (!match) {
        return next(createError(401, 'Authentication token is required.'));
    }

    const token = match[1];

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ['HS512']
        });
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return next(createError(401, 'Your session has expired. Please sign in again.'));
        }

        return next(createError(401, 'Invalid authentication token.'));
    }

    try {
        if (!decoded.id || !mongoose.isValidObjectId(decoded.id) || !Number.isInteger(decoded.tokenVersion)) {
            throw createError(401, 'Invalid authentication token.');
        }

        const user = await UsersModel.findById(decoded.id);

        if (!user) {
            throw createError(401, 'User account no longer exists.');
        }

        if (decoded.tokenVersion !== user.tokenVersion) {
            throw createError(401, 'Your session is no longer valid. Please sign in again.');
        }

        req.auth = decoded;
        req.user = user;

        next();
    } catch (error) {
        next(error);
    }
};