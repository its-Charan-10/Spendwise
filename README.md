# SpendWise – Personal Expense Management System

A full-stack personal finance management application built using the MERN stack. SpendWise enables users to manage daily expenses, set monthly category-wise budgets, and analyze their spending habits through an interactive dashboard.

## Overview

Managing personal expenses manually makes it difficult to understand spending patterns and stay within budget limits.

SpendWise addresses this problem by providing a centralized platform where authenticated users can record transactions, monitor budgets, and visualize financial activity.

## Key Features

### 1. User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected frontend routes and backend APIs.
- User-specific data access.

### 2. Expense Management
- Add, view, update and delete expenses.
- Organize transactions by category.
- Store expense descriptions, amounts, dates and payment methods.
- View recent transactions.

### 3. Financial Dashboard
- Total expense calculation.
- Transaction count and average transaction value.
- Category-wise spending visualization.
- Monthly expense trends.
- Recent transaction overview.

### 4. Budget Management
- Create monthly budgets for expense categories.
- Track actual spending against budget limits.
- Calculate remaining budget and spending percentage.
- Update and delete budgets.
- Prevent duplicate budgets for the same category and period.

### 5. Profile
- View registered user information.
- Access account details.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| API Communication | Axios, REST APIs |
| Data Visualization | Recharts |
| API Testing | Postman |
| Automated Testing | Node.js Test Runner, Supertest |

## Application Architecture

SpendWise follows a client-server architecture:

1. React frontend provides the user interface.
2. Axios communicates with the Express REST API.
3. Express routes and controllers process requests.
4. JWT middleware protects authenticated endpoints.
5. Mongoose models interact with MongoDB.
6. MongoDB stores user, expense and budget information.

## Project Structure

```text
SpendWise/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   └── .env.example
│
├── api-testing/
├── src/
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/its-Charan-10/Spendwise.git
cd Spendwise
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using the provided `.env.example` as a reference.

Example configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Use your own MongoDB connection string and a strong JWT secret. Never commit actual environment files or credentials.

### 3. Install frontend dependencies

Open another terminal at the project root:

```bash
cd client
npm install
```

Create a `client/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs on port `5000` by default.

### 5. Start the frontend

From the `client` directory:

```bash
npm run dev
```

Open the Vite development URL, normally:

```text
http://localhost:5173
```

## API Overview

API base URL:

```text
http://localhost:5000/api
```

| Module | Endpoint | Operations |
|---|---|---|
| Authentication | `/auth` | Registration, login and user authentication |
| Expenses | `/expenses` | Create, read, update and delete |
| Dashboard | `/dashboard/summary` | Financial summary |
| Monthly Analytics | `/dashboard/monthly-trends` | Monthly spending trends |
| Budgets | `/budgets` | Create, read, update and delete |

Protected endpoints require a valid JWT token:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Validation and Security

- Passwords are hashed before being stored.
- JWT authentication protects private API routes.
- User-owned records are accessed within the authenticated user's scope.
- Input validation is applied to relevant operations.
- Environment variables hold sensitive configuration.
- Invalid and unauthorized requests are handled by backend middleware.

## Testing

Run backend automated tests:

```bash
cd server
npm test
```

API endpoints can also be tested using Postman.

Important test scenarios include:

- Successful and unsuccessful authentication.
- Invalid or missing JWT tokens.
- Expense CRUD operations.
- Budget CRUD operations.
- Budget calculation and duplicate rejection.
- Unauthorized access prevention.
- User data isolation.
- Invalid expense input.

## Future Enhancements

- CSV expense export.
- Recurring expense tracking.
- Savings goals.
- Advanced financial reports.
