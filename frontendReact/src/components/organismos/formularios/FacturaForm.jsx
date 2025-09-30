import { useState, useEffect } from 'react';
import { FormSection, FormRow, FormLabel, FormInput, FormSelect, FormTextArea, FormButton, FormActions, SubmitButton, CancelButton } from '../../ui/FormUI.jsx';
import { apiService } from '../../../api/api.js';

export default function FacturaForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    id_residente: '',
    fecha_emision: '',
    monto_total: '',
    id_consumo: '',
    // Add other fields as needed
  });
  
  const [residentes, setResidentes] = useState([]);
  const [consumos, setConsumos] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load residentes and consumos for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Load residentes
        const residentesRes = await apiService.get('/residentes');
        setResidentes(residentesRes.data?.data || residentesRes.data || []);
        
        // Load consumos
        const consumosRes = await apiService.get('/consumos');
        setConsumos(consumosRes.data?.data || consumosRes.data || []);
        
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Populate form with initial data if editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        id_residente: initialData.id_residente || '',
        fecha_emision: initialData.fecha_emision || '',
        monto_total: initialData.monto_total || '',
        id_consumo: initialData.id_consumo || '',
      });
    }
  }, [initialData]);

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

  return (
    <form onSubmit={handleSubmit}>
      <FormSection>
        <FormRow>
          <FormLabel htmlFor="id_residente">Residente *</FormLabel>
          <FormSelect
            id="id_residente"
            name="id_residente"
            value={formData.id_residente}
            onChange={handleChange}
            required
            disabled={loading}
          >
            <option value="">Seleccione un residente</option>
            {residentes.map(residente => (
              <option key={residente.id_residente} value={residente.id_residente}>
                {residente.persona ? `${residente.persona.nombres} ${residente.persona.apellidos}` : `Residente ${residente.id_residente}`}
              </option>
            ))}
          </FormSelect>
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="fecha_emision">Fecha de Emisión *</FormLabel>
          <FormInput
            type="date"
            id="fecha_emision"
            name="fecha_emision"
            value={formData.fecha_emision}
            onChange={handleChange}
            required
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="monto_total">Monto Total *</FormLabel>
          <FormInput
            type="number"
            id="monto_total"
            name="monto_total"
            value={formData.monto_total}
            onChange={handleChange}
            required
            step="0.01"
            min="0"
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="id_consumo">Consumo *</FormLabel>
          <FormSelect
            id="id_consumo"
            name="id_consumo"
            value={formData.id_consumo}
            onChange={handleChange}
            required
            disabled={loading}
          >
            <option value="">Seleccione un consumo</option>
            {consumos.map(consumo => (
              <option key={consumo.id_consumo} value={consumo.id_consumo}>
                {consumo.descripcion || `Consumo ${consumo.id_consumo}`}
              </option>
            ))}
          </FormSelect>
        </FormRow>
      </FormSection>

      <FormActions>
        <CancelButton onClick={onCancel} />
        <SubmitButton disabled={loading}>
          {initialData ? 'Actualizar Factura' : 'Generar Factura'}
        </SubmitButton>
      </FormActions>
    </form>
  );
}