import React, { useState } from 'react';
import './AccountsManagement.css';

function AccountsManagement() {
    const [payments, setPayments] = useState([]);
    const [newPayment, setNewPayment] = useState({ amount: '', status: '' });

    const handleAddPayment = (e) => {
        e.preventDefault();
        setPayments([...payments, newPayment]);
        setNewPayment({ amount: '', status: '' });
    };

    return (
        <div className="accounts-management">
            <h1>Accounts Management</h1>
            <form onSubmit={handleAddPayment}>
                <input
                    type="number"
                    placeholder="Payment Amount"
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                    required
                />
                <select
                    value={newPayment.status}
                    onChange={(e) => setNewPayment({ ...newPayment, status: e.target.value })}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="Received">Received</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>
                <button type="submit">Add Payment</button>
            </form>
            <ul>
                {payments.map((payment, index) => (
                    <li key={index}>Amount: ₹{payment.amount} - Status: {payment.status}</li>
                ))}
            </ul>
        </div>
    );
}

export default AccountsManagement;
