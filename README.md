# Fullstack Employee POC

This repo contains a ready-to-run fullstack proof-of-concept:
- backend: Node.js + Apollo GraphQL + SQLite (knex)
- frontend: React (Vite) single-page app

Below are steps to run locally, and deployment suggestions.

## Run locally (Linux / macOS)
### Backend
cd backend
npm install
node migrate.js
node seed.js
npm start
Server will run at http://localhost:4000/graphql

### Frontend
cd frontend
npm install
npm run dev
Open http://localhost:5173

Default logins:
- admin / adminpass
- employee / employeepass

## Docker
Each folder contains a Dockerfile. Build and run or use docker-compose (not included).

## Notes on features implemented
- GraphQL queries: employees (pagination, sorting, filter), employee(id)
- Mutations: addEmployee, updateEmployee, deleteEmployee, login
- Role-based access: only admin can create/update/delete
- JWT-based auth
- Frontend: grid & tile views, hamburger/horizontal menu in header, modal details, search filter
- Performance notes: pagination, DB indexes (SQLite primary key), suggestion to add DataLoader and caching layers for production.

## How I would deploy
- Backend: Render/Heroku/DigitalOcean / Docker to ECS with RDS (Postgres) and Redis for caching.
- Frontend: Vercel or Netlify.

