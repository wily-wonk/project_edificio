import styled from 'styled-components';
import { useState, useEffect } from 'react';
import { FaHardHat, FaUserPlus, FaDollarSign, FaUser, FaEdit, FaClipboardList } from 'react-icons/fa';

export function Empleados() {
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setEmpleados([
      {
        id: 1,
        nombres: 'Juan',
        apellidos: 'Pérez',
        cargo: 'Conserje',
        turno: 'Mañana',
        sueldo: 1200.00,
        telefono: '+51 987654321',
        estado: 'activo'
      },
      {
        id: 2,
        nombres: 'María',
        apellidos: 'González',
        cargo: 'Limpieza',
        turno: 'Tarde',
        sueldo: 1000.00,
        telefono: '+51 987654322',
        estado: 'activo'
      }
    ]);
    setLoading(false);
  }, []);

  return (
    <Container>
      <Header>
        <Title>
          <FaHardHat style={{ marginRight: '10px' }} />
          Gestión de Empleados
        </Title>
        <NewButton>
          <FaUserPlus style={{ marginRight: '5px' }} />
          Nuevo Empleado
        </NewButton>
      </Header>

      <StatsGrid>
        <StatCard>
          <FaHardHat style={{ fontSize: '3rem', marginRight: '15px' }} />
          <div>
            <h4>Total Empleados</h4>
            <h2 style={{ color: '#1cb0f6' }}>{empleados.length}</h2>
          </div>
        </StatCard>
        
        <StatCard>
          <FaDollarSign style={{ fontSize: '3rem', marginRight: '15px' }} />
          <div>
            <h4>Nómina Total</h4>
            <h2 style={{ color: '#1cb0f6' }}>S/. {empleados.reduce((total, emp) => total + emp.sueldo, 0).toLocaleString()}</h2>
          </div>
        </StatCard>
      </StatsGrid>

      <ContentContainer>
        <h3>Personal del Edificio</h3>
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <EmpleadosGrid>
            {empleados.map((empleado) => (
              <EmpleadoCard key={empleado.id}>
                <EmpleadoHeader>
                  <EmpleadoAvatar>
                    <FaUser />
                  </EmpleadoAvatar>
                  <EmpleadoInfo>
                    <h4>{empleado.nombres} {empleado.apellidos}</h4>
                    <p>{empleado.cargo}</p>
                    <SalaryBadge>S/. {empleado.sueldo.toLocaleString()}</SalaryBadge>
                  </EmpleadoInfo>
                </EmpleadoHeader>
                
                <EmpleadoDetails>
                  <DetailRow>
                    <span>Turno:</span>
                    <strong>{empleado.turno}</strong>
                  </DetailRow>
                  <DetailRow>
                    <span>Teléfono:</span>
                    <strong>{empleado.telefono}</strong>
                  </DetailRow>
                </EmpleadoDetails>
                
                <EmpleadoActions>
                  <ActionButton>
                    <FaEdit />
                  </ActionButton>
                  <ActionButton>
                    <FaClipboardList />
                  </ActionButton>
                </EmpleadoActions>
              </EmpleadoCard>
            ))}
          </EmpleadosGrid>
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

const EmpleadosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 15px;
`;

const EmpleadoCard = styled.div`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.bg4};
  border-radius: 10px;
  padding: 20px;
`;

const EmpleadoHeader = styled.div`
  display: flex;
  align-items: center;
`;

const EmpleadoAvatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${({ theme }) => theme.color1};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  
  svg {
    font-size: 24px;
  }
`;

const EmpleadoInfo = styled.div`
  margin-left: 15px;
`;

const SalaryBadge = styled.span`
  display: inline-block;
  padding: 4px 8px;
  background: ${({ theme }) => theme.bg6};
  color: white;
  border-radius: 15px;
  font-size: 14px;
  margin-top: 5px;
`;

const EmpleadoDetails = styled.div``;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
`;

const EmpleadoActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`;

const ActionButton = styled.button`
  padding: 8px;
  border: none;
  border-radius: 6px;
  background: ${({ theme }) => theme.bg6};
  cursor: pointer;
  
  svg {
    font-size: 16px;
  }
`;