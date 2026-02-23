## Lead Management System

Full-stack lead management application built as a monorepo using Next.js (UI only) and Express.js API with PostgreSQL and JWT authentication.

The system allows users to authenticate and manage leads with filtering, creation, status updates, and deletion.

## Tech Stack

1. Frontend
   Next.js (App Router)
   TypeScript
   TailwindCSS
   React Query (TanStack Query)

2. Backend
   Node.js
   Express.js
   PostgreSQL
   JWT Authentication
   Express Validator

3. Shared
   TypeScript shared types package
   Monorepo workspace architecture

## Getting started

1. Create a .env file inside: apps/backend/.env
   Add the following variables:
   PORT=3500
   JWT_SECRET=58ba5e33afdb1f32961ba135312a0bdb302ac4c7ce33bcdb5fd5b8cbc858fc79
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/leads
   ADMIN_EMAIL=admin@test.com
   ADMIN_PASSWORD=123456

2. Install Dependencies
   From project root:

   npm install

3. Set DB
   Make sure Docker is installed, then run:
   docker compose up -d

This will start PostgreSQL on port 5432.
The database schema is automatically initialized when the backend starts. No manual SQL execution is required.

## Running project

1. Start Backend
   cd apps/backend
   npm run dev

Backend runs on: http://localhost:3500

2. Start Frontend
   cd apps/frontend
   npm run dev

Frontend runs on: http://localhost:3000

## Authentication

1. Login using the predefined admin credentials:

Email: admin@test.com
Password: 123456

JWT token is stored in localStorage and used for authenticated API requests.
