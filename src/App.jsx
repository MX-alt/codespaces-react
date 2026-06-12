import React, { useState } from 'react';
import './App.css';
import { useHotelData } from './hooks/useHotelData';
import { Dashboard } from './components/Dashboard';
import { RoomManagement } from './components/RoomManagement';
import { BookingManagement } from './components/BookingManagement';
import { GuestManagement } from './components/GuestManagement';

function App() {
  const {
    rooms,
    bookings,
    guests,
    addRoom,
    updateRoom,
    deleteRoom,
    addGuest,
    updateGuest,
    deleteGuest,
    addBooking,
    updateBooking,
    cancelBooking,
    checkInBooking,
    checkOutBooking,
  } = useHotelData();

  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🏨 胶囊旅馆管理系统</h1>
          <p className="tagline">Capsule Hotel Management System</p>
        </div>
      </header>

      <nav className="tabs">
        <button 
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 概览
        </button>
        <button 
          className={`tab-btn ${activeTab === 'rooms' ? 'active' : ''}`}
          onClick={() => setActiveTab('rooms')}
        >
          🛏️ 房间
        </button>
        <button 
          className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          📅 预订
        </button>
        <button 
          className={`tab-btn ${activeTab === 'guests' ? 'active' : ''}`}
          onClick={() => setActiveTab('guests')}
        >
          👥 客户
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'dashboard' && (
          <Dashboard rooms={rooms} bookings={bookings} guests={guests} />
        )}

        {activeTab === 'rooms' && (
          <RoomManagement 
            rooms={rooms}
            onAddRoom={addRoom}
            onDeleteRoom={deleteRoom}
            onUpdateRoom={updateRoom}
          />
        )}

        {activeTab === 'bookings' && (
          <BookingManagement 
            bookings={bookings}
            rooms={rooms}
            guests={guests}
            onAddBooking={addBooking}
            onCancelBooking={cancelBooking}
            onCheckIn={checkInBooking}
            onCheckOut={checkOutBooking}
          />
        )}

        {activeTab === 'guests' && (
          <GuestManagement 
            guests={guests}
            onAddGuest={addGuest}
            onDeleteGuest={deleteGuest}
            onUpdateGuest={updateGuest}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 胶囊旅馆管理系统 | 所有数据保存在本地浏览器</p>
      </footer>
    </div>
  );
}

export default App;
