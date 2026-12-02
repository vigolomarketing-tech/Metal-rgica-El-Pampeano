(function () {
  const KEY = "pampeano_override", SES = "pampeano_admin";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const E = cargarConfig();            // lo que está publicado (original + ediciones)
  let productos = E.productos.map(p => ({ visible: true, ...p }));
  let obras = E.obras.slice();
  let contacto = { ...E.contacto };

  /* login */
  const entrar = () => { $("#login").hidden = true; $("#panel").hidden = false; render(); };
  if (sessionStorage.getItem(SES) === "1") entrar();
  $("#loginForm").addEventListener("submit", e => {
    e.preventDefault();
    if ($("#clave").value === CONFIG.admin.clave) { sessionStorage.setItem(SES, "1"); entrar(); }
    else $("#err").textContent = "La clave no es correcta.";
  });

  /* tabs */
  document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(x => x.setAttribute("aria-selected", x === t));
    ["productos", "obras", "contacto"].forEach(n => $("#t-" + n).hidden = n !== t.dataset.t);
  }));

  /* imagen: se achica y se guarda en el navegador */
  function leerImagen(file) {
    return new Promise((ok, mal) => {
      const r = new FileReader();
      r.onerror = mal;
      r.onload = () => {
        const im = new Image();
        im.onerror = mal;
        im.onload = () => {
          const k = Math.min(1, 900 / im.width), c = document.createElement("canvas");
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          ok(c.toDataURL("image/jpeg", .8));
        };
        im.src = r.result;
      };
      r.readAsDataURL(file);
    });
  }

  const campo = (label, name, val, tipo = "text", full = false) =>
    `<div class="f ${full ? "full" : ""}"><label>${label}</label><input data-k="${name}" type="${tipo}" value="${esc(val)}"></div>`;

  function itemProducto(p, i) {
    return `<article class="item ${p.visible === false ? "hidden" : ""}" data-i="${i}">
      <div class="thumb"><img src="${esc(p.foto)}" alt=""><label>Cambiar foto<input type="file" accept="image/*" data-img></label></div>
      <div class="fields">
        ${campo("Nombre", "nombre", p.nombre, "text", true)}
        <div class="f full"><label>Descripción</label><textarea data-k="descripcion">${esc(p.descripcion)}</textarea></div>
        <div class="f"><label>Precio en pesos (vacío = "Consultalo")</label><input data-k="precio" type="number" min="0" inputmode="numeric" value="${p.precio ?? ""}"></div>
        <div class="f"><label>Categoría</label><select data-k="categoria">${CONFIG.categorias.map(c => `<option ${c === p.categoria ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
        ${campo("Etiqueta destacada", "etiqueta", p.etiqueta)}
        <div class="actions"><label class="chk"><input type="checkbox" data-k="visible" ${p.visible !== false ? "checked" : ""}>Visible en la web</label></div>
        <div class="actions full">
          <button class="btn btn--line btn--sm" data-a="up">↑ Subir</button>
          <button class="btn btn--line btn--sm" data-a="down">↓ Bajar</button>
          <button class="btn btn--del btn--sm" data-a="del">Eliminar</button>
        </div>
      </div></article>`;
  }
  function itemObra(o, i) {
    return `<article class="item" data-i="${i}">
      <div class="thumb"><img src="${esc(o.foto)}" alt=""><label>Cambiar foto<input type="file" accept="image/*" data-img></label></div>
      <div class="fields">
        ${campo("Qué se entregó", "titulo", o.titulo)}
        ${campo("Lugar", "lugar", o.lugar)}
        <div class="actions full">
          <button class="btn btn--line btn--sm" data-a="up">↑ Subir</button>
          <button class="btn btn--line btn--sm" data-a="down">↓ Bajar</button>
          <button class="btn btn--del btn--sm" data-a="del">Eliminar</button>
        </div>
      </div></article>`;
  }

  function render() {
    $("#t-productos").innerHTML = productos.map(itemProducto).join("") + `<button class="btn" data-add="p">+ Agregar producto</button>`;
    $("#t-obras").innerHTML = obras.map(itemObra).join("") + `<button class="btn" data-add="o">+ Agregar obra</button>`;
    $("#t-contacto").innerHTML = `<div class="item" style="grid-template-columns:1fr"><div class="fields">
      ${campo("WhatsApp principal (con 549, sin + ni espacios)", "whatsapp", contacto.whatsapp, "text", true)}
      ${campo("WhatsApp 2", "whatsapp2", contacto.whatsapp2)}
      ${campo("Teléfono que se muestra", "telefono", contacto.telefono)}
      ${campo("Teléfono 2 que se muestra", "telefono2", contacto.telefono2)}
      ${campo("Email", "email", contacto.email, "email")}
      ${campo("Instagram (link)", "instagram", contacto.instagram, "url")}
    </div></div>`;
  }

  /* edición */
  function lista(el) { return el.closest("#t-productos") ? productos : obras; }
  document.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    const it = e.target.closest(".item");
    if (e.target.closest("#t-contacto")) { contacto[k] = e.target.value; return; }
    const o = lista(it)[+it.dataset.i];
    if (e.target.type === "checkbox") { o[k] = e.target.checked; it.classList.toggle("hidden", !e.target.checked); }
    else if (k === "precio") o.precio = e.target.value === "" ? null : +e.target.value;
    else o[k] = e.target.value;
  });
  document.addEventListener("change", async e => {
    if (!e.target.matches("[data-img]")) return;
    const it = e.target.closest(".item"), f = e.target.files[0]; if (!f) return;
    try {
      const url = await leerImagen(f);
      lista(it)[+it.dataset.i].foto = url;
      $("img", it).src = url; toast("Foto cambiada. Tocá Guardar cambios.");
    } catch (_) { toast("No pude leer esa imagen."); }
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-a],[data-add]"); if (!b) return;
    if (b.dataset.add) {
      if (b.dataset.add === "p") productos.push({ id: "p" + Date.now(), categoria: CONFIG.categorias[0], nombre: "Producto nuevo", descripcion: "", precio: null, etiqueta: "", foto: "img/logo.webp", visible: true });
      else obras.push({ id: "o" + Date.now(), titulo: "Obra nueva", lugar: "", foto: "img/logo.webp" });
      render(); return;
    }
    const it = b.closest(".item"), arr = lista(it), i = +it.dataset.i;
    if (b.dataset.a === "del") { if (!confirm("¿Eliminar este elemento?")) return; arr.splice(i, 1); }
    if (b.dataset.a === "up" && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
    if (b.dataset.a === "down" && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
    render();
  });

  /* guardar / reset */
  $("#guardar").addEventListener("click", () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ productos, obras, contacto }));
      toast("Guardado. Ya se ve en la web.");
    } catch (_) { toast("No entran más fotos. Probá con menos o más chicas."); }
  });
  $("#reset").addEventListener("click", () => {
    if (!confirm("Se pierden todos los cambios y vuelve lo original. ¿Seguro?")) return;
    localStorage.removeItem(KEY); location.reload();
  });
  let tt;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2600); }
})();
