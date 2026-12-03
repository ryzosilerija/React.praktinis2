import { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FavoritesContext } from '../context/FavoritesContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const { favorites } = useContext(FavoritesContext);
  const navigate = useNavigate();

  
  const handleLogout = () => {
    logout(); 
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        🍲 Receptai
      </Link>

      <nav className="nav-links" aria-label="Pagrindinė navigacija">
        {isAuthenticated ? (
          <>
            <NavLink to="/dashboard">Receptai</NavLink>
            <NavLink to="/favorites">
              Mėgstamiausi <span className="badge">{favorites.length}</span>
            </NavLink>
            <span className="nav-user" title={user.email}>
              👤 {user.name}
            </span>
            <button type="button" className="btn btn-outline btn-small" onClick={handleLogout}>
              Atsijungti
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Prisijungti</NavLink>
            <NavLink to="/register">Registruotis</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
