import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'; // 1. Importamos Navigate
import Login from './components/Login';
import Inicio from './Inicio';
import RecuperarPassword from './RecuperarPassword'; // Importarlo arriba

function RutaProtegida({children}){
  const token=localStorage.getItem('token');
  // si no hay token, lo manda al login inmediatamente
  if(!token){
    return<Navigate to="/"/>; 
  }
  // Si hay token, lo dejamos pasar y mostramos el componente
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/*Ruta Pública*/}
        <Route path="/" element={<Login />} />
        <Route path="/recuperar" element={<RecuperarPassword />} />

        {/*Ruta Protegida*/}
        <Route 
          path="/inicio" 
          element={
            <RutaProtegida>
              <Inicio />
            </RutaProtegida>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;