# API Configuration and Testing

## Base URL
```
http://localhost:5000/api
```

## Headers Required for Protected Routes
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

## Example Usage

### 1. Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "fullName": "John Doe",
    "role": "user"
  }'
```

Response:
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "fullName": "John Doe",
    "role": "user",
    "createdAt": "2026-03-04T00:00:00Z"
  }
}
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### 3. Create Auction
```bash
curl -X POST http://localhost:5000/api/auctions \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Vintage Camera",
    "description": "Beautiful vintage film camera from 1970s",
    "category": "Electronics",
    "startingPrice": 100,
    "endTime": "2026-03-10T00:00:00Z",
    "image": "emoji_or_url"
  }'
```

### 4. Place a Bid
```bash
curl -X POST http://localhost:5000/api/bids \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "auctionId": "507f1f77bcf86cd799439011",
    "amount": 150
  }'
```

### 5. Get All Auctions
```bash
curl http://localhost:5000/api/auctions?page=1&limit=10&status=active
```

### 6. Get Auction Details
```bash
curl http://localhost:5000/api/auctions/507f1f77bcf86cd799439011
```

### 7. Update User Profile
```bash
curl -X PUT http://localhost:5000/api/users/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "bio": "Auction enthusiast",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "country": "USA",
    "zipCode": "10001"
  }'
```

### 8. Admin Dashboard Stats
```bash
curl http://localhost:5000/api/admin/stats/dashboard \
  -H "Authorization: Bearer <ADMIN_TOKEN>"
```

## Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - No/invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error |

## Common Validation Rules

- **Email**: Must be valid email format
- **Password**: Minimum 6 characters
- **Auction Title**: Required, non-empty
- **Starting Price**: Must be greater than 0
- **End Time**: Must be in the future
- **Bid Amount**: Must be higher than current bid

## Testing the API

### Using Postman
1. Import the API endpoints
2. Create a collection with the requests above
3. Set up environment variables for token and base URL
4. Run requests sequentially

### Using Thunder Client (VS Code)
1. Install Thunder Client extension
2. Create requests for each endpoint
3. Use environment variables for dynamic values

### Using fetch in JavaScript
```javascript
const API_URL = 'http://localhost:5000/api';

async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
}

async function getAuctions() {
  const response = await fetch(`${API_URL}/auctions`);
  return response.json();
}

async function createAuction(token, auctionData) {
  const response = await fetch(`${API_URL}/auctions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(auctionData)
  });
  return response.json();
}
```

## Troubleshooting

### MongoDB Connection Issues
- Check if MongoDB URI is correct in .env
- Verify network access is enabled in MongoDB Atlas
- Ensure IP address is whitelisted

### Token Errors
- Make sure token is included in Authorization header
- Check if token has expired (default 7 days)
- Verify JWT_SECRET matches in backend

### CORS Issues
- Backend has CORS enabled by default
- If issues persist, check frontend origin in server.js CORS config

## Performance Tips

- Use pagination for listing large datasets
- Index frequently queried fields (done in models)
- Implement caching for user profiles
- Use MongoDB aggregation for complex queries
