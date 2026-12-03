import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated, user } = useContext(AuthContext);

  return (
    <section className="hero">
      <h1>Receptų programėlė</h1>
      <p>
        Naršykite šimtus receptų iš viso pasaulio ir išsisaugokite mėgstamiausius savo asmeniniame
        sąraše.
      </p>

      {isAuthenticated ? (
        <div className="hero-actions">
          <p>Sveiki sugrįžę, {user.name}!</p>
          <Link to="/dashboard" className="btn btn-primary">
            Peržiūrėti receptus
          </Link>
        </div>
      ) : (
        <div className="hero-actions">
          <Link to="/login" className="btn btn-primary">
            Prisijungti
          </Link>
          <Link to="/register" className="btn btn-outline">
            Registruotis
          </Link>
        </div>
      )}
    </section>
  );
}
