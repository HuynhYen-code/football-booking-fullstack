const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Hàm phụ: Giúp tạo Token nhanh
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '1d', // Token sống được 1 ngày
  });
};

// @desc    Đăng ký tài khoản mới
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
    try{
        const {username, password, role} = req.body;

        const userExists = await User.findOne({username});
        if(userExists){
            return res.status(400).json({message: 'Tài khoản này đã tồn tại.'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username, 
            password: hashedPassword,
            role: role || 'user',
        })

        if(user){
            res.status(201).json({
                    data: {
                        _id: user.id,
                        username: user.username,
                        role: user.role,
                        // Tuyệt đối không có dòng password ở đây
                    },
                    message: 'Đăng ký thành công!'
            });
        }
        else{
            res.staus(400).json({message: "Dữ liệu không hợp lệ."});
        }
    } catch(error){
        res.status(500).json({message: error.message});
    }
}

// @desc    Đăng nhập & Lấy Token
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
    try{
        const {username, password} = req.body;
        const user = await User.findOne({username});
        if(user && (await bcrypt.compare(password, user.password))){
            res.json({
                data:{
                    _id: user.id,
                    username: user.username,
                    role: user.role,
                    token: generateToken(user.id)
                },
                message: "Đăng nhập thành công!",
            });
        } else {
            res.status(401).json({message: "Sai tên đăng nhập hoặc mật khẩu"});
        }
    } catch(error){
        res.status(500).json({message: error.message});
    }
}

module.exports = {registerUser, loginUser}