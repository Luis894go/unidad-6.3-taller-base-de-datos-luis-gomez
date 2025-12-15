export type User = {
  id: number
  name: string
  email: string
  phone: string
}

/**
 * API pública de ejemplo:
 * https://jsonplaceholder.typicode.com/users
 */
export async function getUsers(signal?: AbortSignal): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', { signal })
  if (!res.ok) {
    throw new Error(`Error HTTP ${res.status}`)
  }
  return res.json()
}
