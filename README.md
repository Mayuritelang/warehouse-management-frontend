# Warehouse Management System – Frontend

## Overview

The Warehouse Management System frontend is built using React, TypeScript, and Tailwind CSS. It provides an interactive dashboard for managing warehouse locations, pallet operations, shuttle information, and occupancy statistics.

The interface displays features according to the logged-in user's role.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router
- Playwright

## Features

- User login with JWT authentication.
- Role-based dashboard visibility.
- Interactive 5×5 warehouse grid.
- Visual indicators for occupied and available locations.
- Pallet loading and unloading.
- Shuttle status and battery information.
- Seven-day occupancy history chart for Admin and Auditor.
- Responsive dashboard interface.

## Role-Based Features

| Feature | Admin | Auditor | Technician |
|---|---|---|---|
| View warehouse grid | Yes | Yes | Yes |
| Load pallets | Yes | No | Yes |
| Unload pallets | Yes | No | Yes |
| View shuttle information | Yes | Yes | Yes |
| View occupancy chart | Yes | Yes | No |

Backend APIs enforce permissions independently of frontend visibility.

## Prerequisites

- Node.js
- npm
- Running Warehouse Management System backend

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Mayuritelang/warehouse-management-frontend.git
cd warehouse-management-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the frontend development server

```bash
npm run dev
```

Frontend URL: `http://localhost:5173/`

Make sure the backend is running at `http://127.0.0.1:8000/` for login and dashboard API functionality.

## Demo Accounts

| Role | Username | Password |
|---|---|---|
| Admin | warehouse_admin | AdminDemo@2026! |
| Auditor | warehouse_auditor | AuditorDemo@2026! |
| Technician | warehouse_technician | TechnicianDemo@2026! |

These credentials are intended for demonstration purposes.

## Production Build

To create a production build:

```bash
npm run build
```

The generated files are available in the `dist` directory.

## Playwright Testing

Install the Chromium browser if required:

```bash
npx playwright install chromium
```

Run the automated tests:

```bash
npx playwright test
```

The Playwright configuration generates a JSON report at:

`playwright-report.json`

## Project Structure

```text
warehouse-management-frontend/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   └── login.spec.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Notes

- The frontend communicates with the Django REST Framework backend.
- JWT access tokens are used for authenticated API requests.
- The A1 warehouse location is reserved as a transfer point.
- Pallet operations are available to Admin and Technician roles.
- Occupancy history is available to Admin and Auditor roles.
