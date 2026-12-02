/** Palette: midnight ink, sunrise gold, azalea, paper/sand. Rebuild:
 *  npx tailwindcss@3 -i ./src/input.css -o ./assets/tailwind.css --minify */
module.exports = {
  content: ['./*.html', './assets/site.js'],
  theme: { extend: {
    colors: {
      ink:{DEFAULT:'#0B1330',2:'#1B2548'}, gold:{DEFAULT:'#F2B544',deep:'#D99A21'},
      azalea:{DEFAULT:'#D93A67',deep:'#B02450'}, paper:'#FAF8F5', sand:'#F0EBE2', mist:'#E4ECF6'
    },
    fontFamily:{ display:['"Bricolage Grotesque"','system-ui','sans-serif'], body:['Figtree','system-ui','sans-serif'] }
  }},
  plugins: []
};
