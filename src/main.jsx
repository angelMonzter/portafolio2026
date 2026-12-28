import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/styles.sass";
import "aos/dist/aos.css";

const root = document.getElementById("root");
const app = <App pathname={location.pathname} />;

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
