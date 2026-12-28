import { useEffect } from "react";
import ModoOscuro from "../components/ModoOscuro.jsx";

export default function Layout({ title, children }) {
  useEffect(() => {
    document.title = title;
    if (location.hash.length > 1) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }

    const container = document.querySelector(".particles");
    if (!container) return;
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");
      const size = Math.random() * 6 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      const duration = 6 + Math.random() * 6;
      const delay = Math.random() * 5;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;
      container.appendChild(particle);
    }
    return () => container.replaceChildren();
  }, [title]);

  return (
    <>
      {/* HEADER */}
      <header className="navegacion">
        <div className="grid-container">
          <div className="grid-x">
            <div className="cell small-2 text-left">
              <h2><span>A</span><span>/</span><span>V</span></h2>
            </div>
            <nav className="cell small-8 text-center">
              <ul className="navegacion">
                <li><a href={import.meta.env.BASE_URL + ""}>Inicio</a></li>
                <li><a href={import.meta.env.BASE_URL + "proyectos"}>Proyectos</a></li>
                <li><a href={import.meta.env.BASE_URL + "#formacion"}>Formación</a></li>
                <li><a href={import.meta.env.BASE_URL + "#contacto"}>Contacto</a></li>
              </ul>
            </nav>
            {/* Aquí montamos el componente React */}
            <div className="cell small-2 text-right">
              <ModoOscuro />
            </div>
          </div>
        </div>
      </header>

      {children}
      <footer className="text-center">
        <h2>Angel / Velazquez</h2>
        <p>
          {new Date().getFullYear()} hecho con <a href="https://react.dev/" target="_blank">React</a>
        </p>
      </footer>
    </>
  );
}
