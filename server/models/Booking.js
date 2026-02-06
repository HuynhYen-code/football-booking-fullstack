mongoose = require('mongoose')

const bookingSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    resource: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Resource"
    },
    date: {
        type: String, // YYYY-MM-DD
        required: true
    },
    startTime: {
    type: String, // Lưu dạng '17:00'
    required: true,
    },
    endTime: {
        type: String, // Lưu dạng '18:30'
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'cancelled', 'completed'],
        default: 'approved', // Mặc định đặt là được luôn (đơn giản hóa)
    },
    }, {
    timestamps: true,
});

module.exports = mongoose.model("Booking", bookingSchema);