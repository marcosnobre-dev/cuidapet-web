import React from 'react';

const AnimalList = ({ animais, onExcluir }) => {
  const listaAnimais = Array.isArray(animais) ? animais : [];
  
  console.log('AnimalList - Recebeu animais:', listaAnimais);
  console.log('AnimalList - Quantidade:', listaAnimais.length);

  if (listaAnimais.length === 0) {
    return null;
  }

  const formatIdade = (idade) => {
    if (!idade || Number.isNaN(Number(idade))) return null;
    const n = Number(idade);
    return n === 1 ? '1 ano' : `${n} anos`;
  };

  const handleExcluir = async (animalId, nomeAnimal) => {
    if (window.confirm(`Tem certeza que deseja excluir o animal "${nomeAnimal}"?`)) {
      if (onExcluir) {
        await onExcluir(animalId);
      }
    }
  };

  return (
    <div className="animais-grid">
      {listaAnimais.map((animal, index) => {
        const initial = ((animal?.nome || animal?.especie || '?') + '')
          .trim()
          .charAt(0)
          .toUpperCase();
        const idadeStr = formatIdade(animal?.idade);
        
        // Usar ID se disponível, senão usar index + nome para garantir unicidade
        const uniqueKey = animal.id || `animal-${index}-${animal.nome}-${Date.now()}`;
        
        return (
          <div key={uniqueKey}
               className="animal-card">
            <div className="avatar" aria-hidden>
              {initial || '🐾'}
            </div>
            <div className="animal-info">
              <p className="animal-name">{animal.nome}</p>
              <div className="animal-meta">
                {animal.especie && <span className="badge">{animal.especie}</span>}
                {animal.raca && <span className="badge">Raça: {animal.raca}</span>}
                {idadeStr && <span className="badge">{idadeStr}</span>}
              </div>
            </div>
            {animal.id && (
              <button 
                className="delete-btn"
                onClick={() => handleExcluir(animal.id, animal.nome)}
                title="Excluir animal"
              >
                ✕
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AnimalList;