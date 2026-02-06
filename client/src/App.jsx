import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout, Grid } from 'antd'; // 👈 1. Import thêm Grid
import Header from "./components/Header"
import AdminPage from './pages/AdminPages';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage'; 
import RegisterPage from './pages/RegisterPage';

const { Content } = Layout;
const { useBreakpoint } = Grid; // 👈 2. Lấy hook useBreakpoint ra

function App() {
  // 👇 3. Biến này sẽ tự động cập nhật true/false tùy theo màn hình
  const screens = useBreakpoint(); 

  // Nếu màn hình từ size 'md' (máy tính) trở lên thì padding to (50px)
  // Nếu màn hình nhỏ (điện thoại) thì padding nhỏ (10px) hoặc bỏ luôn (0px)
  const contentPadding = screens.md ? '20px 50px' : '10px'; 

  return (
    <Router>
      <Layout className="layout" style={{ minHeight: '100vh' }}>
        <Header />

        {/* 👇 4. Thay style cứng bằng biến động */}
        <Content style={{ padding: contentPadding }}>
          
          <div className="site-layout-content" style={{ background: '#fff', padding: 24, minHeight: 280 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Routes>
          </div>
        </Content>

      </Layout>
    </Router>
  );
}
export default App;