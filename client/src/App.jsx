import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from 'antd'
import Header from "./components/Header"
import AdminPage from './pages/AdminPages';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage'; 
import RegisterPage from './pages/RegisterPage';

const { Content } = Layout;

function App() {
  return (
    <Router>
      <Layout className="layout" style={{ minHeight: '100vh' }}>
        {/* 👇 Header nằm ở đây, luôn hiển thị */}
        <Header />

        {/* Phần nội dung thay đổi ở giữa */}
        <Content style={{ padding: '20px 50px' }}>
          <div className="site-layout-content" style={{ background: '#fff', padding: 24, minHeight: 280 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Routes>
          </div>
        </Content>

        {/* (Optional) Thêm Footer cho đẹp */}
        {/* <Footer style={{ textAlign: 'center' }}>Booking App ©2025 Created by Me</Footer> */}
      </Layout>
    </Router>
  );
}
export default App;