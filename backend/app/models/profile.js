const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({

    // Ensures that the portfolio has only one public profile
    profileKey: {
        type: String,
        default: 'portfolio',
        unique: true,
        required: true,
        immutable: true
    },

    // Personal information
    name: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true
    },

    title: {
        type: String,
        trim: true,
        default: ''
    },

    email: {
        type: String,
        trim: true,
        lowercase: true,
        default: ''
    },

    location: {
        type: String,
        trim: true,
        default: ''
    },

    // Portfolio content
    welcomeStatement: {
        type: String,
        trim: true,
        default: ''
    },

    about: {
        type: String,
        trim: true,
        default: ''
    },

    mission: {
        type: String,
        trim: true,
        default: ''
    },

    // Profile picture
    picture: {
        type: String,
        default: ''
    },

    picturePublicId: {
        type: String,
        default: ''
    },

    // Professional links
    linkedinUrl: {
        type: String,
        trim: true,
        default: ''
    },

    githubUrl: {
        type: String,
        trim: true,
        default: ''
    },

    // Resume information
    resumeUrl: {
        type: String,
        default: ''
    },

    resumePublicId: {
        type: String,
        default: ''
    },

    resumeFileName: {
        type: String,
        default: ''
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Profile', ProfileSchema);