import { useState, useEffect } from 'react';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

// configurar larevel echo para escuchar pusher
window.Pusher = Pusher;
const echo = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST,
    wsPort: import.meta.env.VITE_REVERB_PORT,
    wssPort: import.meta.env.VITE_REVERB_PORT,
    forceTLS: import.meta.env.VITE_REVERB_SCHEME === 'https',
    enabledTransports: ['ws', 'wss'],
});

export default function VistaResidente() {
    const [mensajes, setMensajes] = useState([]);
    const [nuevoMensaje, setNuevoMensaje] = useState('');
    const token = localStorage.getItem('token');

    useEffect(() => {
        obtenerHistorial();

        const canal = echo.channel('chat-condominio');
        
        canal.listen('.nuevo-mensaje', (evento) => {
            console.log("¡Llegó un mensaje por radio!", evento.message);
            setMensajes((mensajesAnteriores) => [...mensajesAnteriores, evento.message]);
        });

        return () => {
            echo.leaveChannel('chat-condominio');
        };
    }, []);

    const obtenerHistorial = async () => {
        try {
            const respuesta = await fetch('http://127.0.0.1:8000/api/messages', {
                headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
            });
            const datos = await respuesta.json();
            setMensajes(datos);
        } catch (error) {
            console.error("Error al cargar historial", error);
        }
    };

    const enviarMensaje = async (e) => {
        e.preventDefault();
        if (!nuevoMensaje.trim()) return;

        try {
            await fetch('http://127.0.0.1:8000/api/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ content: nuevoMensaje })
            });
            
            setNuevoMensaje('');
        } catch (error) {
            console.error("Error al enviar", error);
        }
    };

    const [avisos, setAvisos] = useState([]); // historial de avisos

    useEffect(() => {

        // Pedimos el historial de avisos al entrar
        fetch('http://127.0.0.1:8000/api/notices', {
            headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
        }).then(res => res.json()).then(datos => setAvisos(datos));

        // escuchamos el canal
        const canalAvisos = echo.channel('avisos-condominio');
        canalAvisos.listen('.nuevo-aviso', (evento) => {
            console.log("¡Nuevo aviso del admin!", evento.notice);
            // muestra notificacion asincrona con ventanita
            alert(" NUEVO AVISO DEL ADMINISTRADOR:\n\n" + evento.notice.mensaje);
            // se manda a la lista de eventos
            setAvisos((viejos) => [evento.notice, ...viejos]);
        });

        return () => {
            // ... (tu limpieza del chat) ...
            echo.leaveChannel('avisos-condominio');
        };
    }, []);

    return (
        
        <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
            
            <div style={{ backgroundColor: '#ffffff', width: '100%', maxWidth: '650px', padding: '25px', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                
                <h3 style={{ textAlign: 'center', color: '#374151', marginTop: '0', marginBottom: '20px', fontSize: '22px', borderBottom: '1px solid #f3f4f6', paddingBottom: '15px' }}>
                    💬 Chat del Condominio
                </h3>
                
                <div style={{ backgroundColor: '#f9fafb', height: '400px', overflowY: 'auto', padding: '20px', borderRadius: '8px', border: '1px solid #e5e7eb', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    
                    {mensajes.length === 0 ? (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                            <p style={{ color: '#9ca3af', fontStyle: 'italic' }}>No hay mensajes aún. ¡Sé el primero en saludar!</p>
                        </div>
                    ) : (
                        mensajes.map((msg, index) => (
                            <div key={index} style={{ backgroundColor: '#ffffff', padding: '12px 16px', borderRadius: '10px', alignSelf: 'flex-start', maxWidth: '85%', border: '1px solid #f3f4f6', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                                <strong style={{ color: '#6b7280', fontSize: '13px', display: 'block', marginBottom: '4px' }}>
                                    {msg.user?.email || 'Usuario'}
                                </strong>
                                <p style={{ margin: '0', fontSize: '15px', color: '#1f2937', lineHeight: '1.4' }}>
                                    {msg.content}
                                </p>
                            </div>
                        ))
                    )}
                </div>

                <form onSubmit={enviarMensaje} style={{ display: 'flex', gap: '12px' }}>
                    <input 
                        type="text" 
                        value={nuevoMensaje}
                        onChange={(e) => setNuevoMensaje(e.target.value)}
                        placeholder="Escribe un mensaje aquí..."
                        style={{ flex: 1, padding: '14px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#ffffff', color: '#1f2937', fontSize: '15px', outline: 'none' }}
                    />
                    <button type="submit" style={{ padding: '0 25px', backgroundColor: '#4b5563', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        Enviar
                    </button>
                </form>
        <div style={{ backgroundColor: '#fff', borderLeft: '4px solid #dc3545', padding: '15px', marginBottom: '20px', borderRadius: '5px' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#dc3545' }}>🔔 Últimos Avisos del Administrador</h4>
                <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#555' }}>
                    {avisos.length === 0 ? <li>No hay avisos recientes.</li> : 
                    avisos.map((aviso, i) => <li key={i}>{aviso.mensaje}</li>)
                    }
                </ul>
            </div>
            </div>
        </div>
    );
}