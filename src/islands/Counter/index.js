import { html } from 'hono/html'

export const CounterIsland = (initialCount) => html `
  <div class="island" data-island="counter">
    <p>Count: <span id="count">${initialCount}</span></p>
    <button id="inc">Add</button>

    <script type="application/json" class="island-state">
      { "count": "${initialCount}" }
    </script>
  </div>
`
