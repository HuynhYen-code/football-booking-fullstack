import React, { useState, useEffect } from 'react';
import { Card, Button, Row, Col, Modal, Form, DatePicker, TimePicker, message, Tag } from 'antd';
import resourceService from '../services/resourceService';
import bookingService from '../services/bookingService';
import authService from '../services/authService';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs'; 

const HomePage = () => {
  const [resources, setResources] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [busySlots, setBusySlots] = useState([]);

  // Load danh sách sân
  useEffect(() => {
    const fetchResources = async () => {
      const res = await resourceService.getAll();
      setResources(res.data.data || res.data);
    };
    fetchResources();
  }, []);

  // Mở Modal đặt sân
  const handleOpenBooking = (resource) => {
    const user = authService.getCurrentUser();
    if (!user) {
      message.warning('Bạn cần đăng nhập để đặt sân!');
      return navigate('/login');
    }
    setSelectedResource(resource);
    setIsModalOpen(true);
  };

  // Xử lý nút Gửi đơn đặt
  const handleBooking = async (values) => {
    try {
      setLoading(true);
      // Format dữ liệu trước khi gửi (Antd trả về object moment/dayjs)
      const bookingData = {
        resourceId: selectedResource._id,
        date: values.date.format('YYYY-MM-DD'),
        startTime: values.time[0].format('HH:mm'),
        endTime: values.time[1].format('HH:mm'),
      };

      await bookingService.create(bookingData);
      
      message.success('Đặt sân thành công! Chủ sân sẽ liên hệ bạn.');
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error(error.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = async (date) => {
    if(!date || !selectedResource) return;
    try {
        const dateString = date.format('YYYY-MM-DD');
        const res = await bookingService.getBusySlots(selectedResource._id, dateString);
        setBusySlots(res.data.data);
    } catch (error) {
        console.error(error);
      }
  }

const generateTimeSlots = () => {
    const slots = [];
    for (let i = 7; i < 22; i++) {
      // Tạo chuỗi giờ: "07:00", "08:00"...
      const start = i.toString().padStart(2, '0') + ":00"; 
      const end = (i + 1).toString().padStart(2, '0') + ":00";
      slots.push({ start, end });
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // 2. Hàm kiểm tra xem một slot cố định có bị trùng với lịch bận (busySlots) không
  const checkSlotStatus = (slotStart, slotEnd) => {
    // Duyệt qua tất cả các slot bận từ API trả về
    const isBusy = busySlots.some(busy => {
      // Lưu ý: So sánh chuỗi thời gian "17:00" < "18:00" trong JS hoạt động tốt
      return (slotStart < busy.endTime && slotEnd > busy.startTime);
    });

    return isBusy ? 'busy' : 'free';
  };

  // 3. Hàm xử lý khi user bấm vào ô màu xanh -> Tự điền giờ vào Form
  const handleSelectSlot = (start, end) => {
    // Dùng dayjs để convert chuỗi giờ thành object thời gian cho Antd Form
    // (Giả sử bạn đã import dayjs)

    form.setFieldsValue({
      time: [dayjs(start, 'HH:mm'), dayjs(end, 'HH:mm')]
    });
    message.success(`Đã chọn khung giờ: ${start} - ${end}`);
  };

  const colors = {
                    'San5': 'cyan',      // Sân nhỏ: Màu xanh ngọc nhẹ nhàng
                    'San7': 'geekblue',  // Sân to: Màu xanh đậm cá tính
                    'SanVip': 'gold',    // VIP: Màu vàng quyền lực (Gold)
                    // Nếu có thêm loại khác cứ điền tiếp vào đây
                };
  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Danh sách sân bóng</h2>
      
      {/* Hiển thị danh sách dạng lưới (Grid) */}
      <Row gutter={[16, 16]}>
        {resources.map((san) => (
          <Col xs={24} sm={12} md={8} lg={6} key={san._id}>
            <Card 
                // 1. Chỉnh khung ngoài và nền tổng thể
                style={{ 
                    backgroundColor: '#f6ffed', // Màu nền xanh lá siêu nhạt
                    borderColor: '#b7eb8f',     // Viền màu xanh lá đậm hơn xíu
                    borderRadius: '12px',       // Bo tròn góc cho mềm mại
                    overflow: 'hidden'          // Quan trọng: Để ảnh cover không đè lên góc bo tròn
                }}
                
                // 2. Chỉnh phần Tiêu đề (Tên sân)
                headStyle={{ 
                    backgroundColor: '#d9f7be', // Nền tiêu đề đậm hơn tí
                    color: '#389e0d',           // Chữ màu xanh đậm
                    borderBottom: '1px solid #b7eb8f' // Kẻ ngang ngăn cách
                }}

                // 3. Phần ảnh bìa 
                cover={
                    <img 
                    alt={san.name} 
                    src={san.image || "https://img.freepik.com/free-vector/soccer-stadium-field_1284-23091.jpg"} 
                    style={{ height: 200, objectFit: 'cover', borderRadius: 0}} 
                    />
                }
                
                title={san.name} 
                extra={<Tag color={colors[san.type]}>{san.type}</Tag>} 
                hoverable
                
                // 4. Các nút bấm bên dưới
                actions={[
                    <Button 
                    type="primary" 
                    onClick={() => handleOpenBooking(san)}
                    style={{ 
                        fontWeight: 'bold'
                    }}
                    >
                    Đặt ngay
                    </Button>
                ]}
                >
                <p><strong>Giá:</strong> {san.pricePerHour?.toLocaleString()} đ/giờ</p>
                <p style={{ color: '#555' }}>Mô tả: Sân cỏ nhân tạo chất lượng cao...</p>
                </Card>
          </Col>
        ))}
      </Row>

      {/* Modal Form Đặt sân */}
      <Modal
        title={`Đặt sân: ${selectedResource?.name}`}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleBooking}>
          {/* 1. Chọn ngày: Thêm sự kiện onChange */}
          <Form.Item name="date" label="Ngày đá" rules={[{ required: true }]}>
            <DatePicker 
              style={{ width: '100%' }} 
              format="DD/MM/YYYY" 
              onChange={handleDateChange} 
            />
          </Form.Item>

          <div style={{ marginBottom: 24 }}>
            <p style={{ fontWeight: 'bold', marginBottom: 10 }}>📅 Tình trạng sân trong ngày:</p>
            
            {/* Grid Layout */}
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(4, 1fr)', 
                gap: '10px' 
            }}>
              {timeSlots.map((slot, index) => {
                const status = checkSlotStatus(slot.start, slot.end);
                const isBusy = status === 'busy';

                return (
                  <div
                    key={index}
                    onClick={() => !isBusy && handleSelectSlot(slot.start, slot.end)}
                    style={{
                      padding: '10px 5px',
                      textAlign: 'center',
                      borderRadius: '6px',
                      cursor: isBusy ? 'not-allowed' : 'pointer',
                      border: '1px solid',
                      
                      // Xử lý màu sắc
                      backgroundColor: isBusy ? '#fff1f0' : '#f6ffed',
                      borderColor: isBusy ? '#ffa39e' : '#b7eb8f',
                      color: isBusy ? '#cf1322' : '#389e0d',
                      opacity: isBusy ? 0.6 : 1, // Làm mờ nếu đã đặt
                      transition: 'all 0.3s'
                    }}
                    // Hiệu ứng hover cho ô trống
                    onMouseEnter={(e) => { if(!isBusy) e.currentTarget.style.backgroundColor = '#d9f7be'; }}
                    onMouseLeave={(e) => { if(!isBusy) e.currentTarget.style.backgroundColor = '#f6ffed'; }}
                  >
                    <div style={{ fontWeight: 'bold' }}>{slot.start} - {slot.end}</div>
                    <div style={{ fontSize: '12px' }}>
                      {isBusy ? 'Đã kín' : 'Còn trống'}
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Chú thích màu */}
            <div style={{ marginTop: 10, fontSize: 12, display: 'flex', gap: 15 }}>
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ width: 12, height: 12, background: '#f6ffed', border: '1px solid #b7eb8f', marginRight: 5 }}></div> 
                Còn trống (Bấm để chọn)
              </span>
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ width: 12, height: 12, background: '#fff1f0', border: '1px solid #ffa39e', marginRight: 5 }}></div> 
                Đã có người đặt
              </span>
            </div>
          </div>
          <Form.Item name="time" label="Khung giờ (Từ - Đến)" rules={[{ required: true }]}>
            <TimePicker.RangePicker format="HH:mm" minuteStep={15} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              Xác nhận đặt
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default HomePage;