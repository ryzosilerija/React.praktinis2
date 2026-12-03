import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getRecipe } from '../api/recipesApi';
import FavoriteButton from '../components/FavoriteButton';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const ID_PATTERN = /^\d+$/;

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isValidId = ID_PATTERN.test(id);

  const [recipe, setRecipe] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | ready | notFound | error
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!isValidId) return undefined;

    const controller = new AbortController();
    setStatus('loading');
    setError('');
    setRecipe(null);

    getRecipe(id, controller.signal)
      .then((data) => {
        setRecipe(data);
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        if (err.status === 404 || err.status === 400) {
          setStatus('notFound');
        } else {
          setError(err.message);
          setStatus('error');
        }
      });

    return () => controller.abort();
  }, [id, isValidId, reloadKey]);

  const backButton = (
    <button type="button" className="btn btn-link" onClick={() => navigate(-1)}>
      ← Atgal
    </button>
  );

  if (!isValidId || status === 'notFound') {
    return (
      <section>
        {backButton}
        <div className="alert alert-error" role="alert">
          Receptas nerastas.
        </div>
        <Link to="/dashboard">Grįžti į receptų sąrašą</Link>
      </section>
    );
  }

  if (status === 'loading') return <Loader text="Kraunamas receptas..." />;

  if (status === 'error') {
    return (
      <section>
        {backButton}
        <ErrorMessage message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      </section>
    );
  }

  return (
    <article className="recipe-detail">
      {backButton}

      <div className="recipe-detail-header">
        <img src={recipe.image} alt={recipe.name} />
        <div>
          <h1>{recipe.name}</h1>
          <p className="muted">Virtuvė: {recipe.cuisine}</p>
          <ul className="recipe-meta">
            <li>
              <strong>Paruošimas:</strong> {recipe.prepTimeMinutes} min.
            </li>
            <li>
              <strong>Gaminimas:</strong> {recipe.cookTimeMinutes} min.
            </li>
            <li>
              <strong>Porcijos:</strong> {recipe.servings}
            </li>
          </ul>
          <FavoriteButton recipe={recipe} />
        </div>
      </div>

      <div className="recipe-detail-body">
        <section>
          <h2>Ingredientai</h2>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Gaminimo žingsniai</h2>
          <ol>
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
