import Inicio from "./pages/Inicio.jsx";
import Proyectos from "./pages/Proyectos.jsx";
import Proyecto from "./pages/Proyecto.jsx";
import { proyectos } from "./data/proyectos.js";

export const paginas = [
  { ruta: "/", titulo: "Inicio", contenido: <Inicio /> },
  { ruta: "/proyectos", titulo: "proyectos", contenido: <Proyectos /> },
  ...proyectos.map((proyecto) => ({
    ruta: "/proyectos/" + proyecto.id,
    titulo: proyecto.nombre,
    contenido: <Proyecto proyecto={proyecto} />,
  })),
];

export default function App({ pathname }) {
  const ruta = pathname.slice(import.meta.env.BASE_URL.length - 1).replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
  const pagina = paginas.find((p) => p.ruta === ruta);
  return pagina?.contenido ?? <a href={import.meta.env.BASE_URL + ""}>Volver al inicio</a>;
}
