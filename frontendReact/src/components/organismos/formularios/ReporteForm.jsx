import { useState } from 'react';
import { FormUI } from '../../ui/FormUI.jsx';

const { 
  Form, FormSection, FormRow, FormLabel, 
  FormInput, FormSelect, FormTextArea, 
  FormActions, FormButton 
} = FormUI;

export default function ReporteForm({ initialData = null, onCancel, onSubmit }) {
  const isEditing = !!initialData;
  
  const [formData, setFormData] = useState({
    tipo: initialData?.tipo || 'ingresos',
    periodo: initialData?.periodo || '',
    descripcion: initialData?.descripcion || ''
  });
  
  const [loading, setLoading] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(formData);
  };
  
  if (loading) {
    return <div>Generando reporte...</div>;
  }
  
  return (
    <Form onSubmit={handleSubmit}>
      <FormSection>
        <FormRow>
          <FormLabel>Tipo de Reporte *</FormLabel>
          <FormSelect
            name="tipo"
            value={formData.tipo}
            onChange={handleChange}
            required
          >
            <option value="ingresos">Ingresos</option>
            <option value="cartera">Cartera</option>
            <option value="morosidad">Morosidad</option>
          </FormSelect>
        </FormRow>
        
        <FormRow>
          <FormLabel>Periodo *</FormLabel>
          <FormInput
            type="month"
            name="periodo"
            value={formData.periodo}
            onChange={handleChange}
            required
          />
        </FormRow>
        
        <FormRow>
          <FormLabel>Descripción</FormLabel>
          <FormTextArea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows="3"
            placeholder="Descripción opcional del reporte"
          />
        </FormRow>
        
        <FormActions>
          <FormButton type="button" variant="secondary" onClick={onCancel}>
            Cancelar
          </FormButton>
          <FormButton type="submit">
            {isEditing ? 'Actualizar Reporte' : 'Generar Reporte'}
          </FormButton>
        </FormActions>
      </FormSection>
    </Form>
  );
}