import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import './App.css'
//import Countdown from "./components/countdown";
import 'bootstrap/dist/css/bootstrap.min.css';
import AuthForm from './auth';
import Home from './home';


function App() {
  
  return (
<Router>
      <Routes>
      <Route path="/home" element={<Home />} /> 
        <Route path="/login" element={<AuthForm />} />
        {/* Catch-all 404 route: matches any URL the routes above don't */}
        {/*<Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Router>

  );
}

export default App
