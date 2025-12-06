import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { isUserAdmin } from '../utils/authUtils';
import './Header.css';

const Header = ({ isAuthenticated, setIsAuthenticated }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Verificar se o usuário é admin sempre que o componente montar ou isAuthenticated mudar
    if (isAuthenticated) {
      setIsAdmin(isUserAdmin());
    } else {
      setIsAdmin(false);
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    // Remove token
    localStorage.removeItem('jwt_token');
    
    // Atualizar estado de autenticação
    if (setIsAuthenticated) {
      setIsAuthenticated(false);
    }
    
    // Disparar evento
    window.dispatchEvent(new Event('authChange'));
    
    // Redirecionar para login
    navigate('/login');
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand">
          <Link 
            to={isAuthenticated ? "/home" : "/login"} 
            className="brand-link" 
            aria-label="Ir para a página inicial"
          >
            <span className="brand-logo">🐶</span>
            <span className="brand-text">CuidaPET</span>
          </Link>
        </div>

        <div className="header-actions">
          {/* Mostra apenas o botão de sair quando houver token (usuário logado) e não estiver em páginas de auth */}
          {isAuthenticated && !isAuthPage && (
            <>
              <nav className="header-nav">
                <Link to="/home" className={`nav-link ${location.pathname === '/home' ? 'active' : ''}`}>
                  Página inicial
                </Link>
                <Link to="/animais" className={`nav-link ${location.pathname === '/animais' ? 'active' : ''}`}>
                  Animais
                </Link>
                <Link to="/vacinas" className={`nav-link ${location.pathname === '/vacinas' ? 'active' : ''}`}>
                  Vacinas
                </Link>
                <Link to="/tosas" className={`nav-link ${location.pathname === '/tosas' ? 'active' : ''}`}>
                  Tosas
                </Link>
                <Link to="/loja" className={`nav-link ${location.pathname === '/loja' ? 'active' : ''}`}>
                  Loja
                </Link>
                {isAdmin && (
                  <Link to="/admin" className={`nav-link admin-link ${location.pathname === '/admin' ? 'active' : ''}`}>
                    Admin
                  </Link>
                )}
              </nav>
              <button className="logout-button" onClick={handleLogout}>
                Sair
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
