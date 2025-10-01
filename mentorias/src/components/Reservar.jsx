import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { postData } from "../services/fetch";
import "../styles/Index2.css"


export default function Reservar() {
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
                <li><a href="/reservar">Reservar</a></li>
              </ul>
            </details>
          </nav>
        </div>
      </header>
      <main>
        <section aria-labelledby="hero-title" className="hero">
          <div className="hero__grid">
            <div className="hero__copy">
              <h1 id="hero-title">
                Mentorías en línea, <br />
                <span className="accent">centradas en objetivos</span>
              </h1>
              <p className="hero__subtitle">
                Define metas SMART, reserva en minutos y sigue tu progreso.
              </p>
              <div className="hero__actions" role="group" aria-label="Acciones principales">
                <a className="btn btn--primary" href="/mentores">Explorar mentores</a>
                <Link className="btn btn--ghost" to={"/"}
                    onClick={()=>{
                        localStorage.clear()
                    }}
                >cerrar sesión</Link>
              </div>
            </div>
            <div className="hero__art">
              <div className="hero__card hero__card--lg" aria-hidden="true" />
              <div className="hero__row">
                <div className="hero__chip" aria-hidden="true" />
                <div className="hero__chip" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="features-title" className="features">
          <h2 id="features-title">Características</h2>
          <div className="features__grid" role="list">
            <article className="feature" role="listitem">
              <h3>Perfiles verificados</h3>
              <p>Especialidades, disponibilidad e idiomas</p>
            </article>
            <article className="feature" role="listitem">
              <h3>Reserva en minutos</h3>
              <p>Matching por objetivos y ranking claro</p>
            </article>
            <article className="feature" role="listitem">
              <h3>Seguimiento de objetivos</h3>
              <p>Metas SMART y evidencias</p>
            </article>
          </div>
        </section>
        <section aria-labelledby="mentors-title" className="mentors">
          <h2 id="mentors-title">Mentores destacados</h2>
          <div className="mentors__grid" role="list">
            <article className="mentor" role="listitem">
              <div className="mentor__id">
                <span className="avatar" aria-hidden="true" />
                <div>
                  <h3 className="mentor__name">Dra. Valeria Campos</h3>
                  <p className="mentor__role">Diseño instruccional</p>
                </div>
              </div>
              <p className="mentor__rate">$55/h</p>
            </article>
            <article className="mentor" role="listitem">
              <div className="mentor__id">
                <span className="avatar" aria-hidden="true" />
                <div>
                  <h3 className="mentor__name">Ing. Mateo Rivas</h3>
                  <p className="mentor__role">Ciencia de datos</p>
                </div>
              </div>
              <p className="mentor__rate">$85/h</p>
            </article>
            <article className="mentor" role="listitem">
              <div className="mentor__id">
                <span className="avatar" aria-hidden="true" />
                <div>
                  <h3 className="mentor__name">Mtra. Aisha Ben Said</h3>
                  <p className="mentor__role">Comunicación profesional</p>
                </div>
              </div>
              <p className="mentor__rate">$60/h</p>
            </article>
          </div>
        </section>
      </main>

      <footer aria-label="Información del sitio" className="site-footer">
        <small>© 2025 Centro de Mentorías • Accesible (WCAG AA)</small>
      </footer>
    </div>
  );
}
