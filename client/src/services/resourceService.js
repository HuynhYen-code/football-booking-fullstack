import axiosClient from "../api/axiosClient"

const resourseService = {
// Lấy danh sách sân
  getAll: () => {
    return axiosClient.get('/resources');
  },

  // Tạo sân mới
  create: (data) => {
    return axiosClient.post('/resources', data);
  },

  // Xóa sân
  delete: (id) => {
    return axiosClient.delete(`/resources/${id}`);
  },

  // Sửa sân (để dành sau này)
  update: (id, data) => {
    return axiosClient.put(`/resources/${id}`, data);
  }
}

export default resourseService;