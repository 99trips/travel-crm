import React, { useState } from 'react';
import './ReservationsManagement.css';

function ReservationsManagement() {
    const [bookings, setBookings] = useState([]);
    const [newBooking, setNewBooking] = useState({ customerName: '', hotel: '', checkIn: '', checkOut: '' });

    const handleAddBooking = (e) => {
        e.preventDefault();
        setBookings([...bookings, newBooking]);
        setNewBooking({ customerName: '', hotel: '', checkIn: '', checkOut: '' });
    };

    return (
        <div className="reservations-management">
            <h1>Reservations Management</h1>
            <form onSubmit={handleAddBooking}>
                <input
                    type="text"
                    placeholder="Customer Name"
                    value={newBooking.customerName}
                    onChange={(e) => setNewBooking({ ...newBooking, customerName: e.target.value })}
                    required
                />
                <input
                    type="text"
                    placeholder="Hotel Name"
                    value={newBooking.hotel}
                    onChange={(e) => setNewBooking({ ...newBooking, hotel: e.target.value })}
                    required
                />
                <input
                    type="date"
                    placeholder="Check-In Date"
                    value={newBooking.checkIn}
                    onChange={(e) => setNewBooking({ ...newBooking, checkIn: e.target.value })}
                    required
                />
                <input
                    type="date"
                    placeholder="Check-Out Date"
                    value={newBooking.checkOut}
                    onChange={(e) => setNewBooking({ ...newBooking, checkOut: e.target.value })}
                    required
                />
                <button type="submit">Add Booking</button>
            </form>
            <ul>
                {bookings.map((booking, index) => (
                    <li key={index}>
                        {booking.customerName} - {booking.hotel} (Check-in: {booking.checkIn}, Check-out: {booking.checkOut})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ReservationsManagement;
