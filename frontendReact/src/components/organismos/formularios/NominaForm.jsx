import { useState, useEffect } from 'react';
import { FormSection, FormRow, FormLabel, FormInput, FormSelect, FormTextArea, FormButton, FormActions, SubmitButton, CancelButton } from '../../ui/FormUI.jsx';
import { apiService } from '../../../api/api.js';

export default function NominaForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    id_empleado: '',
    salario_base: '',
    bono: '',
    descuento: '',
    total: '',
    fecha_pago: '',
    // Add other fields as needed
  });
  
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load empleados for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Load empleados
        const empleadosRes = await apiService.get('/empleados');
        setEmpleados(empleadosRes.data?.data || empleadosRes.data || []);
        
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
        id_empleado: initialData.id_empleado || '',
        salario_base: initialData.sueldo_base || initialData.salario_base || '',
        bono: initialData.bonificaciones || initialData.bono || '',
        descuento: initialData.descuentos || initialData.descuento || '',
        total: initialData.total_neto || initialData.total || '',
        fecha_pago: initialData.fecha_pago || '',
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
    // Calculate total if not provided
    const formDataToSend = { ...formData };
    if (!formDataToSend.total) {
      const salarioBase = parseFloat(formDataToSend.salario_base) || 0;
      const bono = parseFloat(formDataToSend.bono) || 0;
      const descuento = parseFloat(formDataToSend.descuento) || 0;
      formDataToSend.total = salarioBase + bono - descuento;
    }
    await onSubmit(formDataToSend);
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormSection>
        <FormRow>
          <FormLabel htmlFor="id_empleado">Empleado *</FormLabel>
          <FormSelect
            id="id_empleado"
            name="id_empleado"
            value={formData.id_empleado}
            onChange={handleChange}
            required
            disabled={loading}
          >
            <option value="">Seleccione un empleado</option>
            {empleados.map(empleado => (
              <option key={empleado.id_empleado} value={empleado.id_empleado}>
                {empleado.persona ? `${empleado.persona.nombres} ${empleado.persona.apellidos}` : `Empleado ${empleado.id_empleado}`}
              </option>
            ))}
          </FormSelect>
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="salario_base">Salario Base *</FormLabel>
          <FormInput
            type="number"
            id="salario_base"
            name="salario_base"
            value={formData.salario_base}
            onChange={handleChange}
            required
            step="0.01"
            min="0"
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="bono">Bono</FormLabel>
          <FormInput
            type="number"
            id="bono"
            name="bono"
            value={formData.bono}
            onChange={handleChange}
            step="0.01"
            min="0"
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="descuento">Descuento</FormLabel>
          <FormInput
            type="number"
            id="descuento"
            name="descuento"
            value={formData.descuento}
            onChange={handleChange}
            step="0.01"
            min="0"
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="total">Total Neto</FormLabel>
          <FormInput
            type="number"
            id="total"
            name="total"
            value={formData.total}
            onChange={handleChange}
            step="0.01"
            min="0"
          />
        </FormRow>

        <FormRow>
          <FormLabel htmlFor="fecha_pago">Fecha de Pago *</FormLabel>
          <FormInput
            type="date"
            id="fecha_pago"
            name="fecha_pago"
            value={formData.fecha_pago}
            onChange={handleChange}
            required
          />
        </FormRow>
      </FormSection>

      <FormActions>
        <CancelButton onClick={onCancel}>Cancelar</CancelButton>
        <SubmitButton disabled={loading}>
          {initialData ? 'Actualizar Nómina' : 'Registrar Nómina'}
        </SubmitButton>
      </FormActions>
    </form>
  );
}