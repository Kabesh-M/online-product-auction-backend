# Quick Start Guide - Backend Setup

## Prerequisites
- Node.js (v14 or higher) installed
- npm (comes with Node.js)
- MongoDB Atlas account (free tier available)

## Step 1: Navigate to Backend Directory
```bash
cd backend
```

## Step 2: Install Dependencies
```bash
npm install
```

This will install:
- express: Web framework
- mongoose: MongoDB ORM
- jsonwebtoken: JWT authentication
- bcryptjs: Password hashing
- cors: Cross-Origin Resource Sharing
- dotenv: Environment variables
- express-validator: Input validation
- nodemon: Auto-reload for development (dev only)

## Step 3: Configure Environment Variables
The `.env` file is already created with MongoDB credentials. Verify it contains:

```
MONGODB_URI=mongodb+srv://kabeshm23it_db_user:Kabesh1234#@cluster0.f3kmh5s.mongodb.net/
DB_NAME=auction_platform
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

⚠️ **Important**: In production, change `JWT_SECRET` to a strong random value!

## Step 4: Start the Backend

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

## Step 5: Verify the Backend is Running

Open your browser or use curl:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "Backend is running",
  "timestamp": "2026-03-04T00:00:00.000Z"
}
```

## Step 6: Test API Endpoints

### Create an Admin User (for testing)
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "fullName": "Admin User",
    "role": "admin"
  }'
```

### Create a Regular User
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "user123",
    "fullName": "John Doe",
    "role": "user"
  }'
```

## File Structure

```
backend/
├── models/              # Database schemas
│   ├── User.js         # User model with authentication
│   ├── Auction.js      # Auction model
│   └── Bid.js          # Bid model
├── routes/              # API endpoints
│   ├── auth.js         # Authentication endpoints
│   ├── auctions.js     # Auction CRUD endpoints
│   ├── bids.js         # Bidding endpoints
│   ├── users.js        # User profile endpoints
│   └── admin.js        # Admin-only endpoints
├── middleware/          # Express middleware
│   └── auth.js         # JWT verification middleware
├── utils/               # Utility functions
│   ├── constants.js    # App constants
│   ├── validators.js   # Input validation
│   └── helpers.js      # Helper functions
├── server.js           # Main server file
├── .env                # Environment variables
├── .env.example        # Environment template
├── .gitignore
├── package.json
├── README.md           # Full documentation
├── API_GUIDE.md        # API endpoints and examples
└── QUICKSTART.md       # This file
```

## Running Backend with Frontend

1. **Start Backend** (Terminal 1):
```bash
cd backend
npm run dev
```

2. **Start Frontend** (Terminal 2):
```bash
# In the main project directory
npm run dev
```

3. **Access the Application**:
```
Frontend: http://localhost:5173
Backend: http://localhost:5000
```

## API Base URL for Frontend

When connecting your frontend, use:
```javascript
const API_URL = 'http://localhost:5000/api';
```

## Troubleshooting

### "Cannot find module" error
```bash
# Make sure you're in the backend directory
cd backend
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### MongoDB connection error
- Check if `MONGODB_URI` in `.env` is correct
- Verify network access in MongoDB Atlas:
  - Go to Network Access in MongoDB Atlas
  - Add your IP address or allow all IPs (0.0.0.0/0)

### Port already in use
```bash
# Change PORT in .env file
PORT=5001
```

### CORS errors
- Backend has CORS enabled by default
- If issues persist, update CORS_ORIGIN in .env

## Database Initialization

The database will be automatically created in MongoDB when you first run the server. Collections will be created when you perform operations like creating a user or auction.

## Next Steps

1. Create test users using the signup endpoint
2. Create test auctions
3. Place bids on auctions
4. Test admin endpoints
5. Integrate with your frontend by updating API URLs

## Additional Resources

- Full API Documentation: See `API_GUIDE.md`
- Full README: See `README.md`
- MongoDB Documentation: https://docs.mongodb.com/
- Express Documentation: https://expressjs.com/
- JWT Documentation: https://jwt.io/

## Support

For issues or questions:
1. Check the error message carefully
2. Review API_GUIDE.md for endpoint details
3. Verify .env configuration
4. Check MongoDB Atlas connection status
5. Review backend logs for detailed error information
