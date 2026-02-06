import { useEffect, useState } from 'react';
import { Button, Table, Tag, message, Popconfirm, Modal, Form, Input, Select, InputNumber } from 'antd'; // Import các thành phần giao diện
import resourseService from '../../services/resourceService';
import { DeleteTwoTone, QuestionCircleOutlined, PlusOutlined } from '@ant-design/icons';

export default function ResourceManager() {
    const [resources, setResources] = useState([]);

    const [loading, setLoading] = useState(false);

    const columns = [
        {
        title: 'Tên sân',      // Tên hiển thị trên đầu cột
        dataIndex: 'name',     // Tên biến trong JSON trả về (phải trùng khớp với MongoDB)
        key: 'name',
        render: (text) => <b>{text}</b>, // In đậm tên cho đẹp
        },
        {
        title: 'Loại sân',
        dataIndex: 'type',
        key: 'type',
        align: "center",
        // Custom hiển thị: Nếu là San7 thì màu xanh, San5 thì màu cam
        render: (type) => {
                // 1. Tạo từ điển màu sắc (Map)
                const colors = {
                    'San5': 'cyan',      // Sân nhỏ: Màu xanh ngọc nhẹ nhàng
                    'San7': 'geekblue',  // Sân to: Màu xanh đậm cá tính
                    'SanVip': 'gold',    // VIP: Màu vàng quyền lực (Gold)
                    // Nếu có thêm loại khác cứ điền tiếp vào đây
                };

                // 2. Lấy màu ra. Nếu không tìm thấy type thì để mặc định (default)
                return <Tag color={colors[type] || 'default'}>{type.toUpperCase()}</Tag>;
            },
        },
        {
        title: 'Giá một giờ',
        dataIndex: 'pricePerHour',
        key: 'pricePerHour',
        align: 'right',
        // Custom hiển thị: Thêm chữ đ và format số (150000 -> 150,000)
        render: (price) => `${price.toLocaleString()} đ`,
        },
        {
            title: 'Ảnh minh họa',      // 1. Tiêu đề
            dataIndex: 'image',         // 2. Lấy dữ liệu từ trường "image" của API
            key: 'image',
            align: 'center',            // (Option) Căn giữa cho đẹp
            
            // 3. Custom hiển thị: Biến text (link ảnh) thành thẻ <img>
            render: (linkAnh) => {
            // Nếu có link thì hiện ảnh, không thì hiện chữ "Chưa có ảnh"
            return linkAnh ? (
                <img 
                src={linkAnh} 
                alt="Sân bóng" 
                style={{ width: 100, height: 60, objectFit: 'cover', borderRadius: 4 }} 
                />
            ) : (
                <span>Chưa có ảnh</span>
            );
            }
        },
        {
        title: "Hành động",
        key: "action",
        align: "center",
        render: (_, record) => { 
            // Tham số thứ 2 'record' chứa toàn bộ dữ liệu dòng đó (bao gồm _id)
            return (
            <Popconfirm
                title="Xóa sân này?"
                description="Hành động này không thể hoàn tác!"
                onConfirm={() => handleDelete(record._id)} // Bấm OK mới gọi hàm xóa
                okText="Xóa luôn"
                cancelText="Thôi"
                icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
            >
                <Button 
                    danger 
                    type="dashed" 
                    style={{ 
                        borderColor: 'red', 
                    }}
                    icon={<DeleteTwoTone twoToneColor="#f71515" />} 
                />
            </Popconfirm>
            );
        }
        }
    ];

    const fetchResources = async () => {
        try{
            setLoading(true);
            const response = await resourseService.getAll();
            setResources(response.data);
        } catch (error){
            message.error('Lỗi không lấy được dữ liệu: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleDelete = async (id) => {
        try{
            setLoading(true);
            await resourseService.delete(id)
            message.success("Đã xóa sân thành công!");
            setResources(prev => prev.filter(item => item._id !== id));
        } catch (error){
            message.error('Xóa thất bại: ' + error.message)
        } finally {
            setLoading(false);
        }
    }

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    const handleCreate = async (values) => {
        try {
            console.log("Dữ liệu Form gom được là:", values);
            setLoading(true);
            
            // Gọi API tạo mới
            const res = await resourseService.create(values);
            
            // Thông báo & Cập nhật bảng
            message.success('Thêm sân mới thành công!');
            
            // Thêm ngay thằng vừa tạo vào đầu danh sách (đỡ phải load lại API)
            setResources([res.data, ...resources]);
            
            // Đóng Modal & Xóa trắng form
            setIsModalOpen(false);
            form.resetFields();
            
            } catch (error) {
            message.error('Thêm thất bại: ' + error.message);
            } finally {
            setLoading(false);
        }
    } 

    return (
        <div style={{padding: 20}}>
            <h1>Quản lý Sân Bóng</h1>
            <Button 
                type="primary" 
                icon={<PlusOutlined />} 
                onClick={() => setIsModalOpen(true)}
                style={{ marginBottom: 16 }} // Cách cái bảng ra xíu cho thoáng
            >
                Thêm sân mới
            </Button>

            <Modal
                title="Thêm sân bóng mới"
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null} // Tắt nút OK/Cancel mặc định của Modal để dùng nút của Form
            >
                <Form
                form={form}
                layout="vertical" // Để nhãn nằm trên input (đẹp hơn horizontal)
                onFinish={handleCreate} // Khi bấm Submit thì gọi hàm này
                initialValues={{ type: 'San5', pricePerHour: 0 }} // Giá trị mặc định
                >
                    <Form.Item
                        label="Tên sân"
                        name="name"
                        rules={[{ required: true, message: 'Vui lòng nhập tên sân!' }]}
                    >
                        <Input placeholder="Ví dụ: Sân 5 - A01" />
                    </Form.Item>

                    {/* Chọn Loại sân */}
                    <Form.Item label="Loại sân" name="type">
                        <Select>
                        <Select.Option value="San5">Sân 5 người</Select.Option>
                        <Select.Option value="San7">Sân 7 người</Select.Option>
                        <Select.Option value="SanVip">Sân VIP</Select.Option>
                        </Select>
                    </Form.Item>

                    {/* Nhập Giá tiền */}
                    <Form.Item
                        label="Giá mỗi giờ (VNĐ)"
                        name="pricePerHour"
                        rules={[{ required: true, message: 'Nhập giá tiền đi bạn ơi!' }]}
                    >
                        <InputNumber 
                        style={{ width: '100%' }} 
                        formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} // Format 100,000
                        parser={(value) => value?.replace(/\$\s?|(,*)/g, '')} // Parse ngược lại số
                        />
                    </Form.Item>

                    {/* Nhập Link ảnh */}
                    <Form.Item label="Link ảnh (URL)" name="image">
                        <Input placeholder="https://..." />
                    </Form.Item>

                    {/* Nút Submit nằm cuối Form */}
                    <Form.Item style={{ textAlign: 'right' }}>
                        <Button onClick={() => setIsModalOpen(false)} style={{ marginRight: 8 }}>
                        Hủy
                        </Button>
                        <Button type="primary" htmlType="submit" loading={loading}>
                        Lưu lại
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
            <Table
                columns={columns}
                dataSource={resources}
                rowKey="_id"
                loading={loading}
            />
        </div>
    );
};
