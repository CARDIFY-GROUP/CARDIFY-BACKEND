# CARDIFY Backend

The backend of **CARDIFY – Digital Business Card Generator**. It handles application logic, API requests, and communication with the database.

## Project Overview

CARDIFY helps people create, customize, manage, and share professional digital business cards.

The backend is responsible for:
- Receiving requests from the frontend.
- Checking and validating submitted information.
- Creating, reading, updating, and deleting card data.
- Communicating with the database.
- Sending responses to the frontend.
- Handling errors safely.

## Planned API Features

The backend will provide API endpoints for features such as:

- Create a digital business card.
- Get one card or a list of cards.
- Update card information.
- Delete a card.
- Retrieve available templates, if managed by the backend.
- Support QR code or sharing features when implemented.

> These are planned capabilities. Document only endpoints that have actually been implemented and tested.

## Technology Stack

- **JavaScript** – programming language
- **Node.js** – JavaScript runtime
- **Express.js** – backend web framework
- **Database** – To be confirmed by the team
- **Git and GitHub** – version control and teamwork

Add the selected database and any additional libraries after the team confirms them.

## Suggested Project Structure

This is a suggested structure. Change it to match the actual files created by the team:

```text
cardify-backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone <https://github.com/CARDIFY-GROUP/CARDIFY-BACKEND.git>
```

Replace the placeholder with your team's backend GitHub URL.

### 2. Open the project folder

```bash
cd cardify-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root. Use `.env.example` as a guide when the team creates it.

Example placeholders:

```env
DB_PORT=3306
DB_HOST=localhost
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=cardify
PORT=4000
FRONTEND_ORIGIN=http://localhost:3000
DB_ALLOW_PUBLIC_KEY_RETRIEVAL=false
JWT_SECRET=replace-with-a-long-random-secret
JWT_ACCESS_TOKEN_EXPIRES_IN=7d
```

Use a unique, long random `JWT_SECRET`. Set `FRONTEND_ORIGIN` to the exact deployed frontend origin (multiple comma-separated origins are supported). Keep `DB_ALLOW_PUBLIC_KEY_RETRIEVAL=false` unless your provider requires it; prefer TLS for database connections. Do not commit `.env` or share real credentials.

### 5. Create the database schema

Run `database/schema.sql` against the production MySQL server. The backend checks the database connection before listening and exits with an error if it cannot connect.

### 6. Start the server

Run the start command defined in `package.json`:

```bash
npm start
```

The `GET /` health endpoint returns HTTP 200 only while the database is reachable; otherwise it returns HTTP 503.

### 7. Configure the frontend

Set `window.CARDIFY_API_URL` in the frontend `config/config.js` to the deployed backend base URL, including `https://` and excluding `/api`. Configure CORS to allow the exact deployed frontend origin.

## API Documentation

Document each implemented endpoint here or link to the team's API documentation.

For each endpoint, include:
- HTTP method (GET, POST, PUT/PATCH, DELETE)
- URL path
- What the endpoint does
- Required request data
- Example response
- Possible error responses

Example format (not an implemented endpoint):

| Method | Example path | Purpose |
|---|---|---|
| POST | `/api/cards` | Create a card |
| GET | `/api/cards` | Get cards |
| GET | `/api/cards/:id` | Get one card |
| PUT | `/api/cards/:id` | Update a card |
| DELETE | `/api/cards/:id` | Delete a card |

Confirm the final paths and request formats with the team before using them in the frontend.

## Testing

Run the backend unit tests:

```bash
npm test
```

Test API endpoints using an API testing tool such as Postman or Thunder Client.

Before marking an endpoint as complete, check:
- It returns the expected result.
- It handles missing or invalid data.
- It returns useful error responses.
- It works with the database.
- It does not expose private information.

Add the team's actual test commands here when automated tests are configured.

## Connecting to the Frontend

The frontend sends HTTP requests to the backend API. The backend processes each request and returns a response, usually in JSON format.

Make sure the frontend uses the correct API base URL and that the backend allows requests from the frontend origin when cross-origin access is needed.

## Security Notes

- Keep secrets in environment variables.
- Never commit `.env`.
- Validate data received from users.
- Handle errors without exposing passwords or private server details.
- Use appropriate access controls if user accounts are added.

## Team Workflow

1. Check your assigned task.
2. Pull the latest changes before starting.
3. Create a branch if required by the team.
4. Keep routes, controllers, and database code organized.
5. Test your API with Postman or Thunder Client.
6. Use clear commit messages.
7. Push your changes and create a Pull Request if the team uses code review.
8. Coordinate API changes with the frontend team.

## Admin limitations

The admin dashboard in the frontend currently uses browser `localStorage` and is a demo, not a production administration interface. The backend currently provides a protected `GET /api/admin/users` endpoint but does not provide production admin card-management endpoints. Do not rely on the frontend demo dashboard for privileged operations.

To grant the backend admin role to a registered account, run this manually against the database using the intended account email:

```sql
UPDATE `user` SET `role` = 'admin' WHERE `email` = 'admin@example.com';
```

Only grant this role to trusted accounts.

## Development Status

**Status: In Development**

The backend is being developed step by step. Update this README as the database, API endpoints, setup commands, and features are finalized.

## Team

- **Project:** CARDIFY – Digital Business Card Generator
- **Team Leader:** Veasna TOUCH (Kevin)
- **Class:** WEP-C 2027 – Passerelles Numériques Cambodia
- **Team Members:** Soklin CHORK (BACK-END)
- **Team Members:** Sotheany HOU (FRONT-END)
