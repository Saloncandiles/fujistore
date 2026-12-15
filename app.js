/* Fuji Store — catálogo. No necesitas editar este archivo:
   los productos están en products.json y tus datos en config.js */
(function () {
  const T = window.TIENDA || {};
  const $ = (s) => document.querySelector(s);
  const grid = $("#grid");
  const state = { q: "", tipo: "", set: "", estado: "" };
  let productos = [];

  const ESTADOS = {
    "disponible":     { label: "Disponible",     cls: "disponible", orden: 1 },
    "últimas piezas": { label: "Últimas piezas", cls: "ultimas",    orden: 0 },
    "ultimas piezas": { label: "Últimas piezas", cls: "ultimas",    orden: 0 },
    "agotado":        { label: "Agotado",        cls: "agotado",    orden: 3 }
  };
  const estadoInfo = (e) => ESTADOS[String(e || "").trim().toLowerCase()] || ESTADOS["disponible"];

  const precioMXN = (n) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(Number(n) || 0);

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const waLink = (texto) => `https://wa.me/${T.whatsapp}?text=${encodeURIComponent(texto)}`;

  // Placeholder (si falta la foto): tarjeta original con el tipo de producto
  function placeholder(tipo) {
    const t = esc(tipo || "Producto").slice(0, 22);
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#ffd60a'/><stop offset='.5' stop-color='#ff3d9a'/><stop offset='1' stop-color='#2de2ff'/></linearGradient></defs>
      <rect width='400' height='400' fill='#0e1533'/>
      <rect x='120' y='70' width='160' height='224' rx='14' fill='none' stroke='url(#g)' stroke-width='6' transform='rotate(-8 200 182)'/>
      <path d='M200 130l12 30 32 4-32 6-12 30-12-30-32-6 32-4z' fill='#ffd60a'/>
      <text x='200' y='345' text-anchor='middle' font-family='system-ui,Arial' font-size='21' font-weight='700' fill='#a8b0d6'>${t}</text>
      <text x='200' y='372' text-anchor='middle' font-family='system-ui,Arial' font-size='15' fill='#6c74a0'>Foto próximamente</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const ICON_WA = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm5.8 15.7c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8 1 3.9.8.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.4-.2-.7-.3z"/></svg>';

  function tarjeta(p) {
    const e = estadoInfo(p.estado);
    const agotado = e.cls === "agotado";
    const precio = precioMXN(p.precio);
    const msg = agotado
      ? `Hola, ¿van a resurtir: ${p.nombre}?`
      : `Hola, me interesa: ${p.nombre} – ${precio}`;
    const textoBtn = agotado ? "Preguntar resurtido" : "Pedir por WhatsApp";
    const img = p.imagen ? `images/${encodeURI(p.imagen)}` : placeholder(p.tipo);

    return `
      <article class="card ${agotado ? "is-out" : ""}">
        <div class="card-inner">
          <div class="card-img">
            <span class="badge ${e.cls}">${e.label}</span>
            ${p.idioma ? `<span class="lang">${esc(p.idioma)}</span>` : ""}
            <img src="${img}" alt="${esc(p.nombre)}" loading="lazy" decoding="async"
                 data-tipo="${esc(p.tipo)}" onerror="this.onerror=null;this.src=window.__ph(this.dataset.tipo)">
          </div>
          <div class="card-body">
            <span class="card-type">${esc(p.tipo)}</span>
            <h3 class="card-title">${esc(p.nombre)}</h3>
            ${p.set ? `<span class="card-set">${esc(p.set)}</span>` : ""}
            ${p.nota ? `<span class="card-note">${esc(p.nota)}</span>` : ""}
            <div class="card-price">${precio}<small>MXN</small></div>
          </div>
          <a class="btn btn-wa ${agotado ? "secondary" : ""}" href="${waLink(msg)}" target="_blank" rel="noopener">
            ${ICON_WA}<span>${textoBtn}</span>
          </a>
        </div>
      </article>`;
  }
  window.__ph = placeholder;

  function render() {
    const q = norm(state.q);
    const lista = productos.filter((p) => {
      if (state.tipo && p.tipo !== state.tipo) return false;
      if (state.set && p.set !== state.set) return false;
      if (state.estado && estadoInfo(p.estado).label !== state.estado) return false;
      if (q && !norm([p.nombre, p.tipo, p.set, p.idioma, p.nota].join(" ")).includes(q)) return false;
      return true;
    });
    grid.innerHTML = lista.map(tarjeta).join("");
    $("#vacio").hidden = lista.length > 0;
    $("#contador").textContent = `${lista.length} de ${productos.length} productos`;
  }

  function llenarSelect(sel, valores) {
    [...new Set(valores.filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"))
      .forEach((v) => sel.insertAdjacentHTML("beforeend", `<option>${esc(v)}</option>`));
  }

  function initFiltros() {
    llenarSelect($("#filtro-tipo"), productos.map((p) => p.tipo));
    llenarSelect($("#filtro-set"), productos.map((p) => p.set));
    $("#buscar").addEventListener("input", (e) => { state.q = e.target.value; render(); });
    $("#filtro-tipo").addEventListener("change", (e) => { state.tipo = e.target.value; render(); });
    $("#filtro-set").addEventListener("change", (e) => { state.set = e.target.value; render(); });
    $("#filtro-estado").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      document.querySelectorAll("#filtro-estado .chip").forEach((c) => c.classList.toggle("is-active", c === b));
      state.estado = b.dataset.estado; render();
    });
    $("#limpiar").addEventListener("click", () => {
      Object.assign(state, { q: "", tipo: "", set: "", estado: "" });
      $("#buscar").value = ""; $("#filtro-tipo").value = ""; $("#filtro-set").value = "";
      document.querySelectorAll("#filtro-estado .chip").forEach((c, i) => c.classList.toggle("is-active", i === 0));
      render();
    });
  }

  function initTienda() {
    const general = waLink(`Hola ${T.nombre || ""}, quiero información sobre sus productos.`);
    document.querySelectorAll(".js-wa-general").forEach((a) => { a.href = general; a.target = "_blank"; a.rel = "noopener"; });
    if (T.entrega) $("#txt-entrega").textContent = `${T.entrega}. ${T.direccionLocal || ""}`.trim();
    if (T.ciudad) $("#txt-ciudad").textContent = T.ciudad;
    $("#anio").textContent = new Date().getFullYear();

    const iconos = {
      instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.2 5.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7.1c-.1-1.6-.4-3-1.6-4.2S17.6 1.4 16 1.3C14.3 1.2 9.7 1.2 8 1.3c-1.6.1-3 .4-4.2 1.6S2.2 5.5 2.1 7.1C2 8.8 2 13.2 2.1 14.9c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.7.1 6.3.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.7.1-6.1.2-7.8zm-2.2 9.7a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.5.1-5.7-.4a3.3 3.3 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.7s-.1-4.5.4-5.7A3.3 3.3 0 0 1 6.5 3.6c1.3-.5 4.3-.4 5.7-.4s4.5-.1 5.7.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7z"/></svg>',
      facebook: '<svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>',
      tiktok: '<svg viewBox="0 0 24 24"><path d="M19.6 7.7a5.6 5.6 0 0 1-3.3-1.1v7.6a6.2 6.2 0 1 1-5.4-6.1v3.2a3 3 0 1 0 2.2 2.9V1.5h3.2a5.6 5.6 0 0 0 3.3 4.5z"/></svg>',
      whatsapp: ICON_WA
    };
    const redes = [["instagram", T.instagram], ["facebook", T.facebook], ["tiktok", T.tiktok], ["whatsapp", general]]
      .filter(([, url]) => url)
      .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${k}">${iconos[k]}</a>`);
    $("#redes").innerHTML = redes.join("");
  }

  async function cargar() {
    initTienda();
    try {
      const r = await fetch("products.json", { cache: "no-cache" });
      if (!r.ok) throw new Error(r.status);
      productos = await r.json();
      productos.sort((a, b) => estadoInfo(a.estado).orden - estadoInfo(b.estado).orden);
      initFiltros();
      render();
    } catch (err) {
      console.error(err);
      $("#contador").textContent = "";
      grid.innerHTML = `<p class="muted">No se pudo cargar el catálogo. Revisa que products.json no tenga errores (puedes validarlo en jsonlint.com).</p>`;
    }
  }

  cargar();
})();
