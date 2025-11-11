# E-Commerce Marketplace - MERN Stack Application

A full-stack e-commerce platform built with React (TypeScript), Express.js, Node.js, and MongoDB.

## Project Structure

```
Project/
├── backend/          # Express.js backend with TypeScript
├── frontend/         # React frontend with TypeScript
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local installation or MongoDB Atlas account)

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies (already installed):
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/Project
JWT_SECRET=your_jwt_secret_key_here_change_this
NODE_ENV=development
```

   **Note:** The database is named **Project** to match your project folder name.

4. Make sure MongoDB is running on your system or update `MONGODB_URI` with your MongoDB Atlas connection string.

5. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (already installed):
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional, for API configuration):
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Core Features

- **Authentication**: User sign up and login
- **Product Management**: CRUD operations for products (title, description, images, price, category, stock)
- **Shopping Cart**: Add/remove products, update quantity
- **Checkout**: Summary page with mock payment flow
- **Admin Panel**: Manage products and view orders
- **Frontend**: React components for product listing, cart, checkout, admin
- **Backend**: Express APIs for products, users, orders
- **Database**: MongoDB collections for users, products, orders

## Technology Stack

### Frontend
- React 18 with TypeScript
- React Router for navigation
- Axios for API calls

### Backend
- Node.js with Express.js
- TypeScript
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Multer for file uploads

## Available Scripts

### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Next Steps

1. Set up MongoDB connection
2. Create database models (User, Product, Order)
3. Implement authentication routes
4. Implement product CRUD APIs
5. Implement shopping cart functionality
6. Create React components for the frontend
7. Connect frontend to backend APIs

## Notes

- Make sure to change the `JWT_SECRET` in the backend `.env` file to a secure random string
- Update MongoDB connection string if using MongoDB Atlas
- The project uses TypeScript for type safety in both frontend and backend

