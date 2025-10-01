import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Registro from "../pages/paginaregistro";
import PagInicio from "../pages/PagInicio";
import Reservar from "../components/Reservar";
import Mentores from "../components/Mentores";
import Perfil from "../pages/perfil";
import PrivateRoute from "./PrivateRoute";

function Routing() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PagInicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/Reservar" element={<PrivateRoute><Reservar /></PrivateRoute>} />
        <Route path="/Contenido" element={<PrivateRoute><Mentores /></PrivateRoute>} />
        <Route path="/Perfil" element={<PrivateRoute><Perfil /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default Routing;
