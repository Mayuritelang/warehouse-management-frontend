# Warehouse Management System – Frontend

## Overview

The Warehouse Management System frontend is built using React, TypeScript, and Tailwind CSS. It provides an interactive dashboard for managing warehouse locations, pallet operations, shuttle information, and occupancy statistics.

The interface displays features according to the logged-in user's role.

## Live Application

- **Frontend:** https://warehouse-management-frontend-lake.vercel.app/
- **Backend API:** https://mayuritelang.pythonanywhere.com/api/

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

### 3. Configure the backend API URL

Create a `.env.local` file in the frontend root directory.

For local development:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

For production deployment, use:

```env
VITE_API_BASE_URL=https://mayuritelang.pythonanywhere.com/api
```

The frontend uses this environment variable to communicate with the Django REST Framework backend.

### 4. Start the frontend development server

```bash
npm run dev
```

Frontend URL: `http://localhost:5173/`

Make sure the backend is running and accessible.

## Demo Accounts

The hosted application provides the following demo accounts:

| Role | Username |
|---|---|
| Admin | demo_admin |
| Auditor | demo_auditor |
| Technician | demo_technician |

Demo passwords are provided separately for evaluation.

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

## Additional Documentation

The backend repository contains the following project documentation:

- [System Design – DESIGN.md](https://github.com/Mayuritelang/warehouse-management-backend/blob/main/DESIGN.md)
- [AI Usage – AI_USAGE.md](https://github.com/Mayuritelang/warehouse-management-backend/blob/main/AI_USAGE.md)
- [Backend and API Setup Instructions](https://github.com/Mayuritelang/warehouse-management-backend/blob/main/README.md)

## Notes

- The frontend communicates with the Django REST Framework backend.
- JWT access tokens are used for authenticated API requests.
- The A1 warehouse location is reserved as a transfer point.
- Pallet operations are available to Admin and Technician roles.
- Occupancy history is available to Admin and Auditor roles.
