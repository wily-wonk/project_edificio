import { useState, useEffect } from 'react';
import { FormUI } from '../../ui/FormUI.jsx';
import { apiService } from '../../../api/api.js';

const { 
  Form, FormSection, FormRow, FormLabel, 
  FormInput, FormSelect, FormTextArea, 
  FormActions, FormButton 
} = FormUI;

export default function EstadoCuentaForm({ initialData = null, onCancel, onSubmit }) {
  const isEditing = !!initialData;
  
  const [formData, setFormData] = useState({
    id_residente: '',
    id_departamento: '',
    periodo: '',
    saldo_anterior: '',
    cargos_mes: '',
    pagos_mes: '',
    saldo_actual: '',
    observaciones: ''
  });
  
  const [residentes, setResidentes] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Load residentes and departamentos for dropdowns
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Load residentes
        const residentesRes = await apiService.get('/residentes', {
          params: { include: 'persona,departamento', per_page: 1000 }
        });
        const residentesData = residentesRes.data?.data || residentesRes.data || [];
        setResidentes(residentesData);
        
        // Load departamentos
        const deptosRes = await apiService.get('/departamentos', { per_page: 1000 });
        const deptosData = deptosRes.data?.data || deptosRes.data || [];
        setDepartamentos(deptosData);
        
        // If editing, populate form with initial data
        if (isEditing && initialData) {
          setFormData({
            id_residente: initialData.id_residente || '',
            id_departamento: initialData.id_departamento || '',
            periodo: initialData.periodo || '',
            saldo_anterior: initialData.saldo_anterior || '',
            cargos_mes: initialData.cargos_mes || '',
            pagos_mes: initialData.pagos_mes || '',
            saldo_actual: initialData.saldo_actual || '',
            observaciones: initialData.observaciones || ''
          });
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [isEditing, initialData]);
  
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
  
  // Get resident name for display
  const getResidenteName = (residente) => {
    if (!residente || !residente.persona) return 'N/A';
    const nombres = residente.persona.nombres || '';
    const apellidos = residente.persona.apellidos || '';
    return [nombres, apellidos].filter(Boolean).join(' ');
  };
  
  if (loading) {
    return <div>Cargando datos...</div>;
  }
  
  return (
    <Form onSubmit={handleSubmit}>
      <FormSection>
        <FormRow>
          <FormLabel>Residente *</FormLabel>
          <FormSelect
            name="id_residente"
            value={formData.id_residente}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione un residente</option>
            {residentes.map(residente => (
              <option key={residente.id_residente} value={residente.id_residente}>
                {getResidenteName(residente)} - Depto. {residente.departamento?.nro_piso}-{residente.departamento?.nro_depa}
              </option>
            ))}
          </FormSelect>
        </FormRow>
        
        <FormRow>
          <FormLabel>Departamento *</FormLabel>
          <FormSelect
            name="id_departamento"
            value={formData.id_departamento}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione un departamento</option>
            {departamentos.map(depto => (
              <option key={depto.id_departamento} value={depto.id_departamento}>
                {depto.nro_piso}-{depto.nro_depa} ({depto.estado})
              </option>
            ))}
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
          <FormLabel>Saldo Anterior (S/.) *</FormLabel>
          <FormInput
            type="number"
            step="0.01"
            name="saldo_anterior"
            value={formData.saldo_anterior}
            onChange={handleChange}
            required
          />
        </FormRow>
        
        <FormRow>
          <FormLabel>Cargos del Mes (S/.) *</FormLabel>
          <FormInput
            type="number"
            step="0.01"
            name="cargos_mes"
            value={formData.cargos_mes}
            onChange={handleChange}
            required
          />
        </FormRow>
        
        <FormRow>
          <FormLabel>Pagos Realizados (S/.) *</FormLabel>
          <FormInput
            type="number"
            step="0.01"
            name="pagos_mes"
            value={formData.pagos_mes}
            onChange={handleChange}
            required
          />
        </FormRow>
        
        <FormRow>
          <FormLabel>Saldo Actual (S/.) *</FormLabel>
          <FormInput
            type="number"
            step="0.01"
            name="saldo_actual"
            value={formData.saldo_actual}
            onChange={handleChange}
            required
          />
        </FormRow>
        
        <FormRow>
          <FormLabel>Observaciones</FormLabel>
          <FormTextArea
            name="observaciones"
            value={formData.observaciones}
            onChange={handleChange}
            rows="3"
          />
        </FormRow>
        
        <FormActions>
          <FormButton type="button" variant="secondary" onClick={onCancel}>
            Cancelar
          </FormButton>
          <FormButton type="submit">
            {isEditing ? 'Actualizar Estado' : 'Generar Estado'}
          </FormButton>
        </FormActions>
      </FormSection>
    </Form>
  );
}