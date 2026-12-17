/* =====================================================================
   DATOS DEL REPO UNAL
   ---------------------------------------------------------------------
   TODO el contenido vive aquí. No necesitas tocar index.html ni app.js
   para agregar cosas.

   ► AGREGAR UNA SECCIÓN NUEVA (pestaña)
     copia un bloque { id: ..., nombre: ... } dentro de SECCIONES.

   ► AGREGAR UN PDF DIRECTO A UNA SECCIÓN:
     ponlo en el arreglo "pdfs" de la sección.

   ► AGREGAR UNA MATERIA A UNA SECCIÓN:
     ponla en el arreglo "materias" de la sección; cada materia tiene
     su propio arreglo "pdfs".

   ► COLORES PROPIOS (opcional):
     agrega  tema: { verde, verdeOscuro, fondo }  a la sección.
     Si no lo pones, usa los colores por defecto del CSS.

   ► RUTAS DE PDFs: siempre relativas a index.html, por ejemplo
     "pdfs/varias-variables/parcial.pdf"  (nunca "C:/Users/...").
   ===================================================================== */

const SECCIONES = [
  {
    id: "escuela",
    nombre: "ESCUELA DE MATES",
    pdfs: [],
    materias: [
      {
        nombre: "Varias variables",
        icono: "∂",
        pdfs: [
          {titulo: "Parcial1_Corte3", enlace:"https://ia601505.us.archive.org/22/items/parcial5/parcial5.pdf"},
          {titulo: "Parcial2_Corte3", enlace:"https://ia601505.us.archive.org/22/items/parcial5/parcial6.pdf"},
          {titulo: "Parcial1_Corte2", enlace:"https://acortar.link/irm0hf"},
          {titulo: "Parcial2_Corte2", enlace:"https://acortar.link/CUkndI"},
          {titulo: "Parcial3_Corte2", enlace:"https://acortar.link/hBCI9c"},
          {titulo: "Parcial4_Corte2", enlace:"https://acortar.link/NUhm5k"},
          {titulo: "Solucionario de Parcial1,2,3,4", enlace:"https://acortar.link/L6ILUJ"},
          {titulo: "Resumen Primer Corte", enlace:"https://ia903207.us.archive.org/11/items/resumen-1-varias-variables/Resumen1_VariasVariables.pdf"}
          // { titulo: "Taller 1", archivo: "pdfs/varias-variables/taller1.pdf" },
        ]
      },
      { nombre: "Ecuaciones diferenciales", icono: "y′", pdfs: [{titulo:"Resumen Ecuaciones Diferenciales", enlace:"https://acortar.link/yLQKid"}] },
      { nombre: "Matemáticas básicas",      icono: "π",  pdfs: [{titulo:"Resumen Matemáticas Básicas Segundo Corte", enlace:"https://ia601602.us.archive.org/2/items/resumen_segundo_corte/resumen_segundo_corte.pdf"},
                                                                {titulo:"Parcial1_Corte2", enlace:"https://acortar.link/bIhAoy"},
                                                                {titulo:"Parcial2_Corte2", enlace:"https://acortar.link/2PqcNN"}
      ]},
      { nombre: "Matemáticas discretas",    icono: "△",  pdfs: [{titulo:"Resumen Matemáticas Discretas Segundo Corte", enlace:"https://acortar.link/qOs5ur"}]},
      { nombre: "Cálculo Diferencial",      icono: "∜",  pdfs: [{titulo:"Parcial1_Corte2", enlace:"https://acortar.link/S4TtDx"},
                                                                {titulo:"Parcial2_Corte2", enlace:"https://acortar.link/ZSaNxP"},
      ]},
      { nombre: "Geometría Vectorial",      icono: "∴", pdfs:[]},

      { nombre: "Cálculo Integral",         icono:  "∭", pdfs:[{titulo:"Resumen Cálculo Integral Segundo Corte", enlace:"https://acortar.link/WOYfcZ"}]},

      { nombre: "Álgebra Lineal",           icono:  "∀", pdfs:[{titulo:"Resumen Álgebra Lineal Segundo Corte", enlace:"https://acortar.link/0NLDtX"},
                                                                {titulo:"Parcial1_Corte3", enlace:"https://acortar.link/f6mxqQ"},
                                                                {titulo:"Parcial2_Corte3", enlace:"https://acortar.link/QWAH0h"},
                                                                {titulo:"Parcial3_Corte3", enlace:"https://acortar.link/Eb7Wy0"},

      ]},

      { nombre: "Matemáticas Especiales",   icono:   "∮", pdfs:[]},


      { nombre: "Métodos Numéricos",        icono:   "ℝ", pdfs:[]},


      { nombre:  "Fundamentos de Matemáticas", icono: "⅋", pdfs:[]}
    ]
  },

  {
    id: "nacho",
    nombre: "NACHO",
    tema : { verde: "#f2ff38", verdeOscuro: "#344264", fondo: "#7190d8"},
    logo:"img/seeds_nacho.png",
    pdfs: [
      // { titulo: "Ejemplo", archivo: "pdfs/nacho/ejemplo.pdf" },
    ],
    materias: []
  },

  {
    id: "electrica",
    nombre: "ING. ELÉCTRICA",
    tema: { verde: "#ff8a1d", verdeOscuro: "#f89b30", fondo: "#000000" },
    pdfs: [],
    logo: "img/seeds_electrica.png",
    materias: [
      { nombre: "Circuitos I", icono: "Ω", pdfs: [{titulo: "Resumen Nodos", enlace:"https://acortar.link/RzO6wM"},
                                                  {titulo: "Resumen Mallas", enlace:"https://acortar.link/2OenIG"},
                                                  {titulo: "Resumen Bobinas y Capacitores AC", enlace:"https://acortar.link/bI8gGT"}
                                                  
      ] },
      { nombre: "Circuitos II", icono:"⏦", pdfs:[{titulo:"Resumen AMP-OP", enlace:"https://acortar.link/92DaE6"}]},
      { nombre: "Electrónica análoga I", icono: "⊥", pdfs:[]},
      { nombre: "Teoría electromagnética", icono: "⏧", pdfs:[]},
      { nombre: "Señales y Sistemas Lineales", icono: "⏚", pdfs:[]},
      { nombre: "Modelado de Líneas de Transmisión", icono:"Hz", pdfs:[]},
      { nombre: "Control: Entrada-Salida", icono: "V", pdfs:[]},
      { nombre: "Máquinas Eléctricas I", icono:"µ", pdfs:[]},
      { nombre: "Electrónica Análoga II", icono:"⎧", pdfs:[]},
      { nombre: "Electrónica Digital", icono:"⚡", pdfs:[]},
      { nombre: "Instalaciones Eléctricas", icono:"▷-|", pdfs:[]},
      { nombre: "Máquinas Eléctricas II", icono:"↗↗", pdfs:[]},
      { nombre: "Telecomunicaciones", icono:"🔌", pdfs:[]},
      { nombre: "Análisis de sistemas de potencia", icono:"🗲", pdfs:[]}

    ]
  },

  {
    id: "sistemas",
    nombre: "ING. SISTEMAS",
    tema: {verde:"#0A2c52", verdeOscuro:"#0f4f99", fondo:"#1667c2" },
    logo:"img/seeds_sistemas.png",
    pdfs: [],
    materias: []
  },

  {
    id: "quimica",
    nombre: "ING. QUÍMICA",
    tema: {verde: "#b8501e", verdeOscuro:"#1e4a36", fondo:"#f3dce2"},
    pdfs: [],
    logo:"img/seeds_quimica.png",
    materias: [
      {nombre:"Química General", icono:"Pb", pdfs:[{titulo:"Parcial1_Corte3", enlace:"https://acortar.link/jloWAm"},
                                                   {titulo:"Parcial2_Corte3", enlace:"https://acortar.link/J220hZ"},
                                                   {titulo:"Parcial3_Corte3", enlace:"https://acortar.link/rWHUQ0"}
                                                  ]},
      {nombre:"Química Orgánica", icono:"Fe³⁺", pdfs:[]},
      {nombre:"Fundamentos de Biotecnología", icono:"〰—", pdfs:[]},
      {nombre:"Fenómenos de Transporte", icono:"⎔", pdfs:[]},
      {nombre:"Balance de Materia y Energía", icono:"⏣", pdfs:[]}
    ]
  }
];
