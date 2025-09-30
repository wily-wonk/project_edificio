import styled from 'styled-components';
import { FaTimes, FaExclamationCircle, FaCheckCircle, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';

const ToastWrapper = styled.div`
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
  max-width: 400px;
  width: 100%;
`;

const ToastCard = styled.div`
  display: flex;
  align-items: flex-start;
  padding: 1rem;
  margin-bottom: 0.5rem;
  background: ${({ theme }) => theme.bg || '#ffffff'};
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-left: 4px solid ${props => {
    switch (props.type) {
      case 'success': return '#10b981';
      case 'error': return '#ef4444';
      case 'warning': return '#f59e0b';
      case 'info':
      default: return '#3b82f6';
    }
  }};
  
  animation: slideIn 0.3s ease-out;
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;

const IconContainer = styled.div`
  margin-right: 0.75rem;
  flex-shrink: 0;
  
  svg {
    width: 20px;
    height: 20px;
    color: ${props => {
      switch (props.type) {
        case 'success': return '#10b981';
        case 'error': return '#ef4444';
        case 'warning': return '#f59e0b';
        case 'info':
        default: return '#3b82f6';
      }
    }};
  }
`;

const Content = styled.div`
  flex: 1;
`;

const Message = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.text || '#1f2937'};
  font-size: 0.875rem;
  line-height: 1.5;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  margin-left: 0.75rem;
  color: ${({ theme }) => theme.textSecondary || '#6b7280'};
  
  &:hover {
    color: ${({ theme }) => theme.text || '#1f2937'};
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const getIcon = (type) => {
  switch (type) {
    case 'success':
      return <FaCheckCircle />;
    case 'error':
      return <FaExclamationCircle />;
    case 'warning':
      return <FaExclamationTriangle />;
    case 'info':
    default:
      return <FaInfoCircle />;
  }
};

/**
 * Componente individual de toast
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente de toast
 */
export const Toast = ({ 
  id, 
  message, 
  type = 'info', 
  onClose 
}) => {
  return (
    <ToastCard type={type}>
      <IconContainer type={type}>
        {getIcon(type)}
      </IconContainer>
      
      <Content>
        <Message>{message}</Message>
      </Content>
      
      <CloseButton onClick={() => onClose && onClose(id)}>
        <FaTimes />
      </CloseButton>
    </ToastCard>
  );
};

/**
 * Contenedor de toasts
 * @param {Object} props - Props del componente
 * @returns {JSX.Element} Componente contenedor de toasts
 */
export const ToastContainer = ({ toasts = [], onRemove }) => {
  if (!toasts.length) return null;

  return (
    <ToastWrapper>
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={onRemove}
        />
      ))}
    </ToastWrapper>
  );
};

export default Toast;