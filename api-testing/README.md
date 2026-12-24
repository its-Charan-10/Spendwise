# SpendWise API testing

This folder contains a Postman collection and a local environment for the Express API currently implemented in `server/`.

## What the backend implements

- `GET /api/health` is public and returns `{ success, message }`.
- `POST /api/auth/register` and `POST /api/auth/login` are public. Successful responses return `{ success, message, data: { user, token } }`.
- `GET /api/auth/me` requires a Bearer JWT and returns `{ success, data: { user } }`.
- All `/api/expenses` routes require a Bearer JWT. Responses are scoped to the authenticated user.
- Expense collection `GET /api/expenses` supports `category`, `search`, `startDate`, `endDate`, `page`, and `limit`. It returns `{ success, data: { expenses, pagination } }`.
- Single expense routes use `GET`, `PATCH`, and `DELETE /api/expenses/:id`. Create and update responses contain `data.expense`; expense objects expose `id`, not MongoDB's `_id`.
- Valid categories are `Food`, `Travel`, `Shopping`, `Bills`, `Health`, `Education`, and `Other`.
- Expense payment methods are `Cash`, `UPI`, `Card`, `Net Banking`, and `Other`.
- A malformed expense ID is rejected with HTTP 400; a valid but missing ID and an expense owned by another account return HTTP 404.

The sample create body includes `paymentMethod` and `notes` because both are accepted by the current validation schema and returned by the API. The update request intentionally uses the requested partial update fields.

## Files

- `SpendWise_API.postman_collection.json` — requests, folder/request documentation, and Postman post-response tests.
- `SpendWise_Local.postman_environment.json` — local URL and variables for tokens and expense ID. `testPassword` is an additional empty secret variable so the supplied test password is not embedded in an export.

## Import into Postman

1. Open Postman and choose **Import**.
2. Select both JSON files from this directory.
3. Open **Environments** and select **SpendWise Local** as the active environment.
4. Set the `testPassword` environment value locally to the password for the test account. Use the same value for both Charan test accounts; the backend requires 8–72 characters. This variable is intentionally empty in the exported environment to avoid exporting a password.
5. Keep `baseUrl` as `http://localhost:5000` unless the backend is listening elsewhere. Leave `token`, `expenseId`, and `otherUserToken` blank; collection scripts populate them.

## Start the backend

From the project root, configure the local server environment in `server/.env` with:

- `MONGO_URI` pointing to a local or otherwise authorized MongoDB instance.
- `JWT_SECRET` containing a random secret of at least 32 characters.
- Optionally `PORT` (defaults to `5000`) and `CLIENT_URL`.

Do not put real credentials in exported collections, environments, source control, or screenshots. Start the server from the project root with:

```powershell
npm --prefix server run dev
```

Or, if root scripts are configured for this project:

```powershell
npm run dev
```

Wait for the MongoDB connection and server startup messages before sending protected requests. The health endpoint can be used to confirm availability.

## Execute requests

1. Choose **SpendWise Local** in Postman's environment selector.
2. Run **GET Health Check** to confirm the API is reachable.
3. Run **POST Register** for a new local database, or **POST Login** if the Charan test account already exists. Successful registration and login save the JWT into `token`.
4. Run **GET Get Current User** to check authentication.
5. Run the **Expenses** folder in order. **POST Create Expense** saves `data.expense.id` into `expenseId`; read, filter, update, cross-user access, and delete requests reuse it.
6. The second-user registration/login requests prepare `otherUserToken` for the ownership test. The second account is kept separate from `token`.

Individual requests can also be sent from their own tabs. Requests that depend on `token`, `expenseId`, or `otherUserToken` need the preceding setup request to have run at least once.

### Negative test requests

The collection includes requests for invalid email, duplicate registration, incorrect password, missing and malformed JWTs, negative expense amount, unsupported expense category, malformed expense ID, nonexistent expense, and requesting another user's expense. Expected statuses and response messages are asserted from the backend's current validators and error handling.

The duplicate-registration case depends on the Charan sample account already existing, so run registration first or use an existing local test account. For repeat runs, login will restore the main `token`; the second fixture registration accepts either a new registration or the backend's duplicate response before its login request.

## Run the complete collection

In Postman, open the collection's **Run** option, select **SpendWise Local**, and run all requests in folder order. The sequence creates/reuses test accounts and an expense, exercises filters and negative cases, then deletes the test expense. The account records remain in the local database.

Alternatively, run it with Newman after installing Newman separately:

```powershell
newman run .\api-testing\SpendWise_API.postman_collection.json -e .\api-testing\SpendWise_Local.postman_environment.json
```

The exported environment deliberately has an empty `testPassword`. Before a Newman run, supply that variable through a local-only environment file or a secure runtime variable rather than adding a password to the exported files.

## Understand the results

- Each request's **Test Results** tab reports status, response shape, success/message values, and important response data.
- A failed assertion means the actual status/JSON did not match the backend behavior encoded by that test; inspect the response and server log.
- A connection error usually means the API is not running, the base URL is incorrect, or MongoDB/server startup failed.
- Authentication failures can mean registration/login has not run, `testPassword` is not set consistently, or the selected environment is wrong.
- Running the full collection changes local data: it creates accounts and an expense, and the final delete removes only the expense identified by `expenseId`.

## Verification scope

The collection and environment JSON files can be syntax-checked locally without starting the API. The API requests in this package are not represented as having passed against a running server unless you run them in Postman/Newman against your configured backend.
