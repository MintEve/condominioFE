import React, { useState } from 'react';
import axios from 'axios';
import { CSSTransition } from 'react-transition-group';
import './transitions.css'; // Reutilizamos las animaciones

const Login = ({ setVistaActual }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState(null);

    // Configuración vital para Sanctum
    axios.defaults.withCredentials = true;

    const iniciarSesion = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            setStatusMessage({ type: 'error', text: 'Llena todos los campos' });
            return setTimeout(() => setStatusMessage(null), 3000);
        }

        setIsLoading(true);

        try {
            // 1. Pedir permiso a Sanctum (CSRF Token)
            await axios.get('http://127.0.0.1:8000/sanctum/csrf-cookie');

            // 2. Enviar credenciales
            const res = await axios.post('http://127.0.0.1:8000/api/login', {
                email: email,
                password: password
            });

            // 3. Guardar el Token de acceso que nos dará Laravel
            localStorage.setItem('auth_token', res.data.token);
            
            setStatusMessage({ type: 'success', text: '¡Bienvenido!' });
            
            // Aquí podrías redirigir al chat o al panel principal después de 1 segundo
            setTimeout(() => {
                setStatusMessage(null);
                alert("Redirigiendo al sistema..."); // Sustituir por lógica real
            }, 1000);

        } catch (err) {
            console.error("Error de login:", err);
            setStatusMessage({ type: 'error', text: 'Credenciales incorrectas' });
            setTimeout(() => setStatusMessage(null), 3000);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', position: 'relative' }}>
            
            <CSSTransition in={statusMessage !== null} timeout={300} classNames="alert" unmountOnExit>
                <div style={{
                    position: 'absolute', top: '-50px', left: '0', right: '0', padding: '10px',
                    borderRadius: '8px', textAlign: 'center', color: 'white', fontWeight: 'bold',
                    backgroundColor: statusMessage?.type === 'success' ? '#2ecc71' : '#e74c3c'
                }}>
                    {statusMessage?.text}
                </div>
            </CSSTransition>

            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <h2 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '20px' }}>Iniciar Sesión</h2>
                
                <form onSubmit={iniciarSesion} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <input 
                        type="email" placeholder="Correo electrónico" 
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
                    />
                    <input 
                        type="password" placeholder="Contraseña" 
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
                    />
                    <button 
                        type="submit" disabled={isLoading}
                        style={{ 
                            backgroundColor: isLoading ? '#95a5a6' : '#128c7e', color: 'white', 
                            padding: '12px', border: 'none', borderRadius: '8px', 
                            cursor: isLoading ? 'not-allowed' : 'pointer', fontWeight: 'bold' 
                        }}
                    >
                        {isLoading ? 'Verificando...' : 'Entrar'}
                    </button>
                </form>

                <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem' }}>
                    <a href="#" onClick={(e) => { e.preventDefault(); setVistaActual('recuperar'); }} style={{ color: '#3498db', textDecoration: 'none' }}>
                        ¿Olvidaste tu contraseña?
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Login;