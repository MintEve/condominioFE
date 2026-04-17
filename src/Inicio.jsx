import { useNavigate } from 'react-router-dom';
import VistaAdmin from './VistaAdmin';       
import VistaResidente from './VistaResidente';

export default function Inicio() {
    const navigate = useNavigate();
    const rol = localStorage.getItem('rol');
    const nombre = localStorage.getItem('nombre');

    // Aquí CREAMOS la función que hace el cierre de sesión
    const cerrarSesion = async () => {
    const token = localStorage.getItem('token');

   /*  // 1. Le avisamos al Backend (opcional pero profesional)
    await fetch('http://127.0.0.1:8000/api/logout', { //RUTA API QUE SE CREÓ EN EL BACKEND
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`, // ENVIAMOS TOKEN PARA QUE SEPA QUIEN ES
            'Accept': 'application/json'
        }
    }); */

    // 2. limpiar nuestra storage local
    localStorage.removeItem('token');
    localStorage.removeItem('rol');

    navigate('/');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      
  {/*BARRA DE NAVEGACIÓN */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px', marginBottom: '20px' }}>
          {/*saludo personalizado */}
          <h2>Hola, <span style={{ color: '#007BFF', textTransform: 'capitalize' }}>{nombre}</span></h2>
          
          <button onClick={cerrarSesion} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
             Cerrar Sesión
          </button>
      </div>

      {/* Si el rol es admin, muestra el componente VistaAdmin. Si no, muestra VistaResidente */}
      {rol === 'admin' ? <VistaAdmin /> : <VistaResidente />}
      
    </div>
  );
}