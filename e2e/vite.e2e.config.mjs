// Used only inside the e2e docker container. It loads the project's own
// vite.config (plugins, aliases...) and overrides just the dev server so that
// relative API calls (/time-registrations/...) reach the backend container
// instead of localhost:8080, which inside the container is the container itself.
import { defineConfig, loadConfigFromFile, mergeConfig } from 'vite'

const backend = process.env.BACKEND_URL ?? 'http://backend:8080'

const proxy = Object.fromEntries(
  ['/time-registrations', '/employee', '/clients'].map((prefix) => [
    prefix,
    { target: backend, changeOrigin: true },
  ]),
)

export default defineConfig(async (env) => {
  const project = await loadConfigFromFile(env, undefined, process.cwd())

  return mergeConfig(project?.config ?? {}, {
    server: { host: true, port: 5174, strictPort: true, proxy },
  })
})
