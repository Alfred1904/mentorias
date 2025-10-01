import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postData } from "../services/fetch";

export default function Perfilcomp() {
  const principios = [
    "Equidad y acceso (low-bandwidth, becas, sensibilización a horarios laborales).",
    "Calidad con evidencia (SMART, rúbricas, portafolios).",
    "Vinculación y pertinencia (retos aplicados a organizaciones).",
    "Ética y protección de datos (consentimiento, minimización, transparencia en IA).",
    "Interculturalidad y bilingüismo (ES/EN y otros).",
  ];

  const okrs = [
    {
      objetivo: "Objetivo 1 — Equidad de acceso en todo el país",
      krs: [
        "KR1.1: ≥35% de participantes de cantones con IDS bajo/medio-bajo.",
        "KR1.2: ≥40% de becas a población prioritaria.",
        "KR1.3: ≥92% de sesiones low-bandwidth sin caídas >2 min.",
        "KR1.4: Piloto bilingüe ES/EN con ≥300 participantes y satisfacción ≥4.5/5.",
      ],
    },
    {
      objetivo: "Objetivo 2 — Resultados de aprendizaje verificables",
      krs: [
        "KR2.1: ≥75% de objetivos SMART alcanzados.",
        "KR2.2: Re-reserva ≥60%.",
        "KR2.3: Satisfacción ≥4.6/5 con ≥60% de comentarios útiles.",
        "KR2.4: ≥65% con evidencia validada (proyecto/certificación/KPI).",
      ],
    },
    {
      objetivo: "Objetivo 3 — Red de mentores certificada y diversa",
      krs: [
        "KR3.1: 800 mentores activos (≥50% fuera GMA) y credenciales verificadas.",
        "KR3.2: ≥70% con formación pedagógica mínima (10–20 h).",
        "KR3.3: Tiempo de respuesta ≤24 h (p50) y ≤48 h (p90).",
        "KR3.4: Auditorías de sesgos en ranking/matching (2/año).",
      ],
    },
    {
      objetivo: "Objetivo 4 — Vinculación con sectores estratégicos",
      krs: [
        "KR4.1: 40 convenios vigentes (PYMES, cooperativas, municipalidades, ONG, empresas).",
        "KR4.2: 5 rutas por sector (turismo, agro, servicios, economía social, tecnología).",
        "KR4.3: ≥50% de cohortes con proyectos aplicados a organizaciones locales.",
        "KR4.4: ≥25% con mejora salarial o inserción laboral a 6 meses (muestra representativa).",
      ],
    },
    {
      objetivo: "Objetivo 5 — Sostenibilidad, ética y datos",
      krs: [
        "KR5.1: 100% de grabaciones con consentimiento y retención ≤90 días (por defecto).",
        "KR5.2: Panel público mensual de indicadores (aprendizaje, equidad, calidad).",
        "KR5.3: 99.9% de disponibilidad en reservas/sesiones; FMP <2.5 s (3G rápido).",
        "KR5.4: Evaluación anual de impacto social con métodos mixtos.",
      ],
    },
  ];

  return (
    <div role="document" lang="es">
      <header>
        <h1>Centro de Mentorías — Perfil Empresarial (2025–2028)</h1>
        <p aria-label="metadatos">Costa Rica · Paleta azul &amp; acqua</p>
      </header>
      <main>
        <section aria-labelledby="identidad">
          <h2 id="identidad">Identidad institucional (Costa Rica, 2025–2028)</h2>

          <article aria-labelledby="mision">
            <h3 id="mision">Misión</h3>
            <p>
              Reducir brechas de formación y empleabilidad en Costa Rica mediante
              mentorías en línea de alta calidad, centradas en objetivos medibles y
              evidencias, accesibles en zonas urbanas y rurales; articulamos academia,
              sector público y productivo con enfoque de equidad territorial.
            </p>
          </article>

          <article aria-labelledby="vision">
            <h3 id="vision">Visión (3–5 años)</h3>
            <p>
              Ser el centro educativo de referencia en mentoría profesional en Costa Rica
              y Mesoamérica, reconocido por resultados verificables, inclusión y
              vinculación efectiva con sectores estratégicos; consolidar una red de
              mentores certificados, currículos flexibles y experiencias multimodales.
            </p>
          </article>
          <article aria-labelledby="principios">
            <h3 id="principios">Principios rectores</h3>
            <ul>
              {principios.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>

          <aside aria-label="enfoque">
            <p>
              <strong>Enfoque:</strong> mentorías en línea centradas en objetivos medibles,
              evidencias y equidad territorial.
            </p>
          </aside>
        </section>
        <section aria-labelledby="okrs">
          <h2 id="okrs">OKR institucionales (anuales)</h2>
          {okrs.map((bloque) => (
            <article key={bloque.objetivo} aria-labelledby={slugify(bloque.objetivo)}>
              <h3 id={slugify(bloque.objetivo)}>{bloque.objetivo}</h3>
              <ul>
                {bloque.krs.map((kr) => (
                  <li key={kr}>{kr}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </main>
      <footer>
        <small>Costa Rica · Paleta azul &amp; acqua</small>
      </footer>
    </div>
  );
}
function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}