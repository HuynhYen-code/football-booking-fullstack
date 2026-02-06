import axios from 'axios';

// Lấy biến môi trường. Nếu không tìm thấy thì dùng localhost làm dự phòng (fallback)
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const axiosClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(async (config) => {
  // 1. Lấy thông tin user từ localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  // 2. Nếu có token, gắn nó vào Header
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});

export default axiosClient;