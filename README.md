# AnatomiX 3D

A premium AI-powered 3D human anatomy learning platform for BPT and medical students.

## Architecture

- `frontend/` - Next.js App Router, React, Tailwind CSS, Three.js, React Three Fiber, Drei, GSAP, and Zustand
- `backend/` - Independent Node.js and Express API with MongoDB and Mongoose
- `docs/` - Architecture and development documentation

The implementation is intentionally modular. API keys remain in the backend environment.

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB local instance or connection URI

## Setup

```powershell
npm install
Copy-Item frontend\.env.example frontend\.env.local
Copy-Item backend\.env.example backend\.env
npm run dev
```

Frontend: `http://localhost:3000`

Backend: `http://localhost:5000`
