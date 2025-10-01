import React from "react";
import { useNavigate } from "react-router-dom";
import { postData } from "../services/fetch";
import "../styles/Index3.css"


export default function Mentores() {

  const PerfilValeriaCampos = (
    <ul>
      <li>Doctora en Educación (UNAM); Maestra en Tecnología Educativa (UPN).</li>
      <li>Especialidades: micro-aprendizaje, evaluación por competencias, rediseño de cursos online.</li>
      <li>Experiencia: 1+ años; Idiomas: ES, EN; Tarifa base: 55 USD/h (becas −40% para docentes públicos).</li>
      <li>Disponibilidad: Lun–Jue 16:00–21:00 UTC; sábados alternos 14:00–18:00.</li>
      <li>Objetivo modelo: diseñar y pilotear una rúbrica analítica en 4 semanas.</li>
    </ul>
  );

  const PerfilIngMateoRivas = (
    <ul>
      <li>Ing. Industrial (TEC); Certificación avanzada en Data Science (MITx).</li>
      <li>Especialidades: analítica de producto, A/B testing, métricas norte.</li>
      <li>Experiencia: 12 años; Idiomas: ES, EN, FR, AR; Tarifa: 60 USD/h.</li>
      <li>Disponibilidad: Lun–Miér 08:00–14:00 UTC; dom 17:00–20:00.</li>
      <li>Objetivo modelo: pitch de 5 min con rúbrica ≥4/5 en 2 iteraciones.</li>
    </ul>
  );
    const PerfilAishaBenSaid = (
    <ul>
      <li>Maestra en Lingüística Aplicada (U. de Granada).</li>
      <li>Especialidades: presentaciones ejecutivas, escritura clara, comunicación intercultural.</li>
      <li>Experiencia: 8 años; Idiomas: ES, EN, PT; Tarifa: 85 USD/h.</li>
      <li>Disponibilidad: Mar–Vie 12:00–18:00 UTC.</li>
      <li>Objetivo modelo: lanzar experimento A/B con potencia ≥ 80% en 3 semanas.</li>
    </ul>
  );
   const PerfilSofiaHernandez = (
    <ul>
      <li>Lic. en Administración; PMP, Scrum Master.</li>
      <li>Especialidades: 30–60–90 días, roadmaps, OKR y alineación transversal.</li>
      <li>Experiencia: 9 años; Idiomas: ES, EN; Tarifa: 70 USD/h.</li>
      <li>Disponibilidad: Lun–Vie 15:00–20:00 UTC.</li>
      <li>Objetivo modelo: implementar cadencia ágil con adherence ≥80% en 4 semanas.</li>
    </ul>
  );
     const PerfilDiegoKawabata = (
    <ul>
      <li>Maestría en Seguridad Informática (UBA); ISO 27001 Lead Implementer.</li>
      <li>Especialidades: hardening de APIs, gestión de incidentes, políticas de datos.</li>
      <li>Experiencia: 11 años; Idiomas: ES, EN, JA; Tarifa: 95 USD/h.</li>
      <li>Disponibilidad: Mar–Sáb 01:00–05:00 y 19:00–22:00 UTC.</li>
      <li>Objetivo modelo: playbook de respuesta a incidente P1 probado en 30 días.</li>
    </ul>
  );
 const mentors = [
    {
      name: "Dra. Valeria Campos",
      role: "Diseño instruccional",
      InformacionLaboral: PerfilValeriaCampos,
      rate: 55,
    },
    {
      name: "Ing. Mateo Rivas",
      role: "Ciencia de datos",
      InformacionLaboral: PerfilIngMateoRivas,
      rate: 85,
    },
    
    { name: "Mtra. Aisha Ben Said",
      role: "Comunicación profesional y oratoria", 
      InformacionLaboral: PerfilAishaBenSaid,
      rate: 60 
    },
    { name: "Lic. Sofía Hernández",
      role: "Gestión ágil", 
      InformacionLaboral: PerfilSofiaHernandez,
      rate: 70
    },
    { name: "Mtro. Diego Kawabata",
      role: "Ciberseguridad", 
      InformacionLaboral: PerfilDiegoKawabata,
      rate: 95 },
  ];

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
                <li><a aria-current="page" href="/contenido">Contenido</a></li>
                <li><a href="/perfil">Perfil</a></li>
                <li><a href="/reservar">Reservar</a></li>
              </ul>
            </details>
          </nav>
        </div>
      </header>
      <main>
        <div>
          {/* Filtros */}
          <aside aria-labelledby="filters-title">
            <h2 id="filters-title">Filtros</h2>
            <form
              role="search"
              aria-label="Buscar especialidad o nombre"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="q" className="sr-only">
                Buscar especialidad o nombre
              </label>
              <input
                id="q"
                name="q"
                type="search"
                placeholder="Ej. A/B, Comunicación, Scrum"
                inputMode="search"
                autoComplete="off"
              />
            </form>
          </aside>
          <section aria-labelledby="mentors-title" role="region">
            <h2 id="mentors-title">Mentores</h2>
            <div role="list">
              {mentors.map((m) => (
                <article role="listitem" key={m.name || "placeholder"}>
                  <div>
                    <span aria-hidden="true">🟦</span>
                    <div>
                      <h3>{m.name ? m.name : <span>—</span>}</h3>
                      <p>{m.role ? m.role : <span>—</span>}</p>
                      {m.InformacionLaboral ? (
                        <div>{m.InformacionLaboral}</div>
                      ) : (
                        <span className="sr-only">Sin detalle adicional</span>
                      )}
                    </div>
                  </div>
                  <p>
                    {m.rate !== null ? (
                      <>
                        ${m.rate}
                        <span aria-label="por hora">/h</span>
                      </>
                    ) : (
                      <span>—</span>
                    )}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer aria-label="Información del sitio" />
    </div>
  );
}