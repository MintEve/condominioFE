import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RecuperarPassword() {
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [codigo, setCodigo] = useState('');
  const [nuevaPassword, setNuevaPassword] = useState('');
  
  const [paso, setPaso] = useState(1); 
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const pedirCodigo = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('');

    try {
      const respuesta = await fetch('http://127.0.0.1:8000/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: email })
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        setMensaje('✅ ' + datos.mensaje);
        setPaso(2); 
      } else {
        setMensaje('❌ Error: Verifica que el correo exista.');
      }
    } catch (error) {
      setMensaje('❌ Error de conexión.');
    } finally {
      setCargando(false);
    }
  };

  // Función para enviar el código y la nueva contraseña 
  const cambiarPassword = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('');

    try {
      const respuesta = await fetch('http://127.0.0.1:8000/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: email, code: codigo, password: nuevaPassword })
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        setMensaje('✅ ' + datos.mensaje);
        // Esperamos 2.5 segundos para que lea que sus sesiones se cerraron y lo mandamos al Login
        setTimeout(() => {
          navigate('/');
        }, 2500);
      } else {
        setMensaje('❌ ' + datos.mensaje);
      }
    } catch (error) {
      setMensaje('❌ Error al cambiar la contraseña.');
    } finally {
      setCargando(false);
    }
  };

  const inputStyle = {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    backgroundColor: '#203642',
    color: 'white' 
  };

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#DFEDF5', fontFamily: 'sans-serif' }}>
      <div style={{ width: '320px', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', backgroundColor: '#fff' }}>
        
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>
          Recuperar Contraseña
        </h2>

        {/*PETICIÓN CORREO PARA RECUPERAR CONTRASEÑA*/}
        {paso === 1 && (
          <form onSubmit={pedirCodigo} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <p style={{ fontSize: '14px', color: '#666', textAlign: 'center', margin: '0' }}>
              Ingresa tu correo y te enviaremos un código de 6 dígitos.
            </p>
            <input 
              type="email" 
              placeholder="Tu correo registrado" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}   
            />
            <button 
              type="submit" 
              disabled={cargando} 
              style={{ padding: '10px', borderRadius: '6px', backgroundColor: cargando ? '#aaa' : '#007BFF', color: 'white', border: 'none', fontWeight: 'bold', cursor: cargando ? 'not-allowed' : 'pointer' }}
            >
              {cargando ? 'Enviando...' : 'Enviar Código'}
            </button>
            <span onClick={() => navigate('/')} style={{ color: '#666', cursor: 'pointer', fontSize: '14px', textAlign: 'center', textDecoration: 'underline' }}>Volver al Login</span>
          </form>
        )}

        {/* CAMBIAR CONTRASEÑA*/}
        {paso === 2 && (
          <form onSubmit={cambiarPassword} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <p style={{ fontSize: '14px', color: '#666', textAlign: 'center', margin: '0' }}>
              Revisa tu correo <b>{email}</b> e ingresa el código.
            </p>
            <input 
              type="text" 
              placeholder="Código de 6 dígitos" 
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              required
              maxLength="6"
              style={inputStyle}   
            />
            <input 
              type="password" 
              placeholder="Nueva Contraseña (min. 6 letras)" 
              value={nuevaPassword}
              onChange={(e) => setNuevaPassword(e.target.value)}
              required
              minLength="6"
              style={inputStyle}   
            />
            <button 
              type="submit" 
              disabled={cargando} 
              style={{ padding: '10px', borderRadius: '6px', backgroundColor: cargando ? '#aaa' : '#28a745', color: 'white', border: 'none', fontWeight: 'bold', cursor: cargando ? 'not-allowed' : 'pointer' }}
            >
              {cargando ? 'Guardando...' : 'Guardar Nueva Contraseña'}
            </button>
          </form>
        )}

        {/* Mensajes de Alerta */}
        {mensaje && (
          <p style={{ marginTop: '15px', padding: '10px', borderRadius: '6px', textAlign: 'center', fontSize: '14px', backgroundColor: '#3F4D5C', color: 'white' }}>
            {mensaje}
          </p>
        )}
      </div>
    </div>
  );
}