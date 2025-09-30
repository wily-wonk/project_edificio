import styled from 'styled-components';

export const FormSection = styled.div`
  margin-bottom: 1.5rem;
  padding: 1rem;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  background-color: #f8f9fa;
`;

export const FormRow = styled.div`
  margin-bottom: 1rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

export const FormLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
`;

export const FormInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  &:disabled {
    background-color: #f3f4f6;
    cursor: not-allowed;
  }
`;

export const FormSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
  background-color: white;
  transition: border-color 0.2s;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  &:disabled {
    background-color: #f3f4f6;
    cursor: not-allowed;
  }
`;

export const FormTextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  transition: border-color 0.2s;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

export const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #e1e5e9;
`;

export const FormButton = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  
  ${({ variant = 'primary' }) => {
    if (variant === 'secondary') {
      return `
        background-color: #6b7280;
        color: white;
        
        &:hover:not(:disabled) {
          background-color: #4b5563;
        }
      `;
    }
    
    return `
      background-color: #3b82f6;
      color: white;
      
      &:hover:not(:disabled) {
        background-color: #2563eb;
      }
    `;
  }}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

// Add missing exports for backward compatibility
export const Form = styled.form``;
export const FormGroup = FormRow;
export const FormTextarea = FormTextArea;
export const FormButtons = FormActions;

// SubmitButton and CancelButton components
export const SubmitButton = (props) => <FormButton {...props} />;
export const CancelButton = (props) => <FormButton variant="secondary" {...props} />;

// Create a named export object for easier importing
export const FormUI = {
  FormSection,
  FormRow,
  FormLabel,
  FormInput,
  FormSelect,
  FormTextArea,
  FormActions,
  FormButton,
  Form,
  FormGroup,
  FormTextarea,
  FormButtons,
  SubmitButton,
  CancelButton
};

// Keep the default export for backward compatibility
export default FormUI;