# Abhishek Khandagale — Login Website

Responsive React + Vite + Tailwind CSS account portal.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- VS Code

## Install and run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Included pages
- Home `/`
- Contact `/contact`
- Login `/login`
- Register `/register`
- Protected dashboard `/dashboard`

## Demo authentication
By default, the app uses browser-only demo authentication so you can test the UI immediately:
- Register with any name, valid email and password of at least 8 characters.
- Or login with any valid email and password of at least 8 characters.
- Logout from the navbar.

This is NOT real authentication. Demo tokens are not issued by a server, registration is not persisted as a real account, and the contact form does not send email.

## Connect a backend
1. Copy `.env.example` to `.env`.
2. Set `VITE_API_BASE_URL` to your backend API base URL.
3. Set `VITE_USE_DEMO_AUTH=false`.
4. Implement `POST /auth/login` and `POST /auth/register` in your backend. The example expects a response shaped like:
```json
{
  "token": "your-jwt-token",
  "user": { "name": "Abhishek", "email": "user@example.com" }
}
```
5. The Axios client automatically adds `Authorization: Bearer <token>` to API requests.

For production, prefer secure HttpOnly cookies for JWT/session handling where possible; do not store sensitive credentials in localStorage. Add server-side validation, rate limiting, password hashing, email verification, password reset, and authorization checks. A frontend protected route is only a UI guard, not backend security.

## Build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
├── assets/
├── components/
│   ├── Footer.jsx
│   ├── Logo.jsx
│   └── Navbar.jsx
├── context/
│   └── AuthContext.jsx
├── hooks/
├── layouts/
├── pages/
│   ├── Contact.jsx
│   ├── Dashboard.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── NotFound.jsx
│   └── Register.jsx
├── routes/
│   └── ProtectedRoute.jsx
├── services/
│   └── api.js
├── utils/
│   └── validation.js
├── App.jsx
├── index.css
└── main.jsx
```
