import React, { useEffect, useState } from 'react';
import { Layout, Menu, Button, message, Avatar, Space } from 'antd';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { UserOutlined, LoginOutlined, LogoutOutlined, HomeOutlined } from '@ant-design/icons';
import authService from '../services/authService';

const { Header: AntHeader } = Layout;

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const currentUser = authService.getCurrentUser;
        setUser(currentUser);
    }, [location]);

    const handleLogout = () => {
        authService.logout();
        message.success("Đã đăng xuất!");
        setUser(null);
        navigate('/login');
    };

    const menuItems = [
        {
            key: '/',
            icon: <HomeOutlined />,
            label: <Link to="/">Trang chủ</Link>
        },
            user && user.role === 'admin' && {
            key: '/admin',
            label: <Link to="/admin">Quản lý (Admin)</Link>,
        }
    ];

    return (
        <AntHeader style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        background: '#fff', // Màu nền trắng cho sạch sẽ
        boxShadow: '0 2px 8px #f0f1f2',
        padding: '0 20px'
        }}>
        {/* 1. Phần Logo & Menu bên trái */}
        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div className="logo" style={{ 
                fontWeight: 'bold', 
                fontSize: 20, 
                marginRight: 40, 
                color: '#1890ff' 
            }}>
            ⚽ FOOTBALL BOOKING
            </div>
            
            <Menu 
            theme="light" 
            mode="horizontal" 
            selectedKeys={[location.pathname]} 
            items={menuItems}
            style={{ borderBottom: 'none', flex: 1 }}
            />
        </div>

        {/* 2. Phần User bên phải */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
            {user ? (
            // Nếu ĐÃ Đăng nhập
            <Space>
                <span style={{ marginRight: 10 }}>
                Xin chào, <strong>{user.username}</strong>
                </span>
                <Avatar style={{ backgroundColor: '#87d068' }} icon={<UserOutlined />} />
                <Button 
                type="text" 
                danger 
                icon={<LogoutOutlined />} 
                onClick={handleLogout}
                >
                Đăng xuất
                </Button>
            </Space>
            ) : (
            // Nếu CHƯA Đăng nhập
            <Link to="/login">
                <Button type="primary" icon={<LoginOutlined />}>
                Đăng nhập
                </Button>
            </Link>
            )}
        </div>
        </AntHeader>
    );
}

export default Header;