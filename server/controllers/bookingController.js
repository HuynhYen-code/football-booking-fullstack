const Booking = require("../models/Booking");

// @desc    Tạo lịch đặt sân mới
// @route   POST /api/bookings
// @access  Private (Phải đăng nhập)
const createBooking = async (req, res) => {
    try{
        const {resourceId, date, startTime, endTime } = req.body;
        
        const conflictBooking = await Booking.findOne({
            resource: resourceId,
            date: date,
            $or: [
                {
                    $and: [
                        {startTime: {$lt: endTime}},
                        {endTime: {$gt: startTime}}
                    ]
                }
            ]
        });

        if (conflictBooking) {
            return res.status(400).json({ message: 'Khung giờ này đã có người đặt rồi!' });
        }

        const booking = await Booking.create({
            user: req.user._id, // Lấy ID từ token (middleware protect)
            resource: resourceId,
            date,
            startTime,
            endTime
        });

        res.status(201).json({ data: booking, message: 'Đặt sân thành công!' });
    } catch(error){
        res.status(500).json({messag: error.message});
    }
};

// @desc    Lấy lịch sử đặt sân của User đang đăng nhập
// @route   GET /api/bookings/my-bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('resource', 'name type');
    res.json({ data: bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Lấy TOÀN BỘ danh sách đặt sân (Chỉ Admin)
// @route   GET /api/bookings/all
const getAllBookings = async (req, res) => {
  try {
    // .populate('user') để lấy tên người đặt thay vì ID
    // .populate('resource') để lấy tên sân thay vì ID
    // .sort({ createdAt: -1 }) để đưa đơn mới nhất lên đầu
    const bookings = await Booking.find()
      .populate('user', 'username') 
      .populate('resource', 'name')
      .sort({ createdAt: -1 }); 
      
    res.json({ data: bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Hủy/Xóa đơn đặt (Admin quyền lực)
// @route   DELETE /api/bookings/:id
const deleteBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Đã xóa đơn đặt sân thành công' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Lấy danh sách giờ đã đặt của một sân trong ngày cụ thể
// @route   GET /api/bookings/busy-slots?resourceId=...&date=...
const getBusySlots = async (req, res) => {
  try{
    const {resourceId, date} = req.query;
    const bookings = await Booking.find({
      resource: resourceId,
      date: date,
      status: "approved"
    }).select('startTime endTime');
    res.json({ data: bookings});
  } catch(error){
    res.status(500).json({message: error.message})
  }
}
module.exports = { createBooking, getMyBookings, getAllBookings, deleteBooking, getBusySlots};