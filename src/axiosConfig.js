import axios from 'axios';

// Cria uma instância do axios (opcional, mas boa prática)
const api = axios.create({
  baseURL: 'http://localhost:8080/api'
});

// O Interceptor roda antes de cada requisição ser enviada
api.interceptors.request.use(
  (config) => {
    // Pega o token do Local Storage
    const token = localStorage.getItem('jwt_token');

    // Se o token existir, adiciona ele ao cabeçalho da requisição
    if (token) {
      // Formato padrão exigido pelo Spring Security: Bearer <TOKEN>
      config.headers.Authorization = `Bearer ${token}`; 
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar respostas e erros de autenticação
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Ser muito cauteloso ao remover token - só remover em casos específicos
    if (error.response?.status === 401) {
      console.log('Erro 401 detectado na URL:', error.config?.url);
      
      // Só remover token se for erro de login ou auth específico
      const authEndpoints = ['/auth/login', '/auth/user-info', '/auth/user-role'];
      const isAuthEndpoint = authEndpoints.some(endpoint => 
        error.config?.url?.includes(endpoint)
      );
      
      if (isAuthEndpoint) {
        console.log('Removendo token devido a erro em endpoint de autenticação');
        localStorage.removeItem('jwt_token');
      } else {
        console.log('Erro 401 em endpoint não-auth, mantendo token');
      }
    }
    return Promise.reject(error);
  }
);

export default api;