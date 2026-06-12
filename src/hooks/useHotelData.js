import { useState, useEffect } from 'react';

export const useHotelData = () => {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [guests, setGuests] = useState([]);

  // 初始化数据
  useEffect(() => {
    const savedRooms = localStorage.getItem('capsule_rooms');
    const savedBookings = localStorage.getItem('capsule_bookings');
    const savedGuests = localStorage.getItem('capsule_guests');

    if (savedRooms) setRooms(JSON.parse(savedRooms));
    else initializeDefaultRooms();

    if (savedBookings) setBookings(JSON.parse(savedBookings));
    if (savedGuests) setGuests(JSON.parse(savedGuests));
  }, []);

  // 保存数据到localStorage
  const saveRooms = (newRooms) => {
    setRooms(newRooms);
    localStorage.setItem('capsule_rooms', JSON.stringify(newRooms));
  };

  const saveBookings = (newBookings) => {
    setBookings(newBookings);
    localStorage.setItem('capsule_bookings', JSON.stringify(newBookings));
  };

  const saveGuests = (newGuests) => {
    setGuests(newGuests);
    localStorage.setItem('capsule_guests', JSON.stringify(newGuests));
  };

  // 初始化默认房间
  const initializeDefaultRooms = () => {
    const defaultRooms = [
      { id: 'R101', number: '101', type: '单人胶囊', price: 88, status: 'available' },
      { id: 'R102', number: '102', type: '单人胶囊', price: 88, status: 'available' },
      { id: 'R103', number: '103', type: '单人胶囊', price: 88, status: 'available' },
      { id: 'R201', number: '201', type: '双人胶囊', price: 128, status: 'available' },
      { id: 'R202', number: '202', type: '双人胶囊', price: 128, status: 'available' },
      { id: 'R203', number: '203', type: '双人胶囊', price: 128, status: 'available' },
      { id: 'R301', number: '301', type: 'VIP胶囊', price: 168, status: 'available' },
      { id: 'R302', number: '302', type: 'VIP胶囊', price: 168, status: 'available' },
    ];
    saveRooms(defaultRooms);
  };

  // 房间管理
  const addRoom = (roomData) => {
    const newRoom = {
      id: `R${Date.now()}`,
      ...roomData,
      status: 'available'
    };
    saveRooms([...rooms, newRoom]);
    return newRoom;
  };

  const updateRoom = (id, updates) => {
    const updated = rooms.map(r => r.id === id ? { ...r, ...updates } : r);
    saveRooms(updated);
  };

  const deleteRoom = (id) => {
    saveRooms(rooms.filter(r => r.id !== id));
  };

  // 客户管理
  const addGuest = (guestData) => {
    const newGuest = {
      id: `G${Date.now()}`,
      ...guestData,
      createdAt: new Date().toISOString()
    };
    saveGuests([...guests, newGuest]);
    return newGuest;
  };

  const updateGuest = (id, updates) => {
    const updated = guests.map(g => g.id === id ? { ...g, ...updates } : g);
    saveGuests(updated);
  };

  const deleteGuest = (id) => {
    saveGuests(guests.filter(g => g.id !== id));
  };

  // 预订管理
  const addBooking = (bookingData) => {
    const newBooking = {
      id: `B${Date.now()}`,
      ...bookingData,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    
    // 更新房间状态
    updateRoom(bookingData.roomId, { status: 'booked' });
    
    saveBookings([...bookings, newBooking]);
    return newBooking;
  };

  const updateBooking = (id, updates) => {
    const updated = bookings.map(b => b.id === id ? { ...b, ...updates } : b);
    saveBookings(updated);
  };

  const cancelBooking = (id) => {
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      // 释放房间
      updateRoom(booking.roomId, { status: 'available' });
      updateBooking(id, { status: 'cancelled' });
    }
  };

  const checkInBooking = (id) => {
    updateBooking(id, { status: 'checked-in' });
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      updateRoom(booking.roomId, { status: 'occupied' });
    }
  };

  const checkOutBooking = (id) => {
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      updateBooking(id, { status: 'checked-out' });
      updateRoom(booking.roomId, { status: 'available' });
    }
  };

  return {
    // 状态
    rooms,
    bookings,
    guests,
    // 房间方法
    addRoom,
    updateRoom,
    deleteRoom,
    // 客户方法
    addGuest,
    updateGuest,
    deleteGuest,
    // 预订方法
    addBooking,
    updateBooking,
    cancelBooking,
    checkInBooking,
    checkOutBooking,
  };
};
