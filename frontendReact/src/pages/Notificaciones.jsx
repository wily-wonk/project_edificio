import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaBell, FaPlus, FaEnvelope, FaSms, FaUser, FaClock, FaEnvelopeOpenText, FaShare, FaTrash, FaSpinner } from 'react-icons/fa';

export function Notificaciones() {
  const [notificaciones, setNotificaciones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setNotificaciones([
      {
        id: 1,
        canal: 'App',
        prioridad: 'alta',
        mensaje: 'Pago de mantenimiento vencido - Depto. 102',
        estado: 'no_leida',
        fecha: '2025-09-10 09:30',
        destinatario: 'María González'
      },
      {
        id: 2,
        canal: 'Email',
        prioridad: 'media',
        mensaje: 'Recordatorio: Reserva de salón confirmada para mañana',
        estado: 'enviada',
        fecha: '2025-09-10 08:15',
        destinatario: 'Carlos López'
      },
      {
        id: 3,
        canal: 'SMS',
        prioridad: 'baja',
        mensaje: 'Mantenimiento programado de ascensores el viernes',
        estado: 'enviada',
        fecha: '2025-09-09 16:45',
        destinatario: 'Todos los residentes'
      }
    ]);
    setLoading(false);
  }, []);

  const getPriorityColor = (prioridad) => {
    switch (prioridad) {
      case 'alta': return '#e74c3c';
      case 'media': return '#f39c12';
      case 'baja': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getChannelIcon = (canal) => {
    switch (canal) {
      case 'App': return FaBell;
      case 'Email': return FaEnvelope;
      case 'SMS': return FaSms;
      default: return FaBell;
    }
  };

  return (
    <Container>
      <Header>
        <Title>
          <FaBell style={{ marginRight: '10px' }} />
          Centro de Notificaciones
        </Title>
        <NewButton>
          <FaPlus style={{ marginRight: '5px' }} />
          Nueva Notificación
        </NewButton>
      </Header>

      <StatsGrid>
        <StatCard>
          <FaBell style={{ fontSize: '3rem', marginRight: '15px' }} />
          <div>
            <h4>Total Notificaciones</h4>
            <h2 style={{ color: '#1cb0f6' }}>{notificaciones.length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <FaEnvelopeOpenText style={{ fontSize: '3rem', marginRight: '15px' }} />
          <div>
            <h4>No Leídas</h4>
            <h2 style={{ color: '#1cb0f6' }}>{notificaciones.filter(n => !n.leida).length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <FaBell style={{ fontSize: '3rem', marginRight: '15px' }} />
          <div>
            <h4>Prioridad Alta</h4>
            <h2 style={{ color: '#1cb0f6' }}>{notificaciones.filter(n => n.prioridad === 'alta').length}</h2>
          </div>
        </StatCard>
      </StatsGrid>

      <ContentContainer>
        <SectionHeader>
          <h3>Historial de Notificaciones</h3>
          <p>Gestión de todas las comunicaciones enviadas</p>
        </SectionHeader>
        
        {loading ? (
          <LoadingContainer>
            <FaSpinner style={{ fontSize: '2rem' }} />
            <p>Cargando notificaciones...</p>
          </LoadingContainer>
        ) : (
          <NotificacionesList>
            {notificaciones.map((notificacion) => {
              const ChannelIconComponent = getChannelIcon(notificacion.canal);
              return (
                <NotificacionCard key={notificacion.id}>
                  <NotificacionHeader>
                    <PriorityBadge $priority={notificacion.prioridad}>
                      {notificacion.prioridad}
                    </PriorityBadge>
                    <NotificacionMeta>
                      <FaUser style={{ marginRight: '5px' }} />
                      {notificacion.destinatario}
                    </NotificacionMeta>
                    <NotificacionMeta>
                      <FaClock style={{ marginRight: '5px' }} />
                      {notificacion.fecha}
                    </NotificacionMeta>
                  </NotificacionHeader>
                  
                  <NotificacionContent>
                    <h4>{notificacion.titulo}</h4>
                    <p>{notificacion.mensaje}</p>
                    <StatusBadge $status={notificacion.estado}>
                      {notificacion.estado === 'enviado' && (
                        <FaEnvelopeOpenText />
                      )}
                      {notificacion.estado}
                    </StatusBadge>
                  </NotificacionContent>
                  
                  <NotificacionActions>
                    <ActionButton>
                      <FaShare />
                    </ActionButton>
                    <ActionButton>
                      <FaTrash />
                    </ActionButton>
                  </NotificacionActions>
                </NotificacionCard>
              );
            })}
          </NotificacionesList>
        )}
      </ContentContainer>

      <ChannelsSection>
        <SectionHeader>
          <h3>Canales de Comunicación</h3>
          <p>Configuración de canales activos</p>
        </SectionHeader>
        
        <ChannelsGrid>
          <ChannelCard>
            <ChannelIcon>
              <FaBell />
            </ChannelIcon>
            <ChannelInfo>
              <h4>Notificaciones App</h4>
              <p>Notificaciones push dentro de la aplicación</p>
              <ChannelStatus $active={true}>Activo</ChannelStatus>
            </ChannelInfo>
          </ChannelCard>
          
          <ChannelCard>
            <ChannelIcon>
              <FaEnvelope />
            </ChannelIcon>
            <ChannelInfo>
              <h4>Email</h4>
              <p>Notificaciones por correo electrónico</p>
              <ChannelStatus $active={true}>Activo</ChannelStatus>
            </ChannelInfo>
          </ChannelCard>
          
          <ChannelCard>
            <ChannelIcon>
              <FaSms />
            </ChannelIcon>
            <ChannelInfo>
              <h4>SMS</h4>
              <p>Mensajes de texto para alertas críticas</p>
              <ChannelStatus $active={false}>Inactivo</ChannelStatus>
            </ChannelInfo>
          </ChannelCard>
        </ChannelsGrid>
      </ChannelsSection>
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

const Title = styled.h1`
  display: flex;
  align-items: center;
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

const ContentContainer = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
`;

const SectionHeader = styled.div`
  margin-bottom: 20px;
  
  h3 {
    margin: 0 0 5px 0;
    color: ${({ theme }) => theme.colortitlecard};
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

const NotificacionesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const NotificacionCard = styled.div`
  border: 1px solid ${({ theme }) => theme.color2};
  border-left: 4px solid ${({ $prioridad }) => {
    switch ($prioridad) {
      case 'alta': return '#e74c3c';
      case 'media': return '#f39c12';
      case 'baja': return '#27ae60';
      default: return '#95a5a6';
    }
  }};
  border-radius: 10px;
  padding: 20px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-3px);
  }
`;

const NotificacionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const NotificacionMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const PriorityBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $priority }) => {
    switch ($priority) {
      case 'alta': return '#e74c3c';
      case 'media': return '#f39c12';
      case 'baja': return '#27ae60';
      default: return '#95a5a6';
    }
  }};
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $status }) => $status === 'enviado' ? '#27ae60' : '#e74c3c'};
  display: flex;
  align-items: center;
  gap: 5px;
`;

const NotificacionContent = styled.div`
  margin-bottom: 15px;
`;

const NotificacionActions = styled.div`
  display: flex;
  gap: 10px;
  padding-top: 15px;
  border-top: 1px solid ${({ theme }) => theme.color2};
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.color1};
  color: white;

  &:hover {
    transform: translateY(-2px);
  }

  svg {
    font-size: 14px;
  }
`;

const ChannelsSection = styled.div`
  background: ${({ theme }) => theme.bgcards};
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ChannelsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const ChannelCard = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.color2};
  border-radius: 10px;
  padding: 20px;
  gap: 15px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const ChannelIcon = styled.div`
  color: ${({ theme }) => theme.color1};
`;

const ChannelInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ChannelStatus = styled.span`
  padding: 4px 12px;
  border-radius: 15px;
  font-size: ${({ theme }) => theme.fontxs};
  font-weight: 600;
  color: white;
  background: ${({ $active }) => $active ? '#27ae60' : '#f39c12'};
`;
