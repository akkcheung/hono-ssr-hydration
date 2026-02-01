import { html } from 'hono/html'

export const Layout = (content) => html`
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <link rel="stylesheet" href="/static/style.css">
    </head>
    <body>
      <nav></nav>

      <main>
        ${content}
      </main>

      <script type="module" src="/static/bundle.js"></script>
    </body>
  </html>
`
