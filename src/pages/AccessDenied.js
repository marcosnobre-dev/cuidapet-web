import React from 'react';
import Header from '../components/Header';
import BackButton from '../components/BackButton';
import './AccessDenied.css';

const AccessDenied = () => {
  return (
    <div>
      <Header />
      <div className="access-denied-page">
        <BackButton />
        <div className="content">
          <div className="access-denied-container">
            <div className="access-denied-icon">🚫</div>
            <h1>Acesso Negado</h1>
            <p className="access-denied-message">
              Você não tem permissão para acessar esta página.
            </p>
            <p className="access-denied-description">
              Esta funcionalidade é exclusiva para administradores do sistema.
              Entre em contato com um administrador se você acredita que deveria ter acesso.
            </p>
            <div className="access-denied-info">
              <h3>Para acessar a loja, você precisa:</h3>
              <ul>
                <li>Ter perfil de administrador</li>
                <li>Permissões especiais do sistema</li>
                <li>Autorização de um administrador</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;