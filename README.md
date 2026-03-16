# Smart Planner Server

Express + TypeScript + MongoDB backend for the Smart Planner frontend.

## Architecture

The code follows a modular clean structure:

- `src/modules/*`: feature modules (auth, assignments, health)
- `src/common/*`: shared middleware, errors, utilities
- `src/config/*`: environment and app-level configuration
- `src/database/*`: MongoDB connection setup
- `src/routes/*`: API route aggregation

Each feature module is split into:

- `*.model.ts` (Mongo schema/model)
- `*.repository.ts` (data access)
- `*.service.ts` (business logic)
- `*.controller.ts` (HTTP orchestration)
- `*.route.ts` (route declarations)
- `*.validation.ts` (zod request schemas)

## Setup

1. Install dependencies:
   - `npm install`
2. Copy env file:
   - `cp .env.example .env`
3. Update `.env` values.
4. Run development server:
   - `npm run dev`

## API Endpoints

Base URL: `http://localhost:5000/api/v1`

- `GET /health`
- `POST /auth/login`
- `GET /auth/me` (Bearer token required)
- `GET /assignments` (Bearer token required)
- `POST /assignments` (Bearer token required)
- `PATCH /assignments/:id` (Bearer token required)
- `DELETE /assignments/:id` (Bearer token required)

## Example auth flow

1. Call `POST /auth/login` with:
   - `emailOrId`
   - `role` (`student` | `parent` | `teacher`)
   - `paid` (optional boolean, relevant for student)
2. Receive `accessToken`.
3. Send token as `Authorization: Bearer <accessToken>` for protected endpoints.
# smart-planner
