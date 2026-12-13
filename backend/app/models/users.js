const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const usersModel = mongoose.Schema({
    firstname: {
        type: String,
        required: [true, 'First name is required.'],
        trim: true,
        maxlength: 100
    },
    lastname: {
        type: String,
        required: [true, 'Last name is required.'],
        trim: true,
        maxlength: 100
    },
    email: {
        type: String,
        required: [true, 'Email is required.'],
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: 254,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address.']
    },
    password: {
        type: String,
        required: [true, 'Password is required.'],
        minlength: [8, 'Password must contain at least 8 characters.'],
        select: false,
        validate: {
            validator: function (value) {
                return Buffer.byteLength(value, 'utf8') <= 72;
            },
            message: 'Password exceeds the maximum allowed length.'
        }
    },
    tokenVersion: {
        type: Number,
        default: 0
    }
}, {
    collection: 'users',
    optimisticConcurrency: true,
    timestamps: {
        createdAt: 'created',
        updatedAt: 'updated'
    }
});

usersModel.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 12);

    if (!this.isNew) {
        this.tokenVersion += 1;
    }
});

usersModel.methods.authenticate = async function (password) {
    if (!this.password || typeof password !== 'string' || Buffer.byteLength(password, 'utf8') > 72) {
        return false;
    }

    return bcrypt.compare(password, this.password);
};

usersModel.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
        delete ret.password;
        delete ret.tokenVersion;
    }
});

module.exports = mongoose.model('Users', usersModel);