import { execSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const e2eDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export default async function globalTeardown() {
  // E2E_SKIP_DOCKER=1 or E2E_KEEP_STACK=1 -> leave containers running for debugging.
  if (process.env.E2E_SKIP_DOCKER === '1' || process.env.E2E_KEEP_STACK === '1') return
  execSync('docker compose down -v', { cwd: e2eDir, stdio: 'inherit' })
}
