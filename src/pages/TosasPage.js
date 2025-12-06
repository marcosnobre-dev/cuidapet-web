import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import api from '../axiosConfig';
import TosaForm from '../components/TosaForm';
import TosaList from '../components/TosaList';
import './TosasPage-modern.css';

const TosasPage = () => {
  const [tosas, setTosas] = useState([]);
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [q, setQ] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    fetchTosas();
    fetchAnimais();
  }, []);

  const fetchTosas = async () => {
    try {
      setLoading(true);
      const response = await api.get('/tosas');
      const tosasData = Array.isArray(response.data) ? response.data : [];
      setTosas(tosasData);
      setError(null);
    } catch (error) {
      console.error("Erro ao buscar tosas:", error);
      setError("Erro ao carregar tosas. Por favor, tente novamente.");
      setTosas([]);
    } finally {
      setLoading(false);
    }
  };
  
  const fetchAnimais = async () => {
    try {
      const response = await api.get('/animais');
      const animaisData = Array.isArray(response.data) ? response.data : [];
      setAnimais(animaisData);
    } catch (error) {
      console.error("Erro ao buscar animais para o formulário:", error);
      setAnimais([]);
    }
  };

  const handleCadastrarTosa = async (tosaData) => {
    try {
      await api.post('/tosas', tosaData);
      fetchTosas();
      setShowForm(false);
      alert("Tosa cadastrada com sucesso!");
    } catch (error) {
      console.error("Erro ao cadastrar tosa:", error);
      alert("Erro ao cadastrar tosa. Por favor, tente novamente.");
    }
  };

  const handleExcluirTosa = async (tosaId) => {
    try {
      console.log('Excluindo tosa com ID:', tosaId);
      await api.delete(`/tosas/${tosaId}`);
      await fetchTosas();
      alert("Tosa excluída com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir tosa:", error);
      alert("Erro ao excluir tosa. Por favor, tente novamente.");
    }
  };

  return (
    <div className="tosas-page">
      <div className="tosas-header">
        <BackButton />
        <h1>Controle de Tosas</h1>
        <button 
          className="add-grooming-button" 
          onClick={() => setShowForm((v) => !v)}
          title={showForm ? 'Esconder formulário' : 'Cadastrar Tosa'}
        >
          {showForm ? '✕' : '+'}
        </button>
      </div>

      {loading ? (
        <p>Carregando tosas...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <div className="main-content">
          {showForm && (
            <div className="floating-form">
              <div className="form-card">
                <div className="form-header">
                  <h3>Cadastrar Tosa</h3>
                  <button className="close-form" onClick={() => setShowForm(false)}>✕</button>
                </div>
                <TosaForm onSubmit={handleCadastrarTosa} animais={animais} />
              </div>
            </div>
          )}

          <div className="groomings-showcase">
            <div className="search-bar">
              <div className="search-filters">
                <input
                  className="search-input"
                  placeholder="Buscar por tosa ou pet... 🔍"
                  value={q}
                  onChange={e => setQ(e.target.value)}
                />
                <input 
                  className="date-filter"
                  type="date" 
                  value={date} 
                  onChange={e => setDate(e.target.value)}
                  title="Filtrar por data"
                />
              </div>
            </div>
            
            <div className="groomings-header">
              <h2>Registros de Tosa</h2>
              {(() => {
                const cnt = (Array.isArray(tosas) ? tosas : []).filter(t => {
                  const matchQ = q
                    ? (t?.animal?.nome || '').toLowerCase().includes(q.toLowerCase()) ||
                      (t?.tipo || '').toLowerCase().includes(q.toLowerCase())
                    : true;
                  const matchDate = date ? String(t?.dataServico) === String(date) : true;
                  return matchQ && matchDate;
                }).length;
                return <span className="groomings-count">{cnt} tosas</span>;
              })()} 
            </div>
            
            {(() => {
              const filtered = (Array.isArray(tosas) ? tosas : []).filter(t => {
                const matchQ = q
                  ? (t?.animal?.nome || '').toLowerCase().includes(q.toLowerCase()) ||
                    (t?.tipo || '').toLowerCase().includes(q.toLowerCase())
                  : true;
                const matchDate = date ? String(t?.dataServico) === String(date) : true;
                return matchQ && matchDate;
              });
              const isFiltering = Boolean(q || date);
              return (
                <TosaList
                  tosas={filtered}
                  onAddClick={() => setShowForm(true)}
                  isFiltering={isFiltering}
                  onClearFilters={() => { setQ(''); setDate(''); }}
                  onExcluir={handleExcluirTosa}
                />
              );
            })()} 
          </div>
        </div>
      )}
    </div>
  );
};

export default TosasPage;