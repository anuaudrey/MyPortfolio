/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 *This file contains the controller functions for handling messages-related operations in the application. It provides functionality to add, list, retrieve, edit, and delete messages.
 * The processAdd function validates the submitted message data and saves it to the database. It also sends a notification about the new message.
 * The list function retrieves all messages from the database and returns them in a sorted order.
 * The getByID function retrieves a specific message by its ID.
 * The processEdit function updates the status of a specific message.
 * The processDelete function deletes a specific message by its ID.
 * The controller uses the MessagesModel to interact with the database and perform the necessary operations. It handles errors appropriately and returns JSON responses indicating the success or failure of the operations.
 *
*/

const mongoose = require('mongoose');
const MessagesModel = require('../models/messages');
const createError = require('http-errors');
const { sendContactNotification } = require('../../config/mailer');

module.exports.processAdd = async function (req, res, next) {
    try {
        const body = req.body || {};
        const fields = ['name', 'email', 'subject', 'message'];
        const limits = { name: 100, email: 254, subject: 200, message: 5000 };
        const messageData = {};

        if (body.website) {
            throw createError(400, 'Unable to submit message.');
        }

        for (const field of fields) {
            if (typeof body[field] !== 'string' || !body[field].trim()) {
                throw createError(400, `${field} is required.`);
            }

            const value = body[field].trim();

            if (value.length > limits[field]) {
                throw createError(400, `${field} exceeds the maximum allowed length.`);
            }

            messageData[field] = value;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(messageData.email)) {
            throw createError(400, 'Invalid email address.');
        }

        if (/[\r\n]/.test(messageData.subject)) {
            throw createError(400, 'Invalid subject.');
        }

        const message = new MessagesModel(messageData);
        const result = await message.save();

        try {
            await sendContactNotification(result);
        } catch (error) {
            console.error('Contact notification failed:', error.message);
        }

        res.status(201).json({
            success: true,
            message: 'Your message has been sent successfully.',
            data: { id: result.id }
        });

    } catch (error) {
        next(error);
    }
};

module.exports.list = async function (req, res, next) {
    try {
        const messages = await MessagesModel.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: 'Messages retrieved successfully.',
            data: messages.map(message => message.toJSON())
        });

    } catch (error) {
        next(error);
    }
};

module.exports.getByID = async function (req, res, next) {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw createError(400, 'Invalid message ID.');
        }

        const message = await MessagesModel.findById(id);

        if (!message) {
            throw createError(404, 'Message not found.');
        }

        res.status(200).json({
            success: true,
            message: 'Message retrieved successfully.',
            data: message.toJSON()
        });

    } catch (error) {
        next(error);
    }
};

module.exports.processEdit = async function (req, res, next) {
    try {
        const id = req.params.id;
        const status = req.body?.status;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw createError(400, 'Invalid message ID.');
        }

        if (!['read', 'unread'].includes(status)) {
            throw createError(400, 'Invalid message status.');
        }

        const message = await MessagesModel.findByIdAndUpdate(id, { $set: { status } }, { new: true, runValidators: true });

        if (!message) {
            throw createError(404, 'Message not found.');
        }

        res.status(200).json({
            success: true,
            message: 'Message status updated successfully.',
            data: message.toJSON()
        });

    } catch (error) {
        next(error);
    }
};

module.exports.processDelete = async function (req, res, next) {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw createError(400, 'Invalid message ID.');
        }

        const message = await MessagesModel.findByIdAndDelete(id);

        if (!message) {
            throw createError(404, 'Message not found.');
        }

        res.status(200).json({
            success: true,
            message: 'Message deleted successfully.',
            data: null
        });

    } catch (error) {
        next(error);
    }
};