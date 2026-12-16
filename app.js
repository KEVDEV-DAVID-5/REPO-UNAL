document.addEventListener("DOMContentLoaded", () => {

  if (typeof SECCIONES === "undefined") {
    console.error("❌ datos.js no cargó. Revisa la ruta o un error de sintaxis en datos.js");
    return;
  }

  const nav            = document.getElementById("pestanas");
  const contenedor     = document.getElementById("paneles");
  const panelMateria   = document.getElementById("materia");
  const tituloMateria  = document.getElementById("materia-titulo");
  const pdfsMateria    = document.getElementById("materia-pdfs");
  const btnVolver      = document.getElementById("volver");
  const logoSeeds = document.getElementById("logo-seeds-defecto");
  const LOGO_DEFECTO = "img/seeds.png"

  let seccionActual = null;

  /* ---------- Utilidades ---------- */

function pintarPdfs(ul, items) {
  ul.innerHTML = "";
  if (!items.length) {
    ul.innerHTML = '<li class="vacio">Aún no hay enlaces.</li>';
    return;
  }
  items.forEach(p => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = p.enlace || encodeURI(p.archivo);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", p.titulo);

    // Cada letra en su propio <span> (agrupadas por palabra para que el texto siga cortando línea bien)
    let i = 0;
    p.titulo.split(" ").forEach((palabra, k, arr) => {
      const w = document.createElement("span");
      w.className = "palabra";
      [...palabra].forEach(ch => {
        const s = document.createElement("span");
        s.className = "letra";
        s.textContent = ch;
        s.style.setProperty("--i", i++);
        w.appendChild(s);
      });
      a.appendChild(w);
      if (k < arr.length - 1) a.appendChild(document.createTextNode(" "));
      i++;
    });

    li.appendChild(a);
    ul.appendChild(li);
  });
}


  // Aplica los colores de la sección (o los de por defecto si no tiene tema)
  const VARIABLES_TEMA = {
    verde: "--verde",
    verdeOscuro: "--verde-oscuro",
    fondo: "--fondo"
  };

    function colorTextoSobre(hex) {
    const h = hex.replace("#", "");
    const [r, g, b] = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16));
    const luz = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luz > 0.6 ? "#1d211d" : "#ffffff";
  }

  function aplicarTema(tema) {
    Object.values(VARIABLES_TEMA).forEach(v => document.body.style.removeProperty(v));
    if (tema) {
      Object.entries(VARIABLES_TEMA).forEach(([clave, variable]) => {
        if (tema[clave]) document.body.style.setProperty(variable, tema[clave]);
      });
    }
    const verde = (tema && tema.verde) || "#477d59";
    document.body.style.setProperty("--sobre-verde", colorTextoSobre(verde));
  }

  /* ---------- Navegación ---------- */

  function activarPanel(idPanel) {
    document.querySelectorAll(".panel").forEach(p =>
      p.classList.toggle("activo", p.id === idPanel)
    );
  }

  function mostrarSeccion(id) {
    const seccion = SECCIONES.find(s => s.id === id);
    if (!seccion) return;
    seccionActual = seccion;

    activarPanel("seccion-" + id);
    nav.querySelectorAll(".pestana").forEach(b =>
      b.classList.toggle("activa", b.dataset.seccion === id)
    );
    aplicarTema(seccion.tema);
    logoSeeds.src = seccion.logo || LOGO_DEFECTO;
  }

  function abrirMateria(materia) {
    tituloMateria.textContent = materia.nombre;
    pintarPdfs(pdfsMateria, materia.pdfs || []);
    activarPanel("materia");
  }

  btnVolver.addEventListener("click", () => {
    if (seccionActual) mostrarSeccion(seccionActual.id);
  });

  /* ---------- Construcción de pestañas y paneles ---------- */

  SECCIONES.forEach(seccion => {
    // Pestaña
    const boton = document.createElement("button");
    boton.className = "pestana";
    boton.dataset.seccion = seccion.id;
    boton.textContent = seccion.nombre;
    boton.addEventListener("click", () => mostrarSeccion(seccion.id));
    nav.appendChild(boton);

    // Panel
    const panel = document.createElement("section");
    panel.id = "seccion-" + seccion.id;
    panel.className = "panel";

    const pdfsDirectos = seccion.pdfs || [];
    const materias = seccion.materias || [];

    // Materias (si hay)
    if (materias.length) {
      const ul = document.createElement("ul");
      ul.className = "lista";
      materias.forEach(m => {
        const li = document.createElement("li");
        const ico = document.createElement("span");
        ico.className = "icono";
        ico.textContent = m.icono || "•";
        const txt = document.createElement("span");
        txt.textContent = m.nombre;
        li.append(ico, txt);
        li.addEventListener("click", () => abrirMateria(m));
        ul.appendChild(li);
      });
      panel.appendChild(ul);
    }

    // PDFs directos (si hay, o si la sección está completamente vacía)
    if (pdfsDirectos.length || !materias.length) {
      const ul = document.createElement("ul");
      ul.className = "pdfs pdfs-seccion";
      pintarPdfs(ul, pdfsDirectos);
      panel.appendChild(ul);
    }

    contenedor.appendChild(panel);
  });

  /* ---------- Letras difuminadas de fondo ---------- */

    (function () {
    const cont = document.getElementById("letras-fondo");
    if (!cont) return;
    const movil = window.innerWidth < 700;
    const cantidad = movil ? 28 : 150;
    const tamMin = movil ? 40 : 40;
    const tamVar = movil ? 70 : 140;
    const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    for (let i = 0; i < cantidad; i++) {
      const s = document.createElement("span");
      s.textContent = abc[Math.floor(Math.random() * abc.length)];
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.fontSize = tamMin + Math.random() * tamVar + "px";
      s.style.opacity = 0.05 + Math.random() * 0.1;
      s.style.filter = "blur(" + (2 + Math.random() * 4) + "px)";
      s.style.setProperty("--dx", (Math.random() * 60 - 30) + "px");
      s.style.setProperty("--dy", (Math.random() * 60 - 30) + "px");
      s.style.setProperty("--giro", (Math.random() * 16 - 8) + "deg");
      s.style.setProperty("--dur", (7 + Math.random() * 8) + "s");
      s.style.setProperty("--delay", "-" + (Math.random() * 10) + "s");
      cont.appendChild(s);
    }
  })();

  /* ---------- Inicio ---------- */
  if (SECCIONES.length) mostrarSeccion(SECCIONES[0].id);

  console.log("✔ app.js inicializado correctamente");

});
