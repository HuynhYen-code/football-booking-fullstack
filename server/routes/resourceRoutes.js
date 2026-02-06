const express = require('express')
const router = express.Router();
const {getResource, createResource, deleteResource} = require('../controllers/resourceController');
const {protect, admin} = require('../middleware/authMiddleware');

router.get('/', getResource);
router.post('/', protect, admin, createResource);
router.delete('/:id', protect, admin, deleteResource);
module.exports = router;