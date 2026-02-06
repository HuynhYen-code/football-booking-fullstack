import { Tabs, Table, Tag, Button, message, Popconfirm, Modal, Form, Input } from 'antd'; // Import Tabs
import { DeleteOutlined, CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import ResourceManager from "../components/admin/ResourceManager"
import BookingManager from '../components/admin/BookingManager';

const AdminPage = () => {
  // Items cho Tabs
  const items = [
    {
      key: '1',
      label: 'Quản lý sân bóng',
      children: <ResourceManager />, // Gọi component quản lý sân (Bạn tự điền code cũ vào)
    },
    {
      key: '2',
      label: 'Quản lý đơn đặt sân',
      children: <BookingManager />, // Gọi component quản lý booking mới
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Trang Quản Trị (Admin)</h2>
      <Tabs defaultActiveKey="1" items={items} />
    </div>
  );
};

export default AdminPage;