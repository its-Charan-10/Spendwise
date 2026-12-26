# SpendWise — Personal Expense Management System

A full-stack personal finance management application built with the MERN stack. SpendWise helps users track daily expenses, manage monthly budgets, and understand their spending patterns through interactive dashboards and visual analytics.

## Features

### Authentication and Security
- User registration and login.
- JWT-based authentication.
- Password hashing with bcrypt.
- Protected routes and authenticated API requests.
- User-specific data access.

### Expense Management
- Create, view, update and delete expenses.
- Organize expenses by category.
- Record expense details, dates and payment methods.
- View recent transactions.

### Dashboard and Analytics
- View total expenses and transaction count.
- Calculate average transaction value.
- Visualize spending by category.
- Compare monthly spending trends.
- View recent transactions.

### Budget Management
- Create monthly category-wise budgets.
- Track actual spending against budget limits.
- Calculate remaining budget and spending percentage.
- Update and delete budgets.
- Prevent duplicate budgets for the same category and period.

### User Profile
- View registered account information.
- Access personal account details.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API Communication | Axios, REST API |
| Charts | Recharts |
| Testing | Node.js Test Runner, Supertest |
| API Testing | Postman |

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
├── docs/
├── screenshots/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/its-Charan-10/SpendWise.git
cd SpendWise
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the required variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Use your own MongoDB connection string and a strong JWT secret. Never commit `.env` files.

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd client
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

## API Overview

The backend exposes REST API endpoints under `/api`.

| Module | Endpoint | Methods |
|---|---|---|
| Authentication | `/api/auth` | POST, GET |
| Expenses | `/api/expenses` | GET, POST, PATCH, DELETE |
| Dashboard | `/api/dashboard/summary` | GET |
| Monthly Analytics | `/api/dashboard/monthly-trends` | GET |
| Budgets | `/api/budgets` | GET, POST, PATCH, DELETE |

Protected endpoints require a valid JWT access token in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Testing

Run backend automated tests:

```bash
cd server
npm test
```

API functionality can also be tested using Postman.

Important test scenarios include:

- Authentication and invalid token handling.
- Expense CRUD operations.
- Budget CRUD operations and duplicate rejection.
- Budget calculations.
- Unauthorized access prevention.
- User data isolation.
- Invalid expense input validation.

## Security Considerations

- Passwords are hashed before storage.
- Protected API routes require JWT authentication.
- User-owned records are scoped to the authenticated account.
- Input validation is applied to relevant operations.
- Environment variables are used for sensitive configuration.

## Future Improvements

- Export expenses to CSV.
- Add recurring expense support.
- Add financial reports and advanced analytics.
- Add savings goals and financial insights.
- Deploy the application for public access.

## Author

**Charan**

GitHub: [@its-Charan-10](https://github.com/its-Charan-10)

---

*SpendWise — Track your spending. Manage your budget. Make informed financial decisions.*
