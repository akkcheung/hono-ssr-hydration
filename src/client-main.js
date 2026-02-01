const islandRegistry = {
  'counter': () =>  import('./islands/Counter/client.js'),
  'stock': () =>  import('./islands/Stock/client.js')
};

document.querySelectorAll('[data-island]').forEach(el => {
  const name = el.getAttribute('data-island')

  if (islandRegistry[name]){
      islandRegistry[name]() // Dynamically load the JS only if the island is on page 
  } 

})
