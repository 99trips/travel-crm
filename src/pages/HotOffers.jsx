import React, { useState } from 'react';
import './HotOffers.css';

function HotOffers() {
    const [offerName, setOfferName] = useState('');
    const [discount, setDiscount] = useState('');
    const [validity, setValidity] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logic to save the hot offer
        console.log({ offerName, discount, validity });
    };

    return (
        <div className="hot-offers">
            <h1>Manage Hot Offers</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="offerName">Offer Name</label>
                    <input
                        type="text"
                        id="offerName"
                        value={offerName}
                        onChange={(e) => setOfferName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="discount">Discount (%)</label>
                    <input
                        type="number"
                        id="discount"
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="validity">Validity (in minutes)</label>
                    <input
                        type="number"
                        id="validity"
                        value={validity}
                        onChange={(e) => setValidity(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">Add Offer</button>
            </form>
        </div>
    );
}

export default HotOffers;
