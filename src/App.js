import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import Header from './components/Header';
import LoginPage from './pages/LoginPage';
import AnimaisPage from './pages/AnimaisPage';
import VacinasPage from './pages/VacinasPage';
import TosasPage from './pages/TosasPage';
import LojaPage from './pages/LojaPage';
import AdminPage from './pages/AdminPage';
import AccessDenied from './pages/AccessDenied';
import RegisterPage from './pages/RegisterPage';
import { isUserAdmin } from './utils/authUtils';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('jwt_token');
      console.log('App - Token check:', token ? 'Token exists' : 'No token');
      setIsAuthenticated(!!token);
      setIsLoading(false);
    };

    checkAuth();

    // Escutar mudanças no localStorage (quando login/logout acontece)
    const handleAuthChange = () => {
      console.log('App - Auth change detected');
      checkAuth();
    };

    window.addEventListener('storage', handleAuthChange);
    window.addEventListener('authChange', handleAuthChange);
    
    return () => {
      window.removeEventListener('storage', handleAuthChange);
      window.removeEventListener('authChange', handleAuthChange);
    };
  }, []);

  // Função para atualizar o estado após login
  const updateAuth = () => {
    const token = localStorage.getItem('jwt_token');
    console.log('=== App.updateAuth ===');
    console.log('Token no localStorage:', token ? 'EXISTS' : 'NULL');
    console.log('Current isAuthenticated:', isAuthenticated);
    
    const newAuthState = !!token;
    setIsAuthenticated(newAuthState);
    
    console.log('New isAuthenticated:', newAuthState);
    console.log('=== End App.updateAuth ===');
  };

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.2rem'
      }}>
        Carregando aplicação...
      </div>
    );
  }

  console.log('App - Rendering with isAuthenticated:', isAuthenticated);

  return (
    <Router>
      <div className="App-Container">
        <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
        <Routes>
          {/* Rota raiz */}
          <Route path="/" element={
            <Navigate to={isAuthenticated ? "/home" : "/login"} replace />
          } />
          
          {/* Rotas de autenticação */}
          <Route path="/login" element={
            isAuthenticated ? 
              <Navigate to="/home" replace /> : 
              <LoginPage updateAuth={updateAuth} />
          } />
          
          <Route path="/register" element={
            isAuthenticated ? 
              <Navigate to="/home" replace /> : 
              <RegisterPage />
          } />
          
          {/* Rotas protegidas */}
          <Route path="/home" element={
            isAuthenticated ? 
              <HomePage /> : 
              <Navigate to="/login" replace />
          } />
          
          <Route path="/animais" element={
            isAuthenticated ? 
              <AnimaisPage /> : 
              <Navigate to="/login" replace />
          } />
          
          <Route path="/vacinas" element={
            isAuthenticated ? 
              <VacinasPage /> : 
              <Navigate to="/login" replace />
          } />
          
          <Route path="/tosas" element={
            isAuthenticated ? 
              <TosasPage /> : 
              <Navigate to="/login" replace />
          } />
          
          <Route path="/loja" element={
            isAuthenticated ? 
              <LojaPage /> : 
              <Navigate to="/login" replace />
          } />
          
          <Route path="/admin" element={
            isAuthenticated ? 
              (isUserAdmin() ? <AdminPage /> : <AccessDenied />) : 
              <Navigate to="/login" replace />
          } />
          
          <Route path="*" element={<div>Página não encontrada (404)</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
