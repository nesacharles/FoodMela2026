# Frontend Development Guide

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Components

### Navigation

- Header with navigation menu
- Route-based page rendering

### Pages

- **Home**: Landing page with overview
- **Events**: Display all food events
- **Vendors**: Display all food vendors

### Services

- **api.js**: Axios instance with interceptors for API calls

## Features

- Component-based architecture
- Responsive design with Tailwind CSS
- Client-side routing with React Router
- API integration with interceptors
- Zustand for state management (ready to use)

## API Integration

All API calls go through the `api` service which handles:

- Base URL configuration
- Request/response interceptors
- Authentication token management
- Error handling

Example usage:

```javascript
import api from "../services/api";

// GET request
api.get("/vendors");

// POST request
api.post("/reviews", data);

// PUT request
api.put(`/vendors/${id}`, data);

// DELETE request
api.delete(`/vendors/${id}`);
```

## Styling

- Tailwind CSS for utility-first styling
- Global styles in `index.css`
- Component-specific styles in CSS files

## Environment Variables

- `VITE_API_URL`: Backend API base URL (default: http://localhost:8000/api)
