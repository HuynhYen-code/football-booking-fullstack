const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, deleteBooking, getAllBookings, getBusySlots } = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');

// Tất cả các route này đều cần đăng nhập
router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getMyBookings);
router.get('/all', protect, admin, getAllBookings);
router.delete('/:id', protect, admin, deleteBooking);
router.get('/busy-slots', getBusySlots);
module.exports = router;