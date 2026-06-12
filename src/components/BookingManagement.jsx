import React, { useState } from 'react';

export const BookingManagement = ({ 
  bookings, 
  rooms, 
  guests, 
  onAddBooking, 
  onCancelBooking,
  onCheckIn,
  onCheckOut 
}) => {
  const [formData, setFormData] = useState({
    guestId: '',
    roomId: '',
    checkInDate: '',
    checkOutDate: '',
    numberOfNights: 1,
  });
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateTotalPrice = () => {
    if (!formData.roomId || !formData.numberOfNights) return 0;
    const room = rooms.find(r => r.id === formData.roomId);
    return room ? room.price * parseInt(formData.numberOfNights) : 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.guestId || !formData.roomId || !formData.checkInDate || !formData.checkOutDate) {
      alert('请填写所有必填字段');
      return;
    }

    const room = rooms.find(r => r.id === formData.roomId);
    if (room && room.status !== 'available') {
      alert('此房间不可用');
      return;
    }

    onAddBooking({
      ...formData,
      numberOfNights: parseInt(formData.numberOfNights),
      totalPrice: calculateTotalPrice()
    });

    setFormData({
      guestId: '',
      roomId: '',
      checkInDate: '',
      checkOutDate: '',
      numberOfNights: 1,
    });
    setShowForm(false);
  };

  const getStatusLabel = (status) => {
    const labels = {
      'confirmed': '✅ 已确认',
      'checked-in': '🏠 已入住',
      'checked-out': '✌️ 已退房',
      'cancelled': '❌ 已取消'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      'confirmed': '#2196F3',
      'checked-in': '#4CAF50',
      'checked-out': '#9C27B0',
      'cancelled': '#F44336'
    };
    return colors[status] || '#666';
  };

  const filteredBookings = filterStatus === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filterStatus);

  const getGuestName = (guestId) => {
    const guest = guests.find(g => g.id === guestId);
    return guest ? guest.name : '未知客户';
  };

  const getRoomNumber = (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    return room ? room.number : '未知房间';
  };

  const availableRooms = rooms.filter(r => r.status === 'available');

  return (
    <div className="management-section">
      <div className="section-header">
        <h2>📅 预订管理</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '取消' : '➕ 新建预订'}
        </button>
      </div>

      {formData.guestId && formData.roomId && (
        <div className="price-info">
          💰 预计费用: ¥{calculateTotalPrice()}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <div className="form-group">
              <label>客户 *</label>
              <select 
                name="guestId" 
                value={formData.guestId} 
                onChange={handleInputChange}
                required
              >
                <option value="">选择客户</option>
                {guests.map(guest => (
                  <option key={guest.id} value={guest.id}>
                    {guest.name} ({guest.phone})
                  </option>
                ))}
              </select>
              {guests.length === 0 && <small>先添加客户</small>}
            </div>
            <div className="form-group">
              <label>房间 *</label>
              <select 
                name="roomId" 
                value={formData.roomId} 
                onChange={handleInputChange}
                required
              >
                <option value="">选择房间</option>
                {availableRooms.map(room => (
                  <option key={room.id} value={room.id}>
                    {room.number} - {room.type} (¥{room.price}/晚)
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>入住日期 *</label>
              <input
                type="date"
                name="checkInDate"
                value={formData.checkInDate}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>退房日期 *</label>
              <input
                type="date"
                name="checkOutDate"
                value={formData.checkOutDate}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>晚数 *</label>
              <input
                type="number"
                name="numberOfNights"
                value={formData.numberOfNights}
                onChange={handleInputChange}
                min="1"
                required
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-success">
              ➕ 创建预订
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => setShowForm(false)}
            >
              ❌ 取消
            </button>
          </div>
        </form>
      )}

      <div className="filter-buttons">
        {['all', 'confirmed', 'checked-in', 'checked-out', 'cancelled'].map(status => (
          <button
            key={status}
            className={`btn btn-sm ${filterStatus === status ? 'btn-active' : 'btn-secondary'}`}
            onClick={() => setFilterStatus(status)}
          >
            {status === 'all' ? '全部' : getStatusLabel(status)}
          </button>
        ))}
      </div>

      <div className="bookings-list">
        {filteredBookings.length === 0 ? (
          <p className="no-data">暂无预订记录</p>
        ) : (
          filteredBookings.map(booking => (
            <div key={booking.id} className="booking-card">
              <div className="booking-header">
                <div>
                  <h3>{getGuestName(booking.guestId)}</h3>
                  <p className="booking-id">预订号: {booking.id}</p>
                </div>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(booking.status) }}
                >
                  {getStatusLabel(booking.status)}
                </span>
              </div>
              <div className="booking-details">
                <div className="detail-row">
                  <span>🛏️ 房间: {getRoomNumber(booking.roomId)}</span>
                  <span>📍 入住: {booking.checkInDate}</span>
                  <span>🚪 退房: {booking.checkOutDate}</span>
                  <span>🌙 {booking.numberOfNights} 晚</span>
                </div>
                <div className="detail-row">
                  <span>💰 总价: ¥{booking.totalPrice}</span>
                </div>
              </div>
              <div className="booking-actions">
                {booking.status === 'confirmed' && (
                  <>
                    <button 
                      className="btn btn-sm btn-success"
                      onClick={() => onCheckIn(booking.id)}
                    >
                      🔑 入住
                    </button>
                    <button 
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        if (confirm('确定要取消此预订吗？')) {
                          onCancelBooking(booking.id);
                        }
                      }}
                    >
                      ❌ 取消
                    </button>
                  </>
                )}
                {booking.status === 'checked-in' && (
                  <button 
                    className="btn btn-sm btn-warning"
                    onClick={() => onCheckOut(booking.id)}
                  >
                    🚪 退房
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
