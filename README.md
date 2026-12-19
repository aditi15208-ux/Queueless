# QueueLess – Digital Queue Management System

QueueLess is a MERN-stack web application that makes queue management easier and more organised. Customers can generate digital tokens and track their queue status, while staff can manage waiting queues through a dedicated dashboard.

## Live Demo

**Live Website:** https://queueless-one-delta.vercel.app/

**GitHub Repository:** https://github.com/aditi15208-ux/Queueless

## Features

### Customer Portal
- Select an organisation.
- Choose an available service.
- Enter a customer name and generate a digital token.
- Track token status.
- View the currently serving token.
- Check the number of people ahead.
- View estimated waiting time.

### Staff Dashboard
- View waiting tokens.
- Call the next customer.
- Mark tokens as completed.
- Skip tokens when required.
- Manage the service queue.

## Screenshots

### 1. Dashboard
![Dashboard](screenshots/dashboard.png)

### 2. Services
![Services](screenshots/services.png)

### 3. Customer Portal
![Customer Portal](screenshots/customerportal.png)

### 4. Token Tracking
![Token Tracking](screenshots/tokentracking.png)

### 5. Staff Dashboard
![Staff Dashboard](screenshots/staffdashboard.png)

### 6. Now Serving
![Now Serving](screenshots/nowserving.png)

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

**Deployment**
- Vercel (Frontend)
- Render (Backend)

## Project Architecture

The application follows a client-server architecture:

1. React frontend provides the customer and staff interfaces.
2. Express and Node.js handle API requests and queue operations.
3. MongoDB Atlas stores organisation, service and token data.
4. The frontend communicates with the backend through REST APIs.

## Project Structure

```text
QueueLess/
├── client/
│   ├── src/
│   ├── package.json
│   └── .env
├── server/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
├── screenshots/
│   ├── dashboard.png
│   ├── services.png
│   ├── customerportal.png
│   ├── tokentracking.png
│   ├── staffdashboard.png
│   └── nowserving.png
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

Create a `.env` file inside the `server` folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm start
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/organisations` | Get organisations |
| POST | `/api/organisations` | Create organisation |
| POST | `/api/tokens` | Generate token |
| GET | `/api/tokens/:serviceId` | Get service queue |
| POST | `/api/tokens/next/:serviceId` | Call next token |
| PATCH | `/api/tokens/:tokenId/complete` | Complete token |
| PATCH | `/api/tokens/:tokenId/skip` | Skip token |
| GET | `/api/tokens/:tokenId/position` | Track queue position |

## Testing

The following workflows were tested on the deployed application:

- Organisation loading.
- Customer token generation.
- Token tracking.
- Staff waiting list.
- Call Next functionality.
- Complete token functionality.
- Skip token functionality.

## Code0 / AI-Assisted Development

The Code0 VS Code extension was part of the development assessment workflow.

**Document 3–5 actual development activities below. Describe what you asked Code0 to help with, what you independently checked, and the outcome. Do not include activities that did not happen.**

| Development activity | How Code0 helped | Independent verification and outcome |
|---|---|---|
| Activity 1 | Add your actual activity | Add what you checked |
| Activity 2 | Add your actual activity | Add what you checked |
| Activity 3 | Add your actual activity | Add what you checked |

## Future Improvements

- Staff authentication and role-based access.
- SMS notifications for customers.
- Queue analytics and reporting.
- More organisation management options.

## Author

Developed as a MERN-stack internship assessment project.
