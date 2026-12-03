// Base URL of the local json-server (users + favorites).
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

// Base URL of the DummyJSON recipes API (read-only).
export const RECIPES_API_URL = 'https://dummyjson.com/recipes';

/**
 * Thin fetch wrapper.
 * fetch() only rejects on network failure, so HTTP errors are detected
 * via response.ok and turned into thrown errors here.
 */
export async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (err) {
    // Aborted requests are not real errors - let the caller ignore them.
    if (err.name === 'AbortError') throw err;
    throw new Error('Nepavyko susisiekti su serveriu. Patikrinkite, ar serveris veikia.');
  }

  if (!response.ok) {
    const error = new Error(`Serverio klaida (${response.status}). Bandykite dar kartą.`);
    error.status = response.status;
    throw error;
  }

  // DELETE on json-server returns {} - still valid JSON; guard against empty bodies anyway.
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const jsonHeaders = { 'Content-Type': 'application/json' };
