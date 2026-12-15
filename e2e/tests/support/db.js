import pg from 'pg'
import { DB } from './env.js'

// Runs one query on a fresh connection and returns the rows.
export async function query(sql, params = []) {
  const client = new pg.Client(DB)
  await client.connect()
  try {
    const result = await client.query(sql, params)
    return result.rows
  } finally {
    await client.end()
  }
}
