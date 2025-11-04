# Profile App

Simple login and profile management app.

## Stack
- Frontend: HTML5, Bootstrap 5, vanilla JS
- Backend: Node.js, Express.js, JWT (jsonwebtoken), bcryptjs
- Database: MongoDB with Mongoose

## Setup
1. Install Node.js 18+ and MongoDB.
2. Create a `.env` file in the project root with:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/faq1
JWT_SECRET=change_me_to_a_long_random_string
# Optional HTTPS: provide file paths to enable HTTPS
HTTPS_KEY_PATH=
HTTPS_CERT_PATH=
```

3. Install dependencies:
```
npm install
```

4. Seed a demo user (`demo` / `password123`):
```
npm run seed
```

5. Start the server:
```
npm run dev
```

Visit `http://localhost:3000` and log in with the demo credentials.

## Security Notes
- Passwords are hashed using bcrypt.
- Use HTTPS in production by terminating TLS at a reverse proxy or by supplying `HTTPS_KEY_PATH` and `HTTPS_CERT_PATH`.
- Set a strong `JWT_SECRET`.

## API
- POST `/api/auth/login` → `{ username, password }` → `{ token, username }`
- GET `/api/profile` (Bearer token) → `{ username, email, phone, dob }`
- PUT `/api/profile` (Bearer token) → `{ email, phone, dob }` → `{ message, user }`


