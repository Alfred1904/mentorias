import React from "react";
import LoginPage from "../components/inicio";
import FormRegistro from "../components/FormRegistro";

export default function Registro() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#e3f2fd",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{
        background: "#fff",
        padding: "2rem",
        borderRadius: "20px",
        boxShadow: "0 2px 16px #0001",
        minWidth: "340px"
      }}>
        <h2 style={{ margin: 0, fontWeight: "bold", color: "#14304a" }}>Crear cuenta</h2>
        <div style={{ color: "#888", fontSize: "1rem", marginBottom: "1rem" }}>Completa tus datos para registrarte</div>
        <FormRegistro />
     
      </div>
    </div>
  );
}