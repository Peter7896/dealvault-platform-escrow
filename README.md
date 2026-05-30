# DealVault Platform Escrow

Modern escrow web application for secure buyer-seller transactions.

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Framer Motion

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas

### Authentication
- Google OAuth
- JWT

### Payments
- Razorpay

---

## Core Features

- Secure escrow lifecycle
- Buyer/seller workflows
- Deal management
- Payment locking
- Delivery submission
- Approval/release flow
- Dispute handling
- Real-time notifications

---

## Project Structure

client/
server/
docs/

---

## Current Status

🚧 Under active development

## Environment Variables

Create local `.env` files from the provided templates:

- `frontend/.env` from `frontend/.env.example`
- `backend/.env` from `backend/.env.example`

### Backend (`backend/.env`)

- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key used to sign JWT tokens (use a cryptographically secure random value of at least 32 bytes / 256 bits, which becomes 64 characters when hex-encoded; generate one with `openssl rand -hex 32`)
- `PORT`: Backend server port
- `CLIENT_URL`: Frontend URL allowed to access backend APIs

### Frontend (`frontend/.env`)

- `VITE_API_URL`: Base URL for backend API requests
- `VITE_RAZORPAY_KEY`: Razorpay public key for client-side payments
