import React, { useState } from 'react';
import axios from 'axios';
import { CSSTransition } from 'react-transition-group';
import './transitions.css';

const RecuperarPassword = ({ setVistaActual }) => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState(null);

    const enviarCorreoRecuperacion = async (e) => {
        e.preventDefault();
        if (!email) {
            setStatusMessage({ type: 'error', text: 'Ingresa tu correo' });
            return setTimeout(() => setStatusMessage(null), 3000);
        }

        setIsLoading(true);

        try {
            await axios.post('http://127.0.0.1:8000/api/forgot-password', { email });
            setStatusMessage({ type: 'success', text: 'Enlace enviado a tu correo. Revisa tu bandeja.' });
        } catch (err) {
            setStatusMessage({ type: 'error', text: 'Error: Verifica que el correo exista.' });
        } finally {
            setIsLoading(false);
            setTimeout(() => setStatusMessage(null), 5000);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', position: 'relative' }}>
            
            <CSSTransition in={statusMessage !== null} timeout={300} classNames="alert" unmountOnExit>
                <div style={{
                    position: 'absolute', top: '-60px', left: '0', right: '0', padding: '10px',
                    borderRadius: '8px', textAlign: 'center', color: 'white', fontWeight: 'bold',
                    backgroundColor: statusMessage?.type === 'success' ? '#2ecc71' : '#e74c3c'
                }}>
                    {statusMessage?.text}
                </div>
            </CSSTransition>

            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <h2 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '10px' }}>Recuperar Contraseña</h2>
                <p style={{ textAlign: 'center', color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '20px' }}>
                    Ingresa tu correo y te enviaremos un enlace para restablecerla.
                </p>
                
                <form onSubmit={enviarCorreoRecuperacion} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <input 
                        type="email" placeholder="Correo electrónico" 
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
                    />
                    <button 
                        type="submit" disabled={isLoading}
                        style={{ 
                            backgroundColor: isLoading ? '#95a5a6' : '#3498db', color: 'white', 
                            padding: '12px', border: 'none', borderRadius: '8px', 
                            cursor: isLoading ? 'not-allowed' : 'pointer', fontWeight: 'bold' 
                        }}
                    >
                        {isLoading ? 'Enviando...' : 'Enviar enlace'}
                    </button>
                </form>

                <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem' }}>
                    <a href="#" onClick={(e) => { e.preventDefault(); setVistaActual('login'); }} style={{ color: '#7f8c8d', textDecoration: 'none' }}>
                        Volver al inicio de sesión
                    </a>
                </div>
            </div>
        </div>
    );
};

export default RecuperarPassword;