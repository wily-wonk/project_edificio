import React, { useState, useEffect } from 'react';
import styled from "styled-components";
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { LoadingSpinner } from '../components/ui/LoadingSpinner.jsx';
import { FaLock, FaBuilding, FaArrowLeft } from 'react-icons/fa';

export function ResetPassword() {
    const [searchParams] = useSearchParams();
    const [email, setEmail] = useState('');
    const [token, setToken] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const { isAuthenticated } = useAuthContext();
    const { showToast } = useAppContext();
    const navigate = useNavigate();
    
    // Get email and token from URL parameters
    useEffect(() => {
        const emailParam = searchParams.get('email');
        const tokenParam = searchParams.get('token');
        
        if (emailParam) setEmail(emailParam);
        if (tokenParam) setToken(tokenParam);
    }, [searchParams]);
    
    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validation
        if (!email.trim() || !token.trim()) {
            showToast('Enlace de restablecimiento inválido', 'error');
            return;
        }
        
        if (!password.trim() || password.length < 8) {
            showToast('La contraseña debe tener al menos 8 caracteres', 'warning');
            return;
        }
        
        if (password !== confirmPassword) {
            showToast('Las contraseñas no coinciden', 'warning');
            return;
        }
        
        setIsLoading(true);
        
        try {
            // Call the reset password endpoint
            const response = await fetch('/api/reset-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email.trim(),
                    token: token.trim(),
                    password: password.trim(),
                    password_confirmation: confirmPassword.trim()
                })
            });
            
            const result = await response.json();
            
            if (result.success) {
                setIsSubmitted(true);
                showToast('Contraseña restablecida exitosamente', 'success');
            } else {
                showToast(result.message || 'Error al restablecer la contraseña', 'error');
            }
        } catch (error) {
            console.error('Reset password error:', error);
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
                    <Title>Restablecer Contraseña</Title>
                    <Subtitle>Crea una nueva contraseña segura</Subtitle>
                </Header>
                
                {isSubmitted ? (
                    <SuccessMessage>
                        <h3>¡Contraseña restablecida!</h3>
                        <p>Tu contraseña ha sido actualizada exitosamente.</p>
                        <BackButton type="button" onClick={handleBackToLogin}>
                            Iniciar sesión
                        </BackButton>
                    </SuccessMessage>
                ) : (
                    <Form onSubmit={handleSubmit}>
                        <InfoBox>
                            <p>Ingresa tu nueva contraseña a continuación.</p>
                        </InfoBox>
                        
                        <InputGroup>
                            <InputWrapper>
                                <FaLock className="input-icon" />
                                <Input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Nueva contraseña"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isLoading}
                                    required
                                    minLength="8"
                                />
                                <PasswordToggle
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    disabled={isLoading}
                                >
                                    {showPassword ? <FaLock /> : <FaLock />}
                                </PasswordToggle>
                            </InputWrapper>
                            <PasswordHint>
                                La contraseña debe tener al menos 8 caracteres
                            </PasswordHint>
                        </InputGroup>
                        
                        <InputGroup>
                            <InputWrapper>
                                <FaLock className="input-icon" />
                                <Input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="Confirmar nueva contraseña"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    disabled={isLoading}
                                    required
                                />
                                <PasswordToggle
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    disabled={isLoading}
                                >
                                    {showConfirmPassword ? <FaLock /> : <FaLock />}
                                </PasswordToggle>
                            </InputWrapper>
                        </InputGroup>
                        
                        <SubmitButton
                            type="submit"
                            disabled={isLoading || !password.trim() || !confirmPassword.trim() || password.length < 8}
                        >
                            {isLoading ? (
                                <LoadingSpinner size="small" showText={false} />
                            ) : (
                                'Restablecer contraseña'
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

const PasswordToggle = styled.button`
    position: absolute;
    right: 15px;
    background: none;
    border: none;
    color: #999;
    cursor: pointer;
    font-size: 1.1rem;
    padding: 5px;
    
    &:hover {
        color: #667eea;
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

const PasswordHint = styled.div`
    font-size: 0.8rem;
    color: #666;
    margin-top: 5px;
    padding-left: 50px;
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

const BackButton = styled.button`
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 20px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 20px;
    
    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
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

export default ResetPassword;