import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import api from '../axiosConfig';
import ProdutoForm from '../components/ProdutoForm';
import ProdutoList from '../components/ProdutoList';
import { isUserAdmin } from '../utils/authUtils';
import './LojaPage.css';

const LojaPage = () => {
  const [produtos, setProdutos] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [q, setQ] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState(''); // '', name_asc, name_desc, price_asc, price_desc
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    // Verificar se o usuário é admin para funcionalidades de gestão
    const userIsAdmin = isUserAdmin();
    setIsAdmin(userIsAdmin);
    setLoading(false);
    
    // Todos os usuários autenticados podem ver produtos
    fetchProdutos();
  }, []);

  const fetchProdutos = async () => {
    try {
      const response = await api.get('/produtos');
      setProdutos(response.data);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    }
  };

  const handleAdicionarProduto = () => {
    setShowForm(true);
  };

  const handleCadastrarProduto = async (produtoData) => {
    try {
      await api.post('/produtos', produtoData);
      fetchProdutos();
      setShowForm(false);
    } catch (error) {
      console.error("Erro ao cadastrar produto:", error);
    }
  };

  const handleComprarProduto = async (produtoId) => {
    // Funcionalidade de compras em desenvolvimento
    alert('🛒 Funcionalidade de Compras\n\n🚧 Em breve nossa loja estará totalmente operacional!\n\n✨ Funcionalidades que virão:\n• Carrinho de compras\n• Pagamento seguro\n• Acompanhamento de pedidos\n• Sistema de entrega\n\n💙 Aguarde, grandes novidades chegando!');
    
    // TODO: Implementar lógica de compras
    // try {
    //   await api.post(`/produtos/${produtoId}/comprar`);
    //   fetchProdutos(); // Atualiza a lista após a compra
    // } catch (error) {
    //   console.error("Erro ao comprar produto:", error);
    // }
  };

  const handleExcluirProduto = async (produtoId, nomeProduto) => {
    if (window.confirm(`Tem certeza que deseja excluir o produto "${nomeProduto}"?`)) {
      try {
        await api.delete(`/produtos/${produtoId}`);
        fetchProdutos(); // Atualiza a lista após a exclusão
      } catch (error) {
        console.error("Erro ao excluir produto:", error);
        alert('Erro ao excluir produto. Verifique se você tem permissão.');
      }
    }
  };

  const handleEditarProduto = async (produtoEditado) => {
    try {
      await api.put(`/produtos/${editingProduct.id}`, produtoEditado);
      fetchProdutos(); // Atualiza a lista após a edição
      setEditingProduct(null);
      setShowForm(false);
    } catch (error) {
      console.error('Erro ao editar produto:', error);
      alert('Erro ao editar produto. Verifique se você tem permissão.');
    }
  };

  const handleStartEdit = (produto) => {
    console.log('handleStartEdit chamado com:', produto);
    setEditingProduct(produto);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setShowForm(false);
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="page-container loja-container" style={{boxSizing: 'border-box', width: '100%'}}>
      <div className="page-header" style={{ justifyContent: 'space-between' }}>
        <BackButton />
        <h1>Loja CuidaPET</h1>
        <div className="animais-actions">
          {isAdmin && (
            <button className="btn-primary" onClick={() => setShowForm(v => !v)}>
              {showForm ? 'Esconder formulário' : 'Cadastrar Produto'}
            </button>
          )}
        </div>
      </div>

      <div className="loja-content" style={{display: 'flex', gap: '24px', alignItems: 'flex-start', width: '100%'}}>
        {/* Barra lateral de filtros */}
        <aside className="filters-sidebar" style={{flex: '0 0 280px', width: '280px', boxSizing: 'border-box'}}>
          <div className="filters-panel">
            <h3>Filtros</h3>
            
            <div className="filter-group">
              <label>Buscar</label>
              <input
                className="input search-input"
                placeholder="Buscar produtos... 🔍"
                value={q}
                onChange={e => setQ(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={e => setOnlyInStock(e.target.checked)}
                />
                <span>Somente disponíveis</span>
              </label>
            </div>

            <div className="filter-group">
              <label>Preço</label>
              <div className="price-range">
                <input
                  className="input price-input"
                  type="number"
                  placeholder="R$ Min"
                  value={minPrice}
                  onChange={e => setMinPrice(e.target.value)}
                  min="0"
                  step="0.01"
                />
                <span>até</span>
                <input
                  className="input price-input"
                  type="number"
                  placeholder="R$ Max"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="filter-group">
              <label>Ordenar por</label>
              <select
                className="input sort-select"
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="">Padrão</option>
                <option value="name_asc">Nome (A-Z)</option>
                <option value="name_desc">Nome (Z-A)</option>
                <option value="price_asc">Preço crescente</option>
                <option value="price_desc">Preço decrescente</option>
              </select>
            </div>

            {isAdmin && (
              <div className="admin-section">
                <h3>Admin</h3>
                <button 
                  className="btn-primary btn-full-width" 
                  onClick={() => setShowForm(v => !v)}
                >
                  {showForm ? 'Esconder formulário' : 'Cadastrar Produto'}
                </button>
                {showForm && (
                  <div className="form-card">
                    <h4>{editingProduct ? 'Editar Produto' : 'Novo Produto'}</h4>
                    <ProdutoForm 
                      onSubmit={editingProduct ? handleEditarProduto : handleCadastrarProduto}
                      initialProduct={editingProduct}
                      onCancel={editingProduct ? handleCancelEdit : () => setShowForm(false)}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Área principal dos produtos */}
        <main className="products-main" style={{flex: '1', minWidth: '0', width: '100%', boxSizing: 'border-box'}}>
          {(() => {
            const filtered = (Array.isArray(produtos) ? produtos : []).filter(p => {
              const matchQ = q
                ? (p?.nome || '').toLowerCase().includes(q.toLowerCase()) ||
                  (p?.descricao || '').toLowerCase().includes(q.toLowerCase())
                : true;
              const matchStock = onlyInStock ? Number(p?.estoque) > 0 : true;
              const preco = Number(p?.preco);
              const minOk = minPrice !== '' ? (!Number.isNaN(Number(minPrice)) && preco >= Number(minPrice)) : true;
              const maxOk = maxPrice !== '' ? (!Number.isNaN(Number(maxPrice)) && preco <= Number(maxPrice)) : true;
              return matchQ && matchStock && minOk && maxOk;
            });
            const sorted = [...filtered].sort((a, b) => {
              switch (sortBy) {
                case 'name_asc':
                  return (a?.nome || '').localeCompare(b?.nome || '');
                case 'name_desc':
                  return (b?.nome || '').localeCompare(a?.nome || '');
                case 'price_asc':
                  return Number(a?.preco || 0) - Number(b?.preco || 0);
                case 'price_desc':
                  return Number(b?.preco || 0) - Number(a?.preco || 0);
                default:
                  return 0;
              }
            });
            const isFiltering = Boolean(q || onlyInStock || minPrice !== '' || maxPrice !== '' || sortBy);
            return (
              <ProdutoList
                produtos={sorted}
                isAdmin={isAdmin}
                onComprar={handleComprarProduto}
                onExcluir={handleExcluirProduto}
                onEdit={handleStartEdit}
                onAddClick={isAdmin ? handleAdicionarProduto : undefined}
                isFiltering={isFiltering}
                onClearFilters={() => { setQ(''); setOnlyInStock(false); setMinPrice(''); setMaxPrice(''); setSortBy(''); }}
              />
            );
          })()}
        </main>
      </div>
    </div>
  );
};

export default LojaPage;