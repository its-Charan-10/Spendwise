# SpendWise – Personal Expense Management System

SpendWise is a full-stack personal expense management application built using the MERN stack. It helps users record and manage expenses, organize spending by category, set monthly budgets, and understand their spending patterns through an analytics dashboard.

The application provides user authentication, expense management, budget tracking, and visual financial insights through a responsive interface.

## Features

### 1. User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API endpoints.
- User-specific data access.

### 2. Expense Management
- Add new expenses.
- View recorded expenses.
- Update existing expenses.
- Delete expenses.
- Organize expenses by category.
- Validate expense inputs.

### 3. Budget Management
- Create monthly category budgets.
- View existing budgets.
- Update budget limits.
- Delete budgets.
- Prevent duplicate budgets for the same category and period.
- Calculate spending against budget limits.

### 4. Analytics Dashboard
- View total expenses.
- View transaction count.
- Calculate average transaction amount.
- Analyze expenses by category.
- View monthly spending trends.
- Visualize financial information using charts.

### 5. Security and Validation
- JWT authentication middleware.
- Password hashing with bcrypt.
- Request validation using Zod.
- Protected routes.
- User-specific database queries.
- Centralized error handling.
- Security headers using Helmet.
- API rate limiting for authentication endpoints.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| Validation | Zod |
| API Testing | Postman |
| Automated Testing | Node.js Test Runner, Supertest |
| Charts | Recharts |
| HTTP Client | Axios |
| Icons | Lucide React |
| Version Control | Git and GitHub |

---

## Application Architecture

SpendWise follows a client-server architecture.

```text
                 SpendWise
                     |
          +----------+----------+
          |                     |
      Frontend                Backend
       React.js              Node.js
          |                     |
        Vite                 Express.js
          |                     |
       Axios              Middleware
          |                     |
          +---------- API ------+
                                |
                         Controllers
                                |
                           Mongoose
                                |
                            MongoDB
```

### Architecture Overview

**Frontend**
- React components manage the user interface.
- React Router handles application navigation.
- Axios communicates with backend APIs.
- Recharts displays financial analytics.

**Backend**
- Express.js handles HTTP requests.
- Routes define API endpoints.
- Controllers implement application logic.
- Middleware handles authentication, validation, and errors.

**Database**
- MongoDB stores user, expense, and budget information.
- Mongoose provides schemas, models, and database operations.

---

## Project Structure

```text
SpendWise/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── assets/
│   │   └── ...
│   ├── .env
│   ├── package.json
│   └── vite.config.js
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
│   │
│   ├── tests/
│   │   ├── authValidator.test.js
│   │   └── health.test.js
│   │
│   ├── .env
│   └── package.json
│
├── api-testing/
│
├── src/
│
├── .gitignore
├── package.json
└── README.md
```

---

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB or MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/its-Charan-10/Spendwise.git
```

Navigate to the project directory:

```bash
cd Spendwise
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Replace the MongoDB connection string and JWT secret with your own values.

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 3
