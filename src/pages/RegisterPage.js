import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './RegisterPage.css';

const RegisterPage = () => {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [telefone, setTelefone] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [erro, setErro] = useState('');
    const [errosValidacao, setErrosValidacao] = useState({});
    const navigate = useNavigate();
    
    const validarCampos = () => {
        const erros = {};
        
        // Validação do nome
        if (!nome) {
            erros.nome = 'Nome é obrigatório';
        } else if (nome.length < 3) {
            erros.nome = 'Nome deve ter no mínimo 3 caracteres';
        }
        
        // Validação do email
        if (!email) {
            erros.email = 'Email é obrigatório';
        } else if (email.length < 3) {
            erros.email = 'Email deve ter no mínimo 3 caracteres';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            erros.email = 'Email deve ter um formato válido';
        }
        
        // Validação da senha
        if (!senha) {
            erros.senha = 'Senha é obrigatória';
        } else if (senha.length < 3) {
            erros.senha = 'Senha deve ter no mínimo 3 caracteres';
        } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/.test(senha)) {
            erros.senha = 'Senha deve conter pelo menos uma letra minúscula, uma maiúscula e um número';
        }
        
        // Validação da confirmação de senha
        if (senha !== confirmarSenha) {
            erros.confirmarSenha = 'As senhas não coincidem';
        }
        
        return erros;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setMensagem('');
        setErro('');
        setErrosValidacao({});
        
        // Validação do lado do cliente
        const errosValidacao = validarCampos();
        if (Object.keys(errosValidacao).length > 0) {
            setErrosValidacao(errosValidacao);
            return;
        }

        try {
            // Usa axios padrão para POST no endpoint de registro
            await axios.post('http://localhost:8080/api/auth/register', { 
                nome,
                email, 
                senha,
                telefone
            });

            setMensagem("Cadastro realizado com sucesso! Redirecionando para o login...");
            
            // Redireciona para a tela de login após 2 segundos
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            // Trata erros de validação do backend
            if (err.response?.data?.errors) {
                setErrosValidacao(err.response.data.errors);
            } else {
                setErro(err.response?.data || "Erro ao tentar registrar. Tente novamente.");
            }
            console.error("Erro de registro:", err);
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h2>Novo Cadastro de Tutor</h2>
                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <input 
                            type="text" 
                            placeholder="Nome completo" 
                            value={nome} 
                            onChange={e => setNome(e.target.value)}
                            className={errosValidacao.nome ? 'error' : ''}
                            required 
                        />
                        {errosValidacao.nome && <div className="field-error">{errosValidacao.nome}</div>}
                    </div>
                    
                    <div className="form-group">
                        <input 
                            type="email" 
                            placeholder="E-mail" 
                            value={email} 
                            onChange={e => setEmail(e.target.value)}
                            className={errosValidacao.email ? 'error' : ''}
                            required 
                        />
                        {errosValidacao.email && <div className="field-error">{errosValidacao.email}</div>}
                    </div>
                    
                    <div className="form-group">
                        <input 
                            type="text" 
                            placeholder="Telefone (opcional)" 
                            value={telefone} 
                            onChange={e => setTelefone(e.target.value)}
                        />
                    </div>
                    
                    <div className="form-group">
                        <input 
                            type="password" 
                            placeholder="Senha" 
                            value={senha} 
                            onChange={e => setSenha(e.target.value)}
                            className={errosValidacao.senha ? 'error' : ''}
                            required 
                        />
                        {errosValidacao.senha && <div className="field-error">{errosValidacao.senha}</div>}
                    </div>
                    
                    <div className="form-group">
                        <input 
                            type="password" 
                            placeholder="Confirmar Senha" 
                            value={confirmarSenha} 
                            onChange={e => setConfirmarSenha(e.target.value)}
                            className={errosValidacao.confirmarSenha ? 'error' : ''}
                            required 
                        />
                        {errosValidacao.confirmarSenha && <div className="field-error">{errosValidacao.confirmarSenha}</div>}
                    </div>
                    
                    {erro && <p className="error-message">{erro}</p>}
                    {mensagem && <p className="success-message">{mensagem}</p>}

                    <button type="submit">Cadastrar</button>
                </form>
                
                <div className="back-to-login">
                    <Link to="/login">Voltar para o Login</Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;