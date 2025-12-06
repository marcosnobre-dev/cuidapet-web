import { jwtDecode } from 'jwt-decode';

// Função para verificar se o usuário é admin
export const isUserAdmin = () => {
  try {
    const token = localStorage.getItem('jwt_token');
    if (!token) return false;
    
    const decodedToken = jwtDecode(token);
    
    // Verificar se o token possui as authorities com ROLE_ADMIN
    const authorities = decodedToken.authorities || [];
    return authorities.some(auth => 
      auth === 'ROLE_ADMIN' || 
      (typeof auth === 'object' && auth.authority === 'ROLE_ADMIN')
    );
  } catch (error) {
    console.error('Erro ao decodificar token:', error);
    return false;
  }
};

// Função para obter dados do usuário do token
export const getUserData = () => {
  try {
    const token = localStorage.getItem('jwt_token');
    if (!token) return null;
    
    const decodedToken = jwtDecode(token);
    return {
      email: decodedToken.sub,
      authorities: decodedToken.authorities || [],
      exp: decodedToken.exp
    };
  } catch (error) {
    console.error('Erro ao decodificar token:', error);
    return null;
  }
};

// Função para verificar se o token está expirado
export const isTokenExpired = () => {
  try {
    const token = localStorage.getItem('jwt_token');
    if (!token) return true;
    
    const decodedToken = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    
    return decodedToken.exp < currentTime;
  } catch (error) {
    console.error('Erro ao verificar expiração do token:', error);
    return true;
  }
};