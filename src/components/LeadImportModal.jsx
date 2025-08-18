import React, { useState } from 'react';
import './LeadImportModal.css';

const LeadImportModal = ({ isOpen, onClose, onImport }) => {
    const [importMethod, setImportMethod] = useState('csv');
    const [file, setFile] = useState(null);
    const [googleSheetUrl, setGoogleSheetUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && (selectedFile.type === 'text/csv' ||
            selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
            selectedFile.type === 'application/vnd.ms-excel')) {
            setFile(selectedFile);
            setError(null);
        } else {
            setError('Please select a valid CSV or Excel file');
        }
    };

    const handleImport = async () => {
        setLoading(true);
        setError(null);

        try {
            if (importMethod === 'csv' && file) {
                const formData = new FormData();
                formData.append('file', file);

                const response = await fetch('/api/leads/import', {
                    method: 'POST',
                    body: formData,
                });

                if (!response.ok) throw new Error('Import failed');
                const data = await response.json();
                onImport(data.leads);
            } else if (importMethod === 'google') {
                const response = await fetch('/api/leads/import/google', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ url: googleSheetUrl }),
                });

                if (!response.ok) throw new Error('Google Sheets import failed');
                const data = await response.json();
                onImport(data.leads);
            }

            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Import Leads</h2>

                <div className="import-methods">
                    <label>
                        <input
                            type="radio"
                            value="csv"
                            checked={importMethod === 'csv'}
                            onChange={(e) => setImportMethod(e.target.value)}
                        />
                        CSV/Excel Upload
                    </label>
                    <label>
                        <input
                            type="radio"
                            value="google"
                            checked={importMethod === 'google'}
                            onChange={(e) => setImportMethod(e.target.value)}
                        />
                        Google Sheets
                    </label>
                </div>

                {importMethod === 'csv' ? (
                    <div className="file-upload">
                        <input
                            type="file"
                            accept=".csv,.xlsx,.xls"
                            onChange={handleFileChange}
                        />
                        {file && <p>Selected: {file.name}</p>}
                    </div>
                ) : (
                    <div className="google-sheets">
                        <input
                            type="url"
                            placeholder="Enter Google Sheets URL"
                            value={googleSheetUrl}
                            onChange={(e) => setGoogleSheetUrl(e.target.value)}
                        />
                    </div>
                )}

                {error && <div className="error-message">{error}</div>}

                <div className="modal-actions">
                    <button onClick={onClose} disabled={loading}>Cancel</button>
                    <button onClick={handleImport} disabled={loading || (!file && importMethod === 'csv')}>
                        {loading ? 'Importing...' : 'Import'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LeadImportModal;
