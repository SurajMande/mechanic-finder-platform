# Mechanic Finder - Backend

Production-grade backend for On-Demand Mechanic Finder platform built with Node.js, Express, and MongoDB.

## Features

- JWT-based authentication
- Role-based access control (User & Mechanic)
- RESTful API architecture
- Polling-based real-time updates
- Request broadcast system
- Booking management
- Profile management
- MongoDB integration with Mongoose

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Set up environment variables:
   - Copy `.env` file and update with your MongoDB URI and JWT secret

3. Start the server:
\`\`\`bash
npm start
\`\`\`

For development with auto-reload:
\`\`\`bash
npm run dev
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user/mechanic
- `POST /api/auth/login` - Login user/mechanic
- `GET /api/auth/profile` - Get current user profile

### Requests
- `POST /api/request/create` - Create new request (User)
- `GET /api/request/broadcast` - Get pending requests (Mechanic)
- `POST /api/request/respond` - Accept/reject request (Mechanic)
- `GET /api/request/status/:userId` - Get user's requests (User)
- `GET /api/request/active` - Get active request (User)
- `POST /api/request/update-status` - Update request status (Mechanic)
- `GET /api/request/active-job` - Get active job (Mechanic)

### User Management
- `PUT /api/user/profile` - Update profile
- `PUT /api/user/change-password` - Change password
- `DELETE /api/user/account` - Delete account
- `GET /api/user/bookings/history` - Get booking history
- `PUT /api/user/availability` - Update availability (Mechanic)
- `PUT /api/user/location` - Update location (Mechanic)

## Database Models

### User
- Stores vehicle owner information
- Fields: name, email, password, phone, role, address, vehicleInfo

### Mechanic
- Stores mechanic information
- Fields: name, email, password, phone, role, specialization, experience, availability, location, rating

### Request
- Stores service requests
- Fields: userId, mechanicId, issue, location, status, urgency

### Booking
- Stores completed bookings
- Fields: requestId, userId, mechanicId, status, times, cost, rating

## Security

- Passwords hashed with bcryptjs
- JWT tokens for authentication
- Role-based middleware protection
- Input validation on all endpoints

## Deployment

### Render Deployment

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables:
   - MONGO_URI
   - JWT_SECRET
   - NODE_ENV=production

## Testing

Use Postman or any API testing tool to test endpoints.

Example login request:
\`\`\`json
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
