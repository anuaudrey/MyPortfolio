const mongoose = require('mongoose');

const analyticsModel = new mongoose.Schema(
    {
        visitorId: {
            type: String,
            required: true
        },

        sessionId: {
            type: String,
            required: true
        },

        eventId: {
            type: String,
            required: true,
            unique: true
        },

        page: {
            type: String,
            required: true
        },

        visitedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        collection: "analytics"
    }
);

analyticsModel.index({ visitedAt: 1 });

module.exports = mongoose.model(
    "Analytics",
    analyticsModel
);