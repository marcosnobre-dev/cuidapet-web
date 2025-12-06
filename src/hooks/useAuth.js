import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('jwt_token');
      const authenticated = !!token;
      
      console.log('useAuth - Checking authentication:', {
        token: token ? 'existe' : 'não existe',
        authenticated
      });
      
      setIsAuthenticated(authenticated);
      setIsLoading(false);
    };

    checkAuth();

    // Escutar mudanças no localStorage
    const handleStorageChange = () => {
      console.log('useAuth - Storage changed, rechecking auth...');
      checkAuth();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Escutar evento customizado
    window.addEventListener('authChange', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleStorageChange);
    };
  }, []);

  const login = (token) => {
    console.log('useAuth - Login called with token');
    localStorage.setItem('jwt_token', token);
    setIsAuthenticated(true);
    window.dispatchEvent(new Event('authChange'));
  };

  const logout = () => {
    console.log('useAuth - Logout called');
    localStorage.removeItem('jwt_token');
    setIsAuthenticated(false);
    window.dispatchEvent(new Event('authChange'));
  };

  return { isAuthenticated, isLoading, login, logout };
};