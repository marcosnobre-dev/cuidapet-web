import React from 'react';
import './Lists.css';

const VacinaList = ({ vacinas, onAddClick, isFiltering = false, onClearFilters, onExcluir }) => {
  const lista = Array.isArray(vacinas) ? vacinas : [];

  const handleExcluir = async (vacinaId, nomeVacina) => {
    if (window.confirm(`Tem certeza que deseja excluir a vacina "${nomeVacina}"?`)) {
      if (onExcluir) {
        await onExcluir(vacinaId);
      }
    }
  };

  if (lista.length === 0) {
    return (
      <div className="empty-state">
        <h3>{isFiltering ? 'Nenhum resultado encontrado' : 'Nenhuma vacina cadastrada'}</h3>
        <p>
          {isFiltering
            ? 'Ajuste os filtros ou limpe-os para ver mais resultados.'
            : 'Cadastre uma vacina para manter o calendário do seu pet em dia.'}
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          {onAddClick && !isFiltering && (
            <button className="btn-primary" onClick={onAddClick}>Cadastrar vacina</button>
          )}
          {isFiltering && onClearFilters && (
            <button className="btn-primary" onClick={onClearFilters}>Limpar filtros</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="cards-grid">
      {lista.map((vacina) => {
        const initial = ((vacina?.animal?.nome || vacina?.nome || 'V') + '').trim().charAt(0).toUpperCase();
        return (
          <div key={vacina.id} className="entity-card">
            <div className="avatar" aria-hidden>{initial}</div>
            <div className="entity-info">
              <p className="entity-name">{vacina?.nome || 'Vacina'}</p>
              <div className="meta">
                {vacina?.dataAplicacao && <span className="badge">Data: {vacina.dataAplicacao}</span>}
                {vacina?.animal?.nome && <span className="badge">Pet: {vacina.animal.nome}</span>}
              </div>
            </div>
            {vacina.id && (
              <button 
                className="delete-btn"
                onClick={() => handleExcluir(vacina.id, vacina.nome)}
                title="Excluir vacina"
              >
                🗑️
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default VacinaList;