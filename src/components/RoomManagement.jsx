import React, { useState } from 'react';

export const RoomManagement = ({ rooms, onAddRoom, onDeleteRoom, onUpdateRoom }) => {
  const [formData, setFormData] = useState({
    number: '',
    type: '单人胶囊',
    price: 88,
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.number.trim()) {
      alert('请输入房间号');
      return;
    }

    if (editingId) {
      onUpdateRoom(editingId, formData);
      setEditingId(null);
    } else {
      onAddRoom(formData);
    }

    setFormData({ number: '', type: '单人胶囊', price: 88 });
    setShowForm(false);
  };

  const handleEdit = (room) => {
    setFormData({
      number: room.number,
      type: room.type,
      price: room.price,
    });
    setEditingId(room.id);
    setShowForm(true);
  };

  const handleCancel = () => {
    setFormData({ number: '', type: '单人胶囊', price: 88 });
    setEditingId(null);
    setShowForm(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      'available': '#4CAF50',
      'booked': '#FF9800',
      'occupied': '#F44336',
      'maintenance': '#9C27B0'
    };
    return colors[status] || '#666';
  };

  const getStatusLabel = (status) => {
    const labels = {
      'available': '✅ 可用',
      'booked': '📅 已预订',
      'occupied': '🏠 已入住',
      'maintenance': '🔧 维护中'
    };
    return labels[status] || status;
  };

  return (
    <div className="management-section">
      <div className="section-header">
        <h2>🛏️ 房间管理</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '取消' : '➕ 添加房间'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>房间号</label>
            <input
              type="text"
              name="number"
              value={formData.number}
              onChange={handleInputChange}
              placeholder="例如: 101"
              required
            />
          </div>
          <div className="form-group">
            <label>房间类型</label>
            <select name="type" value={formData.type} onChange={handleInputChange}>
              <option>单人胶囊</option>
              <option>双人胶囊</option>
              <option>VIP胶囊</option>
              <option>其他</option>
            </select>
          </div>
          <div className="form-group">
            <label>每晚价格 (¥)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              min="1"
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-success">
              {editingId ? '✏️ 更新' : '➕ 添加'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              ❌ 取消
            </button>
          </div>
        </form>
      )}

      <div className="rooms-grid">
        {rooms.length === 0 ? (
          <p className="no-data">暂无房间</p>
        ) : (
          rooms.map(room => (
            <div key={room.id} className="room-card">
              <div className="room-header">
                <h3>房间 {room.number}</h3>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(room.status) }}
                >
                  {getStatusLabel(room.status)}
                </span>
              </div>
              <div className="room-details">
                <p><strong>类型：</strong> {room.type}</p>
                <p><strong>价格：</strong> ¥{room.price}/晚</p>
              </div>
              <div className="room-actions">
                <button 
                  className="btn btn-sm btn-primary"
                  onClick={() => handleEdit(room)}
                >
                  ✏️ 编辑
                </button>
                <button 
                  className="btn btn-sm btn-danger"
                  onClick={() => {
                    if (confirm('确定要删除此房间吗？')) {
                      onDeleteRoom(room.id);
                    }
                  }}
                >
                  🗑️ 删除
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
