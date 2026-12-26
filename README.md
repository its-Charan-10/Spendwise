 
# SpendWise – Personal Expense Management System

**SpendWise** is a MERN-stack personal finance management application that helps users record daily expenses, organize transactions, manage monthly budgets, and understand their spending through an interactive financial dashboard.

The application provides a centralized interface for tracking personal finances, monitoring category-wise spending, and making better financial decisions.

---

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Testing and Validation](#testing-and-validation)
- [Code0 AI Development Experience](#code0-ai-development-experience)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- User-specific data access.
- Logout functionality.

### 2. Financial Dashboard
- Displays total expenses.
- Shows transaction count.
- Calculates average transaction amount.
- Visualizes category-wise spending.
- Displays monthly spending trends.
- Shows recently recorded transactions.

### 3. Expense Management
- Add new expenses.
- View all recorded transactions.
- Edit existing expenses.
- Delete expenses.
- Categorize transactions.
- Record payment methods, dates, and notes.
- Validate expense amounts and input fields.

### 4. Monthly Budget Management
- Create monthly budgets by category.
- View category-wise spending.
- Track total budget and total spent.
- Calculate remaining budget.
- Monitor budget utilization.
- Edit and delete budgets.
- Prevent duplicate budgets for the same category and period.

### 5. User Profile
- View registered name and email.
- Display account information.
- Access profile details through a dedicated page.

### 6. Security and Validation
- JWT-protected endpoints.
- Password hashing.
- Request validation using Zod.
- User-specific database queries.
- Centralized error handling.
- Authentication rate limiting.
- Security headers using Helmet.
- CORS configuration.

---

## Screenshots

The following screenshots demonstrate the application's main workflows.

> Replace the placeholder image paths with actual screenshots saved inside the `docs/screenshots/` directory.

### 1. Authentication

**Login Page**

![SpendWise Login](docs/screenshots/login.png)

**Registration Page**

![SpendWise Registration](docs/screenshots/register.png)

### 2. Dashboard

![SpendWise Dashboard](docs/screenshots/dashboard.png)

The dashboard provides an overview of financial activity, including total expenses, transaction count, average transaction amount, spending distribution, and monthly trends.

### 3. Expense Management

![SpendWise Expenses](docs/screenshots/expenses.png)

Users can add, view, edit, and delete their expense records.

**Add / Edit Expense**

![SpendWise Add Expense](docs/screenshots/add-expense.png)

### 4. Budget Management

![SpendWise Budgets](docs/screenshots/budgets.png)

Users can create monthly spending limits and monitor category-wise budget utilization.

### 5. User Profile

![SpendWise Profile](docs/screenshots/profile.png)

The profile page displays the authenticated user's account information.

### 6. API Testing

**Successful Authentication**

![Postman Login](docs/screenshots/postman-login.jpeg)

**Expense Creation**

![Postman Expense Creation](docs/screenshots/postman-expense.jpeg)

**Unauthorized API Access**

![Postman Unauthorized Access](docs/screenshots/postman-unauthorized.png)

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Routing | React Router DOM |
| API Communication | Axios |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| Security | Helmet, CORS, Express Rate Limit |
| Testing | Node.js Test Runner, Supertest |
| API Testing | Postman |
| Development Tools | VS Code, Code0, Git, GitHub |

---

## Application Architecture

SpendWise follows a client-server architecture.

```text
                 USER
                   |
                   v
          REACT FRONTEND
             (Vite)
                   |
             Axios Requests
                   |
                   v
          EXPRESS REST API
                   |
          Authentication
          Validation
          Middleware
                   |
                   v
             CONTROLLERS
                   |
                   v
             MONGOOSE ODM
                   |
                   v
               MONGODB
```

### Architecture Overview

**Frontend**
- Provides the user interface.
- Handles navigation and application state.
- Sends API requests using Axios.
- Displays dashboard charts and financial information.

**Backend**
- Exposes REST API endpoints.
- Handles authentication and authorization.
- Validates incoming requests.
- Processes expense and budget operations.
- Returns structured JSON responses.

**Database**
- Stores user accounts.
- Stores expense records.
- Stores monthly budgets.
- Maintains user-specific records.

---

## Project Structure

```text
SpendWise/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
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
│   ├── tests/
│   ├── package.json
│   └── .env.example
│
├── api-testing/
│
├── .vscode/
├── .gitignore
├── package.json
└── README.md
```

---

## Getting Started

Follow these steps to run SpendWise locally.

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB Atlas account or a compatible MongoDB instance
- Git
- VS Code

### 1. Clone the Repository

```bash
git clone https://github.com/its-Charan-10/Spendwise.git
```

Navigate to the project directory:

```bash
cd Spendwise
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment

Create a `.env` file inside the `server/` directory.

Use the environment variables described below.

### 4. Start the Backend

From the `server/` directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd SpendWise/client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

The frontend is available at:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use SpendWise.

---

## Environment Variables

Create `server/.env` with the following configuration:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret_key

CLIENT_URL=http://localhost:5173
```

### Environment Variable Description

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used for JWT signing |
| CLIENT_URL | Frontend origin allowed by CORS |

**Important:**
- Never commit `.env` files.
- Never expose database credentials.
- Never publish JWT secrets.
- Use your own MongoDB connection string and secure JWT secret.

---

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/me` | Retrieve authenticated user |

### Expense APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/expenses` | Create an expense |
| GET | `/expenses` | Retrieve expenses |
| PUT | `/expenses/:id` | Update an expense |
| DELETE | `/expenses/:id` | Delete an expense |

### Budget APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/budgets` | Create a budget |
| GET | `/budgets` | Retrieve budgets |
| PUT | `/budgets/:id` | Update a budget |
| DELETE | `/budgets/:id` | Delete a budget |

### Dashboard APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/summary` | Retrieve dashboard summary |
| GET | `/dashboard/monthly-trends` | Retrieve monthly spending trends |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend availability |

Protected endpoints require a valid JWT token:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Testing and Validation

Testing was performed using automated backend tests and manual API and application workflows.

### Automated Backend Tests

Command:

```bash
npm test
```

Recorded test results:

| Test | Result |
|---|---|
| Authentication schema validation | Passed |
| Health endpoint | Passed |
| Total automated tests | 2 passed |
| Failed tests | 0 |

### Frontend Production Build

Command:

```bash
cd client
npm run build
```

**Result:** Production build completed successfully.

The build reported a large JavaScript bundle warning, which remains an optimization opportunity.

### Manual Functional Testing

The following workflows were manually tested:

| Test Case | Reported Result |
|---|---|
| User login | Passed |
| Expense creation | Passed |
| Expense retrieval | Passed |
| Expense update | Passed |
| Expense deletion | Passed |
| Budget creation and retrieval | Passed |
| Budget calculations | Passed |
| Budget update and deletion | Passed |
| Duplicate budget rejection | Passed |

### Manual Security Testing

| Test Case | Reported Result |
|---|---|
| Expenses without JWT | 401 Unauthorized |
| Budgets without JWT | 401 Unauthorized |
| Dashboard without JWT | 401 Unauthorized |
| Invalid JWT | 401 Unauthorized |
| Cross-user expense access | Rejected |
| Cross-user expense modification | Rejected |
| Cross-user budget access | Rejected |
| Negative expense amount | Rejected |
| Invalid expense category | Rejected |
| Nonexistent expense | 404 Not Found |

> Note: The functional and security checks above were manually performed. They are not all covered by the automated test suite.

### Known Testing Limitations

- Automated backend test coverage is currently limited.
- Frontend linting could not be completed because Windows Application Control blocked the Oxlint native binary.
- Additional automated integration tests are needed for expense, budget, and authentication workflows.

---

## Code0 AI Development Experience

Code0, the VS Code AI extension, was used as a development assistant during the implementation of SpendWise.

It was used in both agent and chat modes to assist with frontend development, backend implementation, database integration, authentication, and debugging.

The following activities describe how AI assistance was incorporated into development.

### Activity 1: Frontend Development

**AI assistance:**
- Assisted with React component development.
- Helped structure application pages and navigation.
- Assisted with dashboard and user interface implementation.

**Independent verification:**
- Reviewed the generated code.
- Ran the frontend locally.
- Checked navigation and page rendering.
- Verified application workflows manually.

**Outcome:** Implemented a multi-page React interface for SpendWise.

### Activity 2: Backend API Development

**AI assistance:**
- Assisted with Express route and controller implementation.
- Helped organize backend responsibilities.
- Assisted with API error handling and request validation.

**Independent verification:**
- Reviewed API logic.
- Started the backend locally.
- Tested API endpoints using Postman.

**Outcome:** Implemented REST APIs for authentication, expenses, budgets, and dashboard operations.

### Activity 3: Database Integration and Authentication

**AI assistance:**
- Assisted with MongoDB and Mongoose integration.
- Helped implement authentication-related logic.
- Assisted with JWT-based protected routes.

**Independent verification:**
- Checked MongoDB connectivity.
- Tested login and protected endpoints.
- Verified that unauthorized requests were rejected.

**Outcome:** Integrated MongoDB persistence and JWT-based authentication.

### Activity 4: Debugging and Troubleshooting

**AI assistance:**
- Used Code0 assistance while investigating frontend and backend issues.
- Assisted with debugging API integration and database connectivity problems.

**Independent verification:**
- Inspected terminal errors and browser developer tools.
- Tested the backend health endpoint.
- Verified the database connection and application startup.

**Outcome:** Resolved identified development issues and restored local application functionality.

### Activity 5: Testing and Validation

**AI assistance:**
- Assisted with reviewing application behavior and test scenarios.
- Helped identify areas requiring further validation.

**Independent verification:**
- Ran the backend automated tests.
- Built the frontend for production.
- Performed manual CRUD and security testing.

**Outcome:** Verified the main application workflows and documented remaining testing limitations.

> The activities above are a retrospective summary of the development workflow, not a transcript of Code0 prompts or a claim that AI-generated code was accepted without review.

---

## Known Limitations

- Automated test coverage needs improvement.
- Frontend linting remains unverified due to a Windows Application Control restriction.
- Large frontend bundle size can be optimized using code splitting and lazy loading.
- The application currently focuses on personal expense and budget tracking.
- Additional reporting and export capabilities are potential future improvements.

---

## Future Improvements

- Add automated integration tests for all major APIs.
- Introduce expense filtering, sorting, and pagination improvements.
- Add downloadable financial reports.
- Implement recurring expense tracking.
- Add savings goals and financial recommendations.
- Optimize frontend bundle size.
- Improve responsive design and accessibility.

---

## Author

**Charan**

- GitHub: [its-Charan-10](https://github.com/its-Charan-10)
- Project Repository: [SpendWise](https://github.com/its-Charan-10/Spendwise)

---

## Project Summary

SpendWise demonstrates the implementation of a full-stack MERN application with authentication, database integration, REST API development, expense management, monthly budgeting, dashboard analytics, and API security.

The project was developed with AI-assisted tooling while independently reviewing, running, and testing the implemented functionality.

**Built as part of the Frigga Cloud Software Developer Intern assessment.**
