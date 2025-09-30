import React, { useState, useEffect } from 'react';
import styled from "styled-components";
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { LoadingSpinner } from '../components/ui/LoadingSpinner.jsx';
import { FaLock, FaBuilding, FaKey } from 'react-icons/fa';

export function TwoFactorAuth() {
    const [token, setToken] = useState('');
    const [userId, setUserId] = useState(null);
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const { login, isAuthenticated } = useAuthContext();
    const { showToast } = useAppContext();
    const navigate = useNavigate();
    
    // Check if we have 2FA data in localStorage
    useEffect(() => {
        const twoFactorData = localStorage.getItem('two_factor_data');
        if (twoFactorData) {
            try {
                const data = JSON.parse(twoFactorData);
                setUserId(data.user_id);
                setEmail(data.email);
            } catch (e) {
                console.error('Error parsing 2FA data:', e);
                navigate('/login');
            }
        } else {
            navigate('/login');
        }
    }, [navigate]);
    
    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!token.trim() || token.length !== 6) {
            showToast('Por favor ingresa un código de 6 dígitos', 'warning');
            return;
        }
        
        if (!userId) {
            showToast('Datos de autenticación inválidos', 'error');
            navigate('/login');
            return;
        }
        
        setIsLoading(true);
        
        try {
            // Call the 2FA verification endpoint
            const response = await fetch('/api/verify-2fa', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_id: userId,
                    token: token.trim()
                })
            });
            
            const result = await response.json();
            
            if (result.success) {
                // Store the token and user data
                localStorage.setItem('auth_token', result.data.access_token);
                localStorage.setItem('user_data', JSON.stringify(result.data.user));
                
                // Clear 2FA data
                localStorage.removeItem('two_factor_data');
                
                // Update auth context
                login(result.data);
                
                showToast('Autenticación de dos factores exitosa', 'success');
                navigate('/dashboard');
            } else {
                showToast(result.message || 'Código de verificación incorrecto', 'error');
            }
        } catch (error) {
            console.error('2FA verification error:', error);
            showToast('Error al verificar el código de autenticación', 'error');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleResendCode = async () => {
        // In a real implementation, you would resend the 2FA code
        showToast('Código reenviado (simulación)', 'info');
    };
    
    const handleBackToLogin = () => {
        localStorage.removeItem('two_factor_data');
        navigate('/login');
    };
    
    return (
        <Container>
            <LoginCard>
                <Header>
                    <Logo>
                        <FaBuilding />
                        <span>SisEdificioControl</span>
                    </Logo>
                    <Title>Autenticación de Dos Factores</Title>
                    <Subtitle>Ingresa el código de verificación</Subtitle>
                </Header>
                
                <InfoBox>
                    <p>Hemos enviado un código de verificación a tu email:</p>
                    <EmailDisplay>{email}</EmailDisplay>
                </InfoBox>
                
                <Form onSubmit={handleSubmit}>
                    <InputGroup>
                        <InputWrapper>
                            <FaKey className="input-icon" />
                            <Input
                                type="text"
                                placeholder="Código de 6 dígitos"
                                value={token}
                                onChange={(e) => setToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                disabled={isLoading}
                                maxLength="6"
                                autoFocus
                            />
                        </InputWrapper>
                    </InputGroup>
                    
                    <SubmitButton
                        type="submit"
                        disabled={isLoading || token.length !== 6}
                    >
                        {isLoading ? (
                            <LoadingSpinner size="small" showText={false} />
                        ) : (
                            'Verificar'
                        )}
                    </SubmitButton>
                </Form>
                
                <Footer>
                    <ResendButton type="button" onClick={handleResendCode} disabled={isLoading}>
                        Reenviar código
                    </ResendButton>
                    <BackButton type="button" onClick={handleBackToLogin}>
                        Volver al inicio de sesión
                    </BackButton>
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
    text-align: center;
    
    p {
        margin: 0 0 10px 0;
        color: #666;
        font-size: 0.95rem;
    }
`;

const EmailDisplay = styled.div`
    font-weight: 600;
    color: #333;
    font-size: 1.1rem;
    word-break: break-all;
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
    text-align: center;
    letter-spacing: 5px;
    font-size: 1.5rem;
    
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
        letter-spacing: normal;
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

const Footer = styled.div`
    text-align: center;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid #e1e5e9;
    display: flex;
    flex-direction: column;
    gap: 15px;
`;

const ResendButton = styled.button`
    background: none;
    border: none;
    color: #667eea;
    font-size: 0.9rem;
    cursor: pointer;
    text-decoration: none;
    
    &:hover {
        text-decoration: underline;
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

const BackButton = styled.button`
    background: #f8f9fa;
    border: 1px solid #e1e5e9;
    color: #666;
    border-radius: 8px;
    padding: 10px;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
        background: #e9ecef;
        border-color: #adb5bd;
    }
`;

export default TwoFactorAuth;