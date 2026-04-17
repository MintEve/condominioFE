import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const navigate = useNavigate(); 
  const manejarEnvio = async (e) => {
    e.preventDefault(); 
    
    setCargando(true); 
    setMensaje(''); 

    try {
        const respuesta = await fetch('http://127.0.0.1:8000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', // Le decimos que enviamos JSON
                'Accept': 'application/json'        // Y que esperamos JSON de vuelta
            },
            body: JSON.stringify({ email: email, password: password })
        });

        const datos = await respuesta.json();

        if (respuesta.ok) {
            localStorage.setItem('token', datos.token);
            localStorage.setItem('rol', datos.usuario.role); 

            const nombreUsuario = datos.usuario.name || datos.usuario.email.split('@')[0];
            localStorage.setItem('nombre', nombreUsuario);

            setMensaje('✅ ' + datos.mensaje); 
          setTimeout(() => {
            navigate('/inicio');
            }, 1000);

            console.log("Usuario que ingresó:", datos.usuario);       
       
          } else {
            setMensaje('❌ ' + datos.mensaje);
        }
    } catch (error) {
        setMensaje('❌ Error al conectar con el servidor.');
    } finally {
        setCargando(false);
    }
  };

 return (
  <div style={{
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#DFEDF5',
    fontFamily: 'sans-serif'
  }}>
    
    <div style={{
      width: '320px',
      padding: '25px',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      backgroundColor: '#fff'
    }}>
      
      <h2 style={{
        textAlign: 'center',
        marginBottom: '20px',
        color: '#333'
      }}>
        Acceso al Condominio
      </h2>

      <form 
        onSubmit={manejarEnvio} 
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }}
        
      >

        
        <input 
          type="email" 
          placeholder="Correo electrónico" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            backgroundColor: '#203642',
          }}   
          
        />
        
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            backgroundColor: '#203642',

          }}
        />

        <button 
          type="submit" 
          disabled={cargando} 
          style={{ 
            padding: '10px',
            borderRadius: '6px',
            backgroundColor: cargando ? '#aaa' : '#007BFF',
            color: 'white',
            border: 'none',
            fontWeight: 'bold',
            cursor: cargando ? 'not-allowed' : 'pointer'
          }}
        >
          {cargando ? 'Verificando...' : 'Entrar'}
        </button>
      </form>

              <div style={{ textAlign: 'center', marginTop: '15px' }}>
        <span 
          onClick={() => navigate('/recuperar')}
          style={{ color: '#007BFF', cursor: 'pointer', fontSize: '14px', textDecoration: 'underline' }}
        >
          ¿Olvidaste tu contraseña?
        </span>
      </div>

      {mensaje && (
        <p style={{
          marginTop: '15px',
          padding: '10px',
          borderRadius: '6px',
          backgroundColor: '#f5f5f5',
          textAlign: 'center',
          fontSize: '14px',
          backgroundColor: '#3F4D5C',

          
        }}>
          {mensaje}
        </p>
      )}
    </div>
  </div>
);
}