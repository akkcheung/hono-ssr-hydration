
const island = document.querySelector('[data-island="stock"]');
const state = JSON.parse(island.querySelector('.island-state').textContent);

let currentStock = state.stock

const display = island.querySelector("#stock-count")
const btn = island.querySelector("#btn-buy")

btn.addEventListener('click', () => {
  if (currentStock > 0){
    currentStock--;
    display.innerText = currentStock
    console.log(`Update stock for product ID: ${state.id}`)
  } else {
    alert("Out of stock!")
  }
});
