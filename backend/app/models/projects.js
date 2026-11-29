const mongoose = require('mongoose');

const projectsModel = mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Project title is required.'],
        trim: true
    },
    completion: {
        type: Date,
        default: null
    },
    description: {
        type: String,
        required: [true, 'Project description is required.'],
        trim: true
    },
    role: {
        type: String,
        trim: true,
        default: ""
    },
    outcome: {
        type: String,
        trim: true,
        default: ""
    },
    technologies: {
        type: [String],
        default: []
    },
    image: {
        type: String,
        default: ""
    },
    imagePublicId: {
        type: String,
        default: ""
    }
}, {
    collection: "projects"
});

projectsModel.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
        delete ret.imagePublicId;
    }
});

module.exports = mongoose.model("Projects", projectsModel);