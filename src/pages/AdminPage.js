import React from 'react';
import BackButton from '../components/BackButton';
import './AdminPage.css';

const AdminPage = () => {
  return (
    <div className="page-container">
      <div className="page-content">
        <div className="page-header">
          <BackButton />
          <h1>Painel Administrativo</h1>
        </div>

        <div className="admin-development-container">
          <div className="development-card">
            <div className="development-icon">
              🚧
            </div>
            <h2>Página em Desenvolvimento</h2>
            <p>
              Estamos trabalhando em funcionalidades administrativas avançadas para você.
            </p>
            <div className="coming-soon-list">
              <h3>Em breve:</h3>
              <ul>
                <li>✨ Gerenciamento completo de usuários</li>
                <li>📊 Dashboard com estatísticas</li>
                <li>🔧 Configurações do sistema</li>
                <li>📈 Relatórios e analytics</li>
                <li>🛡️ Controle de permissões</li>
              </ul>
            </div>
            <div className="development-status">
              <span className="status-badge">Em Progresso</span>
              <p>Funcionalidades serão liberadas em breve!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminPage;