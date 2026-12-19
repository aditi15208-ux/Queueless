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

## My Experience with Code0

During the development of QueueLess, I used the Code0 VS Code extension as a coding assistant. Since this project involved both frontend and backend development, I used it at different stages to understand code, solve errors and improve the application.

Here are some ways I used Code0 during the project:

### 1. Building React Components
I used Code0 to help me create and improve React components for the customer portal and staff dashboard. It helped me understand how different components work and how to organise the frontend code.

### 2. Working with Backend APIs
While developing the backend, I used Code0 for help with Express.js routes and API logic. I reviewed the suggestions and tested the APIs to make sure they worked as expected.

### 3. Fixing MongoDB Connection Issues
During database setup, I faced some connection-related issues. I used Code0 to understand the errors and explore possible solutions. I then checked the MongoDB connection and tested the API responses myself.

### 4. Improving CSS and Responsive Design
I used Code0 to get suggestions for styling and responsive layouts. This helped me improve the appearance of QueueLess and make the interface easier to use on different screen sizes.

### 5. Debugging and Understanding Errors
Whenever I faced coding errors, I used Code0 to understand what was causing them and how they could be fixed. I checked the suggested changes instead of applying them without understanding.

### How I Tested My Work

After making changes, I tested the application myself to check whether everything was working correctly.

I tested:
- Organisation and service loading.
- Customer token generation.
- Token tracking and queue position.
- Staff dashboard and waiting list.
- Calling the next customer.
- Completing and skipping tokens.
- Frontend and backend communication.

I also tested the main workflows on the deployed website.

### What I Learned

Working with Code0 helped me understand the development process better. I learned how to approach errors, work with APIs, connect a database and improve my frontend code. It also taught me that AI suggestions should always be reviewed and tested before using them in a project.

## Future Improvements

- Staff authentication and role-based access.
- SMS notifications for customers.
- Queue analytics and reporting.
- More organisation management options.

## Author

Developed as a MERN-stack internship assessment project.

