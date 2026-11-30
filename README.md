# KAZU ARENA Website Starter

## Folder structure
- `frontend/` public website pages, CSS and JavaScript
- `admin/` editable admin page templates (front-end only)
- `backend/` Express API starter with routes/controllers/models
- `database/` database setup and schema placeholder

## Run the website
Open `frontend/index.html` in a browser, or use VS Code Live Server.

## Run the backend
1. Install Node.js.
2. Open a terminal in the `backend` folder.
3. Run `npm install`
4. Run `npm start`
5. Test `http://localhost:3000/api/health`

## Important
This is an editable starter project, not a production-ready platform. Admin login is only a visual
template; it does not authenticate users. The backend currently exposes sample public endpoints.
Database integration, secure admin authentication, authorization, validation, and deployment
configuration must be implemented before public launch. No payment processing is included.
