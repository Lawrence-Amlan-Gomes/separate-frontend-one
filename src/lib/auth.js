const BASE_URL = import.meta.env.DEV
  ? ''
  : 'https://shortstack.lawrenceamlangomes.com'

const APP = 'separate-frontend-one'

async function request(path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, app: APP }),
  })
  const data = await res.json()
  if (!res.ok) {
    const err = new Error(data?.message || data?.error || 'Request failed')
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}

export const register = (email, password) =>
  request('/api/auth/register', { email, password })

export const login = (email, password) =>
  request('/api/auth/login', { email, password })

export const saveToken = (token) => localStorage.setItem('token', token)
export const getToken = () => localStorage.getItem('token')
