import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [userName] = useState('Tutor'); // Nome fixo por enquanto

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const services = [
    {
      title: 'Meus Animais',
      description: 'Cadastre e gerencie seus pets',
      path: '/animais',
      icon: '🐾'
    },
    {
      title: 'Vacinas',
      description: 'Controle as vacinas de seus pets',
      path: '/vacinas',
      icon: '💉'
    },
    {
      title: 'Tosas',
      description: 'Agende tosas para seus pets',
      path: '/tosas',
      icon: '✂️'
    },
    {
      title: 'Loja',
      description: 'Produtos para seus pets',
      path: '/loja',
      icon: '🛍️'
    }
  ];

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="welcome-section">
          <h1 className="greeting-title">
            <span className="brand-logo">🐶</span> {getGreeting()}, {userName}!
          </h1>
          <p className="greeting-subtitle">Bem-vindo ao CuidaPet, o melhor lugar para cuidar dos seus pets 🐾</p>
        </div>
        <p className="services-intro">Escolha um dos serviços abaixo</p>
      </header>

      <div className="services-grid">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="service-card"
            onClick={() => navigate(service.path)}
          >
            <div className="service-icon">{service.icon}</div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;