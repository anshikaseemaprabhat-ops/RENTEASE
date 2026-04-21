# RentEase Backend

This is the backend for the RentEase peer-to-peer borrowing platform. It is built using Node.js, Express, and MongoDB.

## Features
- User Authentication (Signup/Login with JWT & bcrypt)
- Item REST APIs (Create, Read, Update, Delete)
- Borrow Request System (Request to borrow, approve, reject, return)
- Error Handling Middleware

## Folder Structure
```
backend/
├── config/
│   └── db.js                 # MongoDB connection configuration
├── controllers/
│   ├── authController.js     # User registration and login logic
│   ├── itemController.js     # Logic for item CRUD operations
│   └── requestController.js  # Logic for borrow requests
├── middleware/
│   ├── authMiddleware.js     # Protects routes by verifying JWT
│   └── errorMiddleware.js    # Custom error handler for JSON responses
├── models/
│   ├── Item.js               # Mongoose schema for Items
│   ├── Request.js            # Mongoose schema for Borrow Requests
│   └── User.js               # Mongoose schema for Users
├── routes/
│   ├── authRoutes.js         # Routes for /api/auth
│   ├── itemRoutes.js         # Routes for /api/items
│   └── requestRoutes.js      # Routes for /api/requests
├── .env                      # Environment variables
├── package.json              # Project dependencies and scripts
└── server.js                 # Main entry point for the application
```

## Step-by-Step Run Instructions

1. **Install Dependencies**
   Navigate to the `backend` folder and run:
   ```bash
   npm install
   ```

2. **Ensure MongoDB is Running**
   Make sure you have MongoDB installed locally and running on the default port `27017`. The backend connects to `mongodb://127.0.0.1:27017/rentease`.

3. **Start the Development Server**
   Start the Node.js server using:
   ```bash
   npm run dev
   ```
   *Note: This uses nodemon to automatically restart the server when files change. You can also use `npm start` to run it normally.*

4. **Test the APIs**
   The server will start on port `5000`. You can now connect your React frontend using Axios to `http://localhost:5000/api/...`.

## API Endpoints

### Auth APIs
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and get token

### Item APIs
- `GET /api/items` - Get all items (Accepts `?category=` and `?search=`) - Public
- `GET /api/items/:id` - Get a single item - Public
- `POST /api/items` - Create a new item - Private (Requires Token)
- `PUT /api/items/:id` - Update an item - Private (Requires Token & Ownership)
- `DELETE /api/items/:id` - Delete an item - Private (Requires Token & Ownership)

### Request APIs
- `GET /api/requests` - Get requests sent/received by the user - Private
- `POST /api/requests` - Submit a borrow request - Private
- `PUT /api/requests/:id` - Update request status ('Approved', 'Rejected', 'Returned') - Private (Requires Item Ownership)
