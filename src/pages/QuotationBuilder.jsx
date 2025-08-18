import React, { useState, useEffect } from 'react';
import './QuotationBuilder.css';
import { useFetchHotels, useFetchTransport } from '../dataFetcher'; // Importing data fetching functions
import HotOffers from './HotOffers'; // Importing HotOffers component

function QuotationBuilder() {
    const [customerName, setCustomerName] = useState('');
    const [destination, setDestination] = useState('');
    const [itinerary, setItinerary] = useState('');
    const [price, setPrice] = useState('');
    const [comment, setComment] = useState(''); // State for user comments
    const [manualQueries, setManualQueries] = useState(''); // State for manual queries
    const [discountedPrice, setDiscountedPrice] = useState(null);
    const [timer, setTimer] = useState(3600); // Default timer
    const [isTimerActive, setIsTimerActive] = useState(false);
    const [hotels, setHotels] = useState([]); // State for hotels
    const [transport, setTransport] = useState([]); // State for transport services
    const [flightDetails, setFlightDetails] = useState(''); // State for flight details
    const [specialServices, setSpecialServices] = useState(''); // State for special services

    const startTimer = () => {
        setIsTimerActive(true);
        const interval = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 0) {
                    clearInterval(interval);
                    setIsTimerActive(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleGenerateQuotation = (e) => {
        e.preventDefault();
        // Logic to generate quotation
        const calculatedDiscountedPrice = price * 0.9; // Example discount
        setDiscountedPrice(calculatedDiscountedPrice);
        startTimer();
        console.log({ customerName, destination, itinerary, price, comment, hotels, transport, flightDetails, specialServices });
    };

    return (
        <div className="quotation-builder">
            <h1>Quotation Builder</h1>
            <form onSubmit={handleGenerateQuotation}>
                <div className="form-group">
                    <label htmlFor="customerName">Customer Name</label>
                    <input
                        type="text"
                        id="customerName"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="destination">Destination</label>
                    <input
                        type="text"
                        id="destination"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="itinerary">Itinerary</label>
                    <textarea
                        id="itinerary"
                        value={itinerary}
                        onChange={(e) => setItinerary(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="price">Price</label>
                    <input
                        type="number"
                        id="price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="comment">Comments</label>
                    <textarea
                        id="comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Add any comments here..."
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="hotels">Hotels</label>
                    <textarea
                        id="hotels"
                        value={hotels.join(', ')}
                        onChange={(e) => setHotels(e.target.value.split(',').map(h => h.trim()))}
                        placeholder="Add hotels separated by commas"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="transport">Transport Services</label>
                    <textarea
                        id="transport"
                        value={transport.join(', ')}
                        onChange={(e) => setTransport(e.target.value.split(',').map(t => t.trim()))}
                        placeholder="Add transport services separated by commas"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="flightDetails">Flight Details</label>
                    <textarea
                        id="flightDetails"
                        value={flightDetails}
                        onChange={(e) => setFlightDetails(e.target.value)}
                        placeholder="Add flight details here..."
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="specialServices">Special Services</label>
                    <textarea
                        id="specialServices"
                        value={specialServices}
                        onChange={(e) => setSpecialServices(e.target.value)}
                        placeholder="Add any special services here..."
                    />
                </div>
                <button type="submit" className="btn btn-primary">Generate Quotation</button>
            </form>
            {discountedPrice !== null && (
                <div>
                    <h2>Your Special Offer!</h2>
                    <p>Original Price: ${price}</p>
                    <p>Discounted Price: ${discountedPrice.toFixed(2)}</p>
                    {isTimerActive && (
                        <p>Offer expires in: {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default QuotationBuilder;
