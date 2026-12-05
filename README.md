# express

Express API backed by MongoDB.

Set `DATABASE_URL` in the environment before starting the server. `PORT` is
optional and defaults to `3000`.

## API routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Health check |
| POST | `/api/v1/signup` | Create a user (short route) |
| POST | `/api/v1/auth/signup` | Create a user |
| POST | `/api/v1/auth/login` | Verify user credentials |
| GET | `/api/v1/auth/users` | List users |
| GET | `/api/v1/auth/users/:id` | Get a user |
| PATCH | `/api/v1/auth/users/:id` | Update a user's name, email, or phone |
| DELETE | `/api/v1/auth/users/:id` | Delete a user |

User CRUD routes currently have no authentication or authorization middleware.
Restrict access before exposing them to untrusted clients.
