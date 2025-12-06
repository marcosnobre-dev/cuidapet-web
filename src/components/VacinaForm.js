import React, { useState } from 'react';

const VacinaForm = ({ onSubmit, animais }) => {
  const [nome, setNome] = useState('');
  const [dataAplicacao, setDataAplicacao] = useState('');
  const [animalId, setAnimalId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nome && dataAplicacao && animalId) {
      onSubmit({
        nome,
        dataAplicacao,
        // ESSENCIAL: O back-end espera um objeto Animal com o ID
        animal: { id: animalId } 
      });
      setNome('');
      setDataAplicacao('');
      setAnimalId('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: '16px', marginBottom: '16px' }}>
      <h2 style={{ color: 'var(--color-primary)', marginTop: 0 }}>Cadastrar Nova Vacina</h2>
      <input className="input" type="text" placeholder="Nome da Vacina" value={nome} onChange={e => setNome(e.target.value)} required />
      <input className="input" type="date" value={dataAplicacao} onChange={e => setDataAplicacao(e.target.value)} required />
      <select className="input" value={animalId} onChange={e => setAnimalId(e.target.value)} required>
        <option value="">Selecione um animal</option>
        {/* Lista os animais buscados na VacinasPage */}
        {animais.map(animal => (
          <option key={animal.id} value={animal.id}>
            {animal.nome}
          </option>
        ))}
      </select>
      <button type="submit" className="btn-primary">Cadastrar</button>
    </form>
  );
};

export default VacinaForm;