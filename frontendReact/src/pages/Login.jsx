import React, { useState, useEffect } from 'react';
import styled from "styled-components";
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';
import { useAppContext } from '../context/AppContext.jsx';
import { LoadingSpinner } from '../components/ui/LoadingSpinner.jsx';
import { FaEye, FaEyeSlash, FaUser, FaLock, FaBuilding, FaUserTag } from 'react-icons/fa';

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('empleado'); // Default role
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    
    const { login, isAuthenticated, isLoading, error, clearError } = useAuthContext();
    const { showToast } = useAppContext();
    const location = useLocation();
    const navigate = useNavigate();
    
    // Redirect to intended page or dashboard if already authenticated
    const from = location.state?.from?.pathname || '/dashboard';
    
    useEffect(() => {
        // Clear any previous errors when component mounts
        clearError();
    }, [clearError]);
    
    useEffect(() => {
        // Show error as toast
        if (error) {
            showToast(error, 'error');
        }
    }, [error, showToast]);
    
    if (isAuthenticated) {
        return <Navigate to={from} replace />;
    }
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!email.trim() || !password.trim()) {
            showToast('Por favor ingresa email y contraseña', 'warning');
            return;
        }
        
        if (!role) {
            showToast('Por favor selecciona un rol', 'warning');
            return;
        }
        
        const result = await login({ 
            email: email.trim(), 
            password,
            role,
            remember: rememberMe 
        });
        
        if (result.success) {
            showToast('Inicio de sesión exitoso', 'success');
        }
    };
    
    const handleForgotPassword = () => {
        navigate('/forgot-password');
    };
    
    return (
        <Container>
            <LoginCard>
                <Header>
                    <Logo>
                        <FaBuilding />
                        <span>SisEdificioControl</span>
                    </Logo>
                    <Title>Iniciar Sesión</Title>
                    <Subtitle>Accede a tu panel de administración</Subtitle>
                </Header>
                
                <Form onSubmit={handleSubmit}>
                    <InputGroup>
                        <InputWrapper>
                            <FaUser className="input-icon" />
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
                    
                    <InputGroup>
                        <InputWrapper>
                            <FaLock className="input-icon" />
                            <Input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                                required
                            />
                            <PasswordToggle
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                disabled={isLoading}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </PasswordToggle>
                        </InputWrapper>
                    </InputGroup>
                    
                    <InputGroup>
                        <InputWrapper>
                            <FaUserTag className="input-icon" />
                            <Select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                disabled={isLoading}
                                required
                            >
                                <option value="">Selecciona tu rol</option>
                                <option value="empleado">Empleado</option>
                                <option value="residente">Residente</option>
                                <option value="administrador">Administrador</option>
                            </Select>
                        </InputWrapper>
                    </InputGroup>
                    
                    <FormOptions>
                        <CheckboxWrapper>
                            <Checkbox
                                type="checkbox"
                                id="remember"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                disabled={isLoading}
                            />
                            <label htmlFor="remember">Recordarme</label>
                        </CheckboxWrapper>
                        
                        <ForgotPassword
                            type="button"
                            onClick={handleForgotPassword}
                            disabled={isLoading}
                        >
                            ¿Olvidaste tu contraseña?
                        </ForgotPassword>
                    </FormOptions>
                    
                    <SubmitButton
                        type="submit"
                        disabled={isLoading || !email.trim() || !password.trim() || !role}
                    >
                        {isLoading ? (
                            <LoadingSpinner size="small" showText={false} />
                        ) : (
                            'Iniciar Sesión'
                        )}
                    </SubmitButton>
                </Form>
                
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
    margin-bottom: 40px;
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
    font-size: 2rem;
    font-weight: 600;
`;

const Subtitle = styled.p`
    margin: 0;
    color: #666;
    font-size: 1rem;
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

const Select = styled.select`
    width: 100%;
    padding: 15px 15px 15px 50px;
    border: 2px solid #e1e5e9;
    border-radius: 12px;
    font-size: 1rem;
    transition: all 0.3s ease;
    background: #f8f9fa;
    appearance: none;
    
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

const FormOptions = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: -10px 0;
`;

const CheckboxWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    
    label {
        color: #666;
        font-size: 0.9rem;
        cursor: pointer;
    }
`;

const Checkbox = styled.input`
    width: 16px;
    height: 16px;
    cursor: pointer;
`;

const ForgotPassword = styled.button`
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
    
    p {
        margin: 5px 0;
        color: #999;
        font-size: 0.85rem;
    }
`;

export default Login;