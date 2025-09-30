import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaBolt, FaCalculator, FaExclamationTriangle, FaTint, FaFire, FaSpinner, FaPlus, FaEdit, FaEye, FaTrash, FaChartLine, FaDownload, FaCog, FaCalendarAlt, FaBell, FaWifi, FaRobot } from 'react-icons/fa';


export function Consumos() {
  const [activeTab, setActiveTab] = useState('lecturas');
  const [consumos, setConsumos] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [alertas, setAlertas] = useState([]);
  const [reportes, setReportes] = useState([]);
  const [lecturaAutomatica, setLecturaAutomatica] = useState(true);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('2025-09');
  const [consumoAnormal, setConsumoAnormal] = useState([]);

  useEffect(() => {
    fetchData();
  }, [activeTab, selectedPeriod]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Enhanced mock data with automatic readings
      setConsumos([
        {
          id: 1,
          departamento: '101',
          residente: 'Carlos López',
          servicio: 'Agua',
          periodo: '2025-09',
          lectura_inicial: 1245.5,
          lectura_final: 1267.8,
          consumo_m3: 22.3,
          costo_m3: 3.50,
          costo_total: 78.05,
          lectura_automatica: true,
          fecha_lectura: '2025-09-30',
          dispositivo_iot: 'METER-AGUA-001',
          estado: 'normal',
          facturado: false
        },
        {
          id: 2,
          departamento: '102',
          residente: 'María González',
          servicio: 'Electricidad',
          periodo: '2025-09',
          lectura_inicial: 2456.2,
          lectura_final: 2489.7,
          consumo_kwh: 33.5,
          costo_kwh: 0.68,
          costo_total: 22.78,
          lectura_automatica: true,
          fecha_lectura: '2025-09-30',
          dispositivo_iot: 'METER-ELEC-002',
          estado: 'normal',
          facturado: true
        },
        {
          id: 3,
          departamento: '103',
          residente: 'Ana Rojas',
          servicio: 'Gas',
          periodo: '2025-09',
          lectura_inicial: 567.8,
          lectura_final: 578.9,
          consumo_m3: 11.1,
          costo_m3: 2.20,
          costo_total: 24.42,
          lectura_automatica: false,
          fecha_lectura: '2025-09-29',
          dispositivo_iot: null,
          estado: 'manual',
          facturado: false
        },
        {
          id: 4,
          departamento: '104',
          residente: 'Luis Martínez',
          servicio: 'Agua',
          periodo: '2025-09',
          lectura_inicial: 987.2,
          lectura_final: 1045.8,
          consumo_m3: 58.6,
          costo_m3: 3.50,
          costo_total: 205.10,
          lectura_automatica: true,
          fecha_lectura: '2025-09-30',
          dispositivo_iot: 'METER-AGUA-004',
          estado: 'anormal_alto',
          facturado: false,
          alerta_generada: true
        }
      ]);
      
      setServicios([
        {
          id: 1,
          nombre: 'Agua',
          unidad: 'm³',
          costo_unitario: 3.50,
          icon: 'FaTint',
          color: '#3498db',
          medidor_automatico: true,
          limite_normal: 35.0,
          limite_alerta: 50.0
        },
        {
          id: 2,
          nombre: 'Electricidad',
          unidad: 'kWh',
          costo_unitario: 0.68,
          icon: 'FaBolt',
          color: '#f1c40f',
          medidor_automatico: true,
          limite_normal: 250.0,
          limite_alerta: 400.0
        },
        {
          id: 3,
          nombre: 'Gas',
          unidad: 'm³',
          costo_unitario: 2.20,
          icon: 'FaFire',
          color: '#e74c3c',
          medidor_automatico: false,
          limite_normal: 15.0,
          limite_alerta: 25.0
        }
      ]);
      
      setAlertas([
        {
          id: 1,
          tipo: 'consumo_anormal',
          departamento: '104',
          servicio: 'Agua',
          consumo_actual: 58.6,
          consumo_promedio: 22.5,
          porcentaje_variacion: 160.4,
          fecha_deteccion: '2025-09-30 10:30',
          estado: 'activa',
          accion_recomendada: 'Verificar posible fuga'
        },
        {
          id: 2,
          tipo: 'medidor_desconectado',
          departamento: '105',
          servicio: 'Electricidad',
          fecha_deteccion: '2025-09-29 14:22',
          estado: 'resuelta',
          accion_tomada: 'Técnico enviado - Conexión restaurada'
        }
      ]);
      
      setReportes([
        {
          id: 1,
          tipo: 'consumo_mensual',
          periodo: '2025-09',
          total_departamentos: 24,
          servicios_incluidos: ['Agua', 'Electricidad', 'Gas'],
          costo_total: 1250.85,
          consumo_promedio: {
            agua: 28.5,
            electricidad: 185.2,
            gas: 12.8
          },
          fecha_generacion: '2025-09-30'
        }
      ]);
      
    } catch (error) {
      console.error('Error fetching consumption data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Enhanced consumption functions
  const toggleLecturaAutomatica = async () => {
    setLecturaAutomatica(!lecturaAutomatica);
    console.log('🤖 Lectura automática:', !lecturaAutomatica ? 'activada' : 'desactivada');
  };
  
  const detectarConsumoAnormal = (consumo) => {
    const servicio = servicios.find(s => s.nombre === consumo.servicio);
    if (!servicio) return 'normal';
    
    const valorConsumo = consumo.consumo_m3 || consumo.consumo_kwh || 0;
    
    if (valorConsumo > servicio.limite_alerta) {
      return 'anormal_alto';
    } else if (valorConsumo > servicio.limite_normal) {
      return 'alerta';
    }
    return 'normal';
  };
  
  const generarReporteAutomatico = async (periodo) => {
    console.log('📄 Generando reporte automático para periodo:', periodo);
    
    const nuevoReporte = {
      id: Date.now(),
      tipo: 'consumo_mensual',
      periodo,
      total_departamentos: consumos.length,
      servicios_incluidos: [...new Set(consumos.map(c => c.servicio))],
      costo_total: consumos.reduce((sum, c) => sum + c.costo_total, 0),
      fecha_generacion: new Date().toISOString().split('T')[0]
    };
    
    setReportes(prev => [nuevoReporte, ...prev]);
  };
  
  const enviarAlertaConsumo = async (alerta) => {
    console.log('🚨 Enviando alerta de consumo:', alerta);
    
    // Simulate notification sending
    setTimeout(() => {
      setAlertas(prev => prev.map(a => 
        a.id === alerta.id ? { ...a, estado: 'notificada' } : a
      ));
    }, 1000);
  };
  
  const tabs = [
    { id: 'lecturas', label: 'Lecturas Automáticas', icon: FaRobot },
    { id: 'alertas', label: 'Alertas de Consumo', icon: FaBell },
    { id: 'reportes', label: 'Reportes por Departamento', icon: FaChartLine },
    { id: 'configuracion', label: 'Configuración IoT', icon: FaCog }
  ];

  return (
    <Container>
      <Header>
        <Title>
          <FaBolt style={{ marginRight: '10px' }} />
          Control de Consumos Inteligente
        </Title>
        <HeaderActions>
          <PeriodSelector 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option value="2025-09">Septiembre 2025</option>
            <option value="2025-08">Agosto 2025</option>
            <option value="2025-07">Julio 2025</option>
          </PeriodSelector>
          <AutoReadingToggle 
            $active={lecturaAutomatica}
            onClick={toggleLecturaAutomatica}
          >
            <FaRobot /> {lecturaAutomatica ? 'Automático ON' : 'Manual'}
          </AutoReadingToggle>
          <NewButton onClick={() => setShowModal(true)}>
            <FaPlus style={{ marginRight: '5px' }} />
            Nueva Lectura
          </NewButton>
        </HeaderActions>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatIcon $color="#3498db">
            <FaTint />
          </StatIcon>
          <div>
            <h4>Consumo Agua Total</h4>
            <h2 style={{ color: '#3498db' }}>
              {consumos.filter(c => c.servicio === 'Agua').reduce((sum, c) => sum + (c.consumo_m3 || 0), 0).toFixed(1)} m³
            </h2>
          </div>
        </StatCard>
        
        <StatCard>
          <StatIcon $color="#f1c40f">
            <FaBolt />
          </StatIcon>
          <div>
            <h4>Consumo Eléctrico Total</h4>
            <h2 style={{ color: '#f1c40f' }}>
              {consumos.filter(c => c.servicio === 'Electricidad').reduce((sum, c) => sum + (c.consumo_kwh || 0), 0).toFixed(1)} kWh
            </h2>
          </div>
        </StatCard>
        
        <StatCard>
          <StatIcon $color="#e74c3c">
            <FaFire />
          </StatIcon>
          <div>
            <h4>Consumo Gas Total</h4>
            <h2 style={{ color: '#e74c3c' }}>
              {consumos.filter(c => c.servicio === 'Gas').reduce((sum, c) => sum + (c.consumo_m3 || 0), 0).toFixed(1)} m³
            </h2>
          </div>
        </StatCard>
        
        <StatCard>
          <StatIcon $color="#8e44ad">
            <FaCalculator />
          </StatIcon>
          <div>
            <h4>Costo Total del Mes</h4>
            <h2 style={{ color: '#8e44ad' }}>S/. {consumos.reduce((sum, c) => sum + c.costo_total, 0).toFixed(2)}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <StatIcon $color="#e67e22">
            <FaExclamationTriangle />
          </StatIcon>
          <div>
            <h4>Alertas Activas</h4>
            <h2 style={{ color: '#e67e22' }}>{alertas.filter(a => a.estado === 'activa').length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <StatIcon $color="#27ae60">
            <FaWifi />
          </StatIcon>
          <div>
            <h4>Medidores IoT Activos</h4>
            <h2 style={{ color: '#27ae60' }}>{consumos.filter(c => c.lectura_automatica).length}</h2>
          </div>
        </StatCard>
      </StatsGrid>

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
            <p>Cargando datos de consumo...</p>
          </LoadingContainer>
        ) : (
          <>
            {activeTab === 'lecturas' && (
              <LecturasSection>
                <SectionHeader>
                  <div>
                    <h3>Lecturas Automáticas por Medidores IoT</h3>
                    <p>Monitoreo en tiempo real con detección de anomalías</p>
                  </div>
                  <SectionActions>
                    <ActionButton onClick={() => generarReporteAutomatico(selectedPeriod)}>
                      <FaDownload /> Exportar Datos
                    </ActionButton>
                  </SectionActions>
                </SectionHeader>
                
                <ConsumptionTable>
                  <thead>
                    <tr>
                      <th>Departamento</th>
                      <th>Residente</th>
                      <th>Servicio</th>
                      <th>Lectura Inicial</th>
                      <th>Lectura Final</th>
                      <th>Consumo</th>
                      <th>Costo</th>
                      <th>Tipo Lectura</th>
                      <th>Estado</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consumos.map((consumo) => (
                      <tr key={consumo.id}>
                        <td>Depto. {consumo.departamento}</td>
                        <td>{consumo.residente}</td>
                        <td>
                          <ServiceBadge $service={consumo.servicio}>
                            {consumo.servicio === 'Agua' && <FaTint />}
                            {consumo.servicio === 'Electricidad' && <FaBolt />}
                            {consumo.servicio === 'Gas' && <FaFire />}
                            {consumo.servicio}
                          </ServiceBadge>
                        </td>
                        <td>{consumo.lectura_inicial}</td>
                        <td>{consumo.lectura_final}</td>
                        <td>
                          <ConsumoValue>
                            <strong>{(consumo.consumo_m3 || consumo.consumo_kwh || 0).toFixed(1)}</strong>
                            <small>{consumo.servicio === 'Electricidad' ? 'kWh' : 'm³'}</small>
                          </ConsumoValue>
                        </td>
                        <td><strong>S/. {consumo.costo_total.toFixed(2)}</strong></td>
                        <td>
                          <ReadingType $automatic={consumo.lectura_automatica}>
                            {consumo.lectura_automatica ? <FaRobot /> : <FaEdit />}
                            {consumo.lectura_automatica ? 'IoT' : 'Manual'}
                          </ReadingType>
                        </td>
                        <td>
                          <StatusBadge $status={consumo.estado}>
                            {consumo.estado === 'anormal_alto' && <FaExclamationTriangle />}
                            {consumo.estado}
                          </StatusBadge>
                        </td>
                        <td>
                          <ActionButton>
                            <FaEye /> Ver
                          </ActionButton>
                          <ActionButton>
                            <FaChartLine /> Histórico
                          </ActionButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </ConsumptionTable>
              </LecturasSection>
            )}
          </>
        )}
      </ContentContainer>
    </Container>
  );
}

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
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
`;

const PeriodSelector = styled.select`
  padding: 10px 15px;
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 6px;
  background: ${({ theme }) => theme.bg2};
  color: ${({ theme }) => theme.text};
  font-size: ${({ theme }) => theme.fontmd};
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.color1};
  }
`;

const AutoReadingToggle = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  background: ${({ $active, theme }) => $active ? '#27ae60' : theme.bg2};
  color: ${({ $active }) => $active ? 'white' : '#666'};
  border: 1px solid ${({ $active }) => $active ? '#27ae60' : '#ddd'};
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ $active }) => $active ? '#229954' : '#e8e8e8'};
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

const StatIcon = styled.div`
  margin-right: 15px;
  svg {
    font-size: 2.5rem;
    color: ${({ $color }) => $color};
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

const LecturasSection = styled.div`
  width: 100%;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  
  > div h3 {
    margin: 0 0 5px 0;
    color: ${({ theme }) => theme.colortitlecard};
    font-size: ${({ theme }) => theme.fontlg};
  }
  
  > div p {
    margin: 0;
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontsm};
  }
`;

const SectionActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;
  margin: 0 2px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.color1};
  color: white;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  svg {
    font-size: 14px;
  }
`;

const ConsumptionTable = styled.table`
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

const ServiceBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: ${({ $service }) => {
    switch ($service) {
      case 'Agua': return '#3498db';
      case 'Electricidad': return '#f1c40f';
      case 'Gas': return '#e74c3c';
      default: return '#95a5a6';
    }
  }};
  color: white;
  border-radius: 15px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  width: fit-content;
  
  svg {
    font-size: 14px;
  }
`;

const ConsumoValue = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  
  strong {
    font-size: ${({ theme }) => theme.fontlg};
    color: ${({ theme }) => theme.colortitlecard};
  }
  
  small {
    color: ${({ theme }) => theme.colorSubtitle};
    font-size: ${({ theme }) => theme.fontxs};
  }
`;

const ReadingType = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  background: ${({ $automatic }) => $automatic ? '#27ae60' : '#f39c12'};
  color: white;
  border-radius: 12px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  width: fit-content;
  
  svg {
    font-size: 12px;
  }
`;

const Title = styled.h1`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.color1};
  margin: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ContentContainer = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ConsumosList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ConsumoCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 20px;
`;

const ServiceInfo = styled.div`
  display: flex;
  align-items: center;
`;

const StatusBadge = styled.span`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  color: white;
  background: ${({ $status }) => {
    switch ($status) {
      case 'normal': return '#27ae60';
      case 'alerta': return '#f39c12';
      case 'anormal_alto': return '#e74c3c';
      case 'manual': return '#9b59b6';
      default: return '#95a5a6';
    }
  }};
  text-transform: uppercase;
  font-size: ${({ theme }) => theme.fontxs};
  
  svg {
    font-size: 12px;
  }
`;