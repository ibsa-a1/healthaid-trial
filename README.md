# HealthAid — Trial Project

A responsive web implementation of the HealthAid mobile app design, built as a full-stack web app.

**Stack:** React (Vite) + Tailwind CSS on the frontend, Flask + SQLite on the backend — per the scope confirmation to use Python and JS.

## Screens

1. **Splash** — logo, tagline, heartbeat illustration, "Get Started" CTA
2. **Onboarding** — welcome message, illustration, pagination, next button
3. **Create Account** — signup form (name, email, phone, password) wired to a real backend endpoint, with validation and social login buttons (UI only)

## Project structure

```
healthaid-trial/
├── frontend/     React + Vite + Tailwind CSS
└── backend/      Flask + SQLite REST API
```

## Running locally

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py                 # runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev                   # runs on http://localhost:5173
```

The frontend proxies `/api/*` requests to the backend at `localhost:5000` in dev (see `vite.config.js`).

## API

`POST /api/signup`

```json
{
  "fullName": "Tech Revolution",
  "email": "techrevolution@gmail.com",
  "phone": "+251900000000",
  "password": "yourpassword"
}
```

Validates input, hashes the password, and stores the user in SQLite. Returns `409` on duplicate email, `400` on invalid input.

## Notes

- Built mobile-first inside a centered phone-shaped frame so it visually matches the source design on any screen size, while remaining a fully responsive web app.
- Design tokens (color, spacing, type) were derived directly from the provided mockups.
