const Resource = require("../models/Resource");

// @desc    Lấy danh sách sân
// @route   GET /api/resources
// @access  Public

const getResource = async (req, res) => {
    try{
        const resources = await Resource.find();
        res.status(200).json(resources);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

// @desc    Tạo sân mới (Dành cho Admin sau này)
// @route   POST /api/resources
// @access  Private/Admin

const createResource = async (req, res) => {
    try{
        const {name, type, pricePerHour, image} = req.body;
        const resource = await Resource.create({
            name,
            type,
            pricePerHour,
            image
        });
        res.status(201).json(resource);
    }catch(error){
        res.status(400).json({message: error.message});
    }
}

// @desc    Xóa sân
// @route   DELETE /api/resources/:id
const deleteResource = async (req, res) => {
  try {
    const { id } = req.params; // Lấy cái ID từ trên đường dẫn URL
    
    // Tìm và xóa luôn trong 1 dòng
    await Resource.findByIdAndDelete(id); 

    res.status(200).json({ message: 'Đã xóa thành công' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = { getResource, createResource, deleteResource };