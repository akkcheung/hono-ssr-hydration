
import { html, raw } from 'hono/html'

export const StockIsland = (initialData) => html `
  <div class="island" data-island="stock">
    <p>Product: ${initialData.name}</p>
    <p>Current Stock: <span id="stock-count">${initialData.stock}</span></p>
    <button id="btn-buy">Buy One</button>

    <script type="application/json" class="island-state">
      ${raw(JSON.stringify(initialData))}
    </script>
  </div>
`
