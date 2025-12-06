import React from 'react';

const VacinaList = ({ vacinas, onAddClick, isFiltering = false, onClearFilters, onExcluir }) => {
  const lista = Array.isArray(vacinas) ? vacinas : [];

  const handleExcluir = async (vacinaId, nomeVacina) => {
    if (window.confirm(`Tem certeza que deseja excluir a vacina "${nomeVacina}"?`)) {
      if (onExcluir) {
        await onExcluir(vacinaId);
      }
    }
  };

  // Função para determinar status da vacina
  const getVaccineStatus = (dataAplicacao) => {
    if (!dataAplicacao) return { status: 'em-dia', label: 'Em dia' };
    
    const hoje = new Date();
    const dataVacina = new Date(dataAplicacao);
    const diffTime = hoje - dataVacina;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 365) {
      return { status: 'vencida', label: 'Vencida' };
    } else if (diffDays > 300) {
      return { status: 'proxima', label: 'Próximo venc.' };
    }
    return { status: 'em-dia', label: 'Em dia' };
  };

  if (lista.length === 0) {
    return (
      <div className="empty-state">
        <h3>{isFiltering ? 'Nenhum resultado encontrado' : 'Nenhuma vacina cadastrada'}</h3>
        <p>
          {isFiltering
            ? 'Ajuste os filtros ou limpe-os para ver mais resultados.'
            : 'Cadastre a primeira vacina para manter o calendário do seu pet em dia.'}
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          {onAddClick && !isFiltering && (
            <button className="cta-button" onClick={onAddClick}>Cadastrar vacina</button>
          )}
          {isFiltering && onClearFilters && (
            <button className="cta-button" onClick={onClearFilters}>Limpar filtros</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="vacinas-grid">
      {lista.map((vacina) => {
        const initial = ((vacina?.animal?.nome || vacina?.nome || 'V') + '').trim().charAt(0).toUpperCase();
        const status = getVaccineStatus(vacina?.dataAplicacao);
        
        return (
          <div key={vacina.id} className="vacina-card">
            <div className="vacina-header">
              <div className="vaccine-icon" aria-hidden>
                {initial}
              </div>
              <div className="vacina-info">
                <h3 className="vacina-name">{vacina?.nome || 'Vacina'}</h3>
                <p className="pet-name">Pet: {vacina?.animal?.nome || 'N/A'}</p>
                <div className={`vaccine-status ${status.status}`}>
                  <span>•</span> {status.label}
                </div>
              </div>
            </div>
            
            <div className="vacina-details">
              <div className="detail-item">
                <p className="detail-label">Data Aplicação</p>
                <p className="detail-value">
                  {vacina?.dataAplicacao 
                    ? new Date(vacina.dataAplicacao + 'T00:00:00').toLocaleDateString('pt-BR')
                    : 'Não informada'
                  }
                </p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Lote</p>
                <p className="detail-value">{vacina?.lote || 'N/A'}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Veterinário</p>
                <p className="detail-value">{vacina?.veterinario || 'N/A'}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Observações</p>
                <p className="detail-value">{vacina?.observacoes || 'Nenhuma'}</p>
              </div>
            </div>

            {vacina.id && (
              <button 
                className="delete-btn"
                onClick={() => handleExcluir(vacina.id, vacina.nome)}
                title="Excluir vacina"
              >
                ✕
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default VacinaList;