import axios from 'axios'

// Sanctum cookie-based SPA authentication on a single domain (D-008).
// Before the first state-changing request, call fetchCsrfCookie().
const http = axios.create({
  baseURL: '/api/v1',
  withCredentials: true,
  withXSRFToken: true,
  headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
})

export function fetchCsrfCookie() {
  return axios.get('/sanctum/csrf-cookie', { withCredentials: true })
}

export default http
