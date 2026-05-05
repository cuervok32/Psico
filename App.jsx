import { AuthProvider } from './context/AuthContext'
import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Apoyo from './pages/Apoyo'
import RecursosGuiados from './pages/RecursosGuiados'  // ← Importar
import Login from './pages/Login'
import Registro from './pages/Registro'
import Dashboard from './pages/Dashboard'
import AgendarCita from './pages/AgendarCita'
import ProtectedRoute from './components/Auth/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apoyo" element={<Apoyo />} />
          <Route path="/recursos" element={<RecursosGuiados />} />  
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        
          <Route 
            path="/agendar-cita" 
            element={
              <ProtectedRoute>
                <AgendarCita />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
      <Footer />
    </AuthProvider>
  );
}

export default App;