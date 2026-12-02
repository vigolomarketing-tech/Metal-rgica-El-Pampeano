(function () {
  const C = cargarConfig();
  const $ = (s, el = document) => el.querySelector(s);
  const money = n => "$ " + Number(n).toLocaleString("es-AR");
  const wa = (num, msg) => "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- WhatsApp en todos los botones ---------- */
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = wa(C.contacto.whatsapp, a.dataset.msg || C.contacto.mensajeWhatsapp);
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Nav ---------- */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  addEventListener("scroll", () => nav.classList.toggle("is-solid", scrollY > 40), { passive: true });
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", e => { if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

  /* ---------- Productos ---------- */
  const track = $("#prodTrack"), filtros = $("#filtros");
  let filtroActual = "Todo";
  const prods = C.productos.filter(p => p.visible !== false);
  function pintarFiltros() {
    const cats = ["Todo", ...C.categorias.filter(c => prods.some(p => p.categoria === c))];
    filtros.innerHTML = cats.map(c => `<button class="chip" role="tab" aria-selected="${c === filtroActual}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  }
  function pintarProductos() {
    const lista = prods.filter(p => filtroActual === "Todo" || p.categoria === filtroActual);
    track.innerHTML = lista.map(p => {
      const precio = p.precio ? `<div class="card__price"><small>${p.desde ? "Desde" : "Precio"}</small>${money(p.precio)}</div>` : `<div class="card__price"><small>Precio</small>Consultalo</div>`;
      const msg = `¡Hola! Vi la web de Metalúrgica El Pampeano y quería consultar por: ${p.nombre}`;
      return `<article class="card">
        <div class="card__img"><img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy" width="680" height="510">${p.etiqueta ? `<span class="card__tag">${esc(p.etiqueta)}</span>` : ""}</div>
        <div class="card__body"><h3>${esc(p.nombre)}</h3><p>${esc(p.descripcion)}</p>${precio}
        <a class="btn btn--wa" target="_blank" rel="noopener" href="${wa(C.contacto.whatsapp, msg)}">Consultar por WhatsApp</a></div></article>`;
    }).join("");
    track.scrollTo({ left: 0 });
    if (!reduce) tilt();
  }
  filtros.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    filtroActual = b.dataset.c; pintarFiltros(); pintarProductos();
  });
  const paso = () => Math.min(360, track.clientWidth * .8);
  $("#prodPrev").onclick = () => track.scrollBy({ left: -paso(), behavior: "smooth" });
  $("#prodNext").onclick = () => track.scrollBy({ left: paso(), behavior: "smooth" });
  function tilt() {
    if (matchMedia("(hover: none)").matches) return;
    track.querySelectorAll(".card").forEach(c => {
      c.addEventListener("pointermove", e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px)`;
      });
      c.addEventListener("pointerleave", () => c.style.transform = "");
    });
  }
  pintarFiltros(); pintarProductos();

  /* ---------- Obras ---------- */
  const ob = $("#obrasTrack");
  ob.innerHTML = C.obras.map(o => `<figure class="obra"${o.pos ? ` style="--pos:${esc(o.pos)}"` : ""}><img src="${esc(o.foto)}" alt="${esc(o.titulo)} en ${esc(o.lugar)}" loading="lazy" width="600" height="800" draggable="false"><figcaption><b>${esc(o.titulo)}</b><span>📍 ${esc(o.lugar)}</span></figcaption></figure>`).join("");
  // arrastrar con el mouse
  let down = false, sx = 0, sl = 0;
  ob.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; sl = ob.scrollLeft; ob.classList.add("is-drag"); });
  addEventListener("pointerup", () => { down = false; ob.classList.remove("is-drag"); });
  addEventListener("pointermove", e => { if (down) ob.scrollLeft = sl - (e.clientX - sx); });
  const locs = C.localidades.map(l => `<span>${esc(l)}</span>`).join("");
  $("#marquee").innerHTML = locs + locs;

  /* ---------- Contadores y reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    const n = e.target.querySelector("[data-count]");
    if (n) contar(n);
    io.unobserve(e.target);
  }), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  function contar(el) {
    const fin = +el.dataset.count, t0 = performance.now(), d = 1400;
    if (reduce) { el.textContent = fin.toLocaleString("es-AR"); return; }
    (function f(t) {
      const k = Math.min(1, (t - t0) / d), v = Math.round(fin * (1 - Math.pow(1 - k, 3)));
      el.textContent = v.toLocaleString("es-AR");
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }

  /* ---------- Cotizador ---------- */
  const tipo = $("#qTipo"), area = $("#qArea");
  function campos() {
    document.querySelectorAll("[data-for]").forEach(el => el.hidden = !el.dataset.for.split(" ").includes(tipo.value));
    calcArea();
  }
  function calcArea() {
    const a = +$("#qAncho").value, l = +$("#qLargo").value;
    area.textContent = a > 0 && l > 0 ? `Superficie: ${(a * l).toLocaleString("es-AR")} m²` : "";
  }
  tipo.addEventListener("change", campos);
  $("#qAncho").addEventListener("input", calcArea); $("#qLargo").addEventListener("input", calcArea);
  $("#qForm").addEventListener("submit", e => {
    e.preventDefault();
    const t = tipo.value, nom = tipo.options[tipo.selectedIndex].text;
    const lin = ["¡Hola! Quiero pedir un presupuesto:", "• Producto: " + nom];
    if (t === "galpon" || t === "tinglado") {
      const a = $("#qAncho").value, l = $("#qLargo").value;
      if (a && l) lin.push(`• Medidas: ${a} x ${l} m (${(a * l).toLocaleString("es-AR")} m²)`);
    }
    if ((t === "silo-aereo" || t === "silo-auto") && $("#qTn").value) lin.push("• Capacidad: " + $("#qTn").value + " Tn");
    if (t === "carro") lin.push("• Tipo: " + $("#qCarro").value);
    if ($("#qLoc").value.trim()) lin.push("• Entrega en: " + $("#qLoc").value.trim());
    if ($("#qNombre").value.trim()) lin.push("• Nombre: " + $("#qNombre").value.trim());
    open(wa(C.contacto.whatsapp, lin.join("\n")), "_blank", "noopener");
  });
  campos();

  /* ---------- Fábrica: horarios y mapa ---------- */
  $("#fDir").textContent = C.contacto.direccion + ". Podés visitarnos en los horarios de abajo.";
  $("#fComo").href = C.contacto.mapsLink;
  $("#fTel").href = "tel:+549" + C.contacto.whatsapp.slice(3);
  $("#fTel").textContent = "Llamar " + C.contacto.telefono;
  $("#fMapa").src = C.contacto.mapsEmbed;
  const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const orden = [1, 2, 3, 4, 5, 6, 0];
  const ahora = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Argentina/Buenos_Aires" }));
  const hoy = ahora.getDay(), min = ahora.getHours() * 60 + ahora.getMinutes();
  const m = h => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
  $("#horarios tbody").innerHTML = orden.map(d => {
    const t = C.horarios[d];
    return `<tr class="${d === hoy ? "today" : ""}"><td>${dias[d]}</td><td>${t.length ? t.map(x => x[0] + " a " + x[1]).join(" y ") : "Cerrado"}</td></tr>`;
  }).join("");
  const abierto = (C.horarios[hoy] || []).some(([a, b]) => min >= m(a) && min < m(b));
  const ab = $("#abierto");
  ab.textContent = abierto ? "Abierto ahora" : "Cerrado ahora";
  ab.classList.add(abierto ? "is-on" : "is-off");

  /* ---------- Footer ---------- */
  const c = C.contacto;
  $("#fW1").textContent = "WhatsApp " + c.telefono;
  $("#fW2").textContent = "WhatsApp " + c.telefono2; $("#fW2").href = wa(c.whatsapp2, c.mensajeWhatsapp);
  $("#fMail").textContent = c.email; $("#fMail").href = "mailto:" + c.email;
  $("#fIg").textContent = "Instagram " + c.instagramUsuario; $("#fIg").href = c.instagram;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Silo 3D en CSS ---------- */
  (function silo() {
    const root = $("#silo3d"), scene = $("#scene");
    const N = 30, R = 100, H = 190, RH = 80, ER = R + 16;
    const w = 2 * R * Math.tan(Math.PI / N) + 1.2;
    const faces = [];
    const add = (cls, css, a, shade) => {
      const d = document.createElement("div");
      d.className = "face " + cls; d.style.cssText = css;
      root.appendChild(d); faces.push({ d, a, shade }); return d;
    };
    // cuerpo corrugado
    for (let i = 0; i < N; i++) {
      const a = i * 360 / N;
      add("body", `left:${-w / 2}px;top:0;width:${w}px;height:${H}px;
        background-image:repeating-linear-gradient(180deg,rgba(255,255,255,.5) 0 3px,rgba(20,40,70,.28) 3px 6px);
        transform:rotateY(${a}deg) translateZ(${R}px)`, a, "steel");
    }
    // techo cónico
    const slant = Math.hypot(ER, RH), tilt = Math.atan(ER / RH) * 180 / Math.PI;
    const w2 = 2 * ER * Math.tan(Math.PI / N) + 1.5;
    for (let i = 0; i < N; i++) {
      const a = i * 360 / N;
      add("roof", `left:${-w2 / 2}px;top:${-slant}px;width:${w2}px;height:${slant}px;transform-origin:50% 100%;
        clip-path:polygon(50% 0,0 100%,100% 100%);
        transform:rotateY(${a}deg) translateZ(${ER}px) rotateX(${tilt}deg)`, a, "roof");
    }
    // faldón azul
    const wk = 2 * (R + 4) * Math.tan(Math.PI / N) + 1.4;
    for (let i = 0; i < N; i++) {
      const a = i * 360 / N;
      add("skirt", `left:${-wk / 2}px;top:${H - 6}px;width:${wk}px;height:34px;transform-origin:50% 0;
        transform:rotateY(${a}deg) translateZ(${R + 2}px) rotateX(24deg)`, a, "blue");
    }
    // patas azules
    for (let i = 0; i < 8; i++) {
      const a = i * 45 + 22;
      add("leg", `left:-5px;top:${H + 10}px;width:10px;height:78px;transform-origin:50% 0;
        transform:rotateY(${a}deg) translateZ(${R - 8}px) rotateX(-6deg)`, a, "bluedark");
    }
    // escalera y puerta (giran con el silo)
    add("ladder", `left:-9px;top:${-RH * 0.55}px;width:18px;height:${H + RH * 0.55}px;
      background:repeating-linear-gradient(180deg,#0f5fae 0 3px,transparent 3px 14px),linear-gradient(90deg,#0f5fae 0 3px,transparent 3px 15px,#0f5fae 15px);
      transform:rotateY(-18deg) translateZ(${R + 6}px)`, -18, "flat");
    add("door", `left:-20px;top:${H - 70}px;width:40px;height:44px;background:linear-gradient(#1a6fc4,#0d4b8c);border-radius:3px;
      transform:rotateY(14deg) translateZ(${R + 2}px)`, 14, "blue");

    let rot = -25, vel = .22, drag = false, lastX = 0, tx = 0, ty = 0;
    const pal = {
      steel: v => `rgb(${v * 205 + 40 | 0},${v * 212 + 40 | 0},${v * 222 + 38 | 0})`,
      roof: v => `rgb(${v * 120 + 40 | 0},${v * 170 + 45 | 0},${v * 215 + 35 | 0})`,
      blue: v => `rgb(${v * 20 + 6 | 0},${v * 110 + 30 | 0},${v * 190 + 30 | 0})`,
      bluedark: v => `rgb(${v * 10 + 4 | 0},${v * 80 + 20 | 0},${v * 150 + 25 | 0})`,
    };
    function draw() {
      root.style.transform = `translateY(0) rotateX(${-14 + ty}deg) rotateY(${rot + tx}deg)`;
      for (const f of faces) {
        if (f.shade === "flat") continue;
        const ang = (f.a + rot + tx) * Math.PI / 180;
        const v = .38 + .62 * Math.max(0, Math.cos(ang + 0.55));
        f.d.style.backgroundColor = pal[f.shade](v);
      }
    }
    function loop() {
      if (!drag && !reduce) rot += vel;
      draw(); requestAnimationFrame(loop);
    }
    scene.addEventListener("pointerdown", e => { drag = true; lastX = e.clientX; scene.setPointerCapture(e.pointerId); });
    scene.addEventListener("pointermove", e => {
      if (drag) { rot += (e.clientX - lastX) * .6; lastX = e.clientX; }
      else if (e.pointerType === "mouse") {
        const r = scene.getBoundingClientRect();
        ty = ((e.clientY - r.top) / r.height - .5) * 8;
      }
    });
    const up = () => drag = false;
    scene.addEventListener("pointerup", up); scene.addEventListener("pointercancel", up);
    draw();
    if (!reduce) loop();
  })();
})();
