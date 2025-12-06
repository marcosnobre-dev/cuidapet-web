import React from 'react';
import { formatCurrency } from '../utils/priceFormatter';

const TosaList = ({ tosas, onAddClick, isFiltering = false, onClearFilters, onExcluir }) => {
  const lista = Array.isArray(tosas) ? tosas : [];

  const handleExcluir = async (tosaId, tipoTosa) => {
    if (window.confirm(`Tem certeza que deseja excluir a tosa "${tipoTosa}"?`)) {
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
            : 'Cadastre a primeira tosa para manter o histórico de cuidados do seu pet.'}
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          {onAddClick && !isFiltering && (
            <button className="cta-button" onClick={onAddClick}>Cadastrar tosa</button>
          )}
          {isFiltering && onClearFilters && (
            <button className="cta-button" onClick={onClearFilters}>Limpar filtros</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="tosas-grid">
      {lista.map((tosa) => {
        const initial = ((tosa?.animal?.nome || tosa?.tipo || 'T') + '').trim().charAt(0).toUpperCase();
        
        return (
          <div key={tosa.id} className="tosa-card">
            <div className="tosa-header">
              <div className="grooming-icon" aria-hidden>
                {initial}
              </div>
              <div className="tosa-info">
                <h3 className="tosa-name">{tosa?.tipo || 'Tosa'}</h3>
                <p className="pet-name">Pet: {tosa?.animal?.nome || 'N/A'}</p>
              </div>
            </div>
            
            <div className="tosa-details">
              <div className="detail-item">
                <p className="detail-label">Data do Serviço</p>
                <p className="detail-value">
                  {tosa?.dataServico 
                    ? new Date(tosa.dataServico + 'T00:00:00').toLocaleDateString('pt-BR')
                    : 'Não informada'
                  }
                </p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Preço</p>
                <p className="detail-value">
                  {formatCurrency(tosa?.preco)}
                </p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Profissional</p>
                <p className="detail-value">{tosa?.profissional || 'N/A'}</p>
              </div>
              <div className="detail-item">
                <p className="detail-label">Observações</p>
                <p className="detail-value">{tosa?.observacoes || 'Nenhuma'}</p>
              </div>
            </div>

            {tosa.id && (
              <button 
                className="delete-btn"
                onClick={() => handleExcluir(tosa.id, tosa.tipo)}
                title="Excluir tosa"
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

export default TosaList;