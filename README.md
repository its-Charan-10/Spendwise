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

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd SpendWise/client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

### 4. Verify the Backend

Open the following URL in your browser:

```text
http://localhost:5000/api/health
```

A successful response indicates that the backend API is running.

---

## API Overview

The backend exposes REST API endpoints for authentication, expense management, budgets, and dashboard analytics.

| Module | Base Endpoint | Purpose |
|---|---|---|
| Authentication | `/api/auth` | Registration, login, current user |
| Expenses | `/api/expenses` | Expense management |
| Budgets | `/api/budgets` | Budget management |
| Dashboard | `/api/dashboard` | Financial analytics |
| Health | `/api/health` | API health check |

Protected endpoints require a valid JWT access token in the Authorization header.

```http
Authorization: Bearer <your_jwt_token>
```

---

## Testing and Validation

Testing was performed using automated backend tests, Postman API testing, and frontend production builds.

### 1. Automated Backend Tests

Run from the project root:

```bash
npm test
```

The current automated test suite includes:

| Test | Result |
|---|---|
| Authentication schema trims and lowercases email addresses | PASS |
| Health endpoint returns HTTP 200 | PASS |

**Latest verified result:**
- Tests: 2
- Passed: 2
- Failed: 0

### 2. Manual API Testing

Postman was used to verify application workflows.

The following checks were reported as passing:

- Expense creation, reading, updating, and deletion.
- Budget creation, viewing, updating, and deletion.
- Budget calculations.
- Duplicate budget rejection.
- Unauthorized access rejection.
- Invalid JWT rejection.
- User-specific expense and budget access.
- Negative expense amount rejection.
- Invalid category rejection.
- Nonexistent expense handling.

These are manual API checks and are separate from the automated Node.js test suite.

### 3. Frontend Production Build

Run inside the client directory:

```bash
npm run build
```

The latest verified production build completed successfully.

### 4. Frontend Lint

Run inside the client directory:

```bash
npm run lint
```

The latest local lint attempt was blocked because Windows Application Control prevented Oxlint's native binding from loading. This is an environment/tool execution issue; a successful lint result has not yet been verified.

---

## AI Development Experience – Code0

Code0, the VS Code AI development extension, was used during the development of SpendWise in both conversational and agent modes.

It assisted with application implementation, code suggestions, debugging, and development workflows.

The following activities summarize the development experience.

### Activity 1: Frontend Development

**Objective:** Develop the React frontend and user interface.

**Code0 assistance:**
- Assisted with React component development.
- Helped with UI implementation and frontend improvements.
- Supported the organization of frontend functionality.

**Independent verification:**
- Tested pages and navigation in the browser.
- Checked user interactions and application behavior.

**Outcome:** Developed the frontend interfaces for expense management, budgets, and dashboard functionality.

### Activity 2: Backend API Development

**Objective:** Implement backend functionality using Node.js and Express.js.

**Code0 assistance:**
- Assisted with Express routes and controllers.
- Supported API implementation and request handling.
- Helped investigate backend implementation issues.

**Independent verification:**
- Tested API endpoints using Postman.
- Checked HTTP responses and application behavior.

**Outcome:** Implemented backend API functionality for the main application modules.

### Activity 3: MongoDB Integration

**Objective:** Integrate MongoDB with the backend application.

**Code0 assistance:**
- Assisted with Mongoose model development.
- Supported database operations and integration.
- Helped with implementation-related database issues.

**Independent verification:**
- Checked database records.
- Tested create, read, update, and delete operations.

**Outcome:** Integrated persistent storage for application users, expenses, and budgets.

### Activity 4: Authentication and Security

**Objective:** Implement authentication and protect user resources.

**Code0 assistance:**
- Assisted with JWT authentication implementation.
- Supported password hashing and protected API development.
- Helped investigate authentication and authorization issues.

**Independent verification:**
- Tested registration and login.
- Tested protected endpoints.
- Checked invalid token handling.
- Verified user-specific data access.

**Outcome:** Implemented authentication and access-control functionality.

### Activity 5: Debugging and Testing

**Objective:** Identify and resolve application issues.

**Code0 assistance:**
- Used conversational and agent-based assistance to investigate errors.
- Reviewed suggested fixes.
- Used assistance during frontend and backend debugging.

**Independent verification:**
- Reproduced issues.
- Reviewed code changes.
- Tested affected workflows using the browser, Postman, and terminal.

**Outcome:** Improved application stability and verified the affected functionality.

### Reflection

Using Code0 provided practical experience with AI-assisted software development. It helped support implementation and debugging across different layers of a MERN application.

The generated suggestions and changes were reviewed and independently tested rather than accepted without verification.

---

## Known Limitations

- The current automated backend test suite has limited coverage and can be expanded.
- Frontend lint execution is currently blocked by a Windows Application Control restriction on the local machine.
- The production build reports a large JavaScript bundle warning, indicating an opportunity for future code splitting and performance optimization.

---

## Future Enhancements

- Expand automated backend integration tests.
- Add more detailed financial reports.
- Introduce recurring expense tracking.
- Add data export functionality.
- Improve dashboard performance through code splitting.
- Add additional financial insights and spending recommendations.

---

## Author

**Charan Teja**

GitHub: [its-Charan-10](https://github.com/its-Charan-10)

Project Repository: [SpendWise](https://github.com/its-Charan-10/Spendwise)

---

## Conclusion

SpendWise demonstrates a full-stack MERN application with user authentication, expense tracking, budget management, database integration, and financial analytics.

The project provided practical experience in building REST APIs, integrating MongoDB, developing React interfaces, implementing authentication, testing application workflows, and using AI-assisted development tools.
