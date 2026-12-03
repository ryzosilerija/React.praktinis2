import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import FavoriteButton from '../components/FavoriteButton';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function Favorites() {
  // Provider already fetched only records with userId of the logged-in user.
  const { favorites, status, error, reload } = useContext(FavoritesContext);

  return (
    <section>
      <h1>Mėgstamiausi receptai</h1>

      {status === 'loading' && <Loader text="Kraunami mėgstamiausi..." />}

      {status === 'error' && <ErrorMessage message={error} onRetry={reload} />}

      {status === 'ready' && favorites.length === 0 && (
        <p className="empty">
          Mėgstamiausių receptų dar nėra. <Link to="/dashboard">Naršyti receptus</Link>
        </p>
      )}

      {status === 'ready' && favorites.length > 0 && (
        <ul className="favorites-list">
          {favorites.map((favorite) => (
            <li key={favorite.id} className="favorite-item">
              {favorite.image && <img src={favorite.image} alt={favorite.name} />}
              <Link to={`/recipe/${favorite.recipeId}`} className="favorite-name">
                {favorite.name ?? `Receptas #${favorite.recipeId}`}
              </Link>
              <FavoriteButton
                recipe={{ id: favorite.recipeId, name: favorite.name, image: favorite.image }}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
