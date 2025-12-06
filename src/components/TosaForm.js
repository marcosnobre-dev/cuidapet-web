import React, { useState } from 'react';

const TosaForm = ({ onSubmit, animais }) => {
  const [dataTosa, setDataTosa] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [animalId, setAnimalId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dataTosa && animalId) {
      onSubmit({
        dataTosa,
        descricao,
        preco,
        animal: { id: animalId }
      });
      setDataTosa('');
      setDescricao('');
      setPreco('');
      setAnimalId('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: '16px', marginBottom: '16px' }}>
      <h2 style={{ color: 'var(--color-primary)', marginTop: 0 }}>Cadastrar Nova Tosa</h2>
      <input className="input" type="date" value={dataTosa} onChange={e => setDataTosa(e.target.value)} required />
      <input className="input" type="text" placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} />
      <input className="input" type="number" step="0.01" placeholder="Preço" value={preco} onChange={e => setPreco(e.target.value)} />
      <select className="input" value={animalId} onChange={e => setAnimalId(e.target.value)} required>
        <option value="">Selecione um animal</option>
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

export default TosaForm;