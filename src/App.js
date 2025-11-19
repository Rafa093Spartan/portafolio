import { useState } from 'react';
import './App.css';

const projects = [
  {
    id: 1,
    title: 'SpartanWeb',
    description:
      'Sitio web con temática Spartan, enfocado en practicar estructura HTML, estilos en CSS y maquetación responsiva.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Rafa093Spartan/SpartanWeb',
    demo: 'https://rafa093spartan.github.io/SpartanWeb/'
  },
  {
    id: 2,
    title: 'Glosario HTML',
    description:
      'Glosario interactivo de etiquetas HTML básicas, pensado como recurso de apoyo para principiantes.',
    tech: ['HTML', 'CSS'],
    github: 'https://github.com/Rafa093Spartan/GlosarioHTML',
    demo: 'https://rafa093spartan.github.io/GlosarioHTML/'
  },
  {
    id: 3,
    title: 'Juego Halo',
    description:
      'Pequeño juego inspirado en Halo, ideal para practicar lógica con JavaScript y manejo del DOM.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Rafa093Spartan/Juego-Halo',
    demo: 'https://rafa093spartan.github.io/Juego-Halo/'
  },
];

function App() {
  const [previewURL, setPreviewURL] = useState(null);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">Rafael Inurreta</div>
        <ul className="navbar-links">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#sobre-mi">Sobre mí</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <header className="hero" id="inicio">
        <div className="hero-content">
          <p className="hero-tag">Desarrollador web en formación</p>
          <h1>Hola, soy <span>Rafael E Inurreta</span></h1>
          <p className="hero-text">
            Este es mi portafolio del parcial, donde muestro los proyectos que he desarrollado
            mientras aprendo las bases de desarrollo web con HTML, CSS y JavaScript.
          </p>
          <div className="hero-buttons">
            <a href="#proyectos" className="btn btn-primary">Ver proyectos</a>
            <a href="#contacto" className="btn btn-secondary">Contacto</a>
          </div>
        </div>

        <div className="hero-avatar">
          <div className="avatar-circle">
            <span>RI</span>
          </div>
          <p className="avatar-caption">Buscando mi primera oportunidad como desarrollador 🚀</p>
        </div>
      </header>

      {/* Sobre mí */}
      <section className="section" id="sobre-mi">
        <h2>Sobre mí</h2>
        <div className="section-content about-grid">
          <p>
            Soy estudiante de desarrollo web y me apasiona crear interfaces claras y ordenadas.
            Durante este parcial he trabajado en varios proyectos que me han ayudado a reforzar mis
            conocimientos de HTML, CSS y JavaScript.
          </p>
          <p>
            Mi objetivo es seguir aprendiendo tecnologías modernas como React, mejorar mis buenas
            prácticas y conseguir experiencia profesional en el área de desarrollo frontend.
          </p>
          <ul className="about-list">
            <li>📚 Bases sólidas de HTML, CSS y JS</li>
            <li>🧠 Aprendo con proyectos prácticos</li>
            <li>🤝 Me gusta trabajar en equipo</li>
          </ul>
        </div>
      </section>

      {/* Proyectos */}
      <section className="section section-alt" id="proyectos">
        <h2>Proyectos del parcial</h2>
        <p className="section-subtitle">
          Estos son los proyectos que he desarrollado durante el parcial. Cada uno representa
          diferentes conceptos que he ido aprendiendo.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">

              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="badge">{t}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  className="btn btn-outline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver código en GitHub
                </a>

                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setPreviewURL(project.demo)}
                >
                  Ver demo aquí
                </button>
              </div>

            </article>
          ))}
        </div>
      </section>

      {/* Vista previa integrada */}
      {previewURL && (
        <section className="viewer-section">
          <h2>Vista previa del proyecto</h2>

          <button className="close-btn" onClick={() => setPreviewURL(null)}>
            Cerrar vista
          </button>

          <iframe
            src={previewURL}
            className="viewer-iframe"
            title="Project Preview"
          ></iframe>
        </section>
      )}
      {/* Contacto */}
      <section className="section" id="contacto">
        <h2>Contacto</h2>
        <div className="section-content contact-content">
          <p>
            Si te interesa mi trabajo o quieres saber más sobre los proyectos que he realizado,
            puedes contactarme por correo o visitar mi perfil de GitHub.
          </p>

          <div className="contact-cards">
              <div className="contact-card">
                <h3>Correo</h3>
                <a href="mailto:al062151@uacam.mx">al062151@uacam.mx</a>
              </div>

              <div className="contact-card">
                <h3>GitHub</h3>
                <a
                  href="https://github.com/Rafa093Spartan"
                  target="_blank"
                  rel="noreferrer"
                  >
                  github.com/Rafa093Spartan
                </a>
              </div>
            </div>
          </div>
        </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Rafael E Inurreta. Portafolio del parcial.</p>
      </footer>
    </div>
  );
}

export default App;
