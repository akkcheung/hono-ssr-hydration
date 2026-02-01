
import { Hono } from 'hono'
import { html} from 'hono/html'
import { Layout } from '../components/Layout.js'
import { CounterIsland } from '../islands/Counter/index.js'
import { StockIsland } from '../islands/Stock/index.js'

const home = new Hono()

home.get('/', (c) => {
  const initialCount = 10

  const content = html`
    <p>Welcome to SSR Counter Demo.</p>
    ${CounterIsland(initialCount)}
  `
  return c.html(Layout(content))
})

home.get('/product/:id', (c) => {
  const productId = c.req.param('id')

  const initialData = {
    id: productId,
    name: "Hono Apple",
    stock: 12
  }

  const content = html`
    <p>Welcome to SSR Cart Demo.</p>
    ${StockIsland(initialData)}
  `
  return c.html(Layout(content))
})

export default home
