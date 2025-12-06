import React, { useState, useEffect } from 'react';

const ProdutoForm = ({ onSubmit, initialProduct = null, onCancel }) => {
  const [nome, setNome] = useState(initialProduct?.nome || '');
  const [descricao, setDescricao] = useState(initialProduct?.descricao || '');
  const [preco, setPreco] = useState(initialProduct?.preco || '');
  const [estoque, setEstoque] = useState(initialProduct?.estoque || '');
  const [imagemUrl, setImagemUrl] = useState(initialProduct?.imagemUrl || '');

  // Atualiza os campos quando o produto inicial mudar
  useEffect(() => {
    if (initialProduct) {
      setNome(initialProduct.nome || '');
      setDescricao(initialProduct.descricao || '');
      setPreco(initialProduct.preco || '');
      setEstoque(initialProduct.estoque || '');
      setImagemUrl(initialProduct.imagemUrl || '');
    } else {
      setNome('');
      setDescricao('');
      setPreco('');
      setEstoque('');
      setImagemUrl('');
    }
  }, [initialProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nome && preco) {
      onSubmit({
        nome,
        descricao,
        preco: parseFloat(preco),
        estoque: parseInt(estoque),
        imagemUrl: imagemUrl || null
      });
      setNome('');
      setDescricao('');
      setPreco('');
      setEstoque('');
      setImagemUrl('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: '16px', marginBottom: '24px' }}>
      <h2 style={{ color: 'var(--color-primary)', marginBottom: '16px', fontFamily: 'var(--font-brand)' }}>
        {initialProduct ? 'Editar Produto' : 'Painel Administrativo - Cadastro de Produtos'}
      </h2>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '6px', color: 'var(--color-text)' }}>
          Nome do Produto
        </label>
        <input
          type="text"
          value={nome}
          onChange={e => setNome(e.target.value)}
          className="input"
          required
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '6px', color: 'var(--color-text)' }}>
          Descrição
        </label>
        <textarea
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
          className="input"
          style={{ minHeight: '100px', resize: 'vertical' }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '6px', color: 'var(--color-text)' }}>
          URL da Imagem (opcional)
        </label>
        <input
          type="url"
          value={imagemUrl}
          onChange={e => setImagemUrl(e.target.value)}
          className="input"
          placeholder="https://exemplo.com/imagem.jpg"
        />
        {imagemUrl && (
          <div style={{ marginTop: '8px' }}>
            <img 
              src={imagemUrl} 
              alt="Preview" 
              style={{ 
                maxWidth: '150px', 
                maxHeight: '150px', 
                borderRadius: '8px',
                border: '1px solid #ddd',
                objectFit: 'cover'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '6px', color: 'var(--color-text)' }}>
            Preço (R$)
          </label>
          <input
            type="number"
            step="0.01"
            value={preco}
            onChange={e => setPreco(e.target.value)}
            className="input"
            required
          />
        </div>

        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '6px', color: 'var(--color-text)' }}>
            Quantidade em Estoque
          </label>
          <input
            type="number"
            value={estoque}
            onChange={e => setEstoque(e.target.value)}
            className="input"
            required
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
        <button type="submit" className="btn-primary" style={{ flex: 1 }}>
          {initialProduct ? 'Salvar Alterações' : 'Cadastrar Produto'}
        </button>
        {onCancel && (
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={onCancel}
            style={{ flex: 1 }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default ProdutoForm;