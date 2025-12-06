// Teste simples para verificar a funcionalidade admin
import axios from 'axios';

const testeAdmin = async () => {
  try {
    console.log('=== Teste de Funcionalidade Admin ===');
    
    // 1. Registrar usuário normal
    console.log('1. Registrando usuário normal...');
    const registerResponse = await axios.post('http://localhost:8080/api/auth/register', {
      nome: 'Usuario Teste',
      email: 'teste@email.com',
      senha: '123456',
      telefone: '1234567890'
    });
    console.log('Registro:', registerResponse.data);
    
    // 2. Login
    console.log('2. Fazendo login...');
    const loginResponse = await axios.post('http://localhost:8080/api/auth/login', {
      email: 'teste@email.com',
      senha: '123456'
    });
    console.log('Login realizado, token recebido');
    const token = loginResponse.data.token;
    
    // 3. Listar usuários (deve falhar - não é admin)
    console.log('3. Tentando listar usuários (deve falhar)...');
    try {
      await axios.get('http://localhost:8080/api/auth/usuarios', {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('ERRO: Usuário normal conseguiu acessar área admin!');
    } catch (error) {
      console.log('✓ Correto: Usuário normal foi bloqueado (403)');
    }
    
    // 4. Tentar acessar produtos como admin
    console.log('4. Tentando acessar produtos (deve falhar)...');
    try {
      await axios.post('http://localhost:8080/api/produtos', {
        nome: 'Produto Teste',
        preco: 10.00,
        descricao: 'Teste'
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('ERRO: Usuário normal conseguiu criar produto!');
    } catch (error) {
      console.log('✓ Correto: Usuário normal foi bloqueado de criar produto (403)');
    }
    
  } catch (error) {
    console.error('Erro no teste:', error.response?.data || error.message);
  }
};

export default testeAdmin;