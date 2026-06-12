import React, { useState } from 'react';

export const GuestManagement = ({ guests, onAddGuest, onDeleteGuest, onUpdateGuest }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    idCard: '',
    notes: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert('请输入姓名和电话号码');
      return;
    }

    if (editingId) {
      onUpdateGuest(editingId, formData);
      setEditingId(null);
    } else {
      onAddGuest(formData);
    }

    setFormData({
      name: '',
      phone: '',
      email: '',
      idCard: '',
      notes: '',
    });
    setShowForm(false);
  };

  const handleEdit = (guest) => {
    setFormData({
      name: guest.name,
      phone: guest.phone,
      email: guest.email || '',
      idCard: guest.idCard || '',
      notes: guest.notes || '',
    });
    setEditingId(guest.id);
    setShowForm(true);
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      idCard: '',
      notes: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="management-section">
      <div className="section-header">
        <h2>👥 客户管理</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '取消' : '➕ 添加客户'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <div className="form-group">
              <label>姓名 *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="输入客户姓名"
                required
              />
            </div>
            <div className="form-group">
              <label>电话 *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="输入电话号码"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>邮箱</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="输入邮箱地址"
              />
            </div>
            <div className="form-group">
              <label>身份证</label>
              <input
                type="text"
                name="idCard"
                value={formData.idCard}
                onChange={handleInputChange}
                placeholder="输入身份证号码"
              />
            </div>
          </div>
          <div className="form-group">
            <label>备注</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="输入备注信息"
              rows="3"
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

      <div className="guests-list">
        {guests.length === 0 ? (
          <p className="no-data">暂无客户</p>
        ) : (
          guests.map(guest => (
            <div key={guest.id} className="guest-card">
              <div className="guest-header">
                <div className="guest-avatar">
                  {guest.name.charAt(0).toUpperCase()}
                </div>
                <div className="guest-info">
                  <h3>{guest.name}</h3>
                  <p>📱 {guest.phone}</p>
                </div>
              </div>
              <div className="guest-details">
                {guest.email && (
                  <p><strong>📧 邮箱：</strong> {guest.email}</p>
                )}
                {guest.idCard && (
                  <p><strong>🆔 身份证：</strong> {guest.idCard}</p>
                )}
                {guest.notes && (
                  <p><strong>📝 备注：</strong> {guest.notes}</p>
                )}
              </div>
              <div className="guest-actions">
                <button 
                  className="btn btn-sm btn-primary"
                  onClick={() => handleEdit(guest)}
                >
                  ✏️ 编辑
                </button>
                <button 
                  className="btn btn-sm btn-danger"
                  onClick={() => {
                    if (confirm('确定要删除此客户吗？')) {
                      onDeleteGuest(guest.id);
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
