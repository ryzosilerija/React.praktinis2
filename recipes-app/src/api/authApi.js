import { API_URL, jsonHeaders, request } from './http';

// Only these fields ever leave the API layer - never the password.
function toPublicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

async function findUsersByEmail(email) {
  // Only the email goes into the URL; the password is never sent as a query param.
  const users = await request(`${API_URL}/users?email=${encodeURIComponent(email)}`);
  // Double-check exact match on the client side.
  return users.filter((user) => user.email === email);
}

export async function registerUser({ name, email, password }) {
  const existing = await findUsersByEmail(email);
  if (existing.length > 0) {
    const error = new Error('Naudotojas su šiuo el. paštu jau užregistruotas.');
    error.field = 'email';
    throw error;
  }

  const created = await request(`${API_URL}/users`, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ name, email, password }),
  });
  return toPublicUser(created);
}

// Educational auth imitation: compares credentials on the client.
// A real app must verify hashed passwords on the server.
export async function loginUser(email, password) {
  const users = await findUsersByEmail(email);
  const match = users.find((user) => user.password === password);
  if (!match) {
    throw new Error('Neteisingas el. paštas arba slaptažodis.');
  }
  return toPublicUser(match);
}
