import React, { useState, useEffect, useRef } from "react";
import { getData } from "../services/fetch";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState('');
  const navRef = useRef(null);
  const navigate = useNavigate()

  // Ajustar menú según ancho de pantalla
  useEffect(() => {
    function ajustarMenu() {
      if (!navRef.current) return;
      if (window.innerWidth >= 768) {
        navRef.current.setAttribute("open", "");
      } else {
        navRef.current.removeAttribute("open");
      }
    }

    ajustarMenu(); // ejecutar al montar
    window.addEventListener("resize", ajustarMenu);
    return () => window.removeEventListener("resize", ajustarMenu);
  }, []);

  async function traerUsuarios() {
    const usuarios = await getData("usuarios");
    let usuarioValido = undefined;
    if (Array.isArray(usuarios)) {
      usuarioValido = usuarios.find(
        (u) =>
          String(u?.correo || "").toLowerCase().trim() === correo.toLowerCase().trim() &&
          String(u?.clave || "") === clave
      );
    }
    return usuarioValido;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const usuarios = await getData("usuarios");
    console.log(usuarios);

    const validarUsuario = usuarios.find(
      (u) => u.correo === email && u.clave === password
    );
    console.log(validarUsuario);

    if (validarUsuario) {
      // Guardar el id del usuario en localStorage con la key "token"
      localStorage.setItem("token", validarUsuario.id);

      setFeedback("¡Inicio de sesión exitoso!");
      navigate("/Contenido");
    } else {
      setFeedback("Correo o contraseña incorrectos.");
    }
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
            <details role="group" id="main-nav" ref={navRef}>
              <summary aria-label="Abrir menú">Menú</summary>
              <ul>
                <li><a href="/">Inicio</a></li>
                <li><a href="/contenido">Contenido</a></li>
                <li><a href="/Perfil">Perfil</a></li>
                <li><a href="/reservar">Reservar</a></li>
              </ul>
            </details>
          </nav>
        </div>
      </header>
      <main>
        <section aria-labelledby="login-title">
          <article role="form">
            <header>
              <h1 id="login-title">Inicia sesión</h1>
              <p id="login-subtitle">o crea tu cuenta para reservar mentorías</p>
            </header>

            <form
              aria-describedby="login-subtitle"
              noValidate
              onSubmit={handleSubmit}
            >
              <fieldset>
                <legend className="sr-only">Credenciales</legend>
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
                    autoComplete="current-password"
                    required
                    aria-required="true"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                </div>
                <div
                  aria-live="polite"
                  aria-atomic="true"
                  id="form-feedback"
                  style={{ color: "red", marginTop: "0.5rem" }}
                >
                  {feedback}
                </div>
                <button type="submit">Entrar</button>
              </fieldset>
            </form>
            <footer>
              <a href="/registro">Crear cuenta</a>
            </footer>
          </article>
        </section>
      </main>
      <footer aria-label="Información del sitio" />
    </div>
  );
}

export default LoginPage;
