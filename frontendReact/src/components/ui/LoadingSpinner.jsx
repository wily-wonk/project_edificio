import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${props => props.size === 'small' ? '1rem' : props.size === 'large' ? '3rem' : '2rem'};
`;

const Spinner = styled.div`
  border: 3px solid ${({ theme }) => theme.bgSecondary || '#f3f3f3'};
  border-top: 3px solid ${({ theme }) => theme.primary || '#3498db'};
  border-radius: 50%;
  width: ${props => props.size === 'small' ? '20px' : props.size === 'large' ? '60px' : '40px'};
  height: ${props => props.size === 'small' ? '20px' : props.size === 'large' ? '60px' : '40px'};
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled.p`
  margin-left: 1rem;
  color: ${({ theme }) => theme.textSecondary || '#666'};
  font-size: ${props => props.size === 'small' ? '0.875rem' : '1rem'};
`;

/**
 * Componente de spinner de carga
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente de loading
 */
export const LoadingSpinner = ({ 
  size = 'medium', 
  text = 'Cargando...', 
  showText = true 
}) => {
  return (
    <SpinnerContainer size={size}>
      <Spinner size={size} />
      {showText && <LoadingText size={size}>{text}</LoadingText>}
    </SpinnerContainer>
  );
};

export default LoadingSpinner;