import { RECIPES_API_URL, request } from './http';

export const PAGE_SIZE = 5;

// Returns { recipes, total, skip, limit } for the given 1-based page.
export function getRecipes(page, signal) {
  const skip = (page - 1) * PAGE_SIZE;
  return request(`${RECIPES_API_URL}?limit=${PAGE_SIZE}&skip=${skip}`, { signal });
}

export function getRecipe(id, signal) {
  return request(`${RECIPES_API_URL}/${encodeURIComponent(id)}`, { signal });
}
