import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postData } from "../services/fetch";

export default function FormRegistro() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [feedback, setFeedback] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || !nombre) {
      setFeedback("Completa todos los campos.");
      return;
    }
    const objUsuario = {
      correo: email,
      clave:password,
      nombre: nombre
    }
    await postData("usuarios", objUsuario);
    setFeedback("¡Registro exitoso!");
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div role="application">
      <header>
        <div>
          <a href="/" aria-label="Ir al inicio: Centro de Mentorías">
            <span aria-hidden="true">🟦</span>
            <strong>Centro de Mentorías</strong>
          </a>
          <nav aria-label="Navegación principal">
            <details role="group">
              <summary aria-label="Abrir menú">Menú</summary>
              <ul>
                <li><a href="/">Inicio</a></li>
                <li><a href="/contenido">Contenido</a></li>
                <li><a href="/perfil">Perfil</a></li>
                <li>
                  <a href="/reservar">Reservar</a>
                </li>
              </ul>
            </details>
          </nav>
        </div>
      </header>
      <main>
        <section aria-labelledby="registro-title">
          <article role="form">
            <header>
              <h1 id="registro-title">Crear cuenta</h1>
              <p id="registro-subtitle">Completa tus datos para registrarte</p>
            </header>

            <form
              aria-describedby="registro-subtitle"
              noValidate
              onSubmit={handleSubmit}
            >
              <fieldset>
                <legend className="sr-only">Datos de registro</legend>
                <div>
                  <label htmlFor="nombre">Nombre</label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    placeholder="Tu nombre"
                    autoComplete="name"
                    required
                    aria-required="true"
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="email">Correo</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="tucorreo@ejemplo.com"
                    inputMode="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="password">Contraseña</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    required
                    aria-required="true"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                </div>
                <div aria-live="polite" aria-atomic="true" id="form-feedback" style={{ color: "green", marginTop: "0.5rem" }}>
                  {feedback}
                </div>
                <button type="submit">Registrarse</button>
              </fieldset>
            </form>
            <footer>
              <a href="/" onClick={e => {e.preventDefault(); navigate("/");}}>¿Ya tienes cuenta? Inicia sesión</a>
            </footer>
          </article>
        </section>
      </main>
      <footer aria-label="Información del sitio" />
    </div>
  );
}