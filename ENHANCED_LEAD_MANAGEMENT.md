  # Enhanced Lead Management System - Travel CRM

## Overview
This enhanced lead management system provides comprehensive functionality for managing travel leads with role-based access, team hierarchy, and department-specific interfaces.

## Features Implemented

### 1. Lead Import & Capture
- **Excel/CSV Import**: Bulk import leads from spreadsheets
- **Google Sheets Integration**: Direct import from Google Sheets
- **Lead Capture Form**: Website form for direct lead submission
- **Duplicate Detection**: Automatic detection of duplicate entries

### 2. Lead Management Workflow
- **Status Tracking**: 
  - New
  - First Quotation Sent
  - In Communication
  - Follow-up Required
  - Converted
  - Lost
  - On Hold

### 3. Team Management & Hierarchy
- **Role-Based Access**:
  - Admin (Full access)
  - Manager (Multiple teams)
  - Team Leader (Single team)
  - Advisor (Individual access)
  - Accounts Department
  - Transport Department
  - Reservations Department

### 4. Department-Specific Features
- **Transport Department**: Vehicle assignment, driver management
- **Accounts Department**: Payment tracking, invoice generation
- **Reservations Department**: Booking confirmation, hotel communication

### 5. Dashboard & Analytics
- **Role-Based Dashboards**: Customized views for each role
- **Lead Categorization**: Cold, Warm, Hot leads
- **Follow-up Tracking**: Calendar and reminders
- **Performance Metrics**: Conversion rates, team performance

## Components Created

### New Components
1. **LeadImportModal.jsx** - Modal for importing leads from various sources
2. **LeadCaptureForm.jsx** - Form for direct lead capture from website
3. **EnhancedLeadManagement.jsx** - Enhanced lead management interface
4. **RoleBasedDashboard.jsx** - Dashboard with role-specific views

### Enhanced API Endpoints
- `/api/leads/import` - Bulk import endpoint
- `/api/leads/import/google` - Google Sheets integration
- `/api/leads/:id/status` - Status update
- `/api/leads/:id/assign` - Lead assignment
- `/api/analytics/leads` - Analytics data

## Usage Guide

### For Admins
1. Access the admin dashboard for company-wide overview
2. Manage teams and user permissions
3. View all leads across the organization
4. Generate comprehensive reports

### For Team Leaders
1. View leads assigned to their team
2. Assign leads to team members
3. Track team performance metrics
4. Monitor follow-up activities

### For Advisors
1. View only their assigned leads
2. Update lead status and add notes
3. Track personal performance
4. Manage follow-up schedules

### For Department Users
- **Accounts**: Focus on payment tracking and financial metrics
- **Transport**: Manage vehicle assignments and logistics
- **Reservations**: Handle booking confirmations and vendor communication

## Installation & Setup

### Dependencies
```bash
npm install multer csv-parser xlsx
```

### Environment Variables
```bash
# Google Sheets API (for future integration)
GOOGLE_SHEETS_API_KEY=your_api_key
GOOGLE_SHEETS_CLIENT_ID=your_client_id
```

### Running the Application
```bash
npm run dev
```

## File Structure
```
src/
├── components/
│   ├── LeadImportModal.jsx
│   ├── LeadImportModal.css
│   ├── LeadCaptureForm.jsx
│   ├── LeadCaptureForm.css
│   ├── RoleBasedDashboard.jsx
│   └── RoleBasedDashboard.css
├── pages/
│   ├── EnhancedLeadManagement.jsx
│   └── EnhancedLeadManagement.css
├── api/
│   └── endpoints.js (enhanced)
└── ...
```

## Future Enhancements
1. **Real-time Notifications**: Email/SMS alerts for lead updates
2. **Advanced Analytics**: Detailed reporting and forecasting
3. **Mobile App**: Responsive design for mobile devices
4. **Integration**: CRM integrations (Salesforce, HubSpot)
5. **AI Features**: Lead scoring and prediction

## Testing
Run the test suite:
```bash
npm test
```

## Support
For issues or questions, please refer to the main documentation or contact the development team.
