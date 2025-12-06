import React from 'react';
import './Lists.css';

const TosaList = ({ tosas, onAddClick, isFiltering = false, onClearFilters, onExcluir }) => {
  const lista = Array.isArray(tosas) ? tosas : [];

  const handleExcluir = async (tosaId, nomePet) => {
    if (window.confirm(`Tem certeza que deseja excluir esta tosa do pet "${nomePet}"?`)) {
      if (onExcluir) {
        await onExcluir(tosaId);
      }
    }
  };

  if (lista.length === 0) {
    return (
      <div className="empty-state">
        <h3>{isFiltering ? 'Nenhum resultado encontrado' : 'Nenhuma tosa cadastrada'}</h3>
        <p>
          {isFiltering
            ? 'Ajuste os filtros ou limpe-os para ver mais resultados.'
            : 'Cadastre uma tosa para acompanhar o histórico do seu pet.'}
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          {onAddClick && !isFiltering && (
            <button className="btn-primary" onClick={onAddClick}>Cadastrar tosa</button>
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
      {lista.map((tosa) => {
        const initial = ((tosa?.animal?.nome || 'T') + '').trim().charAt(0).toUpperCase();
        const preco = tosa?.preco ? Number(tosa.preco).toFixed(2) : null;
        return (
          <div key={tosa.id} className="entity-card">
            <div className="avatar" aria-hidden>{initial}</div>
            <div className="entity-info">
              <p className="entity-name">{tosa?.animal?.nome || 'Pet'}</p>
              <div className="meta">
                {tosa?.dataTosa && <span className="badge">Data: {tosa.dataTosa}</span>}
                {tosa?.descricao && <span className="badge">{tosa.descricao}</span>}
                {preco && <span className="badge">R$ {preco}</span>}
              </div>
            </div>
            {tosa.id && (
              <button 
                className="delete-btn"
                onClick={() => handleExcluir(tosa.id, tosa?.animal?.nome || 'Pet')}
                title="Excluir tosa"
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

export default TosaList;