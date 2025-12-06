import React from 'react';
import { formatBrazilianPrice } from '../utils/priceFormatter';
import './ProdutoList-clean.css';

const ProdutoList = ({ produtos, isAdmin, onComprar, onExcluir, onEdit, onAddClick, isFiltering = false, onClearFilters }) => {
  const lista = Array.isArray(produtos) ? produtos : [];

  // Funções para ações administrativas
  const startEdit = (produto) => {
    console.log('Clicou para editar produto:', produto);
    if (onEdit) {
      onEdit(produto);
    } else {
      console.log('onEdit não foi passado como prop');
    }
  };

  const deleteProduto = (produtoId) => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      onExcluir(produtoId);
    }
  };

  return (
    <div className="produto-list-container" style={{ width: '100%', overflow: 'hidden' }}>
      <div className="list-header-produtos">
        <div className="header-info">
          <h2>Produtos em Destaque</h2>
          <span className="produto-count">{lista.length} {lista.length === 1 ? 'produto' : 'produtos'}</span>
        </div>
        {isAdmin && onAddClick && (
          <button className="btn-primary btn-add-produto" onClick={onAddClick}>
            + Adicionar produto
          </button>
        )}
      </div>
      
      {lista.length === 0 ? (
        <div className="empty-state">
          <h3>{isFiltering ? 'Nenhum resultado encontrado' : 'Nenhum produto disponível'}</h3>
          <p>
            {isFiltering
              ? 'Ajuste os filtros ou limpe-os para ver mais resultados.'
              : isAdmin
                ? 'Cadastre um produto para exibir na loja.'
                : 'Volte mais tarde, estamos repondo o estoque.'}
          </p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            {isFiltering && onClearFilters && (
              <button className="btn-primary" onClick={onClearFilters}>Limpar filtros</button>
            )}
            {!isFiltering && isAdmin && onAddClick && (
              <button className="btn-primary" onClick={onAddClick}>Cadastrar produto</button>
            )}
          </div>
        </div>
      ) : (
        <div 
          className="produtos-grid-kabum"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 300px))',
            gap: '16px',
            marginTop: '20px',
            padding: '0',
            width: '100%',
            justifyContent: 'start'
          }}
        >
          {lista.map(produto => {
            const priceNumber = Number(produto?.preco);
            const priceLabel = formatBrazilianPrice(priceNumber);
            const inStock = Number(produto?.estoque) > 0;
            
            return (
              <div key={produto.id} className="produto-card-kabum">
                {/* Badge de desconto ou status */}
                {!inStock && (
                  <div className="produto-badge esgotado">ESGOTADO</div>
                )}
                {inStock && produto.promocao && (
                  <div className="produto-badge desconto">-15%</div>
                )}
                
                {/* Imagem do produto */}
                <div className="produto-imagem-container">
                  <div className="produto-imagem">
                    {produto?.imagemUrl ? (
                      <img 
                        src={produto.imagemUrl} 
                        alt={produto.nome}
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'contain',
                          borderRadius: '4px',
                          maxHeight: '220px'
                        }}
                        onError={(e) => {
                          // Se a imagem falhar, mostra o avatar com letra
                          e.target.style.display = 'none';
                          e.target.nextElementSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div 
                      className="produto-avatar"
                      style={{ 
                        display: produto?.imagemUrl ? 'none' : 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '100%',
                        height: '100%',
                        backgroundColor: '#6c5ce7',
                        color: 'white',
                        fontSize: '2rem',
                        fontWeight: 'bold'
                      }}
                    >
                      {(produto?.nome || 'P').trim().charAt(0).toUpperCase()}
                    </div>
                  </div>
                  
                  {/* Avaliação com estrelas */}
                  <div className="produto-rating">
                    <div className="estrelas">
                      {'★'.repeat(5)}
                    </div>
                    <span className="rating-count">(0)</span>
                  </div>
                </div>
                
                {/* Informações do produto */}
                <div className="produto-info">
                  <h3 className="produto-titulo">{produto.nome}</h3>
                  <p className="produto-descricao">
                    {produto.descricao || " "}
                  </p>
                  
                  {/* Preço */}
                  <div className="produto-preco-section">
                    <div className="preco-atual">R$ {priceLabel}</div>
                    {inStock && (
                      <div className="estoque-info">
                        Em estoque: {produto.estoque}
                      </div>
                    )}
                  </div>
                  
                  {/* Botão de compra */}
                  <div className="produto-acoes">
                    {!isAdmin && inStock && (
                      <button 
                        className="btn-comprar-kabum"
                        onClick={() => onComprar && onComprar(produto.id)}
                      >
                        COMPRAR
                      </button>
                    )}
                    
                    {isAdmin && (
                      <div className="admin-buttons">
                        <button 
                          className="btn-admin btn-editar"
                          onClick={() => startEdit(produto)}
                          title="Editar produto"
                        >
                          ✏️
                        </button>
                        <button 
                          className="btn-admin btn-excluir"
                          onClick={() => deleteProduto(produto.id)}
                          title="Excluir produto"
                        >
                          🗑️
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProdutoList;