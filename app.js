const WA = "526621746719";

const models = [
  {
    id: "dupe-samba",
    name: "Dupe Samba",
    price: 500,
    sizes: "3 al 6 MX",
    colors: [
      { name: "Café", hex: "#6b4636", image: "images/dupe-samba-cafe.jpg" },
      { name: "Late", hex: "#d8c3ae", image: "images/dupe-samba-late.jpg" },
      { name: "Negro", hex: "#2b2b2b", image: "images/dupe-samba-negro.jpg" }
    ]
  },
  {
    id: "samba-low",
    name: "Samba Low",
    price: 500,
    sizes: "3 al 6 MX",
    colors: [
      { name: "Café / Rosa", hex: "#8a5a52", image: "images/samba-low-cafe-rosa.jpg", worn: "images/samba-low-cafe-rosa-puesta.jpg" },
      { name: "Blanco / Negro", hex: "#f4f4f4", image: "images/samba-low-blanco-negro.jpg", worn: "images/samba-low-blanco-negro-puesta.jpg" },
      { name: "Late / Café", hex: "#c4b29a", image: "images/samba-low-late-cafe.jpg", worn: "images/samba-low-late-cafe-puesta.jpg" },
      { name: "Negro", hex: "#1c1c1c", image: "images/samba-low-negro.jpg" }
    ]
  },
  {
    id: "samba-jane",
    name: "Samba Jane",
    price: 550,
    sizes: "3 al 6 MX",
    colors: [
      { name: "Blanco", hex: "#f7f7f7", image: "images/samba-jane-blanco.jpg" },
      { name: "Café", hex: "#6a4034", image: "images/samba-jane-cafe.jpg" }
    ]
  },
  {
    id: "ofelia",
    name: "Ofelia",
    price: 600,
    sizes: "3 al 6 MX",
    colors: [
      { name: "Negro", hex: "#222", image: "images/ofelia-negro.jpg" },
      { name: "Blanco", hex: "#f5f5f5", image: "images/ofelia-blanco.jpg" },
      { name: "Late / Café", hex: "#c9b2a2", image: "images/ofelia-late-cafe.jpg" }
    ]
  },
  {
    id: "matilda",
    name: "Matilda",
    price: 600,
    sizes: "3 al 6 MX",
    colors: [
      { name: "Olivo", hex: "#5d6848", image: "images/matilda-olivo.jpg?v=2" },
      { name: "Late", hex: "#cbb8a4", image: "images/matilda-late.jpg" },
      { name: "Café", hex: "#6b4638", image: "images/matilda-cafe.jpg" }
    ]
  },
  {
    id: "tenis-nb",
    name: "Tenis NB",
    price: 600,
    sizes: "3 al 6 MX",
    colors: [
      { name: "Plata", hex: "#c5c8cc", image: "images/nb-plata.jpg" },
      { name: "Beige", hex: "#e6d7c3", image: "images/nb-beige.jpg" },
      { name: "Blanco", hex: "#f7f7f7", image: "images/nb-blanco.jpg" }
    ]
  },
  { id: "georgina", name: "Georgina", price: 960, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p2-1.jpg" },
    { name: "Moka", hex: "#6b4636", image: "images/botas-p2-0.jpg" }
  ]},
  { id: "dakota", name: "Dakota", price: 850, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Moka", hex: "#6b4636", image: "images/botas-p3-0.jpg" },
    { name: "Negro", hex: "#111", image: "images/botas-p3-1.jpg" }
  ]},
  { id: "dallas", name: "Dallas", price: 850, sizes: "3 al 6 MX", colors: [
    { name: "Mantequilla", hex: "#f3ead7", image: "images/botas-p4-1.jpg" },
    { name: "Latte", hex: "#c4a574", image: "images/botas-p4-0.jpg" },
    { name: "Negro", hex: "#222", image: "images/botas-p4-2.jpg" }
  ]},
  { id: "romelia", name: "Romelia", price: 750, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p5-1.jpg" },
    { name: "Moka", hex: "#6b4636", image: "images/botas-p5-0.jpg" }
  ]},
  { id: "romeo", name: "Romeo", price: 790, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Moka", hex: "#6b4636", image: "images/botas-p6-1.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p6-0.jpg" }
  ]},
  { id: "victoria", name: "Botín Victoria", price: 790, sizes: "3 al 6 MX · Tacón 7", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p7-0.jpg" },
    { name: "Moka", hex: "#4a3028", image: "images/botas-p7-1.jpg" }
  ]},
  { id: "cristina", name: "Botín Cristina", price: 795, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-cristina-negro.jpg" }
  ]},
  { id: "arkansas", name: "Arkansas", price: 950, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Arena", hex: "#d8d0c4", image: "images/botas-p8-0.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p8-1.jpg" }
  ]},
  { id: "texas", name: "Texas", price: 890, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p9-3.jpg" },
    { name: "Arena", hex: "#d8d0c4", image: "images/botas-p9-1.jpg" },
    { name: "Chocolate", hex: "#5c4638", image: "images/botas-p9-0.jpg" },
    { name: "Camel", hex: "#c4a06a", image: "images/botas-p9-2.jpg" }
  ]},
  { id: "montana", name: "Montana", price: 850, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Plata", hex: "#c5c8cc", image: "images/botas-p10-0.jpg" },
    { name: "Late", hex: "#f2f0ec", image: "images/botas-p10-1.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p10-2.jpg" }
  ]},
  { id: "harley", name: "Harley", price: 825, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Rioja", hex: "#7a3050", image: "images/botas-p11-2.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p11-0.jpg" },
    { name: "Testa", hex: "#5c4038", image: "images/botas-p11-1.jpg" }
  ]},
  { id: "gales", name: "Gales", price: 870, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Moka", hex: "#4a3028", image: "images/botas-p12-0.jpg" }
  ]},
  { id: "durango", name: "Durango", price: 950, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Durango", hex: "#9a9078", image: "images/botas-p13-0.jpg" }
  ]},
  { id: "tequila", name: "Tequila", price: 950, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Arena", hex: "#c4b59a", image: "images/botas-p14-0.jpg" },
    { name: "Camel", hex: "#8a5a32", image: "images/botas-p14-1.jpg" }
  ]},
  { id: "cleveland", name: "Cleveland", price: 860, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Moka", hex: "#4a372c", image: "images/botas-p15-1.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p15-0.jpg" }
  ]},
  { id: "alabama", name: "Alabama", price: 950, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Negro", hex: "#222", image: "images/botas-p16-0.jpg" },
    { name: "Moka", hex: "#3a2418", image: "images/botas-p16-1.jpg" }
  ]},
  { id: "eugenia", name: "Eugenia", price: 950, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p17-0.jpg" }
  ]},
  { id: "arizona", name: "Arizona", price: 850, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p18-0.jpg" }
  ]},
  { id: "espana", name: "España", price: 850, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p19-0.jpg" }
  ]},
  { id: "paulina", name: "Paulina", price: 850, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/botas-p20-0.jpg" }
  ]},
  { id: "texana", name: "Texana", price: 950, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Negro", hex: "#2b2b2b", image: "images/botas-p21-1.jpg" },
    { name: "Moka", hex: "#6b5348", image: "images/botas-p21-0.jpg" }
  ]},
  { id: "manhatan", name: "Manhatan", price: 890, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Marrón", hex: "#8a5a32", image: "images/botas-p22-1.jpg" },
    { name: "Negro", hex: "#222", image: "images/botas-p22-0.jpg" }
  ]},
  { id: "claudia", name: "Claudia", price: 495, sizes: "3 al 6 MX", colors: [
    { name: "Vino", hex: "#6b2430", image: "images/flats-p2-1.jpg" },
    { name: "Maquillaje", hex: "#e6cfc0", image: "images/flats-p2-2.jpg" },
    { name: "Negro", hex: "#1a1a1a", image: "images/flats-p2-0.jpg" },
    { name: "Café", hex: "#5c3a2e", image: "images/flats-p2-3.jpg" }
  ]},
  { id: "mary-jane", name: "Mary Jane", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Rojo", hex: "#d0122a", image: "images/flats-p3-2.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/flats-p3-0.jpg" },
    { name: "Vino", hex: "#6b2430", image: "images/flats-p3-1.jpg" },
    { name: "Café", hex: "#8d7568", image: "images/flats-p3-3.jpg" },
    { name: "Leopardo", hex: "#8a6238", image: "images/flats-p3-4.jpg" }
  ]},
  { id: "fer", name: "Fer", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Late", hex: "#f2f0ec", image: "images/flats-p4-1.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/flats-p4-0.jpg" }
  ]},
  { id: "demi", name: "Demi", price: 485, sizes: "3 al 7 MX", colors: [
    { name: "Late", hex: "#f7f4ef", image: "images/flats-p5-1.jpg" },
    { name: "Café", hex: "#6b4636", image: "images/flats-p5-0.jpg" }
  ]},
  { id: "viviana", name: "Viviana", price: 490, sizes: "3 al 7 MX", colors: [
    { name: "Blanco", hex: "#f7f7f7", image: "images/flats-p6-0.jpg" },
    { name: "Maquillaje", hex: "#e4cfc0", image: "images/flats-p6-1.jpg" }
  ]},
  { id: "milan", name: "Milan", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Maquillaje", hex: "#c4a882", image: "images/flats-p7-0.jpg" },
    { name: "Negro", hex: "#3a1c16", image: "images/flats-p7-1.jpg" }
  ]},
  { id: "corea", name: "Corea", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Café", hex: "#4a3028", image: "images/flats-p8-0.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/flats-p8-1.jpg" },
    { name: "Late", hex: "#e6dfd4", image: "images/flats-p8-2.jpg" }
  ]},
  { id: "encaje", name: "Encaje", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Late", hex: "#cbb89a", image: "images/flats-p9-0.jpg" },
    { name: "Negro", hex: "#2a2a2a", image: "images/flats-p9-1.jpg" }
  ]},
  { id: "lulu", name: "Lulu", price: 490, sizes: "3 al 6 MX", colors: [
    { name: "Blanco", hex: "#f7f7f7", image: "images/flats-p10-0.jpg" },
    { name: "Vino", hex: "#6b2430", image: "images/flats-p10-0.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/flats-p10-0.jpg" }
  ]},
  { id: "malibu", name: "Malibu", price: 490, sizes: "3 al 6 MX", colors: [
    { name: "Leopardo", hex: "#8a6238", image: "images/flats-p10-1.jpg" }
  ]},
  { id: "venezuela", name: "Venezuela", price: 490, sizes: "3 al 6 MX", colors: [
    { name: "Charol Maquillaje", hex: "#e4d2c8", image: "images/flats-p11-0.jpg" },
    { name: "Charol Negro", hex: "#111", image: "images/flats-p11-1.jpg" },
    { name: "Charol Café", hex: "#4a3028", image: "images/flats-p11-2.jpg" }
  ]},
  { id: "alemania", name: "Alemania", price: 485, sizes: "3 al 7 MX", colors: [
    { name: "Plata", hex: "#c5c8cc", image: "images/flats-p12-0.jpg" },
    { name: "Late", hex: "#e6dfd4", image: "images/flats-p12-1.jpg" },
    { name: "Café", hex: "#6b4632", image: "images/flats-p12-2.jpg" }
  ]},
  { id: "maya", name: "Maya", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Oro", hex: "#d4b483", image: "images/flats-p13-0.jpg" },
    { name: "Maquillaje", hex: "#e6cbb8", image: "images/flats-p13-1.jpg" },
    { name: "Plata", hex: "#d5d6d8", image: "images/flats-p13-2.jpg" },
    { name: "Negro", hex: "#1a1a1a", image: "images/flats-p13-3.jpg" }
  ]},
  { id: "boston", name: "Boston", price: 700, sizes: "3 al 7 MX · Unisex", colors: [
    { name: "Verde", hex: "#6d6848", image: "images/flats-p14-0.jpg" },
    { name: "Negro", hex: "#2a2a28", image: "images/flats-p14-1.jpg" },
    { name: "Arena", hex: "#e6d3bc", image: "images/flats-p14-2.jpg" },
    { name: "Café", hex: "#6b4632", image: "images/flats-p14-3.jpg" }
  ]},
  { id: "osiris", name: "Osiris", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Miga", hex: "#f3eee6", image: "images/flats-p15-0.jpg" },
    { name: "Vino", hex: "#6b2430", image: "images/flats-p15-1.jpg" },
    { name: "Charol Negro", hex: "#111", image: "images/flats-p15-2.jpg" }
  ]},
  { id: "argentina", name: "Argentina", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Vino", hex: "#6b2430", image: "images/flats-p16-0.jpg" },
    { name: "Miga", hex: "#e6dfd4", image: "images/flats-p16-2.jpg" },
    { name: "Café", hex: "#c4956a", image: "images/flats-p16-1.jpg" },
    { name: "Negro", hex: "#1a1a1a", image: "images/flats-p16-3.jpg" }
  ]},
  { id: "japon", name: "Japón", price: 485, sizes: "3 al 6 MX", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/flats-p17-0.jpg" },
    { name: "Café", hex: "#6b4632", image: "images/flats-p17-1.jpg" }
  ]},
  { id: "leilany", name: "Leilany", price: 485, sizes: "2 al 7 MX", colors: [
    { name: "Café", hex: "#6b4632", image: "images/flats-p18-0.jpg" }
  ]},
  { id: "gali", name: "Gali", price: 485, sizes: "2 al 7 MX · Tacón 10", colors: [
    { name: "Rojo", hex: "#9b1c2c", image: "images/zapatillas-gali-0.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-gali-1.jpg" },
    { name: "Avellana", hex: "#8a5a32", image: "images/zapatillas-gali-2.jpg" },
    { name: "Maquillaje", hex: "#e6cbb8", image: "images/zapatillas-gali-3.jpg" },
    { name: "Oro", hex: "#d4b483", image: "images/zapatillas-gali-4.jpg" }
  ]},
  { id: "coquette", name: "Coquette", price: 550, sizes: "2 al 7 MX · Tacón 8", colors: [
    { name: "Amarillo", hex: "#e8d56a", image: "images/zapatillas-coquette-0.jpg" },
    { name: "Rosa", hex: "#e8a8c0", image: "images/zapatillas-coquette-1.jpg" },
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-coquette-2.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-coquette-3.jpg" }
  ]},
  { id: "italia", name: "Italia", price: 550, sizes: "2 al 7 MX · Tacón 10", colors: [
    { name: "Rojo", hex: "#8b1e2d", image: "images/zapatillas-italia-1.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-italia-0.jpg" },
    { name: "Maquillaje", hex: "#d4b8a8", image: "images/zapatillas-italia-2.jpg" }
  ]},
  { id: "karime", name: "Karime", price: 495, sizes: "2 al 7 MX · Tacón 6", colors: [
    { name: "Blanco", hex: "#f4f0e8", image: "images/zapatillas-karime-0.jpg" },
    { name: "Maquillaje", hex: "#c4a890", image: "images/zapatillas-karime-1.jpg" }
  ]},
  { id: "alejandra", name: "Alejandra", price: 525, sizes: "3 al 6 MX · Tacón 10 · Plataforma 2", colors: [
    { name: "Oro", hex: "#d4b483", image: "images/zapatillas-alejandra-1.jpg" },
    { name: "Charol Negro", hex: "#111", image: "images/zapatillas-alejandra-0.jpg" },
    { name: "Avellana", hex: "#c4a06a", image: "images/zapatillas-alejandra-2.jpg" },
    { name: "Charol Maquillaje", hex: "#e4d2c8", image: "images/zapatillas-alejandra-3.jpg" }
  ]},
  { id: "princesa", name: "Princesa", price: 525, sizes: "3 al 6 MX · Tacón 10", colors: [
    { name: "Plata", hex: "#c5c8cc", image: "images/zapatillas-princesa-1.jpg" },
    { name: "Nude", hex: "#e6cbb8", image: "images/zapatillas-princesa-0.jpg" }
  ]},
  { id: "keila", name: "Keila", price: 500, sizes: "3 al 7 MX · Tacón 8", colors: [
    { name: "Amarillo", hex: "#e8d56a", image: "images/zapatillas-keila-1.jpg" },
    { name: "Ice", hex: "#e6dfd4", image: "images/zapatillas-keila-0.jpg" },
    { name: "Avellana", hex: "#c4a06a", image: "images/zapatillas-keila-2.jpg" }
  ]},
  { id: "odalya", name: "Odalya", price: 500, sizes: "3 al 6 MX · Tacón 3", colors: [
    { name: "Polka Blanco", hex: "#f4f0e8", image: "images/zapatillas-odalya-2.jpg" },
    { name: "Avena", hex: "#c4b59a", image: "images/zapatillas-odalya-0.jpg" },
    { name: "Polka Negro", hex: "#3a3028", image: "images/zapatillas-odalya-1.jpg" }
  ]},
  { id: "zoe", name: "Zoe", price: 495, sizes: "2 al 7 MX · Tacón 6", colors: [
    { name: "Rosa", hex: "#e8a8c0", image: "images/zapatillas-zoe-2.jpg" },
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-zoe-0.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-zoe-1.jpg" },
    { name: "Testa", hex: "#5c4038", image: "images/zapatillas-zoe-3.jpg" }
  ]},
  { id: "carlota", name: "Carlota", price: 500, sizes: "3 al 6 MX · Tacón 9", colors: [
    { name: "Vino", hex: "#6b2430", image: "images/zapatillas-carlota-4.jpg" },
    { name: "Maquillaje", hex: "#e6cbb8", image: "images/zapatillas-carlota-0.jpg" },
    { name: "Ch. Miga", hex: "#f3eee6", image: "images/zapatillas-carlota-1.jpg" },
    { name: "Carey", hex: "#6b4632", image: "images/zapatillas-carlota-2.jpg" },
    { name: "Chocolate", hex: "#4a3028", image: "images/zapatillas-carlota-3.jpg" }
  ]},
  { id: "monica", name: "Mónica", price: 500, sizes: "2 al 7 MX · Tacón 8", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-monica-0.jpg" },
    { name: "Ch. Miga", hex: "#f3eee6", image: "images/zapatillas-monica-1.jpg" }
  ]},
  { id: "alexia", name: "Alexia", price: 495, sizes: "2 al 7 MX · Tacón 6", colors: [
    { name: "Vino", hex: "#6b2430", image: "images/zapatillas-alexia-2.jpg" },
    { name: "Maquillaje", hex: "#e6cbb8", image: "images/zapatillas-alexia-0.jpg" },
    { name: "Negro Mate", hex: "#1c1c1c", image: "images/zapatillas-alexia-1.jpg" },
    { name: "Ice", hex: "#e6dfd4", image: "images/zapatillas-alexia-3.jpg" },
    { name: "Carey", hex: "#6b4632", image: "images/zapatillas-alexia-4.jpg" },
    { name: "Ch. Negro", hex: "#111", image: "images/zapatillas-alexia-5.jpg" },
    { name: "Polka Nutty", hex: "#d8c4b4", image: "images/zapatillas-alexia-6.jpg" }
  ]},
  { id: "gloria", name: "Gloria", price: 495, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Camel", hex: "#8a5a32", image: "images/zapatillas-gloria-0.jpg" },
    { name: "Ice", hex: "#e6dfd4", image: "images/zapatillas-gloria-1.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-gloria-2.jpg" }
  ]},
  { id: "majo", name: "Majo", price: 550, sizes: "2 al 6 MX · Tacón 13 · Plataforma 3", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-majo-1.jpg" },
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-majo-0.jpg" }
  ]},
  { id: "karina", name: "Karina", price: 500, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Carey", hex: "#6b4632", image: "images/zapatillas-karina-1.jpg" },
    { name: "Mica / Miga", hex: "#e6dfd4", image: "images/zapatillas-karina-2.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-karina-0.jpg" }
  ]},
  { id: "amanda", name: "Amanda", price: 550, sizes: "3 al 6 MX · Tacón 10", colors: [
    { name: "Oro", hex: "#d4b483", image: "images/zapatillas-amanda-0.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-amanda-1.jpg" }
  ]},
  { id: "karely", name: "Karely", price: 500, sizes: "3 al 6 MX · Tacón 6", colors: [
    { name: "Oro", hex: "#d4b483", image: "images/zapatillas-karely-0.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-karely-1.jpg" }
  ]},
  { id: "carolina", name: "Carolina", price: 500, sizes: "2 al 7 MX · Tacón 6", colors: [
    { name: "Vino", hex: "#6b2430", image: "images/zapatillas-carolina-2.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-carolina-0.jpg" },
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-carolina-1.jpg" }
  ]},
  { id: "lana", name: "Lana", price: 550, sizes: "2 al 7 MX · Tacón 10", colors: [
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-lana-2.jpg" },
    { name: "Rojo", hex: "#b4232a", image: "images/zapatillas-lana-0.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-lana-1.jpg" },
    { name: "Vino", hex: "#6b2430", image: "images/zapatillas-lana-3.jpg" }
  ]},
  { id: "carry", name: "Carry", price: 550, sizes: "2 al 7 MX · Tacón 8", colors: [
    { name: "Late", hex: "#f2f0ec", image: "images/zapatillas-carry-0.jpg" },
    { name: "Ch. Negro", hex: "#111", image: "images/zapatillas-carry-1.jpg" }
  ]},
  { id: "marieta", name: "Marieta", price: 550, sizes: "2 al 7 MX · Tacón 8", colors: [
    { name: "Vino", hex: "#6b2430", image: "images/zapatillas-marieta-1.jpg" },
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-marieta-0.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-marieta-2.jpg" }
  ]},
  { id: "veronica", name: "Verónica", price: 550, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-veronica-2.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-veronica-0.jpg" },
    { name: "Vino", hex: "#6b2430", image: "images/zapatillas-veronica-1.jpg" }
  ]},
  { id: "dafne", name: "Dafne", price: 550, sizes: "2 al 7 MX · Tacón 10", colors: [
    { name: "Oro", hex: "#d4b483", image: "images/zapatillas-dafne-0.jpg" }
  ]},
  { id: "marilu", name: "Marilú", price: 550, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Maquillaje", hex: "#e6cbb8", image: "images/zapatillas-marilu-0.jpg" }
  ]},
  { id: "charlotte", name: "Charlotte", price: 550, sizes: "2 al 7 MX · Tacón 8", colors: [
    { name: "Plata", hex: "#c5c8cc", image: "images/zapatillas-charlotte-0.jpg" }
  ]},
  { id: "loretta", name: "Loretta", price: 550, sizes: "2 al 7 MX · Tacón 10", colors: [
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-loretta-0.jpg" }
  ]},
  { id: "loretta-polka", name: "Loretta Polka", price: 550, sizes: "3 al 6 MX · Tacón 10", colors: [
    { name: "Azul", hex: "#2a4f86", image: "images/zapatillas-loretta-polka-2.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-loretta-polka-0.jpg" },
    { name: "Rojo", hex: "#c23b4a", image: "images/zapatillas-loretta-polka-1.jpg" },
    { name: "Blanco", hex: "#f7f7f7", image: "images/zapatillas-loretta-polka-3.jpg" }
  ]},
  { id: "catalina", name: "Catalina", price: 550, sizes: "2 al 7 MX · Tacón 8", colors: [
    { name: "Rojo", hex: "#c41220", image: "images/zapatillas-catalina-1.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-catalina-0.jpg" }
  ]},
  { id: "eva", name: "Eva", price: 485, sizes: "2 al 7 MX · Tacón 5", colors: [
    { name: "Camel", hex: "#8a5a32", image: "images/zapatillas-eva-1.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-eva-0.jpg" }
  ]},
  { id: "arlet", name: "Arlet", price: 495, sizes: "2 al 7 MX · Tacón 7", colors: [
    { name: "Vino", hex: "#6b2430", image: "images/zapatillas-arlet-1.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-arlet-0.jpg" },
    { name: "Miga", hex: "#f3eee6", image: "images/zapatillas-arlet-2.jpg" }
  ]},
  { id: "julieta", name: "Julieta", price: 550, sizes: "3 al 6 MX · Tacón 3", colors: [
    { name: "Negro", hex: "#111", image: "images/zapatillas-julieta-0.jpg" }
  ]},
  { id: "madeline", name: "Madeline", price: 590, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Marrón", hex: "#6b4632", image: "images/zapatillas-madeline-2.jpg" },
    { name: "Blanco", hex: "#f4f0e8", image: "images/zapatillas-madeline-0.jpg" },
    { name: "Beige", hex: "#e6d3bc", image: "images/zapatillas-madeline-1.jpg" },
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-madeline-3.jpg" }
  ]},
  { id: "teressa", name: "Teressa", price: 590, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Negro", hex: "#1c1c1c", image: "images/zapatillas-teressa-1.jpg" },
    { name: "Beige", hex: "#e6d3bc", image: "images/zapatillas-teressa-0.jpg" },
    { name: "Marrón", hex: "#6b4632", image: "images/zapatillas-teressa-2.jpg" }
  ]},
  { id: "atziry", name: "Atziry", price: 590, sizes: "3 al 6 MX · Tacón 8", colors: [
    { name: "Vino", hex: "#6b2430", image: "images/zapatillas-atziry-1.jpg" },
    { name: "Maquillaje", hex: "#e6cbb8", image: "images/zapatillas-atziry-2.jpg" },
    { name: "Negro", hex: "#111", image: "images/zapatillas-atziry-0.jpg" }
  ]}
];

const filters = document.getElementById("filters");
const grid = document.getElementById("grid");
const pager = document.getElementById("pager");
const quickview = document.getElementById("quickview");
let qvModel = null;
let qvColor = 0;
let qvSize = "";

let active = "todos";
let page = 1;
let pageWindow = 1;
const mobilePageButtons = 3;

function pageSize() {
  return window.matchMedia("(max-width: 720px)").matches ? 6 : 15;
}

function money(n) {
  const [pesos, cents] = Number(n).toFixed(2).split(".");
  return `$${pesos}<span class="price-cents">.${cents}</span><span class="price-mxn">MXN</span>`;
}

function sizeButtons(model) {
  const sizes = model.sizes;
  if (sizes.includes("2 al 7")) return ["2", "3", "4", "5", "6", "7"];
  if (sizes.includes("2 al 6")) return ["2", "3", "4", "5", "6"];
  if (sizes.includes("3 al 7")) return ["3", "4", "5", "6", "7"];
  return ["3", "4", "5", "6"];
}

function waLink(model, color, size) {
  const text = `Hola, quiero pedir ${model.name} color ${color.name}. Talla: ${size} MX`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
}

const categoryNames = { tenis: "Tenis", botas: "Botas", flats: "Flats", zapatillas: "Zapatillas" };
const categoryOrder = ["tenis", "botas", "flats", "zapatillas"];
const retiredCategoryKeys = new Set(["pantufla", "pantuflas", "pantunfla", "pantunflas"]);

function categoryKey(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function isRetiredCategory(value) {
  return retiredCategoryKeys.has(categoryKey(value));
}

function isExclusivePantuflas(model) {
  const images = model.colors.flatMap((color) => [color.image, color.worn].filter(Boolean));
  return /pantufl|pantunfl/i.test([model.id, model.name, ...images].join(" "));
}

function clearRetiredCategoryRoute() {
  const url = new URL(window.location.href);
  let changed = false;
  for (const key of ["categoria", "category", "cat", "filtro", "filter"]) {
    if (isRetiredCategory(url.searchParams.get(key))) {
      url.searchParams.delete(key);
      changed = true;
    }
  }
  let hash = url.hash.replace(/^#/, "");
  try { hash = decodeURIComponent(hash); } catch { /* conserva el fragmento ilegible */ }
  if (isRetiredCategory(hash)) {
    url.hash = "";
    changed = true;
  }
  if (!changed) return;
  const next = `${url.pathname}${url.search}${url.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (next !== current) history.replaceState(null, "", next);
}

window.addEventListener("hashchange", clearRetiredCategoryRoute);

for (const model of models) {
  if (isExclusivePantuflas(model)) {
    model.category = "pantuflas";
    continue;
  }
  const src = model.colors[0].image;
  if (src.includes("/botas-")) model.category = "botas";
  else if (src.includes("/flats-")) model.category = "flats";
  else if (src.includes("/zapatillas-")) model.category = "zapatillas";
  else model.category = "tenis";
}

const catalogModels = models.filter((model) => !isRetiredCategory(model.category));
const featuredIds = ["alejandra", "boston", "loretta-polka", "montana", "atziry", "odalya", "dafne", "gali"];

function renderFilters() {
  const items = [{ id: "todos", name: "Todos" }, ...categoryOrder.map((id) => ({ id, name: categoryNames[id] }))];
  filters.querySelectorAll("button").forEach((button) => button.remove());
  if (!filters.querySelector(".filter-indicator")) {
    filters.insertAdjacentHTML("afterbegin", `<span class="filter-indicator" aria-hidden="true"></span>`);
  }
  filters.insertAdjacentHTML("beforeend", items.map((item) =>
    `<button type="button" data-id="${item.id}" class="${item.id === active ? "active" : ""}">${item.name}</button>`
  ).join(""));
  requestAnimationFrame(placeIndicator);
}

let indicatorReady = false;

function placeIndicator() {
  if (!filters) return;
  const indicator = filters.querySelector(".filter-indicator");
  const button = filters.querySelector("button.active");
  if (!indicator || !button) return;
  if (!indicatorReady) indicator.style.transition = "none";
  indicator.style.width = `${button.offsetWidth}px`;
  indicator.style.height = `${button.offsetHeight}px`;
  indicator.style.transform = `translate(${button.offsetLeft}px, ${button.offsetTop}px)`;
  if (!indicatorReady) {
    indicator.offsetHeight;
    indicator.style.transition = "";
    indicatorReady = true;
  }
}

function imgSrc(path) {
  return String(path).replace(/\.(jpe?g|png)(?=\?|$)/i, ".webp");
}

const catalogColor = {
  "samba-low": 3,
  ofelia: 2,
  "tenis-nb": 1,
  romeo: 1,
  victoria: 1,
  cleveland: 1,
  alabama: 1,
  texas: 2,
  texana: 1,
  fer: 1,
  corea: 1,
  venezuela: 1,
  osiris: 2,
  italia: 1,
  karime: 1,
  odalya: 2,
  monica: 1,
  gloria: 2,
  karely: 1,
  lana: 1,
  marieta: 2,
  veronica: 2,
  catalina: 1,
  madeline: 1,
  teressa: 1
};

function colorIndexFor(model) {
  if (document.body.classList.contains("home")) return 0;
  const picked = catalogColor[model.id];
  return Number.isInteger(picked) && picked < model.colors.length ? picked : 0;
}

function secondPhoto(model, index) {
  const current = model.colors[index];
  if (!current) return "";
  const other = model.colors.find((color, i) => i !== index && color.image && color.image !== current.image);
  if (other) return other.image;
  return current.worn || "";
}

function card(model, index) {
  const colorAt = colorIndexFor(model);
  const color = model.colors[colorAt];
  const onHome = document.body.classList.contains("home");
  const eager = index < 2 && !onHome;
  const alt = secondPhoto(model, colorAt);
  return `
    <article class="card" data-model="${model.id}" style="--i:${index % 6}">
      <div class="card-photo"${alt ? ` data-alt="${imgSrc(alt)}"` : ""}>
        <img class="photo-main" src="${imgSrc(color.image)}" alt="${model.name} ${color.name}" width="800" height="1000" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
        <img class="photo-alt" alt="" width="800" height="1000" decoding="async" />
      </div>
      <div class="card-body">
        <h3 class="model">${model.name}</h3>
        <p class="price">${money(model.price)}</p>
        <p class="meta">Tallas ${model.sizes}</p>
        <p class="color-name">${color.name}</p>
        <div class="swatches">
          ${model.colors.map((c, i) => `<button type="button" class="${i === colorAt ? "active" : ""}" style="background:${c.hex}" data-index="${i}" aria-label="${c.name}" aria-pressed="${i === colorAt ? "true" : "false"}"></button>`).join("")}
        </div>
        <div class="sizes" role="group" aria-label="Talla MX">
          ${sizeButtons(model).map((s) => `<button type="button" data-size="${s}" aria-pressed="false"><span>${s}</span><span class="mx"> MX</span></button>`).join("")}
        </div>
        <p class="size-hint" hidden>Elige una talla</p>
        <div class="card-actions">
          <a class="order-link" href="#" target="_blank" rel="noopener" aria-label="Pedir ${model.name} por WhatsApp"><span class="order-full">Pedir por WhatsApp</span><span class="order-short">Pedir</span></a>
        </div>
      </div>
    </article>`;
}

function currentList() {
  return active === "todos" ? catalogModels : catalogModels.filter((m) => m.category === active || m.id === active);
}

function pageButtons(pages) {
  const desktop = pageSize() > 6;
  const nums = desktop
    ? Array.from({ length: pages }, (_, i) => i + 1)
    : Array.from({ length: Math.min(mobilePageButtons, pages) }, (_, i) => pageWindow + i);
  return nums.map((n) =>
    `<button type="button" data-page="${n}" ${n === page ? 'aria-current="page"' : ""}>${n}</button>`
  ).join("");
}

function renderPager(pages) {
  if (!pager) return;
  if (pages <= 1) {
    pager.hidden = true;
    pager.innerHTML = "";
    return;
  }
  const desktop = pageSize() > 6;
  const maxWindow = Math.max(1, pages - mobilePageButtons + 1);
  if (pageWindow > maxWindow) pageWindow = maxWindow;
  if (pageWindow < 1) pageWindow = 1;
  const prevLabel = desktop ? "Anterior" : "‹";
  const nextLabel = desktop ? "Siguiente" : "›";
  const prevAttrs = desktop
    ? `data-page="${page - 1}" aria-label="Página anterior" ${page === 1 ? "disabled" : ""}`
    : `data-shift="-1" aria-label="Ver páginas anteriores" ${pageWindow <= 1 ? "disabled" : ""}`;
  const nextAttrs = desktop
    ? `data-page="${page + 1}" aria-label="Página siguiente" ${page === pages ? "disabled" : ""}`
    : `data-shift="1" aria-label="Ver páginas siguientes" ${pageWindow >= maxWindow ? "disabled" : ""}`;
  pager.hidden = false;
  pager.innerHTML = `
    <button type="button" class="pager-step" ${prevAttrs}>${prevLabel}</button>
    ${pageButtons(pages)}
    <button type="button" class="pager-step" ${nextAttrs}>${nextLabel}</button>`;
}

function render() {
  const list = currentList();
  const size = pageSize();
  const pages = Math.max(1, Math.ceil(list.length / size));
  if (page > pages) page = pages;
  if (page < 1) page = 1;
  const slice = list.slice((page - 1) * size, page * size);
  grid.innerHTML = slice.length
    ? slice.map((model, index) => card(model, index)).join("")
    : `<p class="empty-cat">Pronto verás los modelos de ${categoryNames[active] || "esta categoría"}.</p>`;
  renderPager(pages);
  revealCards();
}

function renderFeatured() {
  const list = featuredIds.map((id) => catalogModels.find((model) => model.id === id)).filter(Boolean);
  grid.innerHTML = list.map((model, index) => card(model, index)).join("");
  revealCards();
}

function selectedColor(cardEl, model) {
  const activeSwatch = cardEl.querySelector(".swatches button.active");
  const index = activeSwatch ? Number(activeSwatch.dataset.index) : 0;
  return model.colors[index];
}

function syncOrder(cardEl, model) {
  const size = cardEl.dataset.size;
  const link = cardEl.querySelector(".order-link");
  if (!size) {
    link.href = "#";
    return;
  }
  link.href = waLink(model, selectedColor(cardEl, model), size);
}

function onGridClick(e) {
  const sizeBtn = e.target.closest(".sizes button");
  const order = e.target.closest(".order-link");
  const swatch = e.target.closest(".swatches button");
  const img = e.target.closest(".card img");
  const cardEl = e.target.closest(".card");
  if (!cardEl) return;
  const model = catalogModels.find((m) => m.id === cardEl.dataset.model);

  if (sizeBtn) {
    cardEl.dataset.size = sizeBtn.dataset.size;
    cardEl.querySelectorAll(".sizes button").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    sizeBtn.classList.add("active");
    sizeBtn.setAttribute("aria-pressed", "true");
    cardEl.querySelector(".size-hint").hidden = true;
    syncOrder(cardEl, model);
  }

  if (order && !cardEl.dataset.size) {
    e.preventDefault();
    cardEl.querySelector(".size-hint").hidden = false;
  }

  if (swatch) {
    const colorIndex = Number(swatch.dataset.index);
    const color = model.colors[colorIndex];
    const photo = cardEl.querySelector(".photo-main");
    photo.src = imgSrc(color.image);
    photo.alt = `${model.name} ${color.name}`;
    photo.classList.remove("is-loaded");
    prepareImage(photo);
    const alt = secondPhoto(model, colorIndex);
    const frame = cardEl.querySelector(".card-photo");
    const altImg = frame.querySelector(".photo-alt");
    if (alt) frame.dataset.alt = imgSrc(alt);
    else delete frame.dataset.alt;
    delete frame.dataset.altReady;
    if (altImg) altImg.removeAttribute("src");
    cardEl.querySelector(".color-name").textContent = color.name;
    cardEl.querySelectorAll(".swatches button").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    swatch.classList.add("active");
    swatch.setAttribute("aria-pressed", "true");
    syncOrder(cardEl, model);
  }

  if (img || (!sizeBtn && !order && !swatch && eventTargetIsCardBody(e))) openQuickView(model, cardEl);
}

function eventTargetIsCardBody(e) {
  return Boolean(e.target.closest(".card-body"));
}

function categoryFromRaw(raw) {
  if (!raw || isRetiredCategory(raw)) return "todos";
  const key = categoryKey(raw);
  return categoryNames[key] ? key : "todos";
}

function readCategoryParam() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = categoryFromRaw(params.get("cat") || params.get("categoria") || params.get("category"));
  if (fromQuery !== "todos") return fromQuery;
  let hash = window.location.hash.replace(/^#/, "");
  try { hash = decodeURIComponent(hash); } catch { /* conserva el fragmento ilegible */ }
  return categoryFromRaw(hash);
}

function scrollCatalogToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

function bindCatalog() {
  active = readCategoryParam();
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const next = btn.dataset.id;
    active = next === "todos" || categoryNames[next] ? next : "todos";
    page = 1;
    pageWindow = 1;
    renderFilters();
    render();
    scrollCatalogToTop();
  });

  pager.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn.disabled) return;
    if (btn.dataset.shift) {
      pageWindow += Number(btn.dataset.shift);
      render();
      return;
    }
    page = Number(btn.dataset.page);
    render();
    const catalog = document.getElementById("catalogo");
    if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });

  grid.addEventListener("click", onGridClick);

  let sized = pageSize();
  window.addEventListener("resize", () => {
    const next = pageSize();
    if (next === sized) return;
    sized = next;
    if (next === 6) pageWindow = Math.max(1, page - 1);
    render();
  });

  renderFilters();
  render();
  if (active !== "todos") {
    scrollCatalogToTop();
    window.addEventListener("load", scrollCatalogToTop);
  }
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;

function revealCards() {
  const cards = grid.querySelectorAll(".card");
  prepareImages(grid);
  if (reduceMotion || !("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-in"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
  }
  cards.forEach((card) => revealObserver.observe(card));
}

function initStaticReveals() {
  document.querySelectorAll(".faq, .facts, .steps, .cat-grid").forEach((group) => {
    [...group.querySelectorAll(":scope > .reveal")].forEach((node, index) => {
      if (!node.style.getPropertyValue("--i")) node.style.setProperty("--i", String(index));
    });
  });
  const nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });
  nodes.forEach((node) => observer.observe(node));
}

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function close() {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  function open() {
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Cerrar menú");
    nav.classList.add("is-open");
    document.body.classList.add("nav-open");
  }

  toggle.addEventListener("click", () => {
    if (toggle.getAttribute("aria-expanded") === "true") close();
    else open();
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 861px)").matches) close();
  });
}

function initFaq() {
  document.querySelectorAll(".faq").forEach((group) => {
    const items = [...group.querySelectorAll(":scope > details")];
    items.forEach((item) => {
      if (!item.getAttribute("name")) item.setAttribute("name", "faq");
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  });
}

function initModelCount() {
  const total = String(catalogModels.length);
  document.querySelectorAll("[data-models]").forEach((el) => {
    el.textContent = total;
  });
}

function initNoZoom() {
  const inViewer = (event) => event.target instanceof Element && event.target.closest("#quickview");
  const blockPinch = (event) => {
    if (inViewer(event)) return;
    event.preventDefault();
  };
  document.addEventListener("gesturestart", blockPinch, { passive: false });
  document.addEventListener("gesturechange", blockPinch, { passive: false });
  document.addEventListener("touchmove", (event) => {
    if (event.touches.length < 2 || inViewer(event)) return;
    event.preventDefault();
  }, { passive: false });
}

function prepareImage(img) {
  if (!(img instanceof HTMLImageElement) || img.dataset.watched === "1") return;
  img.dataset.watched = "1";
  const done = () => {
    img.classList.add("is-loaded");
    img.closest(".card-photo, .hero-photo, .cat-grid a, .qv-frame")?.classList.add("is-ready");
  };
  if (img.complete && img.naturalWidth) done();
  else {
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  }
}

function prepareImages(root) {
  (root || document).querySelectorAll("img").forEach(prepareImage);
}

function qvOrderLink(model, color, size) {
  const text = size
    ? `Hola, quiero pedir ${model.name} color ${color.name}. Talla: ${size} MX`
    : `Hola, quiero pedir ${model.name} color ${color.name}.`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
}

function paintQuickView() {
  if (!quickview || !qvModel) return;
  const color = qvModel.colors[qvColor];
  quickview.querySelector(".qv-name").textContent = qvModel.name;
  quickview.querySelector(".qv-price").innerHTML = money(qvModel.price);
  quickview.querySelector(".qv-meta").textContent = `Tallas ${qvModel.sizes}`;
  quickview.querySelector(".qv-color").textContent = color.name;
  const photo = quickview.querySelector(".qv-photo");
  photo.classList.remove("is-loaded");
  quickview.querySelector(".qv-frame").classList.remove("is-ready");
  photo.src = imgSrc(color.image);
  photo.alt = `${qvModel.name} ${color.name}`;
  prepareImage(photo);
  quickview.querySelector(".qv-film").innerHTML = qvModel.colors.map((item, index) =>
    `<button type="button" class="${index === qvColor ? "active" : ""}" data-index="${index}" aria-label="${item.name}" aria-pressed="${index === qvColor ? "true" : "false"}"><img src="${imgSrc(item.image)}" alt="" width="120" height="150" /></button>`
  ).join("");
  prepareImages(quickview.querySelector(".qv-film"));
  quickview.querySelector(".qv-sizes").innerHTML = sizeButtons(qvModel).map((size) =>
    `<button type="button" data-size="${size}" class="${size === qvSize ? "active" : ""}" aria-pressed="${size === qvSize ? "true" : "false"}"><span>${size}</span><span class="mx"> MX</span></button>`
  ).join("");
  quickview.querySelector(".qv-order").href = qvOrderLink(qvModel, color, qvSize);
}

function openQuickView(model, cardEl) {
  if (!quickview || !model) return;
  const swatch = cardEl.querySelector(".swatches button.active");
  qvModel = model;
  qvColor = swatch ? Number(swatch.dataset.index) : 0;
  qvSize = cardEl.dataset.size || "";
  paintQuickView();
  if (!quickview.open) quickview.showModal();
}

function initQuickView() {
  if (!quickview) return;
  quickview.addEventListener("click", (event) => {
    if (event.target === quickview) {
      quickview.close();
      return;
    }
    const colorBtn = event.target.closest(".qv-film button");
    const sizeBtn = event.target.closest(".qv-sizes button");
    if (colorBtn) {
      qvColor = Number(colorBtn.dataset.index);
      paintQuickView();
    }
    if (sizeBtn) {
      qvSize = sizeBtn.dataset.size;
      paintQuickView();
    }
  });
}

function initNavCompact() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const apply = () => {
    header.classList.toggle("is-compact", window.scrollY > 28);
    document.documentElement.style.setProperty("--header-h", `${header.offsetHeight}px`);
  };
  apply();
  window.addEventListener("scroll", apply, { passive: true });
  window.addEventListener("resize", () => {
    apply();
    placeIndicator();
  });
}

function initAltPhotos() {
  document.addEventListener("pointerover", (event) => {
    const photo = event.target instanceof Element ? event.target.closest(".card-photo") : null;
    if (!photo || !photo.dataset.alt || photo.dataset.altReady === "1") return;
    if (!window.matchMedia("(hover: hover) and (min-width: 861px)").matches) return;
    const alt = photo.querySelector(".photo-alt");
    if (!alt) return;
    alt.src = photo.dataset.alt;
    photo.dataset.altReady = "1";
    prepareImage(alt);
  });
}

initNoZoom();
initFaq();
initModelCount();
initMenu();
initNavCompact();
initQuickView();
initAltPhotos();
prepareImages(document);
initStaticReveals();
clearRetiredCategoryRoute();
if (filters && grid && pager) bindCatalog();
else if (grid) {
  grid.addEventListener("click", onGridClick);
  renderFeatured();
}
