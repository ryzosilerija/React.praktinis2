import { API_URL, jsonHeaders, request } from './http';

export function getFavorites(userId) {
  return request(`${API_URL}/favorites?userId=${encodeURIComponent(userId)}`);
}

export function findFavorite(userId, recipeId) {
  return request(
    `${API_URL}/favorites?userId=${encodeURIComponent(userId)}&recipeId=${encodeURIComponent(recipeId)}`,
  );
}

// favorite = { userId, recipeId, name, image }; json-server assigns its own id.
export function createFavorite(favorite) {
  return request(`${API_URL}/favorites`, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify(favorite),
  });
}

// Deletes by the favorites record id, NOT by recipeId.
export function deleteFavorite(favoriteId) {
  return request(`${API_URL}/favorites/${encodeURIComponent(favoriteId)}`, {
    method: 'DELETE',
  });
}
