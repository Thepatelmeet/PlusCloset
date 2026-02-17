// API Base URL Configuration
// In dev, use '' so requests go to same origin and Vite proxies /api to backend (no CORS).
// For production, set VITE_API_BASE_URL in .env to your backend URL.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

/** Use this for fetch/axios so same-origin (proxy) works when API_BASE_URL is empty */
export function getApiBase() {
    return API_BASE_URL || (typeof window !== 'undefined' ? window.location.origin : '');
}
