
import { Hono } from 'hono'
import { serveStatic } from "hono/bun"; // use `serve-static` for Node
import homeRoutes from './routes/home.js'

const app = new Hono()

app.use("/static/*", serveStatic({ root: "./public" }));

app.route('/', homeRoutes)

export default {
  port: 3000,
  idleTimeout: 60, // Time in seconds
  fetch: app.fetch,
}
