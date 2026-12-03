import { useContext, useState } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';

// Toggles a recipe in the current user's favorites. recipe = { id, name, image }
export default function FavoriteButton({ recipe }) {
  const { status, pendingIds, getFavorite, addFavorite, removeFavorite } =
    useContext(FavoritesContext);
  const [error, setError] = useState('');

  const favorite = getFavorite(recipe.id);
  const isPending = pendingIds.includes(recipe.id);
  // Don't allow toggling until we know the real favorites state from the server.
  const isDisabled = isPending || status !== 'ready';

  const handleClick = async () => {
    setError('');
    try {
      if (favorite) await removeFavorite(favorite);
      else await addFavorite(recipe);
    } catch (err) {
      setError(err.message);
    }
  };

  let label = favorite ? '★ Pašalinti iš mėgstamiausių' : '☆ Į mėgstamiausius';
  if (isPending) label = 'Saugoma...';
  else if (status === 'loading') label = 'Kraunama...';

  return (
    <div className="favorite-action">
      <button
        type="button"
        className={`btn btn-small ${favorite ? 'btn-favorite-active' : 'btn-outline'}`}
        onClick={handleClick}
        disabled={isDisabled}
        aria-pressed={Boolean(favorite)}
      >
        {label}
      </button>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
