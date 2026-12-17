import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import AuthForm from './pages/auth';
import Home from './pages/home';
import NotFound from './pages/not-found';


function App() {
  
  return (
<Router>
      <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<AuthForm />} />
      <Route path="/home" element={<Home />} /> 
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>

  );
}

export default App
