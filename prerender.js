import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { renderToString } from "react-dom/server";

const plantilla = await readFile("dist/index.html", "utf8");
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: "custom",
});

try {
  const { paginas } = await vite.ssrLoadModule("/src/App.jsx");
  for (const { ruta, titulo, contenido } of paginas) {
    const html = plantilla
      .replace("<title>Inicio</title>", "<title>" + titulo + "</title>")
      .replace('<div id="root"></div>', () =>
        '<div id="root">' + renderToString(contenido) + '</div>'
      );
    await mkdir("dist" + ruta, { recursive: true });
    await writeFile("dist" + ruta + "/index.html", html);
  }
} finally {
  await vite.close();
}
