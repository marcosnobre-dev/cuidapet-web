import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './LoginPage.css';

const LoginPage = ({ updateAuth }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [errosValidacao, setErrosValidacao] = useState({});
  const navigate = useNavigate();

  const validarCampos = () => {
    const erros = {};
    
    // Validação do email
    if (!email) {
      erros.email = 'Email é obrigatório';
    } else if (email.length < 3) {
      erros.email = 'Email deve ter no mínimo 3 caracteres';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      erros.email = 'Email deve ter um formato válido';
    }
    
    // Validação da senha
    if (!senha) {
      erros.senha = 'Senha é obrigatória';
    }
    
    return erros;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErro(''); // Limpa mensagens de erro anteriores
    setErrosValidacao({});
    
    // Validação do lado do cliente
    const errosValidacao = validarCampos();
    if (Object.keys(errosValidacao).length > 0) {
      setErrosValidacao(errosValidacao);
      return;
    }

    try {
      // Requisição POST para o endpoint de login do seu Back-end Java
      const response = await axios.post('http://localhost:8080/api/auth/login', { 
        email, 
        senha 
      });

      // O Back-end retorna o JWT no campo 'token'
      const token = response.data.token; 

      if (!token) {
        console.error('Token não encontrado na resposta:', response.data);
        setErro('Erro interno: Token não recebido');
        return;
      }

      // Salvar token no localStorage
      localStorage.setItem('jwt_token', token);

      // Atualizar estado de autenticação no App
      if (updateAuth) {
        updateAuth();
      }

      // Disparar evento para outros componentes
      window.dispatchEvent(new Event('authChange'));

      // Navegar para home
      navigate('/home');

    } catch (err) {
      // Trata falhas de login e erros de validação do backend
      if (err.response?.data?.errors) {
        setErrosValidacao(err.response.data.errors);
      } else {
        setErro("Email ou senha incorretos. Tente novamente.");
      }
      console.error("Erro de login:", err);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>CuidaPET</h2>
          <p>Seu pet em boas mãos</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input 
              id="email"
              className={`form-control ${errosValidacao.email ? 'error' : ''}`}
              type="email" 
              placeholder="Digite seu e-mail" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
            {errosValidacao.email && <div className="field-error">{errosValidacao.email}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input 
              id="senha"
              className={`form-control ${errosValidacao.senha ? 'error' : ''}`}
              type="password" 
              placeholder="Digite sua senha" 
              value={senha} 
              onChange={e => setSenha(e.target.value)} 
              required 
            />
            {errosValidacao.senha && <div className="field-error">{errosValidacao.senha}</div>}
          </div>

          {erro && <div className="error-message">{erro}</div>}

          <button 
            type="submit" 
            className="login-button"
            disabled={!email || !senha}
          >
            ENTRAR
          </button>
        </form>

        <div className="register-link">
          Ainda não tem cadastro? <Link to="/register">Criar uma conta</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;