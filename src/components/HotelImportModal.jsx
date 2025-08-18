
import React, { useState } from 'react';
import './HotelImportModal.css';

const HotelImportModal = ({ isOpen, onClose, onImport }) => {
  const [file, setFile] = useState(null);
  const [hotelName, setHotelName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleImport = () => {
    if (file) {
      onImport({ file });
    } else if (hotelName && price && image) {
      onImport({ hotelName, price, image });
    }
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Import Hotels</h2>
        <div className="import-section">
          <h3>Import from CSV</h3>
          <input type="file" onChange={handleFileChange} accept=".csv" />
        </div>
        <div className="import-section">
          <h3>Add Hotel Manually</h3>
          <input
            type="text"
            placeholder="Hotel Name"
            value={hotelName}
            onChange={(e) => setHotelName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input type="file" onChange={handleImageChange} accept="image/*" />
        </div>
        <div className="modal-actions">
          <button onClick={handleImport} className="import-button">Import</button>
          <button onClick={onClose} className="cancel-button">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default HotelImportModal;
