import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import api from '../axiosConfig'; // CORRIGIDO: Usando 'api'
import TosaForm from '../components/TosaForm';
import TosaList from '../components/TosaList';
import './TosasPage.css';

const TosasPage = () => {
  const [tosas, setTosas] = useState([]);
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(true);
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
      // Garante que response.data seja sempre um array
      const tosasData = Array.isArray(response.data) ? response.data : [];
      setTosas(tosasData);
      setError(null);
    } catch (error) {
      console.error("Erro ao buscar tosas:", error);
      setError("Erro ao carregar tosas. Por favor, tente novamente.");
      setTosas([]); // Garante que tosas seja sempre um array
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

  const handleCadastrarTosa = async (tosaData) => {
    try {
      await api.post('/tosas', tosaData); // CORRIGIDO: api.post
      fetchTosas();
    } catch (error) {
      console.error("Erro ao cadastrar tosa:", error);
    }
  };

  const handleExcluirTosa = async (tosaId) => {
    try {
      console.log('Excluindo tosa com ID:', tosaId);
      await api.delete(`/tosas/${tosaId}`);
      
      // Atualizar a lista após exclusão
      await fetchTosas();
      
      alert("Tosa excluída com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir tosa:", error);
      alert("Erro ao excluir tosa. Por favor, tente novamente.");
    }
  };

  return (
    <div className="page-container tosas-container">
      <div className="page-header" style={{ justifyContent: 'space-between' }}>
        <BackButton />
        <h1>Controle de Tosas</h1>
        <div className="animais-actions">
          <button className="btn-primary" onClick={() => setShowForm(v => !v)}>
            {showForm ? 'Esconder formulário' : 'Cadastrar Tosa'}
          </button>
        </div>
      </div>
      <div className="toolbar" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
        <input className="input" placeholder="Buscar por pet ou descrição" value={q} onChange={e => setQ(e.target.value)} style={{ maxWidth: 280 }} />
        <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>
      
      {loading ? (
        <p>Carregando tosas...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <div className="tosas-content">
          {showForm && (
            <aside className="form-panel">
              <div className="form-card">
                <h2>Nova Tosa</h2>
                <TosaForm onSubmit={handleCadastrarTosa} animais={animais} />
              </div>
            </aside>
          )}
          <div className="list-card">
            <div className="toolbar" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
              <input className="input" placeholder="Buscar por pet ou descrição... 🔍" value={q} onChange={e => setQ(e.target.value)} style={{ maxWidth: 280 }} />
              <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div className="list-header">
              <h2>Registros de Tosa</h2>
              {(() => {
                const cnt = (Array.isArray(tosas) ? tosas : []).filter(t => {
                  const matchQ = q
                    ? (t?.animal?.nome || '').toLowerCase().includes(q.toLowerCase()) ||
                      (t?.descricao || '').toLowerCase().includes(q.toLowerCase())
                    : true;
                  const matchDate = date ? String(t?.dataTosa) === String(date) : true;
                  return matchQ && matchDate;
                }).length;
                return <span className="count-badge">{cnt}</span>;
              })()}
            </div>
            {(() => {
              const filtered = (Array.isArray(tosas) ? tosas : []).filter(t => {
                const matchQ = q
                  ? (t?.animal?.nome || '').toLowerCase().includes(q.toLowerCase()) ||
                    (t?.descricao || '').toLowerCase().includes(q.toLowerCase())
                  : true;
                const matchDate = date ? String(t?.dataTosa) === String(date) : true;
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