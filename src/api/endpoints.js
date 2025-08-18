import express from 'express';
import multer from 'multer';
import csv from 'csv-parser';
import xlsx from 'xlsx';
import fs from 'fs';
import path from 'path';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Sample data storage
let leads = [];
let users = [];
let payments = [];
let bookings = [];
let teams = [];

// Enhanced Lead Management Endpoints
router.post('/leads', (req, res) => {
    const newLead = {
        ...req.body,
        id: Date.now() + Math.random(),
        createdAt: new Date().toISOString(),
        lastActivity: new Date().toISOString()
    };
    leads.push(newLead);
    res.status(201).json(newLead);
});

router.get('/leads', (req, res) => {
    const { status, assignedTo, search } = req.query;
    let filteredLeads = leads;

    if (status && status !== 'all') {
        filteredLeads = filteredLeads.filter(lead => lead.status === status);
    }

    if (assignedTo && assignedTo !== 'all') {
        filteredLeads = filteredLeads.filter(lead => lead.assignedTo === assignedTo);
    }

    if (search) {
        const searchLower = search.toLowerCase();
        filteredLeads = filteredLeads.filter(lead =>
            lead.name.toLowerCase().includes(searchLower) ||
            lead.email.toLowerCase().includes(searchLower) ||
            lead.phone.includes(search) ||
            lead.destination.toLowerCase().includes(searchLower)
        );
    }

    res.json(filteredLeads);
});

// Lead Import Endpoints
router.post('/leads/import', upload.single('file'), async (req, res) => {
    try {
        const file = req.file;
        const importedLeads = [];

        if (file.mimetype === 'text/csv') {
            fs.createReadStream(file.path)
                .pipe(csv())
                .on('data', (row) => {
                    importedLeads.push({
                        ...row,
                        id: Date.now() + Math.random(),
                        createdAt: new Date().toISOString(),
                        lastActivity: new Date().toISOString()
                    });
                })
                .on('end', () => {
                    leads.push(...importedLeads);
                    fs.unlinkSync(file.path);
                    res.json({ leads: importedLeads });
                });
        } else if (file.mimetype.includes('sheet')) {
            const workbook = xlsx.readFile(file.path);
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const data = xlsx.utils.sheet_to_json(sheet);

            data.forEach(row => {
                importedLeads.push({
                    ...row,
                    id: Date.now() + Math.random(),
                    createdAt: new Date().toISOString(),
                    lastActivity: new Date().toISOString()
                });
            });

            leads.push(...importedLeads);
            fs.unlinkSync(file.path);
            res.json({ leads: importedLeads });
        }
    } catch (error) {
        res.status(500).json({ error: 'Import failed' });
    }
});

router.post('/leads/import/google', (req, res) => {
    // Placeholder for Google Sheets integration
    res.json({ message: 'Google Sheets import endpoint - implement with Google Sheets API' });
});

// Lead Status Update
router.put('/leads/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const leadIndex = leads.findIndex(lead => lead.id == id);
    if (leadIndex === -1) {
        return res.status(404).json({ error: 'Lead not found' });
    }

    leads[leadIndex] = {
        ...leads[leadIndex],
        status,
        lastActivity: new Date().toISOString()
    };

    res.json(leads[leadIndex]);
});

// Lead Assignment
router.put('/leads/:id/assign', (req, res) => {
    const { id } = req.params;
    const { assignedTo } = req.body;

    const leadIndex = leads.findIndex(lead => lead.id == id);
    if (leadIndex === -1) {
        return res.status(404).json({ error: 'Lead not found' });
    }

    leads[leadIndex] = {
        ...leads[leadIndex],
        assignedTo,
        lastActivity: new Date().toISOString()
    };

    res.json(leads[leadIndex]);
});

// User Management Endpoints
router.post('/users', (req, res) => {
    const newUser = {
        ...req.body,
        id: Date.now() + Math.random(),
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

router.get('/users', (req, res) => {
    res.json(users);
});

// Team Management Endpoints
router.post('/teams', (req, res) => {
    const newTeam = {
        ...req.body,
        id: Date.now() + Math.random(),
        createdAt: new Date().toISOString()
    };
    teams.push(newTeam);
    res.status(201).json(newTeam);
});

router.get('/teams', (req, res) => {
    res.json(teams);
});

// Payment Management Endpoints
router.post('/payments', (req, res) => {
    const newPayment = {
        ...req.body,
        id: Date.now() + Math.random(),
        createdAt: new Date().toISOString()
    };
    payments.push(newPayment);
    res.status(201).json(newPayment);
});

router.get('/payments', (req, res) => {
    res.json(payments);
});

// Booking Management Endpoints
router.post('/bookings', (req, res) => {
    const newBooking = {
        ...req.body,
        id: Date.now() + Math.random(),
        createdAt: new Date().toISOString()
    };
    bookings.push(newBooking);
    res.status(201).json(newBooking);
});

router.get('/bookings', (req, res) => {
    res.json(bookings);
});

// Analytics Endpoints
router.get('/analytics/leads', (req, res) => {
    const total = leads.length;
    const newLeads = leads.filter(l => l.status === 'New').length;
    const converted = leads.filter(l => l.status === 'Converted').length;
    const inProgress = leads.filter(l =>
        ['First Quotation Sent', 'In Communication', 'Follow-up Required'].includes(l.status)
    ).length;

    res.json({ total, newLeads, converted, inProgress });
});

export default router;
