const mongoose = require('mongoose');

const servicesModel = mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, default: "" },
    imagePublicId: { type: String, default: "" }
}, {
    collection: "services"
});

servicesModel.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
        delete ret.imagePublicId;
    }
});

module.exports = mongoose.model("Services", servicesModel);