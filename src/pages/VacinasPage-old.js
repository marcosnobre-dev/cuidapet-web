import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import api from '../axiosConfig'; // CORRIGIDO: Usando 'api'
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
      // Garante que response.data seja sempre um array
      const vacinasData = Array.isArray(response.data) ? response.data : [];
      setVacinas(vacinasData);
      setError(null);
    } catch (error) {
      console.error("Erro ao buscar vacinas:", error);
      setError("Erro ao carregar vacinas. Por favor, tente novamente.");
      setVacinas([]); // Garante que vacinas seja sempre um array
    } finally {
      setLoading(false);
    }
  };
  
  const fetchAnimais = async () => {
    try {
      const response = await api.get('/animais');
      // Garante que response.data seja sempre um array
      const animaisData = Array.isArray(response.data) ? response.data : [];
      setAnimais(animaisData);
    } catch (error) {
      console.error("Erro ao buscar animais para o formulário:", error);
      setAnimais([]); // Garante que animais seja sempre um array
    }
  };

  const handleCadastrarVacina = async (vacinaData) => {
    try {
      await api.post('/vacinas', vacinaData); // CORRIGIDO: api.post
      fetchVacinas();
    } catch (error) {
      console.error("Erro ao cadastrar vacina:", error);
    }
  };

  const handleExcluirVacina = async (vacinaId) => {
    try {
      console.log('Excluindo vacina com ID:', vacinaId);
      await api.delete(`/vacinas/${vacinaId}`);
      
      // Atualizar a lista após exclusão
      await fetchVacinas();
      
      alert("Vacina excluída com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir vacina:", error);
      alert("Erro ao excluir vacina. Por favor, tente novamente.");
    }
  };

  return (
    <div className="page-container vacinas-container">
      <div className="page-header" style={{ justifyContent: 'space-between' }}>
        <BackButton />
        <h1>Controle de Vacinas</h1>
        <div className="animais-actions">
          <button className="btn-primary" onClick={() => setShowForm(v => !v)}>
            {showForm ? 'Esconder formulário' : 'Cadastrar Vacina'}
          </button>
        </div>
      </div>
      <div className="toolbar" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
        <input className="input" placeholder="Buscar por vacina ou pet" value={q} onChange={e => setQ(e.target.value)} style={{ maxWidth: 280 }} />
        <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>
      
      {loading ? (
        <p>Carregando vacinas...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <div className="vacinas-content">
          {showForm && (
            <aside className="form-panel">
              <div className="form-card">
                <h2>Nova Vacina</h2>
                <VacinaForm onSubmit={handleCadastrarVacina} animais={animais} />
              </div>
            </aside>
          )}
          <div className="list-card">
            <div className="toolbar" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
              <input className="input" placeholder="Buscar por vacina ou pet... 🔍" value={q} onChange={e => setQ(e.target.value)} style={{ maxWidth: 280 }} />
              <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div className="list-header">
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
                return <span className="count-badge">{cnt}</span>;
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