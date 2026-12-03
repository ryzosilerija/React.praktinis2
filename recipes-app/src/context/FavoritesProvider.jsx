import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AuthContext } from './AuthContext';
import { FavoritesContext } from './FavoritesContext';
import {
  createFavorite,
  deleteFavorite,
  findFavorite,
  getFavorites,
} from '../api/favoritesApi';

export function FavoritesProvider({ children }) {
  // userId always comes from the auth context, never from DummyJSON's recipe.userId.
  const { user } = useContext(AuthContext);
  const userId = user?.id ?? null;

  const [favorites, setFavorites] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | ready | error
  const [error, setError] = useState('');
  const [pendingIds, setPendingIds] = useState([]); // recipeIds with a request in flight
  const [reloadKey, setReloadKey] = useState(0);

  // Refs give synchronous guards (state updates are async, a fast double click would slip through).
  const pendingRef = useRef(new Set());
  const currentUserRef = useRef(userId);

  // Load favorites whenever the logged-in user changes; reset on logout / user switch.
  useEffect(() => {
    currentUserRef.current = userId;
    pendingRef.current = new Set();
    setPendingIds([]);
    setFavorites([]);
    setError('');

    if (userId === null) {
      setStatus('idle');
      return undefined;
    }

    let ignore = false;
    setStatus('loading');
    getFavorites(userId)
      .then((data) => {
        if (ignore) return;
        setFavorites(data);
        setStatus('ready');
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message);
        setStatus('error');
      });

    return () => {
      ignore = true;
    };
  }, [userId, reloadKey]);

  const startPending = (recipeId) => {
    pendingRef.current.add(recipeId);
    setPendingIds((prev) => [...prev, recipeId]);
  };

  const endPending = (recipeId) => {
    pendingRef.current.delete(recipeId);
    setPendingIds((prev) => prev.filter((id) => id !== recipeId));
  };

  const getFavorite = useCallback(
    (recipeId) => favorites.find((fav) => fav.recipeId === recipeId),
    [favorites],
  );

  const isFavorite = useCallback((recipeId) => Boolean(getFavorite(recipeId)), [getFavorite]);

  // Throws on failure so the caller can show the error; state changes only after success.
  const addFavorite = useCallback(
    async (recipe) => {
      const recipeId = recipe.id;
      if (userId === null || pendingRef.current.has(recipeId)) return;
      if (favorites.some((fav) => fav.recipeId === recipeId)) return;

      startPending(recipeId);
      try {
        // Server-side duplicate check (e.g. added from another tab).
        const existing = await findFavorite(userId, recipeId);
        const saved =
          existing[0] ??
          (await createFavorite({
            userId,
            recipeId,
            name: recipe.name,
            image: recipe.image,
          }));

        // User logged out / switched while the request was running.
        if (currentUserRef.current !== userId) return;
        setFavorites((prev) =>
          prev.some((fav) => fav.recipeId === recipeId) ? prev : [...prev, saved],
        );
      } finally {
        endPending(recipeId);
      }
    },
    [userId, favorites],
  );

  const removeFavorite = useCallback(
    async (favorite) => {
      const { recipeId } = favorite;
      if (userId === null || pendingRef.current.has(recipeId)) return;

      startPending(recipeId);
      try {
        try {
          await deleteFavorite(favorite.id);
        } catch (err) {
          // 404 = record already gone on the server, so the UI can drop it too.
          if (err.status !== 404) throw err;
        }
        if (currentUserRef.current !== userId) return;
        setFavorites((prev) => prev.filter((fav) => fav.id !== favorite.id));
      } finally {
        endPending(recipeId);
      }
    },
    [userId],
  );

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  const value = useMemo(
    () => ({
      favorites,
      status,
      error,
      pendingIds,
      isFavorite,
      getFavorite,
      addFavorite,
      removeFavorite,
      reload,
    }),
    [favorites, status, error, pendingIds, isFavorite, getFavorite, addFavorite, removeFavorite, reload],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
