import { iconos } from "../data/iconos.js";
import Layout from "../layouts/Layout.jsx";

export default function Proyecto({ proyecto }) {
  // Mapear los íconos al stack del proyecto
  const stackConIconos = proyecto.stack.map((tech) => {
    const iconObj = iconos.find((i) => i.id === tech.id);
    return {
      ...tech,
      icon: iconObj?.icon || null,
    };
  });
  return (
    <Layout title={proyecto.nombre}>
      <main className="proyecto_individual">
        {/* Banner */}
        <section className="banner_proyecto">
          <div className="grid-container">
            <div className="grid-x">
              <div className="cell large-6 small-12">
                {
                  proyecto.destacado && (
                    <span className="badge_proyecto">Proyecto Destacado</span>
                  )
                }

                <div className="resumen_proyecto">
                  <h2>{proyecto.nombre}</h2>
                  <p>{proyecto.resumen}</p>
                </div>

                <div className="grid-x datos_proyecto">
                  <div className="cell large-6 small-12">
                    <p><span>Duración</span></p>
                    <strong>{proyecto.duracion}</strong>
                  </div>
                  <div className="cell large-6 small-12">
                    <p><span>Rol</span></p>
                    <strong>{proyecto.rol}</strong>
                  </div>
                  <div className="cell large-6 small-12">
                    <p><span>Cliente</span></p>
                    <strong>{proyecto.cliente}</strong>
                  </div>
                  <div className="cell large-6 small-12">
                    <p><span>Año</span></p>
                    <strong>{proyecto.anio}</strong>
                  </div>
                </div>

                <div className="botones_proyecto">
                  {
                    proyecto.link && (
                      <a target="_blank" href={proyecto.link}>
                        <i className="fa-solid fa-arrow-up-right-from-square" /> Ver
                        proyecto
                      </a>
                    )
                  }
                  {
                    proyecto.codigo && (
                      <a href={proyecto.codigo}>
                        <i className="fa-solid fa-code" /> Ver Código
                      </a>
                    )
                  }
                </div>
              </div>

              <div className="cell large-6 small-12">
                <div className="img_proyecto">
                  <img src={import.meta.env.BASE_URL + proyecto.imagen.slice(1)} alt={proyecto.nombre} />
                  {proyecto.subtitulo && <p>{proyecto.subtitulo}</p>}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stack Tecnológico */}
        <section className="stack_proyecto">
          <div className="grid-container">
            <div className="grid-x grid-margin-x text-center">
              <div className="cell large-12">
                <h3>Stack Tecnológico</h3>
                <p>
                  Este proyecto combina un entorno moderno con tecnologías enfocadas
                  en rendimiento y escalabilidad.
                </p>
              </div>

              {
                stackConIconos.map((tech) => (
                  <div key={tech.id} className="cell large-3 small-6 text-center">
                    <div
                      className={[
                        "card_stack",
                        `color-${tech.color}`,
                        `svg-${tech.color}`,
                      ].join(" ")}
                    >
                      {tech.icon && <div className="svg_stack" dangerouslySetInnerHTML={{ __html: tech.icon }} />}
                      <h5>{tech.title}</h5>
                      <p>{tech.text}</p>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        </section>

        {/* Descripción */}
        <section className="descripcion_proyecto">
          <div className="grid-container">
            <div className="grid-x">
              <div className="cell large-12">
                <h3>Descripción del Proyecto</h3>

                <h5 className="objetivos">Objetivos del Proyecto</h5>
                <p>{proyecto.descripcion.objetivos}</p>

                <h5 className="desafios">Desafíos Enfrentados</h5>
                <ul>
                  {
                    proyecto.descripcion.desafios.map((d) => (
                      <li key={d}>
                        <p>
                          <img src={import.meta.env.BASE_URL + "img/check.svg"} /> {d}
                        </p>
                      </li>
                    ))
                  }
                </ul>

                <h5 className="soluciones">Soluciones Implementadas</h5>
                <ul>
                  {
                    proyecto.descripcion.soluciones.map((s) => (
                      <li key={s}>
                        <p>{s}</p>
                      </li>
                    ))
                  }
                </ul>
              </div>
            </div>
          </div>
        </section>

      </main>
    </Layout>
  );
}
