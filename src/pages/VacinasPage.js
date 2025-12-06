import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import api from '../axiosConfig';
import VacinaForm from '../components/VacinaForm';
import VacinaList from '../components/VacinaList';
import './VacinasPage-modern.css';

const VacinasPage = () => {
  const [vacinas, setVacinas] = useState([]);
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [q, setQ] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    fetchVacinas();
    fetchAnimais();
  }, []);

  const fetchVacinas = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vacinas');
      const vacinasData = Array.isArray(response.data) ? response.data : [];
      setVacinas(vacinasData);
      setError(null);
    } catch (error) {
      console.error("Erro ao buscar vacinas:", error);
      setError("Erro ao carregar vacinas. Por favor, tente novamente.");
      setVacinas([]);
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

  const handleCadastrarVacina = async (vacinaData) => {
    try {
      await api.post('/vacinas', vacinaData);
      fetchVacinas();
      setShowForm(false);
      alert("Vacina cadastrada com sucesso!");
    } catch (error) {
      console.error("Erro ao cadastrar vacina:", error);
      alert("Erro ao cadastrar vacina. Por favor, tente novamente.");
    }
  };

  const handleExcluirVacina = async (vacinaId) => {
    try {
      console.log('Excluindo vacina com ID:', vacinaId);
      await api.delete(`/vacinas/${vacinaId}`);
      await fetchVacinas();
      alert("Vacina excluída com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir vacina:", error);
      alert("Erro ao excluir vacina. Por favor, tente novamente.");
    }
  };

  return (
    <div className="vacinas-page">
      <div className="vacinas-header">
        <BackButton />
        <h1>Controle de Vacinas</h1>
        <button 
          className="add-vaccine-button" 
          onClick={() => setShowForm((v) => !v)}
          title={showForm ? 'Esconder formulário' : 'Cadastrar Vacina'}
        >
          {showForm ? '✕' : '+'}
        </button>
      </div>

      {loading ? (
        <p>Carregando vacinas...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <div className="main-content">
          {showForm && (
            <div className="floating-form">
              <div className="form-card">
                <div className="form-header">
                  <h3>Cadastrar Vacina</h3>
                  <button className="close-form" onClick={() => setShowForm(false)}>✕</button>
                </div>
                <VacinaForm onSubmit={handleCadastrarVacina} animais={animais} />
              </div>
            </div>
          )}

          <div className="vaccines-showcase">
            <div className="search-bar">
              <div className="search-filters">
                <input
                  className="search-input"
                  placeholder="Buscar por vacina ou pet... 🔍"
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
            
            <div className="vaccines-header">
              <h2>Registros de Vacina</h2>
              {(() => {
                const cnt = (Array.isArray(vacinas) ? vacinas : []).filter(v => {
                  const matchQ = q
                    ? (v?.animal?.nome || '').toLowerCase().includes(q.toLowerCase()) ||
                      (v?.nome || '').toLowerCase().includes(q.toLowerCase())
                    : true;
                  const matchDate = date ? String(v?.dataAplicacao) === String(date) : true;
                  return matchQ && matchDate;
                }).length;
                return <span className="vaccines-count">{cnt} vacinas</span>;
              })()} 
            </div>
            
            {(() => {
              const filtered = (Array.isArray(vacinas) ? vacinas : []).filter(v => {
                const matchQ = q
                  ? (v?.animal?.nome || '').toLowerCase().includes(q.toLowerCase()) ||
                    (v?.nome || '').toLowerCase().includes(q.toLowerCase())
                  : true;
                const matchDate = date ? String(v?.dataAplicacao) === String(date) : true;
                return matchQ && matchDate;
              });
              const isFiltering = Boolean(q || date);
              return (
                <VacinaList
                  vacinas={filtered}
                  onAddClick={() => setShowForm(true)}
                  isFiltering={isFiltering}
                  onClearFilters={() => { setQ(''); setDate(''); }}
                  onExcluir={handleExcluirVacina}
                />
              );
            })()} 
          </div>
        </div>
      )}
    </div>
  );
};

export default VacinasPage;