import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getRecipes, PAGE_SIZE } from '../api/recipesApi';
import RecipeCard from './RecipeCard';
import Pagination from './Pagination';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

function parsePage(value) {
  const page = Number.parseInt(value, 10);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export default function RecipeList() {
  // Page lives in the URL (?page=2) so it survives reloads and "back" navigation.
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get('page'));

  const [recipes, setRecipes] = useState([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');

    getRecipes(page, controller.signal)
      .then((data) => {
        setRecipes(data.recipes);
        setTotal(data.total);
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setStatus('error');
      });

    return () => controller.abort();
  }, [page, reloadKey]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const goToPage = (nextPage) => {
    setSearchParams({ page: String(nextPage) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section>
      {status === 'loading' && <Loader text="Kraunami receptai..." />}

      {status === 'error' && (
        <ErrorMessage message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      )}

      {status === 'ready' && recipes.length === 0 && (
        <p className="empty">Šiame puslapyje receptų nėra.</p>
      )}

      {status === 'ready' && recipes.length > 0 && (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={goToPage}
        disabled={status === 'loading' || total === 0}
      />
    </section>
  );
}
