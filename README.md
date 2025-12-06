# 🐾 CuidaPet - Frontend

Aplicação frontend para gerenciamento de cuidados com animais de estimação. Desenvolvida em React, oferece funcionalidades para cadastro de animais, agendamento de tosas e vacinações, além de um sistema de e-commerce para produtos para pets.

## 🚀 Sobre o Projeto

CuidaPet é uma plataforma completa para proprietários de animais de estimação cuidarem melhor de seus pets. O sistema inclui:

- **Gerenciamento de Animais**: Cadastro e controle de dados dos seus animais de estimação
- **Tosas**: Agendamento e histórico de serviços de tosa
- **Vacinações**: Registro e acompanhamento de vacinas aplicadas
- **Loja Online**: Catálogo de produtos para pets com sistema de compras
- **Dashboard Administrativo**: Área restrita para gerenciamento do sistema
- **Autenticação**: Sistema seguro de login com JWT

## 🛠️ Tecnologias Utilizadas

- **React** 19.1.1 - Biblioteca principal
- **React Router DOM** 7.9.1 - Roteamento da aplicação
- **Axios** 1.12.2 - Cliente HTTP
- **JWT Decode** 4.0.0 - Autenticação
- **React Scripts** 5.0.1 - Scripts de build e desenvolvimento

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- Node.js (versão 14 ou superior)
- npm ou yarn

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/cuidapet-frontend.git
cd cuidapet-frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente (se necessário):
```bash
# Crie um arquivo .env na raiz do projeto com as configurações necessárias
```

## 🚀 Como Executar

### Desenvolvimento
```bash
npm start
```
A aplicação abrirá em [http://localhost:3000](http://localhost:3000) automaticamente.

### Build para Produção
```bash
npm run build
```
Cria uma versão otimizada para produção na pasta `build/`.

### Testes
```bash
npm test
```
Executa os testes em modo interativo.

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── AnimalForm.js
│   ├── AnimalList.js
│   ├── ProdutoForm.js
│   ├── ProdutoList.js
│   ├── TosaForm.js
│   ├── TosaList.js
│   ├── VacinaForm.js
│   └── VacinaList.js
├── pages/              # Páginas da aplicação
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── AdminPage.js
│   ├── AnimaisPage.js
│   ├── TosasPage.js
│   ├── VacinasPage.js
│   ├── LojaPage.js
│   └── AccessDenied.js
├── hooks/              # React Hooks customizados
│   └── useAuth.js
├── utils/              # Utilitários
│   ├── authUtils.js
│   └── priceFormatter.js
├── styles/             # Estilos globais
└── App.js              # Componente raiz
```

## 🔐 Autenticação

O projeto utiliza JWT (JSON Web Tokens) para autenticação. O token é armazenado e utilizado para requisições autenticadas via Axios.

### Endpoints Esperados

A aplicação espera uma API backend com os seguintes endpoints:
- `POST /auth/login` - Login do usuário
- `POST /auth/register` - Registro de novo usuário
- `GET /animais` - Listar animais
- `POST /animais` - Criar animal
- `GET /tosas` - Listar tosas
- `POST /tosas` - Criar tosa
- `GET /vacinas` - Listar vacinas
- `POST /vacinas` - Criar vacina
- `GET /produtos` - Listar produtos da loja

## 📝 Variáveis de Ambiente

Configure as seguintes variáveis no arquivo `.env`:

```
REACT_APP_API_URL=http://localhost:8080
```

## 👥 Contribuindo

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 📧 Contato

Para dúvidas ou sugestões sobre o projeto, entre em contato através do GitHub.

---

**Desenvolvido com ❤️ para os amantes de pets**
