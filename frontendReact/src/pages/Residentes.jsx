import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaUsers, FaUserPlus, FaTasks, FaSpinner, FaFileAlt, FaEdit, FaUserCheck, FaCheckSquare, FaBell, FaTimes, FaSearch, FaUser, FaTrash, FaEye } from 'react-icons/fa';


export function Residentes() {
  const [activeTab, setActiveTab] = useState('residentes');
  const [data, setData] = useState({ residentes: [], solicitudes: [], contratos: [] });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    correo: '',
    telefono: '',
    departamento: '',
    relacion_titular: 'Propietario'
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'residentes') {
        const data = await residentesAPI.getResidentes();
        setData((prev) => ({ ...prev, residentes: data }));
      } else if (activeTab === 'solicitudes') {
        const data = await residentesAPI.getSolicitudes();
        setData((prev) => ({ ...prev, solicitudes: data }));
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      // Set mock data for development
      if (activeTab === 'residentes') {
        setData((prev) => ({
          ...prev,
          residentes: [
            {
              id: 1,
              nombres: 'Carlos',
              apellidos: 'López Mendoza',
              correo: 'carlos.lopez@email.com',
              telefono: '+51 987654321',
              departamento: '101',
              relacion_titular: 'Propietario',
              fecha_inicio: '2023-01-15',
              estado: 'activo'
            },
            {
              id: 2,
              nombres: 'María',
              apellidos: 'González Rivera',
              correo: 'maria.gonzalez@email.com',
              telefono: '+51 987654322',
              departamento: '102',
              relacion_titular: 'Inquilino',
              fecha_inicio: '2023-03-01',
              estado: 'activo'
            },
            {
              id: 3,
              nombres: 'Ana',
              apellidos: 'López Mendoza',
              correo: 'ana.lopez@email.com',
              telefono: '+51 987654323',
              departamento: '101',
              relacion_titular: 'Familiar',
              fecha_inicio: '2023-01-15',
              estado: 'activo'
            }
          ]
        }));
      } else {
        setData((prev) => ({
          ...prev,
          solicitudes: [
            {
              id: 1,
              tipo: 'Mantenimiento',
              descripcion: 'Fuga en la tubería del baño principal',
              prioridad: 'alta',
              estado: 'pendiente',
              residente: 'Carlos López',
              departamento: '101',
              fecha: '2025-09-08'
            },
            {
              id: 2,
              tipo: 'Incidencia',
              descripcion: 'Ruido excesivo en horas de descanso',
              prioridad: 'media',
              estado: 'en_proceso',
              residente: 'María González',
              departamento: '102',
              fecha: '2025-09-07'
            },
            {
              id: 3,
              tipo: 'Servicios',
              descripcion: 'Solicitud de copia de llaves',
              prioridad: 'baja',
              estado: 'completado',
              residente: 'Ana López',
              departamento: '101',
              fecha: '2025-09-05'
            }
          ]
        }));
      }
    } finally {
      setLoading(false);
    }
  };

  // CRUD operations
  const handleCreateResidente = async (residenteData) => {
    try {
      setLoading(true);
      await residentesAPI.createResidente(residenteData);
      // Refresh data after creation
      await fetchData();
      setShowModal(false);
      setFormData({ nombres: '', apellidos: '', correo: '', telefono: '', departamento: '', relacion_titular: 'Propietario' });
      console.log('✅ Residente creado exitosamente');
    } catch (error) {
      console.error('❌ Error creating residente:', error);
      // For demo purposes, add to local state
      const newResidente = {
        id: Date.now(),
        ...residenteData,
        estado: 'activo',
        fecha_inicio: new Date().toISOString().split('T')[0]
      };
      setData((prev) => ({
        ...prev,
        residentes: [...prev.residentes, newResidente]
      }));
      setShowModal(false);
      setFormData({ nombres: '', apellidos: '', correo: '', telefono: '', departamento: '', relacion_titular: 'Propietario' });
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleCreateResidente(formData);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateResidente = async (id, residenteData) => {
    try {
      setLoading(true);
      await residentesAPI.updateResidente(id, residenteData);
      await fetchData();
      console.log('✅ Residente actualizado exitosamente');
    } catch (error) {
      console.error('❌ Error updating residente:', error);
      // For demo purposes, update local state
      setData((prev) => ({
        ...prev,
        residentes: prev.residentes.map(r => 
          r.id === id ? { ...r, ...residenteData } : r
        )
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteResidente = async (id) => {
    if (!window.confirm('¿Está seguro de eliminar este residente?')) {
      return;
    }
    
    try {
      setLoading(true);
      await residentesAPI.deleteResidente(id);
      await fetchData();
      console.log('✅ Residente eliminado exitosamente');
    } catch (error) {
      console.error('❌ Error deleting residente:', error);
      // For demo purposes, remove from local state
      setData((prev) => ({
        ...prev,
        residentes: prev.residentes.filter(r => r.id !== id)
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSolicitud = async (solicitudData) => {
    try {
      setLoading(true);
      await residentesAPI.createSolicitud(solicitudData);
      await fetchData();
      console.log('✅ Solicitud creada exitosamente');
    } catch (error) {
      console.error('❌ Error creating solicitud:', error);
      // For demo purposes, add to local state
      const newSolicitud = {
        id: Date.now(),
        ...solicitudData,
        estado: 'pendiente',
        fecha: new Date().toISOString().split('T')[0]
      };
      setData((prev) => ({
        ...prev,
        solicitudes: [...prev.solicitudes, newSolicitud]
      }));
    } finally {
      setLoading(false);
    }
  };

  // Helper functions for styling
  const getStatusColor = (estado) => {
    switch (estado.toLowerCase()) {
      case 'activo': return '#27ae60';
      case 'pendiente': return '#f39c12';
      case 'completado': return '#27ae60';
      case 'en_proceso': return '#3498db';
      case 'inactivo': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getPriorityColor = (prioridad) => {
    switch (prioridad.toLowerCase()) {
      case 'alta': return '#e74c3c';
      case 'media': return '#f39c12';
      case 'baja': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const tabs = [
    { id: 'residentes', label: 'Residentes', icon: FaUsers },
    { id: 'solicitudes', label: 'Solicitudes', icon: FaFileAlt },
    { id: 'contratos', label: 'Contratos', icon: FaFileAlt }
  ];

  return (
    <Container>
      <Header>
        <Title>
          <FaUsers style={{ marginRight: '10px' }} />
          Gestión de Residentes
        </Title>
        <ButtonGroup>
          <NewButton onClick={() => setShowModal(true)}>
            <FaUserPlus style={{ marginRight: '5px' }} />
            Nuevo Residente
          </NewButton>
          <NewButton>
            <FaTasks style={{ marginRight: '5px' }} />
            Nueva Solicitud
          </NewButton>
        </ButtonGroup>
      </Header>

      <TabsContainer>
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <Tab
              key={tab.id}
              $isActive={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <IconComponent style={{ marginRight: '8px' }} />
              {tab.label}
            </Tab>
          );
        })}
      </TabsContainer>

      <ContentContainer>
        {loading ? (
          <LoadingContainer>
            <FaSpinner style={{ fontSize: '3rem' }} />
            <p>Cargando información de residentes...</p>
          </LoadingContainer>
        ) : (
          <>
            {activeTab === 'residentes' && (
              <TableContainer>
                <TableHeader>
                  <div>
                    <h3>Lista de Residentes y Familiares</h3>
                    <p>Gestión completa de residentes, propietarios e inquilinos</p>
                  </div>
                  <SearchBar>
                    <FaSearch />
                    <input type="text" placeholder="Buscar residente..." />
                  </SearchBar>
                </TableHeader>
                <Table>
                  <thead>
                    <tr>
                      <th>Residente</th>
                      <th>Contacto</th>
                      <th>Departamento</th>
                      <th>Relación</th>
                      <th>Fecha Inicio</th>
                      <th>Estado</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.residentes.map((residente) => (
                      <tr key={residente.id}>
                        <td>
                          <ResidentInfo>
                            <Avatar>
                              <FaUser />
                            </Avatar>
                            <div>
                              <strong>{residente.nombres} {residente.apellidos}</strong>
                              <br />
                              <small>{residente.correo}</small>
                            </div>
                          </ResidentInfo>
                        </td>
                        <td>{residente.telefono}</td>
                        <td>Depto. {residente.departamento}</td>
                        <td>
                          <RelationBadge $relation={residente.relacion_titular}>
                            {residente.relacion_titular}
                          </RelationBadge>
                        </td>
                        <td>{residente.fecha_inicio}</td>
                        <td>
                          <StatusBadge $color={getStatusColor(residente.estado)}>
                            {residente.estado}
                          </StatusBadge>
                        </td>
                        <td>
                          <ActionButton $type="edit" onClick={() => handleUpdateResidente(residente.id, { nombres: residente.nombres + ' (Editado)' })}>
                            <FaEdit />
                          </ActionButton>
                          <ActionButton $type="view">
                            <FaEye />
                          </ActionButton>
                          <ActionButton $type="delete" onClick={() => handleDeleteResidente(residente.id)}>
                            <FaTrash />
                          </ActionButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </TableContainer>
            )}

            {activeTab === 'solicitudes' && (
              <TableContainer>
                <TableHeader>
                  <div>
                    <h3>Solicitudes de Mantenimiento e Incidencias</h3>
                    <p>Gestión de solicitudes y seguimiento de resoluciones</p>
                  </div>
                  <FilterBar>
                    <select>
                      <option>Todas las prioridades</option>
                      <option>Alta</option>
                      <option>Media</option>
                      <option>Baja</option>
                    </select>
                    <select>
                      <option>Todos los estados</option>
                      <option>Pendiente</option>
                      <option>En proceso</option>
                      <option>Completado</option>
                    </select>
                  </FilterBar>
                </TableHeader>
                <Table>
                  <thead>
                    <tr>
                      <th>Tipo</th>
                      <th>Descripción</th>
                      <th>Residente</th>
                      <th>Departamento</th>
                      <th>Prioridad</th>
                      <th>Estado</th>
                      <th>Fecha</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.solicitudes.map((solicitud) => (
                      <tr key={solicitud.id}>
                        <td>
                          <TypeBadge $type={solicitud.tipo}>
                            {solicitud.tipo === 'Mantenimiento' ? '🔧' :
                             solicitud.tipo === 'Incidencia' ? '⚠️' :
                             '🔧'}
                            {solicitud.tipo}
                          </TypeBadge>
                        </td>
                        <td>
                          <Description>{solicitud.descripcion}</Description>
                        </td>
                        <td>{solicitud.residente}</td>
                        <td>Depto. {solicitud.departamento}</td>
                        <td>
                          <PriorityBadge $color={getPriorityColor(solicitud.prioridad)}>
                            {solicitud.prioridad}
                          </PriorityBadge>
                        </td>
                        <td>
                          <StatusBadge $color={getStatusColor(solicitud.estado)}>
                            {solicitud.estado}
                          </StatusBadge>
                        </td>
                        <td>{solicitud.fecha}</td>
                        <td>
                          <ActionButton $type="edit">
                            <FaEdit />
                          </ActionButton>
                          <ActionButton $type="assign">
                            <FaUserCheck />
                          </ActionButton>
                          <ActionButton $type="complete">
                            <FaCheckSquare />
                          </ActionButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </TableContainer>
            )}

            {activeTab === 'contratos' && (
              <ContractsSection>
                <ContractCard>
                  <FaFileAlt style={{ fontSize: '4rem', opacity: 0.5 }} />
                  <h3>Contratos Digitales</h3>
                  <p>Portal de autogestión para residentes</p>
                  <p>Gestión de contratos de alquiler y propiedad</p>
                  <p style={{ fontStyle: 'italic', color: '#666' }}>Módulo en desarrollo</p>
                </ContractCard>
              </ContractsSection>
            )}
          </>
        )}
      </ContentContainer>

      <SummaryCards>
        <SummaryCard>
          <SummaryIcon>
            <FaUsers />
          </SummaryIcon>
          <SummaryContent>
            <SummaryTitle>Total Residentes</SummaryTitle>
            <SummaryValue>{data.residentes.length}</SummaryValue>
          </SummaryContent>
        </SummaryCard>

        <SummaryCard>
          <SummaryIcon>
            <FaFileAlt />
          </SummaryIcon>
          <SummaryContent>
            <SummaryTitle>Solicitudes Activas</SummaryTitle>
            <SummaryValue>{data.solicitudes.filter(s => s.estado !== 'completado').length}</SummaryValue>
          </SummaryContent>
        </SummaryCard>

        <SummaryCard>
          <SummaryIcon>
            <FaBell />
          </SummaryIcon>
          <SummaryContent>
            <SummaryTitle>Prioridad Alta</SummaryTitle>
            <SummaryValue>{data.solicitudes.filter(s => s.prioridad === 'alta').length}</SummaryValue>
          </SummaryContent>
        </SummaryCard>
      </SummaryCards>

      {/* Modal would be implemented here */}
      {showModal && (
        <ModalOverlay onClick={() => setShowModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h3>Nuevo Residente</h3>
              <CloseButton onClick={() => setShowModal(false)}>
                <FaTimes />
              </CloseButton>
            </ModalHeader>
            <ModalContent>
              <form onSubmit={handleFormSubmit}>
                <FormGroup>
                  <label>Nombres:</label>
                  <input
                    type="text"
                    name="nombres"
                    value={formData.nombres}
                    onChange={handleInputChange}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Apellidos:</label>
                  <input
                    type="text"
                    name="apellidos"
                    value={formData.apellidos}
                    onChange={handleInputChange}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Correo:</label>
                  <input
                    type="email"
                    name="correo"
                    value={formData.correo}
                    onChange={handleInputChange}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Teléfono:</label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <label>Departamento:</label>
                  <input
                    type="text"
                    name="departamento"
                    value={formData.departamento}
                    onChange={handleInputChange}
                    required
                    placeholder="Ej: 101"
                  />
                </FormGroup>
                <FormGroup>
                  <label>Relación:</label>
                  <select
                    name="relacion_titular"
                    value={formData.relacion_titular}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Propietario">Propietario</option>
                    <option value="Inquilino">Inquilino</option>
                    <option value="Familiar">Familiar</option>
                  </select>
                </FormGroup>
                <FormActions>
                  <CancelButton type="button" onClick={() => setShowModal(false)}>
                    Cancelar
                  </CancelButton>
                  <SubmitButton type="submit" disabled={loading}>
                    {loading ? 'Guardando...' : 'Guardar'}
                  </SubmitButton>
                </FormActions>
              </form>
            </ModalContent>
          </Modal>
        </ModalOverlay>
      )}
    </Container>
  );
}

// Styled Components (same structure as Finanzas but with specific adaptations)
const Container = styled.div`
  padding: 20px;
  background: ${({ theme }) => theme.body};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid ${({ theme }) => theme.color2};

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
`;

const Title = styled.h1`
  display: flex;
  align-items: center;
  font-size: ${({ theme }) => theme.fontxl};
  color: ${({ theme }) => theme.color1};
  margin: 0;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const NewButton = styled.button`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  background: ${({ theme }) => theme.color1};
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 5px;
  margin-bottom: 30px;
  background: ${({ theme }) => theme.bgcards};
  border-radius: 10px;
  padding: 5px;
`;

const Tab = styled.button`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  background: ${({ $isActive, theme }) => $isActive ? theme.color1 : 'transparent'};
  color: ${({ $isActive, theme }) => $isActive ? 'white' : theme.text};
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
  justify-content: center;

  &:hover {
    background: ${({ $isActive, theme }) => $isActive ? theme.color1 : theme.bg6};
  }
`;

const ContentContainer = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: ${({ theme }) => theme.colorSubtitle};
  
  p {
    margin: 15px 0 0 0;
    font-size: ${({ theme }) => theme.fontlg};
  }
`;

const TableContainer = styled.div`
  width: 100%;
`;

const TableHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  
  h3 {
    margin: 0 0 5px 0;
    color: ${({ theme }) => theme.colortitlecard};
    font-size: ${({ theme }) => theme.fontlg};
  }
  
  p {
    margin: 0;
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontsm};
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
  }
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.bg2};
  border-radius: 8px;
  padding: 8px 12px;
  gap: 8px;
  min-width: 250px;
  
  input {
    border: none;
    background: transparent;
    color: ${({ theme }) => theme.text};
    outline: none;
    flex: 1;
    
    &::placeholder {
      color: ${({ theme }) => theme.colorSubtitle};
    }
  }
`;

const FilterBar = styled.div`
  display: flex;
  gap: 10px;
  
  select {
    padding: 8px 12px;
    border: 1px solid ${({ theme }) => theme.color2};
    border-radius: 6px;
    background: ${({ theme }) => theme.bg2};
    color: ${({ theme }) => theme.text};
    cursor: pointer;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid ${({ theme }) => theme.color2};
  }
  
  th {
    background: ${({ theme }) => theme.bg2};
    color: ${({ theme }) => theme.colortitlecard};
    font-weight: 600;
    position: sticky;
    top: 0;
  }
  
  tbody tr:hover {
    background: ${({ theme }) => theme.bg6};
  }
`;

const ResidentInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ theme }) => theme.color1};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  
  svg {
    font-size: 20px;
  }
`;

const RelationBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $relation }) => {
    switch ($relation) {
      case 'Propietario': return '#27ae60';
      case 'Inquilino': return '#3498db';
      case 'Familiar': return '#9b59b6';
      default: return '#95a5a6';
    }
  }};
  text-transform: uppercase;
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $color }) => $color};
  text-transform: uppercase;
`;

const TypeBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  background: ${({ $type, theme }) => {
    switch ($type) {
      case 'Mantenimiento': return theme.bg6;
      case 'Incidencia': return '#ffe6e6';
      case 'Servicios': return '#e6f3ff';
      default: return theme.bg2;
    }
  }};
  color: ${({ $type }) => {
    switch ($type) {
      case 'Mantenimiento': return '#1cb0f6';
      case 'Incidencia': return '#e74c3c';
      case 'Servicios': return '#3498db';
      default: return '#666';
    }
  }};
`;

const Description = styled.div`
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  
  &:hover {
    white-space: normal;
    overflow: visible;
  }
`;

const PriorityBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $color }) => $color};
  text-transform: uppercase;
`;

const ActionButton = styled.button`
  padding: 8px;
  margin: 0 2px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${({ $type, theme }) => {
    switch ($type) {
      case 'edit': return theme.bg6;
      case 'delete': return '#ff6b6b';
      case 'view': return theme.color1;
      case 'assign': return '#9b59b6';
      case 'complete': return '#27ae60';
      default: return theme.bg5;
    }
  }};
  color: ${({ $type }) => ($type === 'edit' ? '#333' : 'white')};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  svg {
    font-size: 16px;
  }
`;

const ContractsSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
`;

const ContractCard = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colorSubtitle};
  
  h3 {
    margin: 20px 0 10px 0;
    color: ${({ theme }) => theme.colortitlecard};
  }
  
  p {
    margin: 5px 0;
  }
`;

const SummaryCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const SummaryCard = styled.div`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const SummaryIcon = styled.div`
  margin-right: 20px;
  
  svg {
    font-size: 3rem;
  }
`;

const SummaryContent = styled.div`
  flex: 1;
`;

const SummaryTitle = styled.h4`
  margin: 0 0 5px 0;
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
`;

const SummaryValue = styled.div`
  font-size: ${({ theme }) => theme.fontxl};
  font-weight: bold;
  color: ${({ theme }) => theme.color1};
`;

// Modal Components
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid ${({ theme }) => theme.color2};
  
  h3 {
    margin: 0;
    color: ${({ theme }) => theme.colortitlecard};
  }
`;

const CloseButton = styled.button`
  padding: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 50%;
  color: ${({ theme }) => theme.colorSubtitle};
  
  &:hover {
    background: ${({ theme }) => theme.bg2};
  }
`;

const ModalContent = styled.div`
  padding: 20px;
  color: ${({ theme }) => theme.text};
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
  
  label {
    display: block;
    margin-bottom: 5px;
    font-weight: 600;
    color: ${({ theme }) => theme.colortitlecard};
  }
  
  input, select {
    width: 100%;
    padding: 12px;
    border: 1px solid ${({ theme }) => theme.color2};
    border-radius: 8px;
    background: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    font-size: ${({ theme }) => theme.fontmd};
    
    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.color1};
    }
  }
`;

const FormActions = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 30px;
`;

const CancelButton = styled.button`
  padding: 12px 24px;
  border: 1px solid ${({ theme }) => theme.color2};
  background: transparent;
  color: ${({ theme }) => theme.text};
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ theme }) => theme.bg2};
  }
`;

const SubmitButton = styled.button`
  padding: 12px 24px;
  border: none;
  background: ${({ theme }) => theme.color1};
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;