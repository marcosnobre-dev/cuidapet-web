import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import api from '../axiosConfig'; // NOVO IMPORT
import AnimalList from '../components/AnimalList';
import AnimalForm from '../components/AnimalForm';
import './AnimaisPage-modern.css';

const AnimaisPage = () => {
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [q, setQ] = useState('');
  const [refreshKey, setRefreshKey] = useState(0); // Para forçar re-render

  useEffect(() => {
    fetchAnimais();
  }, []);

  const fetchAnimais = async () => {
    try {
      setLoading(true);
      console.log('Buscando animais...');
      const response = await api.get('/animais/meus-animais');
      console.log('Dados recebidos da API:', response.data); // Debug
      console.log('Tipo da resposta:', typeof response.data);
      console.log('É array?', Array.isArray(response.data));
      
      // Trata diferentes formatos possíveis de resposta
      let animaisData = [];
      if (Array.isArray(response.data)) {
        animaisData = response.data;
        console.log('Usando response.data diretamente (array)');
      } else if (response.data && Array.isArray(response.data.animais)) {
        animaisData = response.data.animais;
        console.log('Usando response.data.animais');
      } else if (response.data && response.data.listaAtualizada) {
        animaisData = response.data.listaAtualizada;
        console.log('Usando response.data.listaAtualizada');
      } else {
        console.log('Formato não reconhecido, usando array vazio');
      }
      
      console.log('Animais a serem definidos:', animaisData);
      console.log('Quantidade de animais:', animaisData.length);
      setAnimais(animaisData);
      setError(null);
    } catch (error) {
      console.error("Erro ao buscar animais:", error);
      setError("Erro ao carregar seus pets. Por favor, tente novamente.");
      setAnimais([]);
    } finally {
      setLoading(false);
    }
  };

const handleCadastrarAnimal = async (animalData) => {
    try {
      console.log('Cadastrando animal:', animalData);
      const response = await api.post('/animais', animalData);
      console.log('Resposta do cadastro:', response.data);
      
      // Forçar re-render e recarregar a lista
      setRefreshKey(prev => prev + 1);
      await fetchAnimais();
      
      // Esconder o formulário após cadastro bem-sucedido
      setShowForm(false);
      
      alert("Animal cadastrado com sucesso!");
    } catch (error) {
      console.error("Erro ao cadastrar animal:", error);
      alert("Erro ao cadastrar animal. Por favor, tente novamente.");
    }
};

const handleExcluirAnimal = async (animalId) => {
  try {
    await api.delete(`/animais/${animalId}`);
    
    // Atualizar a lista após exclusão
    setRefreshKey(prev => prev + 1);
    await fetchAnimais();
    
    alert("Animal excluído com sucesso!");
  } catch (error) {
    console.error("Erro ao excluir animal:", error);
    alert(`Erro ao excluir animal: ${error.response?.data?.message || error.message}`);
  }
};

  return (
    <div className="animais-page">
      <div className="animais-header">
        <BackButton />
        <h1>Meus Pets</h1>
        <button 
          className="add-pet-button" 
          onClick={() => setShowForm((v) => !v)}
          title={showForm ? 'Esconder formulário' : 'Cadastrar Novo Pet'}
        >
          {showForm ? '✕' : '+'}
        </button>
      </div>

      {loading ? (
        <p>Carregando seus pets...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <div className="animais-content">
          <div className="main-content">
            {showForm && (
              <div className="floating-form">
                <div className="form-card">
                  <div className="form-header">
                    <h3>Cadastrar Novo Pet</h3>
                    <button className="close-form" onClick={() => setShowForm(false)}>✕</button>
                  </div>
                  <AnimalForm onSubmit={handleCadastrarAnimal} hideTitle={true} />
                </div>
              </div>
            )}

            <div className="pets-showcase">
              <div className="search-bar">
                <input
                  className="search-input"
                  placeholder="Buscar por nome, espécie ou raça... 🔍"
                  value={q}
                  onChange={e => setQ(e.target.value)}
                />
              </div>
              
              <div className="pets-header">
                <h2>Animais cadastrados</h2>
                {(() => {
                  const filteredCount = (Array.isArray(animais) ? animais : []).filter(a => {
                    if (!q) return true;
                    const qq = q.toLowerCase();
                    return (
                      (a?.nome || '').toLowerCase().includes(qq) ||
                      (a?.especie || '').toLowerCase().includes(qq) ||
                      (a?.raca || '').toLowerCase().includes(qq)
                    );
                  }).length;
                  return <span className="pets-count">{filteredCount} pets</span>;
                })()}
              </div>
              
              {(() => {
                const filtered = (Array.isArray(animais) ? animais : []).filter(a => {
                  if (!q) return true;
                  const qq = q.toLowerCase();
                  return (
                    (a?.nome || '').toLowerCase().includes(qq) ||
                    (a?.especie || '').toLowerCase().includes(qq) ||
                    (a?.raca || '').toLowerCase().includes(qq)
                  );
                });
                const isFiltering = Boolean(q);
                if (animais.length === 0) {
                  return (
                    <div className="empty-state">
                      <h3>Nenhum animal cadastrado</h3>
                      <p>Cadastre seu primeiro pet para começar a cuidar com a gente.</p>
                      <button className="cta-button" onClick={() => setShowForm(true)}>Cadastrar pet</button>
                    </div>
                  );
                }
                if (filtered.length === 0 && isFiltering) {
                  return (
                    <div className="empty-state">
                      <h3>Nenhum pet encontrado</h3>
                      <p>Ajuste a busca ou limpe o filtro para ver todos.</p>
                      <button className="cta-button" onClick={() => setQ('')}>Limpar busca</button>
                    </div>
                  );
                }
                return <AnimalList key={refreshKey} animais={filtered} onExcluir={handleExcluirAnimal} />;
              })()} 
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnimaisPage;