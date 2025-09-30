import React from 'react';
import styled from 'styled-components';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorContainer>
          <ErrorCard>
            <h1>¡Oops! Algo salió mal</h1>
            <p>Se ha producido un error inesperado. Por favor, recarga la página.</p>
            <button onClick={this.handleReload}>Recargar Página</button>
          </ErrorCard>
        </ErrorContainer>
      );
    }

    return this.props.children;
  }
}

export const useErrorHandler = () => {
  const [error, setError] = React.useState(null);
  
  const resetError = React.useCallback(() => setError(null), []);
  const captureError = React.useCallback((error) => {
    console.error('Error captured:', error);
    setError(error);
  }, []);
  
  return { error, resetError, captureError };
};

const ErrorContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const ErrorCard = styled.div`
  background: white;
  border-radius: 15px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  padding: 40px;
  text-align: center;
  max-width: 500px;
  
  button {
    margin-top: 20px;
    padding: 12px 24px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
  }
`;

export default ErrorBoundary;