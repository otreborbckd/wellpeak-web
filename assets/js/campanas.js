/* ============================================================
   WellPeak · Carrusel de campañas + registro de landings (campanas.js)
   Se carga DESPUÉS de config.js y sitio.js.
   Lee las campañas de window.WELLPEAK_CONFIG.campanas (config.js):
   para cambiar, agregar o apagar una campaña solo se edita config.js.
   ============================================================ */
(function () {
  "use strict";
  var C = window.WELLPEAK_CONFIG || {};

  /* ---------- 1. Carrusel ---------- */
  var box = document.getElementById("campanas");
  var hoy = new Date();
  function vigente(c) {
    if (c.activa === false) return false;
    if (c.inicio && new Date(c.inicio + "T00:00:00") > hoy) return false;
    if (c.fin && new Date(c.fin + "T23:59:59") < hoy) return false;
    return true;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m];
    });
  }
  var lista = (C.campanas || []).filter(vigente);

  if (box && lista.length) {
    var slides = lista.map(function (c, i) {
      return '<div class="camp-slide' + (i === 0 ? " is-on" : "") + '" role="group" aria-roledescription="diapositiva" aria-label="' + (i + 1) + " de " + lista.length + '"' + (i === 0 ? "" : ' aria-hidden="true"') + ">" +
        (c.imagen ? '<div class="camp-bg"><img src="' + esc(c.imagen) + '" alt="' + esc(c.alt) + '"' + (i === 0 ? "" : ' loading="lazy"') + "></div>" : "") +
        '<div class="camp-in">' +
        (c.etiqueta ? '<span class="camp-tag">' + esc(c.etiqueta) + "</span>" : "") +
        "<h2>" + esc(c.titulo) + (c.acento ? " <em>" + esc(c.acento) + "</em>" : "") + "</h2>" +
        (c.texto ? '<p class="camp-text">' + esc(c.texto) + "</p>" : "") +
        '<div class="camp-cta"><a class="btn btn-gold" href="' + esc(c.enlace) + '"' + (i === 0 ? "" : ' tabindex="-1"') + ">" + esc(c.boton || "Conoce más") + " →</a></div>" +
        "</div></div>";
    }).join("");
    var multi = lista.length > 1;
    var nav = multi ? '<div class="camp-nav"><div class="camp-nav-in">' +
      '<button class="camp-arrow" type="button" data-camp="prev" aria-label="Campaña anterior"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>' +
      '<div class="camp-dots">' + lista.map(function (c, i) {
        return '<button class="camp-dot" type="button" data-camp="' + i + '" aria-label="Ver campaña: ' + esc(c.etiqueta || c.titulo) + '"' + (i === 0 ? ' aria-current="true"' : "") + "></button>";
      }).join("") + "</div>" +
      '<button class="camp-arrow" type="button" data-camp="next" aria-label="Campaña siguiente"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>' +
      '<button class="camp-pause" type="button" data-camp="pause">Pausar</button>' +
      "</div></div>" : "";
    box.innerHTML = '<div class="camp-track" aria-live="off">' + slides + "</div>" + nav;
    box.hidden = false;

    var idx = 0, timer = null, pausado = false;
    var seg = (C.campanasSegundos || 7) * 1000;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var sl = box.querySelectorAll(".camp-slide");
    var dots = box.querySelectorAll(".camp-dot");
    function ir(n) {
      idx = (n + sl.length) % sl.length;
      for (var i = 0; i < sl.length; i++) {
        var on = i === idx;
        sl[i].classList.toggle("is-on", on);
        if (on) sl[i].removeAttribute("aria-hidden"); else sl[i].setAttribute("aria-hidden", "true");
        var a = sl[i].querySelector("a");
        if (a) { if (on) a.removeAttribute("tabindex"); else a.setAttribute("tabindex", "-1"); }
        if (dots[i]) { if (on) dots[i].setAttribute("aria-current", "true"); else dots[i].removeAttribute("aria-current"); }
      }
    }
    function arrancar() { parar(); if (multi && !pausado && !reduce) timer = setInterval(function () { ir(idx + 1); }, seg); }
    function parar() { if (timer) clearInterval(timer); timer = null; }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-camp]"); if (!b) return;
      var v = b.getAttribute("data-camp");
      if (v === "prev") ir(idx - 1);
      else if (v === "next") ir(idx + 1);
      else if (v === "pause") { pausado = !pausado; b.textContent = pausado ? "Reanudar" : "Pausar"; }
      else ir(parseInt(v, 10));
      arrancar();
    });
    box.addEventListener("mouseenter", parar);
    box.addEventListener("mouseleave", arrancar);
    box.addEventListener("focusin", parar);
    box.addEventListener("focusout", arrancar);
    var x0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { ir(idx + (dx < 0 ? 1 : -1)); arrancar(); }
    });
    if (reduce && box.querySelector('[data-camp="pause"]')) box.querySelector('[data-camp="pause"]').hidden = true;
    arrancar();
  }

  /* ---------- 2. Formularios de registro de las landings ---------- */
  var endpoint = (C.formulario && C.formulario.endpoint) || "/api/contacto";
  var forms = document.querySelectorAll("form[data-registro]");
  Array.prototype.forEach.call(forms, function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = f.querySelector(".lp-msg");
      var v = function (n) { var el = f.elements[n]; return el ? String(el.value || "").trim() : ""; };
      var falta = [];
      if (!v("nombre")) falta.push("nombre");
      if (f.elements.empresa && f.elements.empresa.required && !v("empresa")) falta.push("empresa");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("correo"))) falta.push("correo válido");
      if (f.elements.telefono && f.elements.telefono.required && v("telefono").replace(/\D/g, "").length < 10) falta.push("teléfono a 10 dígitos");
      if (!f.elements.acepto.checked) falta.push("aceptar el Aviso de privacidad");
      if (falta.length) { msg.textContent = "Falta: " + falta.join(", ") + "."; return; }
      msg.textContent = "Enviando…";
      var datos = {
        nombre: v("nombre"), empresa: v("empresa"), cargo: v("cargo"), colaboradores: v("colaboradores"),
        correo: v("correo"), telefono: v("telefono"), mensaje: "Registro desde " + location.pathname,
        sitio_web: v("sitio_web"), interes: [f.getAttribute("data-registro")], acepto: true,
        novedades: !!(f.elements.novedades && f.elements.novedades.checked)
      };
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json().catch(function () { return {}; }); })
        .then(function (res) {
          f.hidden = true;
          /* "Te enviamos la guía" solo se muestra si el servidor confirma el envío */
          var aviso = document.querySelector("[data-guia-enviada]");
          if (aviso) aviso.hidden = !res.guia;
          var ok = document.querySelector(f.getAttribute("data-ok"));
          if (ok) { ok.hidden = false; ok.setAttribute("tabindex", "-1"); ok.focus(); }
        })
        .catch(function () {
          msg.textContent = "No pudimos enviar tu registro. Intenta de nuevo" + (C.correo ? " o escríbenos a " + C.correo : "") + ".";
        });
    });
  });
})();
