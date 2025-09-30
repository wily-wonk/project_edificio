import React, { useState, useEffect } from 'react';
import styled from "styled-components";
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { LoadingSpinner } from '../components/ui/LoadingSpinner.jsx';
import { FaEnvelope, FaBuilding, FaArrowLeft } from 'react-icons/fa';

export function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const { isAuthenticated } = useAuthContext();
    const { showToast } = useAppContext();
    const navigate = useNavigate();
    
    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!email.trim()) {
            showToast('Por favor ingresa tu correo electrónico', 'warning');
            return;
        }
        
        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Por favor ingresa un correo electrónico válido', 'warning');
            return;
        }
        
        setIsLoading(true);
        
        try {
            // Call the forgot password endpoint
            const response = await fetch('/api/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email.trim() })
            });
            
            const result = await response.json();
            
            if (result.success) {
                setIsSubmitted(true);
                showToast('Instrucciones enviadas a tu correo electrónico', 'success');
            } else {
                showToast(result.message || 'Error al procesar la solicitud', 'error');
            }
        } catch (error) {
            console.error('Forgot password error:', error);
            showToast('Error de conexión. Por favor intenta nuevamente.', 'error');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleBackToLogin = () => {
        navigate('/login');
    };
    
    // If already authenticated, redirect to dashboard
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }
    
    return (
        <Container>
            <LoginCard>
                <Header>
                    <Logo>
                        <FaBuilding />
                        <span>SisEdificioControl</span>
                    </Logo>
                    <Title>¿Olvidaste tu contraseña?</Title>
                    <Subtitle>Te ayudaremos a recuperar tu acceso</Subtitle>
                </Header>
                
                {isSubmitted ? (
                    <SuccessMessage>
                        <h3>¡Instrucciones enviadas!</h3>
                        <p>Hemos enviado un enlace para restablecer tu contraseña a:</p>
                        <EmailDisplay>{email}</EmailDisplay>
                        <p>Por favor revisa tu bandeja de entrada y sigue las instrucciones.</p>
                        <BackButton type="button" onClick={handleBackToLogin}>
                            Volver al inicio de sesión
                        </BackButton>
                    </SuccessMessage>
                ) : (
                    <Form onSubmit={handleSubmit}>
                        <InfoBox>
                            <p>Ingresa tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña.</p>
                        </InfoBox>
                        
                        <InputGroup>
                            <InputWrapper>
                                <FaEnvelope className="input-icon" />
                                <Input
                                    type="email"
                                    placeholder="Correo electrónico"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={isLoading}
                                    required
                                />
                            </InputWrapper>
                        </InputGroup>
                        
                        <SubmitButton
                            type="submit"
                            disabled={isLoading || !email.trim()}
                        >
                            {isLoading ? (
                                <LoadingSpinner size="small" showText={false} />
                            ) : (
                                'Enviar instrucciones'
                            )}
                        </SubmitButton>
                        
                        <BackLink type="button" onClick={handleBackToLogin}>
                            <FaArrowLeft /> Volver al inicio de sesión
                        </BackLink>
                    </Form>
                )}
                
                <Footer>
                    <p>Sistema de Gestión de Condominios</p>
                    <p>Versión 1.0.0</p>
                </Footer>
            </LoginCard>
        </Container>
    );
}

const Container = styled.div`
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 20px;
`;

const LoginCard = styled.div`
    background: white;
    border-radius: 20px;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
    padding: 40px;
    width: 100%;
    max-width: 450px;
    position: relative;
    
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #667eea, #764ba2);
        border-radius: 20px 20px 0 0;
    }
`;

const Header = styled.div`
    text-align: center;
    margin-bottom: 30px;
`;

const Logo = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-bottom: 20px;
    
    svg {
        font-size: 2.5rem;
        color: #667eea;
    }
    
    span {
        font-size: 1.8rem;
        font-weight: bold;
        color: #333;
    }
`;

const Title = styled.h1`
    margin: 0 0 10px 0;
    color: #333;
    font-size: 1.8rem;
    font-weight: 600;
`;

const Subtitle = styled.p`
    margin: 0;
    color: #666;
    font-size: 1rem;
`;

const InfoBox = styled.div`
    background: #f8f9fa;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 25px;
    
    p {
        margin: 0;
        color: #666;
        font-size: 0.95rem;
        line-height: 1.5;
    }
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 25px;
`;

const InputGroup = styled.div`
    position: relative;
`;

const InputWrapper = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    
    .input-icon {
        position: absolute;
        left: 15px;
        color: #999;
        font-size: 1.1rem;
        z-index: 1;
    }
`;

const Input = styled.input`
    width: 100%;
    padding: 15px 15px 15px 50px;
    border: 2px solid #e1e5e9;
    border-radius: 12px;
    font-size: 1rem;
    transition: all 0.3s ease;
    background: #f8f9fa;
    
    &:focus {
        outline: none;
        border-color: #667eea;
        background: white;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    
    &::placeholder {
        color: #999;
    }
`;

const SubmitButton = styled.button`
    padding: 15px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 50px;
    
    &:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
    }
`;

const BackLink = styled.button`
    background: none;
    border: none;
    color: #667eea;
    font-size: 0.9rem;
    cursor: pointer;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    
    &:hover {
        text-decoration: underline;
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    
    svg {
        font-size: 0.8rem;
    }
`;

const SuccessMessage = styled.div`
    text-align: center;
    padding: 20px 0;
    
    h3 {
        color: #28a745;
        margin-bottom: 15px;
        font-size: 1.5rem;
    }
    
    p {
        color: #666;
        margin: 10px 0;
        font-size: 0.95rem;
        line-height: 1.5;
    }
`;

const EmailDisplay = styled.div`
    font-weight: 600;
    color: #333;
    font-size: 1.1rem;
    margin: 15px 0;
    word-break: break-all;
`;

const BackButton = styled.button`
    background: #f8f9fa;
    border: 1px solid #e1e5e9;
    color: #666;
    border-radius: 8px;
    padding: 12px 20px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 20px;
    
    &:hover {
        background: #e9ecef;
        border-color: #adb5bd;
    }
`;

const Footer = styled.div`
    text-align: center;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid #e1e5e9;
    
    p {
        margin: 5px 0;
        color: #999;
        font-size: 0.85rem;
    }
`;

export default ForgotPassword;