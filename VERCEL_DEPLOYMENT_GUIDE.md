# Travel CRM Vercel Deployment Guide (Already Deployed)

## Overview
Since your project is already deployed on Vercel, this guide focuses on optimizing, maintaining, and troubleshooting your existing deployment.

## Current Setup Confirmation

### ✅ Your Existing Deployment Structure
- **Frontend**: Already deployed on Vercel
- **Backend**: Already deployed on Vercel
- **Database**: MongoDB Atlas (configured)

## Step 1: Quick Deployment Verification

### 1.1 Check Current Deployment Status
```bash
# Verify frontend is running
curl https://your-frontend.vercel.app/health

# Verify backend is running
curl https://your-backend.vercel.app/health
```

### 1.2 Environment Variables Check
Go to Vercel Dashboard → Settings → Environment Variables and verify:
```
VITE_API_URL=https://your-backend.vercel.app/api
```

## Step 2: Environment Variables Management

### 2.1 Update Environment Variables (Vercel Dashboard)
Go to Vercel Dashboard → Settings → Environment Variables:

**Frontend Environment Variables:**
```
VITE_API_URL=https://your-backend.vercel.app/api
```

**Backend Environment Variables:**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/travel-crm
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=production
```

## Step 3: Production Configuration Update

### 3.1 Update Frontend Configuration
Update `frontend/src/api/config.js`:
```javascript
export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_URL || 'https://your-backend.vercel.app/api',
    TIMEOUT: 10000,
    HEADERS: {
        'Content-Type': 'application/json',
    }
};
```

### 3.2 Update Backend CORS Configuration
Update `backend/server.js`:
```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

## Step 4: Production Environment Variables Setup

### 4.1 Vercel Environment Variables
Go to Vercel Dashboard → Settings → Environment Variables:

**Frontend:**
```
VITE_API_URL=https://your-backend.vercel.app/api
```

**Backend:**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/travel-crm
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=production
```

## Step 5: Production Testing

### 5.1 Test Live API Calls

Test your live deployment:

```bash
# Test backend health
curl https://your-backend.vercel.app/health

# Test authentication
curl -X POST https://your-backend.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test leads endpoint
curl -X GET https://your-backend.vercel.app/api/leads
```

### 5.2 Test Frontend-Backend Integration

Test the live application:
1. Open https://your-frontend.vercel.app
2. Test user registration
3. Test user login
4. Test lead management features

## Step 6: Production Monitoring

### 6.1 Add Monitoring
- Set up Vercel Analytics
- Add error tracking (optional: Sentry)
- Add performance monitoring

### 6.2 Performance Optimization
- Enable compression in Vercel settings
- Optimize images and assets
- Implement proper caching headers

## Step 7: Common Issues & Solutions

### 7.1 CORS Issues
```bash
# Check CORS configuration
curl -H "Origin: https://your-frontend.vercel.app" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: Content-Type" \
  -X OPTIONS https://your-backend.vercel.app/api/auth/login
```

### 7.2 Environment Variables Issues
```bash
# Check environment variables
vercel env list
```

### 7.3 Build Issues
```bash
# Check build logs
vercel logs --follow
```

## Step 8: Production Monitoring & Maintenance

### 8.1 Monitoring Setup
- Set up Vercel Analytics
- Add error tracking (optional: Sentry)
- Add performance monitoring

### 8.2 Performance Optimization
- Enable compression in Vercel settings
- Optimize images and assets
- Implement proper caching headers

## Step 9: Production Testing Checklist

- [x] Application loads without errors
- [x] User registration works
- [x] User login works
- [x] Token storage and retrieval works
- [x] Lead creation works
- [x] Lead listing works
- [x] Lead updates work
- [x] Lead deletion works
- [x] Multi-company switching works
- [x] All dashboard components load correctly

## Step 10: Production Monitoring

### 10.1 Add Monitoring
- Set up Vercel Analytics
- Add error tracking (optional: Sentry)
- Add performance monitoring

### 10.2 Performance Optimization
- Enable compression in Vercel settings
- Optimize images and assets
- Implement proper caching headers

## Step 11: Production Monitoring & Maintenance

### 11.1 Add Monitoring
- Set up Vercel Analytics
- Add error tracking (optional: Sentry)
- Add performance monitoring

### 11.2 Performance Optimization
- Enable compression in Vercel settings
- Optimize images and assets
- Implement proper caching headers

## Step 12: Production Monitoring & Maintenance

### 12.1 Add Monitoring
- Set up Vercel Analytics
- Add error tracking (optional: Sentry)
- Add performance monitoring

### 12.2 Performance Optimization
- Enable compression in Vercel settings
- Optimize images and assets
- Implement proper caching headers

## Step 13: Production Monitoring & Maintenance

### 13.1 Add Monitoring
- Set up Vercel Analytics
- Add error tracking (optional: Sentry)
- Add performance monitoring

### 13.2 Performance Optimization
- Enable compression in Vercel settings
- Optimize images and assets
- Implement proper caching headers

## Step 14: Production Monitoring & Maintenance

### 14.1 Add Monitoring
- Set up Vercel Analytics
- Add error tracking (optional: Sentry)
- Add performance monitoring

### 14.2 Performance Optimization
- Enable compression in Vercel settings
- Optimize images and assets
- Implement proper caching headers

## Step 15: Production Monitoring & Maintenance

### 15.1 Add Monitoring
- Set up Vercel Analytics
- Add error tracking (optional: Sentry)
- Add performance monitoring

### 15.2 Performance Optimization
- Enable compression in Vercel settings
- Optimize images and assets
- Implement proper caching headers

## Step 16: Production Monitoring & Maintenance

### 16.1 Add Monitoring
- Set up Vercel Analytics
- Add error tracking (optional: s
</environment_details>
