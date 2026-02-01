
const island = document.querySelector('[data-island="counter"]');
const state = JSON.parse(island.querySelector('.island-state').textContent);

let count = state.count;
const btn = island.querySelector('#inc')
const display = island.querySelector('#count')

console.log('island', island)
console.log('state', state)
console.log('btn', btn)
console.log('display', display)

btn.onclick = () => {
  count++
  display.textContent = count
};
