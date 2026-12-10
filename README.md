# Login Application – Agent 2 Demo Repository

A small React + Vite login application intended as sample source code for the
Test Case to Automation Script Generation workflow.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173).

## Demo credentials

- Valid username: `admin@example.com`
- Valid password: `Admin@123`
- Invalid password example: `Wrong@123`

These are hard-coded demonstration values only. Do not use this implementation
or credentials in production.

## UI elements exposed for automation

| Element | Locator |
|---|---|
| Username input | `getByTestId('username')` |
| Password input | `getByTestId('password')` |
| Login button | `getByRole('button', { name: 'Login' })` |
| Error message | `getByTestId('error-message')` |
| Dashboard | `getByTestId('dashboard')` |

## Behaviour

1. Valid credentials display the dashboard.
2. An incorrect password displays `Invalid username or password`.
3. Empty username or password displays `Username and password are required`.

This is client-side demo logic only. It has no backend, database, session
management, or real authentication service.
