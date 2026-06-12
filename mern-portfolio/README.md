# MERN Portfolio - Full Stack Application

A modern, full-stack portfolio application built with the MERN stack (MongoDB, Express, React, Node.js) featuring JWT authentication, beautiful glassmorphism design, and smooth animations.

## Features

### Backend
- **Node.js + Express** RESTful API
- **MongoDB** database with Mongoose ODM
- **JWT Authentication** for secure user sessions
- **bcrypt** password hashing
- CORS enabled for cross-origin requests

### Frontend
- **React 18** with Vite for fast development
- **React Router** for navigation
- **Axios** for API calls
- **Framer Motion** for smooth animations
- **Context API** for state management
- Protected routes for authenticated users

### Design
- **Liquid Glass / Glassmorphism** UI
- **Apple VisionOS** inspired style
- **Dark mode** by default
- **Responsive** design for all devices
- **Animated gradient** background
- **Floating glowing blobs** effect
- **Smooth transitions** throughout

### Portfolio Sections
- Hero
- About
- Skills
- Projects
- Experience
- Contact

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

### 1. Clone and Navigate

```bash
cd mern-portfolio
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### Start Backend

```bash
cd backend
npm run dev
```

The server will run on `http://localhost:5000`

### Start Frontend

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. **Register**: Create a new account at `/register`
2. **Login**: Sign in at `/login`
3. **Portfolio**: After login, you'll be redirected to your portfolio page

## Project Structure

```
mern-portfolio/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Portfolio.jsx
│   │   ├── styles/
│   │   │   ├── Auth.css
│   │   │   ├── Portfolio.css
│   │   │   └── global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

## Technologies Used

### Backend
- Express.js
- MongoDB & Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- dotenv

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- Framer Motion

## Design Features

- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Gradient Text**: Beautiful gradient text effects
- **Hover Animations**: Smooth hover states on interactive elements
- **Scroll Animations**: Elements animate into view on scroll
- **Loading States**: Custom loading animations
- **Responsive**: Mobile-first responsive design

## Security

- Passwords are hashed using bcrypt before storage
- JWT tokens for session management
- Protected API routes
- Input validation
- CORS configuration

## License

MIT License - feel free to use this project for learning or as a starting point for your own portfolio!
