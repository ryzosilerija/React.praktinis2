import { createContext } from 'react';

// Shape: { favorites, status, error, pendingIds, isFavorite, getFavorite,
//          addFavorite, removeFavorite, reload }
export const FavoritesContext = createContext(null);
