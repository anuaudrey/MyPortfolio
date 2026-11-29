const mongoose = require('mongoose');

const referencesModel = mongoose.Schema({
    name: { type: String, required: true, trim: true },
    testimonial: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true }
}, {
    collection: "references"
});

referencesModel.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
    }
});

module.exports = mongoose.model("References", referencesModel);