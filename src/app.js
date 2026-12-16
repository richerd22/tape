(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : !window.matchMedia("(prefers-color-scheme: light)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("tape-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["fo", "#formats"], ["ma", "#machines"], ["mo", "#moments"], ["mk", "#makers"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the cassette: write on the label, play, wind and flip it */
  var dk = $("deck");
  if (dk) {
    var cas = $("cas"), hand = $("c-hand"), wd = $("c-word"), side = $("c-side"), ctr = $("c-ctr"), play = $("k-play");
    var rl = [$("rl0"), $("rl1")], pk = [$("pk0"), $("pk1")], X = [144, 256];
    var pos = 0.06, ang = [0, 0], mode = 0, last = 0, raf = 0, sideA = true;
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw() {
      var r0 = Math.sqrt(15 * 15 + (1 - pos) * (33 * 33 - 15 * 15)), r1 = Math.sqrt(15 * 15 + pos * (33 * 33 - 15 * 15));
      pk[0].setAttribute("r", r0.toFixed(1)); pk[1].setAttribute("r", r1.toFixed(1));
      rl[0].setAttribute("transform", "translate(" + X[0] + " 112) rotate(" + ang[0].toFixed(1) + ")");
      rl[1].setAttribute("transform", "translate(" + X[1] + " 112) rotate(" + ang[1].toFixed(1) + ")");
      ctr.textContent = ("00" + Math.round(pos * 999)).slice(-3);
    }
    function stop() { mode = 0; cancelAnimationFrame(raf); raf = 0; play.setAttribute("aria-pressed", "false"); play.textContent = "Play"; }
    function tick(t) {
      var dt = Math.min(60, t - (last || t)); last = t;
      var v = mode === 1 ? 0.000011 : mode === 2 ? 0.00045 : -0.00045;
      pos += v * dt;
      if (pos >= 1 || pos <= 0) { pos = Math.max(0, Math.min(1, pos)); draw(); stop(); return; }
      var r0 = Math.sqrt(225 + (1 - pos) * 864), r1 = Math.sqrt(225 + pos * 864), lin = v * dt * 26000;
      ang[0] -= lin / r0 * 57.3; ang[1] -= lin / r1 * 57.3;
      draw(); raf = requestAnimationFrame(tick);
    }
    function go(m) {
      if (mode === m) { stop(); return; }
      stop(); mode = m; last = 0;
      if (m === 1) { play.setAttribute("aria-pressed", "true"); play.textContent = "Stop"; }
      if (still) { pos = m === 2 ? 1 : m === 3 ? 0 : Math.min(1, pos + 0.1); draw(); stop(); return; }
      raf = requestAnimationFrame(tick);
    }
    wd.addEventListener("input", function () { hand.textContent = wd.value.slice(0, 24) || " "; });
    play.addEventListener("click", function () { go(1); });
    $("k-ff").addEventListener("click", function () { go(2); });
    $("k-rew").addEventListener("click", function () { go(3); });
    $("k-flip").addEventListener("click", function () {
      stop(); cas.classList.add("flip");
      setTimeout(function () { sideA = !sideA; side.textContent = sideA ? "A" : "B"; pos = 1 - pos; draw(); cas.classList.remove("flip"); }, still ? 0 : 260);
    });
    draw();
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
