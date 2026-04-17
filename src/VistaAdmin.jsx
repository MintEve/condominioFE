import { useState } from 'react';

export default function VistaAdmin() {
    const [aviso, setAviso] = useState('');
    const token = localStorage.getItem('token');

    const enviarAviso = async (e) => {
        e.preventDefault();
        try {
            await fetch('http://127.0.0.1:8000/api/notices', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ mensaje: aviso })
            });
            setAviso(''); // Limpiamos la caja
            alert('¡Aviso enviado a todos los residentes!');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div style={{ backgroundColor: '#383B59', padding: '20px', borderRadius: '8px' }}>
            <h3>Panel de Control de Administrador</h3>
            
            <div style={{ marginTop: '20px', backgroundColor: '#9A9DAD', padding: '15px', borderRadius: '8px' }}>
                <h4>Enviar Notificación a Residentes</h4>
                <form onSubmit={enviarAviso} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <textarea 
                        value={aviso}
                        onChange={(e) => setAviso(e.target.value)}
                        placeholder="Escribe un aviso importante (ej. El agua se cortará a las 5pm)..."
                        style={{ padding: '10px', borderRadius: '5px', minHeight: '80px', border: '1px solid #ccc' }}
                        required
                    />
                    <button type="submit" style={{ padding: '10px', backgroundColor: '#19781D', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
                        Enviar Aviso Masivo
                    </button>
                </form>
            </div>
        </div>
    );
}