# Auction Platform Backend

A Node.js/Express backend for a decentralized auctioning platform using MongoDB.

## Features

- User authentication (signup/login with JWT)
- Auction management (create, read, update, cancel)
- Bidding system with real-time bid tracking
- User profiles with statistics
- Admin dashboard with analytics
- Role-based access control

## Project Structure

```
backend/
├── models/              # MongoDB schemas
│   ├── User.js
│   ├── Auction.js
│   └── Bid.js
├── routes/              # API routes
│   ├── auth.js
│   ├── auctions.js
│   ├── bids.js
│   ├── users.js
│   └── admin.js
├── middleware/          # Custom middleware
│   └── auth.js
├── utils/               # Utility functions
│   └── validators.js
├── server.js           # Main server file
├── .env                # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Installation

1. **Clone the project** (if not already done)

2. **Install dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables**:
   Edit `.env` file with your MongoDB connection details:
   ```
   MONGODB_URI=mongodb+srv://kabeshm23it_db_user:Kabesh1234#@cluster0.f3kmh5s.mongodb.net/
   DB_NAME=auction_platform
   JWT_SECRET=your_jwt_secret_key_change_this_in_production
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the server**:
   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /signup` - Register a new user
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "fullName": "John Doe",
    "role": "user"
  }
  ```

- `POST /login` - Login user
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `GET /me` - Get current user (requires token)
- `GET /verify` - Verify token validity

### Auction Routes (`/api/auctions`)

- `GET /` - Get all auctions with filters
  - Query params: `category`, `status`, `page`, `limit`

- `GET /:id` - Get auction details and bid history

- `POST /` - Create new auction (requires authentication)
  ```json
  {
    "title": "Vintage Camera",
    "description": "Beautiful vintage film camera",
    "category": "Electronics",
    "startingPrice": 100,
    "endTime": "2026-03-15T00:00:00Z",
    "image": "image_url"
  }
  ```

- `PUT /:id` - Update auction (requires authentication, seller only)
- `PUT /:id/cancel` - Cancel auction (requires authentication, seller only)
- `GET /user/:userId` - Get user's auctions

### Bid Routes (`/api/bids`)

- `POST /` - Place a bid (requires authentication)
  ```json
  {
    "auctionId": "auction_id",
    "amount": 150
  }
  ```

- `GET /auction/:auctionId` - Get bid history for an auction
- `GET /user/:userId` - Get user's winning bids (requires authentication)

### User Routes (`/api/users`)

- `GET /` - Get all users (paginated)
- `GET /:userId` - Get user profile
- `PUT /:userId` - Update user profile (requires authentication)
- `GET /:userId/stats` - Get user statistics

### Admin Routes (`/api/admin`) - Requires Admin Role

- `GET /stats/dashboard` - Get dashboard statistics
- `GET /users/all` - Get all users with filters
- `PUT /users/:userId/verify` - Verify a user
- `GET /auctions/all` - Get all auctions
- `DELETE /auctions/:auctionId` - Delete an auction
- `GET /logs/activity` - Get activity logs

### Health Check

- `GET /api/health` - Check if backend is running

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "error": "Error message here"
}
```

## Database Schema

### User Model
- email (unique)
- password (hashed)
- fullName
- role (user/admin)
- profile information
- statistics (auctionsWon, auctionsCreated, bidCount, rating, etc.)

### Auction Model
- title
- description
- category
- startingPrice
- currentBid
- seller (reference to User)
- highestBidder (reference to User)
- status (active/ended/cancelled)
- endTime
- viewCount
- bids count

### Bid Model
- auction (reference to Auction)
- bidder (reference to User)
- amount
- previous_amount
- createdAt

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | Required |
| DB_NAME | Database name | auction_platform |
| JWT_SECRET | Secret key for JWT | Required (change in production) |
| JWT_EXPIRE | JWT expiration time | 7d |
| PORT | Server port | 5000 |
| NODE_ENV | Environment (development/production) | development |

## Development Notes

- Password hashing is done using bcryptjs
- JWT tokens expire after 7 days by default
- All timestamps are stored in UTC
- Database indexes are created for improved query performance

## Frontend Integration

Connect your React frontend to this backend by updating API endpoints:

```javascript
// In your frontend services, use:
const API_URL = 'http://localhost:5000/api';

// Example:
fetch(`${API_URL}/auctions`, { ... })
```

## License

ISC
