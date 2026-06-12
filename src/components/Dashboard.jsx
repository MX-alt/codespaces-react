import React from 'react';

export const Dashboard = ({ rooms, bookings, guests }) => {
  const availableRooms = rooms.filter(r => r.status === 'available').length;
  const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
  const bookedRooms = rooms.filter(r => r.status === 'booked').length;
  
  const activeBookings = bookings.filter(b => b.status === 'confirmed' || b.status === 'checked-in').length;
  const totalRevenue = bookings
    .filter(b => b.status === 'checked-out')
    .reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  const occupancyRate = rooms.length > 0 
    ? Math.round(((occupiedRooms + bookedRooms) / rooms.length) * 100)
    : 0;

  return (
    <div className="dashboard">
      <h2>📊 数据概览</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{rooms.length}</div>
          <div className="stat-label">总房间数</div>
        </div>
        <div className="stat-card available">
          <div className="stat-value">{availableRooms}</div>
          <div className="stat-label">可用房间</div>
        </div>
        <div className="stat-card occupied">
          <div className="stat-value">{occupiedRooms}</div>
          <div className="stat-label">已入住</div>
        </div>
        <div className="stat-card booked">
          <div className="stat-value">{bookedRooms}</div>
          <div className="stat-label">已预订</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{guests.length}</div>
          <div className="stat-label">客户总数</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{activeBookings}</div>
          <div className="stat-label">活跃预订</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">¥{totalRevenue.toLocaleString()}</div>
          <div className="stat-label">已结账收入</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{occupancyRate}%</div>
          <div className="stat-label">入住率</div>
        </div>
      </div>

      <div className="dashboard-section">
        <h3>🏠 房间分布</h3>
        <div className="room-distribution">
          {Array.from(new Set(rooms.map(r => r.type))).map(type => (
            <div key={type} className="distribution-item">
              <span className="room-type">{type}：</span>
              <span className="room-count">{rooms.filter(r => r.type === type).length} 间</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
