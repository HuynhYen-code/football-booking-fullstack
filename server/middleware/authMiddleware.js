const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    let token;

    // 1. Kiểm tra xem trong Header có gửi kèm Token không?
    // Chuẩn gửi là: Authorization: Bearer <token_o_day>

    if(
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try{
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            if (!req.user) {
                return res.status(401).json({ message: 'Token hợp lệ nhưng tài khoản không còn tồn tại!' });
            }
            next();
        } catch (error) {
            console.log(error);
            res.status(401).json({ message: 'Token không hợp lệ, vui lòng đăng nhập lại!' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Không có quyền truy cập, thiếu Token!' });
    }
}

const admin = (req, res, next) => {
  // Lúc này req.user đã có dữ liệu nhờ hàm protect chạy trước đó
  if (req.user && req.user.role === 'admin') {
    next(); // Đúng là sếp, mời đi qua
  } else {
    // 403 Forbidden: Đã đăng nhập nhưng không đủ quyền
    res.status(403).json({ message: 'Chỉ có Admin mới được thực hiện thao tác này!' }); 
  }
};

module.exports = { protect, admin };