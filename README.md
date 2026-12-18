# QueueLess – Digital Queue Management System

QueueLess is a MERN-stack web application designed to simplify queue management. It allows customers to generate digital tokens and track their queue status, while staff can manage queues efficiently through a dashboard.

## Features

### Customer
- Select an organisation and service.
- Enter customer name and generate a digital token.
- Track token status.
- View currently serving token.
- Check people ahead in the queue.
- View estimated waiting time.

### Staff
- View waiting tokens.
- Call the next customer.
- Mark tokens as completed.
- Skip tokens when required.

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

## Project Structure

```text
QueueLess/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/aditi15208-ux/Queueless.git
cd Queueless
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/organisations` | Create organisation |
| GET | `/api/organisations` | Get organisations |
| POST | `/api/tokens` | Generate token |
| GET | `/api/tokens/:serviceId` | Get service queue |
| POST | `/api/tokens/next/:serviceId` | Call next token |
| PATCH | `/api/tokens/:tokenId/complete` | Complete token |
| PATCH | `/api/tokens/:tokenId/skip` | Skip token |
| GET | `/api/tokens/:tokenId/position` | Track queue position |

## Project Status

The core customer token generation, queue management, and token tracking features have been implemented and tested.

## Repository

https://github.com/aditi15208-ux/Queueless

## Author

Developed as an internship project.
