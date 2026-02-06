const mongoose = require('mongoose');

const resourceSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Vui lòng nhập tên sân'], // Validate ngay tại DB
    trim: true,
  },
  type: {
    type: String,
    enum: ['San7', 'San5', 'SanVip'], // Chỉ chấp nhận các giá trị này
    default: 'San5'
  },
  pricePerHour: {
    type: Number,
    required: true,
  },
  image: {
    type: String, // Lưu link ảnh (URL)
    default: '' 
  }
}, {
  timestamps: true // Tự động tạo trường createdAt, updatedAt
});

module.exports = mongoose.model('Resource', resourceSchema);