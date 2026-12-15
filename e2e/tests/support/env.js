export const FRONTEND_URL = process.env.E2E_FRONTEND_URL ?? 'http://localhost:5174'
export const BACKEND_URL = process.env.E2E_BACKEND_URL ?? 'http://localhost:8080'

// Must match docker-compose.yml (host side of the postgres port mapping).
export const DB = {
  host: 'localhost',
  port: Number(process.env.E2E_DB_PORT ?? 5433),
  user: 'postgres',
  password: process.env.E2E_DB_PASSWORD ?? 'ontime_e2e',
  database: 'OnTime',
}
