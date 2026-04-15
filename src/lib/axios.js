import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    withCredentials: true
});

// Interceptor para manejar tokens invalidados
instance.interceptors.response.use(
    (response) => response, 
    (error) => {
        if (error.response && error.response.status === 401) {
            // El token ya no es válido (fue eliminado en el BE)
            localStorage.removeItem('auth_token');
            window.location.href = '/login'; // Redirigir al inicio
        }
        return Promise.reject(error);
    }
);

export default instance;