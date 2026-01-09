const mongoose = require('mongoose');


const UserSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        maxLength: 20
    },
    email: {
        type: String,
        required: true,
    },
    mobileno: {
        type: Number,
        maxLength: 10
    },
    password: {
        type: String,
        required: true,
        maxLength: 20
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now()
    },
    updatedAt: {
        type: Date,
        required: true,
        default: Date.now()
    }
})


module.exports = mongoose.model("User",UserSchema);