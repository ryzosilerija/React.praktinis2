import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton';

export default function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <Link to={`/recipe/${recipe.id}`} className="recipe-card-image">
        <img src={recipe.image} alt={recipe.name} loading="lazy" />
      </Link>
      <div className="recipe-card-body">
        <h3>
          <Link to={`/recipe/${recipe.id}`}>{recipe.name}</Link>
        </h3>
        <p className="muted">Virtuvė: {recipe.cuisine}</p>
        <div className="recipe-card-actions">
          <Link to={`/recipe/${recipe.id}`} className="btn btn-small">
            Plačiau
          </Link>
          <FavoriteButton recipe={recipe} />
        </div>
      </div>
    </article>
  );
}
