import { useState, useEffect } from 'react';

// Function to fetch hotel data
export const useFetchHotels = () => {
    const [hotels, setHotels] = useState([]);

    useEffect(() => {
        const fetchHotels = async () => {
            // Fetch data from Google Sheets API or other source
            // Example: const response = await fetch('YOUR_GOOGLE_SHEET_API_URL');
            // const data = await response.json();
            // setHotels(data);
        };

        fetchHotels();
    }, []);

    return hotels;
};

// Function to fetch transport data
export const useFetchTransport = () => {
    const [transport, setTransport] = useState([]);

    useEffect(() => {
        const fetchTransport = async () => {
            // Fetch data from Google Sheets API or other source
            // Example: const response = await fetch('YOUR_GOOGLE_SHEET_API_URL');
            // const data = await response.json();
            // setTransport(data);
        };

        fetchTransport();
    }, []);

    return transport;
};
