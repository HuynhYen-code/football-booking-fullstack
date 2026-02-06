import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../services/authService';

const { Title } = Typography;

const LoginPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        try{
            setLoading(true);
            const res = await authService.login(values.username, values.password);

            authService.saveUser(res.data.data);

            message.success("Đăng nhập thành công!");

            if(res.data.data.role === 'admin'){
                navigate('/admin');
            } else {
                navigate('/');
            }
        } catch (error) {
      // Hiển thị lỗi từ Server trả về (ví dụ: Sai mật khẩu)
            message.error(error.response?.data?.message || 'Đăng nhập thất bại');
        } finally {
            setLoading(false);
        }

    }

    return (
        <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        backgroundColor: '#f0f2f5' // Màu nền xám nhẹ
        }}>
        <Card style={{ width: 400, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <Title level={3}>Đăng Nhập</Title>
            <p>Hệ thống quản lý sân bóng</p>
            </div>

            <Form
            name="login_form"
            onFinish={onFinish}
            layout="vertical"
            size="large"
            >
            <Form.Item
                name="username"
                rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
            >
                <Input prefix={<UserOutlined />} placeholder="Tên đăng nhập" />
            </Form.Item>

            <Form.Item
                name="password"
                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
            >
                <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu" />
            </Form.Item>

            <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block>
                Đăng nhập
                </Button>
            </Form.Item>

            <div style={{ textAlign: 'center', marginTop: 10 }}>
                Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
            </div>
            </Form>
        </Card>
        </div>
    );
}

export default LoginPage;