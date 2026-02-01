import { watch } from "node:fs";

const build = async () => {
  const results = await Bun.build({
    entrypoints: ['./src/client-main.js'],
    outdir: './public/static',
    naming: 'bundle.js',
    minify: true,
    // sourcemap: "external", //Generates bundle.js.map
    sourcemap: "inline", //Generates bundle.js.map
  })

  if (!results.success){
    console.error("Build failed")

    for (const message of results.logs){
      console.error(message)
    }

    return;
  }
  console.log("Bun build complete: public/static/bundle.js")
};

await build();

//const watcher = Bun.watch("./src", {
//  recursive: true, 
//  callback(event, filename){
//    if (filename){
//        console.log(`${filename} changed. Rebuilding...`)
//        build()
//    }
//  },
//});

watch("./src", { recursive: true }, (event, filename) => {
    if (filename){
        console.log(`${filename} changed. Rebuilding...`)
        build()
    }
})

console.log("Watching for changes in ./src...")
