/** Palette drawn from the book covers. Rebuild:
 *  npx tailwindcss@3 -i ./src/input.css -o ./assets/tailwind.css --minify */
module.exports = {
  content: ['./*.html', './assets/site.js'],
  theme: { extend: {
    colors: {
      paper:'#F1F0EA',            // thin Bible-paper
      ink:{DEFAULT:'#1A2036',soft:'#3B4260'},   // Revelation title ink
      leaf:{DEFAULT:'#22352A',deep:'#17251C'},  // camellia and azalea foliage
      copper:{DEFAULT:'#A8703A',light:'#D4A94A'}, // cross borders and gilt edges
      azalea:{DEFAULT:'#C42B5E',deep:'#9B1F49'},
      blush:'#F2C9D3'
    },
    fontFamily:{ display:['"Libre Caslon Display"','Georgia','serif'], body:['Literata','Georgia','serif'] }
  }},
  plugins: []
};
