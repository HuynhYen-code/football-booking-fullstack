import React, { useEffect, useState } from 'react';
import { Layout, Menu, Button, message, Avatar, Space, Grid } from 'antd'; // 👈 1. Import Grid
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { UserOutlined, LoginOutlined, LogoutOutlined, HomeOutlined } from '@ant-design/icons';
import authService from '../services/authService';

const { Header: AntHeader } = Layout;
const { useBreakpoint } = Grid; // 👈 2. Lấy hook useBreakpoint

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [user, setUser] = useState(null);
    
    // 👇 3. Biến screens giúp kiểm tra xem đang ở mobile hay pc
    // screens.md = true (PC/Laptop), screens.md = false (Mobile)
    const screens = useBreakpoint();

    useEffect(() => {
        const currentUser = authService.getCurrentUser(); // Lưu ý: thêm dấu () nếu hàm của bạn là hàm gọi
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
            label: <Link to="/admin">Quản lý</Link>, // Rút gọn chữ cho đỡ dài
        }
    ];

    return (
        <AntHeader style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            background: '#fff', 
            boxShadow: '0 2px 8px #f0f1f2',
            // 👇 4. Padding động: PC thì 20px, Mobile thì 10px thôi cho rộng chỗ
            padding: screens.md ? '0 20px' : '0 10px',
            position: 'sticky', // (Optional) Ghim header lên đầu khi cuộn
            top: 0,
            zIndex: 1000,
            width: '100%'
        }}>
            {/* 1. Phần Logo & Menu bên trái */}
            <div style={{ display: 'flex', alignItems: 'center', flex: 1, overflow: 'hidden' }}>
                <div className="logo" style={{ 
                    fontWeight: 'bold', 
                    // 👇 5. Font size động: PC 20px, Mobile 16px
                    fontSize: screens.md ? 20 : 16, 
                    // Margin động: PC 40px, Mobile 10px
                    marginRight: screens.md ? 40 : 10, 
                    color: '#1890ff',
                    whiteSpace: 'nowrap', // Cấm xuống dòng
                }}>
                   {/* Trên mobile chỉ hiện icon quả bóng hoặc chữ ngắn hơn nếu cần */}
                   {screens.md ? '⚽ FOOTBALL BOOKING' : '⚽ BOOKING'}
                </div>
                
                <Menu 
                    theme="light" 
                    mode="horizontal" 
                    selectedKeys={[location.pathname]} 
                    items={menuItems}
                    style={{ borderBottom: 'none', flex: 1, minWidth: 0 }} // minWidth 0 để menu co lại được
                    disabledOverflow={true} // Tắt tính năng gom vào nút ... của Antd nếu muốn hiện hết
                />
            </div>

            {/* 2. Phần User bên phải */}
            <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                {user ? (
                    <Space>
                        {/* 👇 6. Chỉ hiện lời chào "Xin chào..." trên màn hình lớn (PC) */}
                        {screens.md && (
                            <span style={{ marginRight: 5 }}>
                                Xin chào, <strong>{user.username}</strong>
                            </span>
                        )}
                        
                        <Avatar style={{ backgroundColor: '#87d068' }} icon={<UserOutlined />} />
                        
                        <Button 
                            type="text" 
                            danger 
                            icon={<LogoutOutlined />} 
                            onClick={handleLogout}
                            // Trên mobile chỉ hiện Icon logout, ẩn chữ "Đăng xuất" đi cho gọn
                        >
                            {screens.md ? 'Đăng xuất' : ''}
                        </Button>
                    </Space>
                ) : (
                    <Link to="/login">
                        <Button type="primary" icon={<LoginOutlined />}>
                            {screens.md ? 'Đăng nhập' : ''} 
                        </Button>
                    </Link>
                )}
            </div>
        </AntHeader>
    );
}

export default Header;