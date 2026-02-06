import React, { useState, useEffect } from 'react';
import { Tabs, Table, Tag, Button, message, Popconfirm, Modal, Form, Input } from 'antd'; // Import Tabs
import { DeleteOutlined, CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import bookingService from '../../services/bookingService'; // Import service booking

const BookingManager = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getAll();
      setBookings(res.data.data);
    } catch (error) {
      message.error('Lỗi tải danh sách đơn!' + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    try {
      await bookingService.delete(id);
      message.success('Đã hủy đơn!');
      fetchBookings();
    } catch (error) {
      message.error('Lỗi khi hủy đơn' + error.message);
    }
  };

  // Cấu hình cột cho bảng Booking
  const columns = [
    {
      title: 'Khách hàng',
      dataIndex: ['user', 'username'], // Lấy user.username (nhờ populate)
      key: 'user',
    },
    {
      title: 'Sân đặt',
      dataIndex: ['resource', 'name'], // Lấy resource.name (nhờ populate)
      key: 'resource',
      render: (text) => <strong>{text}</strong>
    },
    {
      title: 'Ngày đá',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Khung giờ',
      key: 'time',
      render: (_, record) => (
        <Tag color="blue">{record.startTime} - {record.endTime}</Tag>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'geekblue';
        let icon = <ClockCircleOutlined />;
        if (status === 'approved') { color = 'green'; icon = <CheckCircleOutlined />; }
        if (status === 'completed') { color = 'gray'; icon = <CheckCircleOutlined />; }
        if (status === 'cancelled') { color = 'red'; icon = <CloseCircleOutlined />; }
        return <Tag color={color} icon={icon}>{status.toUpperCase()}</Tag>;
      }
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Popconfirm title="Hủy đơn này?" onConfirm={() => handleDelete(record._id)}>
          <Button danger size="small" icon={<DeleteOutlined />}>Hủy</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <Table 
      dataSource={bookings} 
      columns={columns} 
      rowKey="_id" 
      loading={loading} 
    />
  );
};

export default BookingManager;