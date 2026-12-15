import { execSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BACKEND_URL, FRONTEND_URL } from './support/env.js'

const e2eDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

async function waitFor(url, label, timeoutMs = 240_000) {
  const deadline = Date.now() + timeoutMs
  let lastError = 'no response'

  while (Date.now() < deadline) {
    try {
      const response = await fetch(url)
      if (response.ok) return
      lastError = `HTTP ${response.status}`
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error)
    }
    await new Promise((resolve) => setTimeout(resolve, 2_000))
  }

  try {
    execSync('docker compose logs --tail=80', { cwd: e2eDir, stdio: 'inherit' })
  } catch {
    // best effort, logs are only a hint
  }
  throw new Error(`${label} did not become ready at ${url} (${lastError})`)
}

export default async function globalSetup() {
  // E2E_SKIP_DOCKER=1 -> reuse a stack you started yourself (npm run stack:up).
  if (process.env.E2E_SKIP_DOCKER !== '1') {
    execSync('docker compose up -d --build', { cwd: e2eDir, stdio: 'inherit' })
  }

  // Spring Boot answers 200 here (empty list) once the DB connection works.
  await waitFor(`${BACKEND_URL}/clients/getAllInfo`, 'Backend')
  await waitFor(FRONTEND_URL, 'Frontend')
}
