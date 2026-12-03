import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.env.MAZE_RUNNER_PORT ?? 3000);
const address = "127.0.0.1";
const localUrl = `http://${address}:${port}`;

const publicFiles = new Map([
  ["/index.html", "text/html; charset=utf-8"],
  ["/styles.css", "text/css; charset=utf-8"],
  ["/script.js", "text/javascript; charset=utf-8"],
  ["/assets/doolhof.jpg", "image/jpeg"],
  ["/assets/glade.jpg", "image/jpeg"],
  ["/assets/muren.jpg", "image/jpeg"]
]);

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  const [path] = request.url.split("?", 1);
  const file = path === "/" ? "/index.html" : path;
  const contentType = publicFiles.get(file);

  if (!contentType) {
    response.writeHead(404).end();
    return;
  }

  try {
    const body = await readFile(new URL("." + file, import.meta.url));
    response.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": body.length,
      "Cache-Control": "no-store"
    });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch {
    response.writeHead(500).end("Het projectbestand is niet beschikbaar.");
  }
});

server.listen(port, address, () => {
  console.log(`Maze Runner draait op ${localUrl}`);
});
