const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Vui lòng nhập tên đăng nhập.'],
        unique: true,
    },
    password: {
        type: String,
        requied: [true, "Vui lòng nhập mật khẩu."],
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('User', userSchema);