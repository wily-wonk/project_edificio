import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaCalendarAlt, FaPlus, FaHome, FaSpinner, FaUser, FaClock, FaDollarSign, FaQrcode, FaEdit, FaTrash, FaMapMarkerAlt, FaCalendarCheck, FaTimes, FaCheckCircle, FaCreditCard, FaWifi, FaSwimmingPool, FaDumbbell, FaConciergeBell, FaCalendarDay, FaCalendarWeek, FaBell, FaDownload, FaShare } from 'react-icons/fa';


export function Reservas() {
  const [reservas, setReservas] = useState([]);
  const [areasComunes, setAreasComunes] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('nueva');
  const [editingReserva, setEditingReserva] = useState(null);
  const [calendarView, setCalendarView] = useState('month');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('efectivo');
  const [confirmationQR, setConfirmationQR] = useState(null);
  const [availabilityData, setAvailabilityData] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Enhanced mock data with online booking features
      setReservas([
        {
          id: 1,
          area: 'Salón de Eventos',
          residente: 'Carlos López',
          departamento: '101',
          fecha_inicio: '2025-09-15 14:00',
          fecha_fin: '2025-09-15 18:00',
          estado: 'confirmada',
          costo: 150.00,
          qr_code: 'QR-RES-20250915-001',
          qr_vigencia: '2025-09-15 18:30',
          metodo_pago: 'transferencia',
          pago_integrado: true,
          comprobante_pago: 'COMP-001-2025',
          invitados: 25,
          servicios_adicionales: ['Sonido', 'Decoración'],
          contacto_emergencia: '+51 999 888 777'
        },
        {
          id: 2,
          area: 'Gimnasio',
          residente: 'María González',
          departamento: '102',
          fecha_inicio: '2025-09-12 07:00',
          fecha_fin: '2025-09-12 08:00',
          estado: 'activa',
          costo: 25.00,
          qr_code: 'QR-RES-20250912-002',
          qr_vigencia: '2025-09-12 08:30',
          metodo_pago: 'efectivo',
          pago_integrado: true,
          acceso_automatico: true,
          entrenador_personal: false
        },
        {
          id: 3,
          area: 'Piscina',
          residente: 'Ana Rojas',
          departamento: '103',
          fecha_inicio: '2025-09-14 16:00',
          fecha_fin: '2025-09-14 19:00',
          estado: 'pendiente_pago',
          costo: 150.00,
          qr_code: null,
          metodo_pago: 'tarjeta',
          pago_integrado: false,
          invitados: 8,
          servicios_adicionales: ['Toallas', 'Salvavidas']
        }
      ]);
      
      setAreasComunes([
        {
          id: 1,
          nombre: 'Salón de Eventos',
          ubicacion: 'Planta Baja',
          costo_hora: 37.50,
          descripcion: 'Salón para eventos sociales con capacidad para 80 personas',
          capacidad_maxima: 80,
          equipamiento: ['Sistema de sonido', 'Proyector', 'Aire acondicionado', 'Cocina equipada'],
          disponibilidad_online: true,
          confirmacion_automatica: true,
          requiere_deposito: true,
          deposito_minimo: 100.00,
          horario_disponible: '08:00-22:00',
          dias_anticipacion_min: 2,
          dias_anticipacion_max: 30,
          servicios_adicionales: ['Decoración', 'Mesero', 'Fotografía'],
          imagen_url: '/images/salon_eventos.jpg'
        },
        {
          id: 2,
          nombre: 'Gimnasio',
          ubicacion: 'Sótano',
          costo_hora: 25.00,
          descripcion: 'Equipamiento completo de gimnasio con entrenador disponible',
          capacidad_maxima: 15,
          equipamiento: ['Pesas libres', 'Máquinas cardiovasculares', 'Colchonetas', 'Duchas'],
          disponibilidad_online: true,
          confirmacion_automatica: true,
          requiere_deposito: false,
          horario_disponible: '06:00-22:00',
          dias_anticipacion_min: 0,
          dias_anticipacion_max: 7,
          servicios_adicionales: ['Entrenador personal', 'Clases grupales'],
          imagen_url: '/images/gimnasio.jpg'
        },
        {
          id: 3,
          nombre: 'Piscina',
          ubicacion: 'Azotea',
          costo_hora: 50.00,
          descripcion: 'Piscina climatizada con zona de descanso y vista panorámica',
          capacidad_maxima: 20,
          equipamiento: ['Piscina climatizada', 'Jacuzzi', 'Zona de parrilla', 'Baños'],
          disponibilidad_online: true,
          confirmacion_automatica: false,
          requiere_deposito: true,
          deposito_minimo: 150.00,
          horario_disponible: '08:00-20:00',
          dias_anticipacion_min: 1,
          dias_anticipacion_max: 15,
          servicios_adicionales: ['Salvavidas', 'Toallas', 'Bebidas'],
          imagen_url: '/images/piscina.jpg'
        },
        {
          id: 4,
          nombre: 'Sala de Reuniones',
          ubicacion: 'Piso 2',
          costo_hora: 20.00,
          descripcion: 'Sala de reuniones con proyector y aire acondicionado',
          capacidad_maxima: 12,
          equipamiento: ['Proyector 4K', 'Sistema de videoconferencia', 'Whiteboard', 'WiFi premium'],
          disponibilidad_online: true,
          confirmacion_automatica: true,
          requiere_deposito: false,
          horario_disponible: '08:00-18:00',
          dias_anticipacion_min: 0,
          dias_anticipacion_max: 14,
          servicios_adicionales: ['Catering', 'Grabación'],
          imagen_url: '/images/sala_reuniones.jpg'
        },
        {
          id: 5,
          nombre: 'Área de Barbacoa',
          ubicacion: 'Terraza',
          costo_hora: 30.00,
          descripcion: 'Área al aire libre con parrillas y mesas para eventos familiares',
          capacidad_maxima: 30,
          equipamiento: ['Parrillas eléctricas', 'Mesas y sillas', 'Lavadero', 'Techo retractil'],
          disponibilidad_online: true,
          confirmacion_automatica: true,
          requiere_deposito: true,
          deposito_minimo: 80.00,
          horario_disponible: '10:00-21:00',
          dias_anticipacion_min: 1,
          dias_anticipacion_max: 20,
          servicios_adicionales: ['Carbón', 'Utensilios', 'Limpieza'],
          imagen_url: '/images/barbacoa.jpg'
        }
      ]);
      
      // Generate availability data
      setAvailabilityData(generateAvailabilityCalendar());
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Enhanced booking functions
  const generateAvailabilityCalendar = () => {
    const calendar = {};
    const today = new Date();
    
    // Generate 30 days of availability data
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      calendar[dateStr] = {
        available_slots: generateTimeSlots(),
        reserved_slots: generateRandomReservations(dateStr),
        maintenance: i === 5 || i === 20 // Some maintenance days
      };
    }
    
    return calendar;
  };
  
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 8; hour <= 21; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      if (hour < 21) {
        slots.push(`${hour.toString().padStart(2, '0')}:30`);
      }
    }
    return slots;
  };
  
  const generateRandomReservations = (date) => {
    const reserved = [];
    const random = Math.random();
    
    if (random > 0.7) {
      reserved.push('14:00', '15:00', '16:00'); // Afternoon event
    }
    if (random > 0.8) {
      reserved.push('19:00', '20:00'); // Evening reservation
    }
    
    return reserved;
  };
  
  const createReservationWithPayment = async (reservaData) => {
    try {
      setLoading(true);
      
      // Calculate total cost
      const area = areasComunes.find(a => a.id === parseInt(reservaData.area_id));
      const startTime = new Date(reservaData.fecha_inicio);
      const endTime = new Date(reservaData.fecha_fin);
      const hours = (endTime - startTime) / (1000 * 60 * 60);
      const costoBase = area.costo_hora * hours;
      const deposito = area.requiere_deposito ? area.deposito_minimo : 0;
      const costoTotal = costoBase + deposito;
      
      // Generate QR code for access
      const qrCode = `QR-RES-${Date.now()}`;
      const qrVigencia = new Date(endTime.getTime() + 30 * 60 * 1000).toISOString(); // 30 min after end
      
      const nuevaReserva = {
        id: Date.now(),
        ...reservaData,
        area: area.nombre,
        costo: costoTotal,
        qr_code: qrCode,
        qr_vigencia: qrVigencia,
        estado: reservaData.pago_integrado ? 'confirmada' : 'pendiente_pago',
        fecha_creacion: new Date().toISOString(),
        confirmacion_automatica: area.confirmacion_automatica
      };
      
      setReservas(prev => [...prev, nuevaReserva]);
      setConfirmationQR(qrCode);
      
      // Send confirmation notification
      await sendReservationConfirmation(nuevaReserva);
      
      console.log('✅ Reserva creada exitosamente con pago integrado');
      return nuevaReserva;
    } catch (error) {
      console.error('❌ Error creating reservation:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };
  
  const sendReservationConfirmation = async (reserva) => {
    console.log('📧 Enviando confirmación de reserva:', {
      email: 'residente@email.com',
      whatsapp: '+51 999 888 777',
      qr_code: reserva.qr_code,
      area: reserva.area,
      fecha: reserva.fecha_inicio
    });
  };
  
  const processIntegratedPayment = async (amount, method) => {
    console.log('💳 Procesando pago integrado:', { amount, method });
    
    // Simulate payment processing
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          transaction_id: `TXN-${Date.now()}`,
          amount,
          method,
          status: 'approved'
        });
      }, 2000);
    });
  };
  
  const checkAvailability = (areaId, fecha, horaInicio, horaFin) => {
    const dateStr = fecha;
    const dayData = availabilityData[dateStr];
    
    if (!dayData || dayData.maintenance) {
      return { available: false, reason: 'Día no disponible o en mantenimiento' };
    }
    
    const area = areasComunes.find(a => a.id === areaId);
    if (!area) {
      return { available: false, reason: 'Área no encontrada' };
    }
    
    // Check time slots
    const requestedSlots = generateSlotsInRange(horaInicio, horaFin);
    const conflictingSlots = requestedSlots.filter(slot => 
      dayData.reserved_slots.includes(slot)
    );
    
    if (conflictingSlots.length > 0) {
      return { 
        available: false, 
        reason: `Horarios no disponibles: ${conflictingSlots.join(', ')}` 
      };
    }
    
    return { available: true, slots: requestedSlots };
  };
  
  const generateSlotsInRange = (inicio, fin) => {
    const slots = [];
    const start = parseInt(inicio.split(':')[0]);
    const end = parseInt(fin.split(':')[0]);
    
    for (let hour = start; hour < end; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
    }
    
    return slots;
  };
  
  const cancelReservation = async (reservaId, reason) => {
    try {
      setLoading(true);
      
      setReservas(prev => prev.map(reserva => 
        reserva.id === reservaId 
          ? { ...reserva, estado: 'cancelada', motivo_cancelacion: reason }
          : reserva
      ));
      
      console.log('❌ Reserva cancelada:', reservaId);
    } catch (error) {
      console.error('Error canceling reservation:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const generateNewQRCode = async (reservaId) => {
    const newQR = `QR-RES-RENEWED-${Date.now()}`;
    
    setReservas(prev => prev.map(reserva => 
      reserva.id === reservaId 
        ? { ...reserva, qr_code: newQR, qr_vigencia: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString() }
        : reserva
    ));
    
    console.log('📱 Nuevo código QR generado:', newQR);
    return newQR;
  };

  const getStatusColor = (estado) => {
    switch (estado) {
      case 'confirmada': return '#27ae60';
      case 'activa': return '#3498db';
      case 'pendiente': return '#f39c12';
      case 'pendiente_pago': return '#e67e22';
      case 'cancelada': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getAreaIcon = (areaName) => {
    if (areaName.includes('Salón')) return FaConciergeBell;
    if (areaName.includes('Gimnasio')) return FaDumbbell;
    if (areaName.includes('Piscina')) return FaSwimmingPool;
    if (areaName.includes('Reunion')) return FaHome;
    if (areaName.includes('Barbacoa')) return FaHome;
    return FaHome;
  };

  return (
    <Container>
      <Header>
        <Title>
          <FaCalendarAlt style={{ marginRight: '10px' }} />
          Sistema de Reservas Online
        </Title>
        <HeaderActions>
          <CalendarViewButton 
            $active={calendarView === 'day'}
            onClick={() => setCalendarView('day')}
          >
            <FaCalendarDay /> Día
          </CalendarViewButton>
          <CalendarViewButton 
            $active={calendarView === 'week'}
            onClick={() => setCalendarView('week')}
          >
            <FaCalendarWeek /> Semana
          </CalendarViewButton>
          <CalendarViewButton 
            $active={calendarView === 'month'}
            onClick={() => setCalendarView('month')}
          >
            <FaCalendarAlt /> Mes
          </CalendarViewButton>
          <NewButton onClick={() => setShowModal(true)}>
            <FaPlus style={{ marginRight: '5px' }} />
            Reserva Online
          </NewButton>
        </HeaderActions>
      </Header>

      <StatsGrid>
        <StatCard>
          <ReservationStatIcon><FaCalendarCheck /></ReservationStatIcon>
          <div>
            <h4>Reservas Confirmadas</h4>
            <h2 style={{ color: '#27ae60' }}>{reservas.filter(r => r.estado === 'confirmada').length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <ReservationStatIcon><FaClock /></ReservationStatIcon>
          <div>
            <h4>Pendientes de Pago</h4>
            <h2 style={{ color: '#e67e22' }}>{reservas.filter(r => r.estado === 'pendiente_pago').length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <ReservationStatIcon><FaHome /></ReservationStatIcon>
          <div>
            <h4>Áreas Disponibles</h4>
            <h2 style={{ color: '#1cb0f6' }}>{areasComunes.length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <ReservationStatIcon><FaDollarSign /></ReservationStatIcon>
          <div>
            <h4>Ingresos del Mes</h4>
            <h2 style={{ color: '#8e44ad' }}>S/. {reservas.reduce((sum, r) => sum + (r.costo || 0), 0).toFixed(2)}</h2>
          </div>
        </StatCard>
      </StatsGrid>

      <ContentGrid>
        <ReservasSection>
          <SectionHeader>
            <h3>Reservas Programadas</h3>
            <p>Calendario de disponibilidad y confirmaciones</p>
          </SectionHeader>
          
          {loading ? (
            <LoadingContainer>
              <FaSpinner style={{ fontSize: '2rem' }} />
              <p>Cargando reservas...</p>
            </LoadingContainer>
          ) : (
            <ReservasList>
              {reservas.map((reserva) => (
                <ReservaCard key={reserva.id}>
                  <ReservaHeader>
                    <ReservaTitle>{reserva.area}</ReservaTitle>
                    <StatusBadge $color={getStatusColor(reserva.estado)}>
                      {reserva.estado}
                    </StatusBadge>
                  </ReservaHeader>
                  
                  <ReservaDetails>
                    <Detail>
                      <FaUser />
                      <span>{reserva.residente}</span>
                    </Detail>
                    <Detail>
                      <FaClock />
                      <span>{reserva.fecha_inicio} - {reserva.fecha_fin}</span>
                    </Detail>
                    <Detail>
                      <FaDollarSign />
                      <span>S/. {reserva.costo.toFixed(2)}</span>
                    </Detail>
                  </ReservaDetails>
                  
                  <ReservaActions>
                    <QRButton>
                      <FaQrcode />
                      Código QR
                    </QRButton>
                    <ActionButton $type="edit">
                      <FaEdit />
                    </ActionButton>
                    <ActionButton $type="delete">
                      <FaTrash />
                    </ActionButton>
                  </ReservaActions>
                </ReservaCard>
              ))}
            </ReservasList>
          )}
        </ReservasSection>

        <AreasSection>
          <SectionHeader>
            <h3>Áreas Comunes Disponibles</h3>
            <p>Espacios disponibles para reservar</p>
          </SectionHeader>
          
          <AreasList>
            {areasComunes.map((area) => {
              const IconComponent = getAreaIcon(area.nombre);
              return (
                <AreaCard key={area.id}>
                  <AreaIcon>
                    <IconComponent />
                  </AreaIcon>
                  
                  <AreaInfo>
                    <AreaName>{area.nombre}</AreaName>
                    <AreaLocation>
                      <FaMapMarkerAlt />
                      {area.ubicacion}
                    </AreaLocation>
                    <AreaDescription>{area.descripcion}</AreaDescription>
                    <AreaPrice>S/. {area.costo_hora.toFixed(2)} / hora</AreaPrice>
                  </AreaInfo>
                  
                  <AreaActions>
                    <ReserveButton>
                      <FaCalendarCheck />
                      Reservar
                    </ReserveButton>
                  </AreaActions>
                </AreaCard>
              );
            })}
          </AreasList>
        </AreasSection>
      </ContentGrid>

      <CalendarSection>
        <SectionHeader>
          <h3>Calendario de Disponibilidad</h3>
          <p>Vista mensual de reservas programadas</p>
        </SectionHeader>
        
        <CalendarPlaceholder>
          <FaCalendarAlt style={{ fontSize: '4rem', opacity: 0.5 }} />
          <p>Calendario interactivo - Próximamente</p>
          <p style={{ fontSize: '14px', color: '#666' }}>Integración con sistema de reservas en desarrollo</p>
        </CalendarPlaceholder>
      </CalendarSection>

      {/* Modal for new reservation */}
      {showModal && (
        <ModalOverlay onClick={() => setShowModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h3>Nueva Reserva</h3>
              <CloseButton onClick={() => setShowModal(false)}>
                <FaTimes />
              </CloseButton>
            </ModalHeader>
            <ModalContent>
              <FormGroup>
                <label>Área Común:</label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                >
                  <option>Seleccionar área...</option>
                  {areasComunes.map(area => (
                    <option key={area.id} value={area.id}>{area.nombre}</option>
                  ))}
                </select>
              </FormGroup>
              
              <FormGroup>
                <label>Fecha:</label>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </FormGroup>
              
              <FormGroup>
                <label>Hora de inicio:</label>
                <input type="time" />
              </FormGroup>
              
              <FormGroup>
                <label>Hora de fin:</label>
                <input type="time" />
              </FormGroup>
              
              <ModalActions>
                <CancelButton onClick={() => setShowModal(false)}>Cancelar</CancelButton>
                <SubmitButton>Confirmar Reserva</SubmitButton>
              </ModalActions>
            </ModalContent>
          </Modal>
        </ModalOverlay>
      )}
    </Container>
  );
}

// Styled Components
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
  gap: 10px;
  align-items: center;
`;

const CalendarViewButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;
  background: ${({ $active, theme }) => $active ? theme.color1 : 'transparent'};
  color: ${({ $active, theme }) => $active ? 'white' : theme.text};
  border: 1px solid ${({ theme }) => theme.color1};
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: ${({ theme }) => theme.fontxs};

  &:hover {
    background: ${({ theme }) => theme.color1};
    color: white;
  }
`;

const StatIcon = styled.div`
  margin-right: 15px;
  svg {
    font-size: 2.5rem;
    color: ${({ theme }) => theme.color1};
  }
`;

const Title = styled.h1`
  display: flex;
  align-items: center;
  font-size: ${({ theme }) => theme.fontxl};
  color: ${({ theme }) => theme.color1};
  margin: 0;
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

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ReservationStatIcon = styled.div`
  margin-right: 15px;
  svg { font-size: 2.5rem; }
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatTitle = styled.h4`
  margin: 0 0 5px 0;
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
`;

const StatValue = styled.div`
  font-size: ${({ theme }) => theme.fontxl};
  font-weight: bold;
  color: ${({ theme }) => theme.color1};
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 30px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ReservasSection = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const AreasSection = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const SectionHeader = styled.div`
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
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: ${({ theme }) => theme.colorSubtitle};
`;

const ReservasList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-height: 400px;
  overflow-y: auto;
`;

const ReservaCard = styled.div`
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 15px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const ReservaHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`;

const ReservaTitle = styled.h4`
  margin: 0;
  color: ${({ theme }) => theme.colortitlecard};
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

const ReservaDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 15px;
`;

const Detail = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
  
  svg {
    font-size: 16px;
  }
`;

const ReservaActions = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const QRButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  background: ${({ theme }) => theme.bg6};
  border: 1px solid ${({ theme }) => theme.color1};
  border-radius: 6px;
  color: ${({ theme }) => theme.color1};
  font-size: ${({ theme }) => theme.fontxs};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.color1};
    color: white;
  }
`;

const ActionButton = styled.button`
  padding: 6px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${({ $type, theme }) => {
    switch ($type) {
      case 'edit': return theme.bg6;
      case 'delete': return '#ff6b6b';
      default: return theme.bg5;
    }
  }};
  color: ${({ $type }) => ($type === 'edit' ? '#333' : 'white')};

  &:hover {
    transform: translateY(-1px);
  }

  svg {
    font-size: 14px;
  }
`;

const AreasList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-height: 400px;
  overflow-y: auto;
`;

const AreaCard = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 15px;
  gap: 15px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const AreaIcon = styled.div`
  svg {
    font-size: 2.5rem;
  }
`;

const AreaInfo = styled.div`
  flex: 1;
`;

const AreaName = styled.h4`
  margin: 0 0 5px 0;
  color: ${({ theme }) => theme.colortitlecard};
`;

const AreaLocation = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
  margin-bottom: 5px;
`;

const AreaDescription = styled.p`
  margin: 5px 0;
  color: ${({ theme }) => theme.colorSubtitle};
  font-size: ${({ theme }) => theme.fontsm};
`;

const AreaPrice = styled.div`
  font-weight: bold;
  color: ${({ theme }) => theme.color1};
  font-size: ${({ theme }) => theme.fontmd};
`;

const AreaActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ReserveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  background: ${({ theme }) => theme.color1};
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }
`;

const CalendarSection = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const CalendarPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: ${({ theme }) => theme.colorSubtitle};
  text-align: center;
  
  p {
    margin: 10px 0 5px 0;
  }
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
    padding: 10px;
    border: 1px solid ${({ theme }) => theme.color2};
    border-radius: 6px;
    background: ${({ theme }) => theme.bg2};
    color: ${({ theme }) => theme.text};
    font-size: ${({ theme }) => theme.fontmd};
    
    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.color1};
    }
  }
`;

const ModalActions = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.color2};
`;

const CancelButton = styled.button`
  padding: 10px 20px;
  border: 1px solid ${({ theme }) => theme.color2};
  background: transparent;
  color: ${({ theme }) => theme.text};
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ theme }) => theme.bg2};
  }
`;

const SubmitButton = styled.button`
  padding: 10px 20px;
  background: ${({ theme }) => theme.color1};
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ theme }) => theme.primary};
  }
`;