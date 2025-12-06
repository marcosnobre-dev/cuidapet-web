import React, { useState } from 'react';

const AnimalForm = ({ onSubmit, hideTitle = false }) => {
  // Cria estados para armazenar o valor de cada campo do formulário
  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState('');
  const [raca, setRaca] = useState('');
  const [idade, setIdade] = useState(''); // <-- LINHA CORRIGIDA

  const handleSubmit = (e) => {
    e.preventDefault(); // Impede o recarregamento da página
    if (nome && especie) {
      // Chama a função onSubmit (passada pela página) com os dados
      onSubmit({ 
        nome, 
        especie, 
        raca,
        idade: parseInt(idade) || 0 // Usamos '|| 0' para garantir que não seja NaN se o campo estiver vazio, mas o ideal é que seja REQUIRED
      });
      // Limpa os campos do formulário
      setNome('');
      setEspecie('');
      setRaca('');
      setIdade('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {!hideTitle && <h2>Cadastrar Novo Animal</h2>}
      <input type="text" placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} required />
      <input type="text" placeholder="Espécie" value={especie} onChange={e => setEspecie(e.target.value)} required />
      <input type="text" placeholder="Raça" value={raca} onChange={e => setRaca(e.target.value)} />
      {/* NOVO CAMPO: Adiciona idade */}
      <input type="number" placeholder="Idade" value={idade} onChange={e => setIdade(e.target.value)} />
      <button type="submit">Cadastrar</button>
    </form>
  );
};

export default AnimalForm;