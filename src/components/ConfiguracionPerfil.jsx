const [form, setForm] = useState({
    current_password: '',
    new_password: '',
    new_password_confirmation: '' // Laravel busca este nombre exacto
});

const handleCambio = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
        const res = await axios.post('/cambiar-password', form);
        
        // ¡IMPORTANTE! Actualizamos el token local con el nuevo que nos dio el BE
        // para que este dispositivo NO se cierre.
        localStorage.setItem('auth_token', res.data.token);
        
        setStatusMessage("Contraseña actualizada. Otros dispositivos han sido desconectados.");
    } catch (err) {
        // Si el error es 401, el interceptor que hicimos antes te mandará al Login solito
    } finally {
        setIsLoading(false);
    }
};