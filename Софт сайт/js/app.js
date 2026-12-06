/**
 * ============================================================================
 * Portfolio — interaction engine
 * ----------------------------------------------------------------------------
 * - Trilingual switching (kk / ru / en) keeping scroll position; syncs
 *   <html lang>, <title>, meta description, ARIA labels and form errors.
 * - Renders every content block from js/content.js with safe DOM APIs.
 * - Widgets: typing terminal, live Almaty clock, semester ring, chips, stats.
 * - Effects: loader, kinetic hero title, typewriter roles, magnetic buttons,
 *   3D tilt + spotlight cards, cursor ring, text scramble, draggable CSS cube,
 *   chat replay, timeline fill, scroll progress, reveal-on-scroll.
 * ============================================================================
 */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG;
  var DATA = window.SITE_CONTENT;
  var STORAGE = { lang: "kbtu_portfolio_lang", theme: "kbtu_portfolio_theme" };
  var LOCALES = { kk: "kk-KZ", ru: "ru-RU", en: "en-GB" };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var state = { lang: CFG.defaultLang || "en", filter: "all", theme: "dark", chatPlayed: false };
  var tokens = { typed: 0, terminal: 0, chat: 0 };

  /* ------------------------------------------------------------------ utils */
  function $(id) { return document.getElementById(id); }
  function t() { return DATA[state.lang]; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function getPath(obj, path) {
    return path.split(".").reduce(function (a, k) { return a && a[k] !== undefined ? a[k] : undefined; }, obj);
  }
  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); }

  /* --------------------------------------------------------------- language */
  function detectLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q && CFG.supportedLangs.indexOf(q) > -1) return q;
    } catch (e) { /* ignore */ }
    var saved = store(STORAGE.lang);
    return saved && CFG.supportedLangs.indexOf(saved) > -1 ? saved : (CFG.defaultLang || "en");
  }

  function applyLanguage(lang, updateUrl) {
    if (!DATA[lang]) return;
    state.lang = lang;
    store(STORAGE.lang, lang);
    var c = t();

    if (updateUrl && history.replaceState) {
      try { var u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u.toString()); } catch (e) { /* file:// */ }
    }

    document.documentElement.lang = lang;
    document.title = c.meta.title;
    setMeta('meta[name="description"]', c.meta.description);
    setMeta('meta[property="og:title"]', c.meta.title);
    setMeta('meta[property="og:description"]', c.meta.description);

    cancelScrambles();
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var v = getPath(c, node.getAttribute("data-i18n"));
      if (typeof v === "string") node.textContent = v;
    });

    splitHeroTitle();
    updateA11y(c);

    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    moveLangPill();

    renderMarquee();
    renderEducation(c);
    renderFilters(c);
    renderCourses(c);
    renderProjects(c);
    renderSkills(c);
    renderActivities(c);
    renderFuture(c);
    renderSocial();
    renderCube(c);
    renderStack(c);
    renderStats(c, false);
    renderFooterGiant(c);
    renderChat(c, state.chatPlayed ? "static" : "empty");
    updateClock();
    startTyped(c);
    startTerminal(c);
    clearFormFeedback();
  }

  function setMeta(sel, val) { var m = document.querySelector(sel); if (m) m.setAttribute("content", val); }

  function updateA11y(c) {
    var a = c.a11y;
    var ls = document.querySelector(".lang-switcher");
    if (ls) ls.setAttribute("aria-label", a.langSwitcherLabel);
    var pn = $("primaryNav"); if (pn) pn.setAttribute("aria-label", a.primaryNavLabel);
    var mn = document.querySelector("#mobileDrawer nav"); if (mn) mn.setAttribute("aria-label", a.mobileNavLabel);
    var fb = $("courseFilters"); if (fb) fb.setAttribute("aria-label", c.courses.title);
    var cube = $("cube"); if (cube) cube.setAttribute("aria-label", c.builtWith.cubeHint + ": " + CFG.cubeFaces.map(function (f) { return f.name; }).join(", "));
    var portrait = $("portraitImg"); if (portrait && a.portraitAlt) portrait.setAttribute("alt", a.portraitAlt);
    var brand = document.querySelector(".brand"); if (brand) brand.setAttribute("aria-label", c.profile.fullName);
    updateMenuLabel();
    updateThemeLabel();
  }

  function moveLangPill() {
    var pill = document.querySelector(".lang-switcher__pill");
    var active = document.querySelector('.lang-btn[aria-pressed="true"]');
    if (!pill || !active) return;
    pill.style.width = active.offsetWidth + "px";
    pill.style.transform = "translateX(" + (active.offsetLeft - 3) + "px)";
  }

  /* ------------------------------------------------------ hero title split */
  function splitHeroTitle() {
    var h = document.querySelector("[data-split]");
    if (!h) return;
    var text = h.textContent.trim();
    h.setAttribute("aria-label", text);
    clear(h);
    var i = 0;
    text.split(/\s+/).forEach(function (word, wi) {
      var w = el("span", "word " + (wi === 0 ? "word--first" : "word--outline"));
      w.setAttribute("aria-hidden", "true");
      Array.from(word).forEach(function (ch, ci) {
        var s = el("span", "char", ch);
        s.style.setProperty("--i", i++);
        s.style.setProperty("--wi", ci);
        w.appendChild(s);
      });
      h.appendChild(w);
    });
  }

  /* ----------------------------------------------------------- typewriter */
  function startTyped(c) {
    var node = $("typedRole");
    if (!node) return;
    var my = ++tokens.typed;
    var words = c.hero.rolesCycle || [];
    if (reduceMotion || !words.length) { node.textContent = words[0] || ""; return; }
    var wi = 0;
    (async function run() {
      await wait(1400);
      while (my === tokens.typed) {
        var word = words[wi % words.length];
        for (var i = 1; i <= word.length; i++) { if (my !== tokens.typed) return; node.textContent = word.slice(0, i); await wait(55); }
        await wait(1800);
        for (var j = word.length; j >= 0; j--) { if (my !== tokens.typed) return; node.textContent = word.slice(0, j); await wait(28); }
        await wait(300);
        wi++;
      }
    })();
  }

  /* -------------------------------------------------------------- terminal */
  function startTerminal(c) {
    var body = $("terminalBody");
    if (!body) return;
    var my = ++tokens.terminal;
    clear(body);
    var lines = c.terminal.lines;

    if (reduceMotion) {
      lines.forEach(function (l, i) { body.appendChild(termCmd(l.cmd, l.cmd)); body.appendChild(el("div", "term-line term-out" + (i === lines.length - 1 ? " term-out--accent" : ""), l.out)); });
      body.appendChild(termCmd("", ""));
      return;
    }

    (async function run() {
      await wait(1500);
      for (var i = 0; i < lines.length; i++) {
        if (my !== tokens.terminal) return;
        var row = termCmd("", lines[i].cmd);
        body.appendChild(row);
        var cmdSpan = row.querySelector(".term-cmd");
        var caret = el("span", "term-caret");
        row.appendChild(caret);
        await wait(350);
        for (var k = 1; k <= lines[i].cmd.length; k++) {
          if (my !== tokens.terminal) return;
          cmdSpan.textContent = lines[i].cmd.slice(0, k);
          await wait(45 + Math.random() * 50);
        }
        await wait(260);
        caret.remove();
        body.appendChild(el("div", "term-line term-out" + (i === lines.length - 1 ? " term-out--accent" : ""), lines[i].out));
        await wait(420);
      }
      if (my !== tokens.terminal) return;
      var last = termCmd("", "");
      last.appendChild(el("span", "term-caret"));
      body.appendChild(last);
    })();
  }

  function termCmd(typed) {
    var row = el("div", "term-line");
    row.appendChild(el("span", "term-prompt", "❯ "));
    row.appendChild(el("span", "term-cmd", typed));
    return row;
  }

  /* ----------------------------------------------------------------- clock */
  function buildClockTicks() {
    var g = $("clockTicks");
    if (!g) return;
    var ns = "http://www.w3.org/2000/svg";
    for (var i = 0; i < 60; i++) {
      var major = i % 5 === 0;
      var line = document.createElementNS(ns, "line");
      line.setAttribute("x1", "50"); line.setAttribute("x2", "50");
      line.setAttribute("y1", major ? "8" : "9"); line.setAttribute("y2", major ? "15" : "12");
      line.setAttribute("class", "clock__tick" + (major ? " clock__tick--major" : ""));
      line.setAttribute("transform", "rotate(" + i * 6 + " 50 50)");
      g.appendChild(line);
    }
  }

  var lastSec = -1, secTurns = 0;
  function updateClock() {
    var now = new Date();
    var locale = LOCALES[state.lang] || "en-GB";
    var parts;
    try {
      parts = new Intl.DateTimeFormat("en-GB", { timeZone: CFG.timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(now);
    } catch (e) { return; }
    var get = function (type) { var p = parts.find(function (x) { return x.type === type; }); return p ? parseInt(p.value, 10) : 0; };
    var h = get("hour") % 24, m = get("minute"), s = get("second");

    var timeEl = $("clockTime");
    if (timeEl) {
      clear(timeEl);
      timeEl.appendChild(document.createTextNode(pad(h) + ":" + pad(m)));
      timeEl.appendChild(el("small", "", pad(s)));
    }
    var dateEl = $("clockDate");
    if (dateEl) {
      try { dateEl.textContent = new Intl.DateTimeFormat(locale, { timeZone: CFG.timeZone, weekday: "long", day: "numeric", month: "long" }).format(now); }
      catch (e) { dateEl.textContent = ""; }
    }
    if (s < lastSec) secTurns++;
    lastSec = s;
    rotate("handS", secTurns * 360 + s * 6);
    rotate("handM", m * 6 + s * 0.1);
    rotate("handH", (h % 12) * 30 + m * 0.5);
  }
  function rotate(id, deg) { var n = $(id); if (n) n.style.transform = "rotate(" + deg + "deg)"; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ------------------------------------------------------------ countUp */
  function countUp(node, target, dur) {
    if (!node) return;
    if (reduceMotion) { node.textContent = target.toLocaleString(LOCALES[state.lang]); return; }
    var start = performance.now();
    (function step(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      node.textContent = Math.round(target * eased).toLocaleString(LOCALES[state.lang]);
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  /* -------------------------------------------------------------- marquee */
  function renderMarquee() {
    var track = $("marqueeTrack");
    if (!track || track.childElementCount) return;
    for (var copy = 0; copy < 2; copy++) {
      CFG.marquee.forEach(function (word) {
        var item = el("span", "marquee__item");
        item.appendChild(document.createTextNode(word));
        item.appendChild(el("span", "marquee__star", "✦"));
        track.appendChild(item);
      });
    }
  }

  function renderFooterGiant(c) {
    var track = $("footerGiant");
    if (!track) return;
    clear(track);
    for (var i = 0; i < 4; i++) track.appendChild(el("span", "footer-giant__item", c.profile.fullName + " ✦"));
  }

  /* ------------------------------------------------------------ sections */
  function renderEducation(c) {
    var box = $("educationList");
    if (!box) return;
    clear(box);
    c.education.items.forEach(function (e, i) {
      var card = el("article", "timeline-card tilt stagger-item");
      card.style.setProperty("--i", i);
      var top = el("div", "timeline-card__top");
      var titles = el("div");
      titles.appendChild(el("h3", "timeline-card__institution", e.institution));
      titles.appendChild(el("p", "timeline-card__program", e.program));
      top.appendChild(titles);
      top.appendChild(el("span", "timeline-card__period", e.period));
      card.appendChild(top);
      card.appendChild(el("p", "timeline-card__desc", e.description));
      var tags = el("div", "tag-row");
      (e.tags || []).forEach(function (tg) { tags.appendChild(el("span", "tag", tg)); });
      card.appendChild(tags);
      box.appendChild(card);
    });
  }

  function renderFilters(c) {
    var bar = $("courseFilters");
    if (!bar) return;
    clear(bar);
    c.courses.filters.forEach(function (f) {
      var b = el("button", "filter-btn magnetic", f.label);
      b.type = "button";
      b.setAttribute("aria-pressed", String(state.filter === f.id));
      b.addEventListener("click", function () {
        state.filter = f.id;
        renderFilters(t());
        renderCourses(t());
      });
      bar.appendChild(b);
    });
  }

  function renderCourses(c) {
    var box = $("coursesList");
    if (!box) return;
    clear(box);
    c.courses.items
      .filter(function (x) { return state.filter === "all" || x.category === state.filter; })
      .forEach(function (x, i) {
        var card = el("article", "course-card tilt stagger-item");
        card.style.setProperty("--i", i);
        card.appendChild(el("span", "course-card__num", pad(i + 1)));
        var meta = el("div", "course-card__meta");
        meta.appendChild(el("span", "", x.code));
        card.appendChild(meta);
        card.appendChild(el("h3", "course-card__title", x.title));
        card.appendChild(el("p", "course-card__desc", x.description));
        box.appendChild(card);
      });
    // freshly inserted cards replay their CSS entrance animation automatically
  }

  var PROJECT_COLORS = [["var(--coral)", "var(--amber)"], ["var(--orchid)", "var(--coral)"], ["var(--amber)", "var(--orchid)"]];
  function renderProjects(c) {
    var box = $("projectsList");
    if (!box) return;
    clear(box);
    c.projects.items.forEach(function (p, i) {
      var card = el("article", "project-card tilt stagger-item");
      card.style.setProperty("--i", i);
      var colors = PROJECT_COLORS[i % PROJECT_COLORS.length];
      card.style.setProperty("--c1", colors[0]);
      card.style.setProperty("--c2", colors[1]);

      var visual = el("div", "project-card__visual");
      visual.setAttribute("aria-hidden", "true");
      visual.appendChild(el("span", "project-card__badge", p.badge));
      visual.appendChild(el("span", "project-card__glyph", CFG.projectGlyphs[i % CFG.projectGlyphs.length]));
      card.appendChild(visual);

      card.appendChild(el("h3", "project-card__title", p.title));
      card.appendChild(el("p", "project-card__desc", p.description));
      var tags = el("div", "tag-row");
      p.stack.forEach(function (s) { tags.appendChild(el("span", "tag", s)); });
      card.appendChild(tags);

      if (p.repoUrl || p.demoUrl) {
        var links = el("div", "project-card__links");
        [[p.repoUrl, c.projects.sourceLinkLabel], [p.demoUrl, c.projects.demoLinkLabel]].forEach(function (pair) {
          if (!pair[0]) return;
          var a = el("a", "project-link", pair[1] + " ");
          a.appendChild(el("span", "", "↗"));
          a.href = pair[0]; a.target = "_blank"; a.rel = "noopener noreferrer";
          links.appendChild(a);
        });
        card.appendChild(links);
      }
      box.appendChild(card);
    });
  }

  function renderSkills(c) {
    var box = $("skillsList");
    if (!box) return;
    clear(box);
    c.projects.skillGroups.forEach(function (g) {
      var col = el("div", "skill-group");
      col.appendChild(el("h4", "skill-group__name", g.name));
      var row = el("div", "tag-row");
      g.items.forEach(function (s) { row.appendChild(el("span", "tag", s)); });
      col.appendChild(row);
      box.appendChild(col);
    });
  }

  function renderActivities(c) {
    detailList("achievementsList", c.activities.achievements);
    detailList("extracurricularList", c.activities.extracurriculars);
    var box = $("hobbiesList");
    if (!box) return;
    clear(box);
    c.activities.hobbies.forEach(function (h, i) {
      var card = el("div", "hobby-card tilt");
      var icon = el("span", "hobby-card__emoji", CFG.hobbyIcons[i % CFG.hobbyIcons.length]);
      icon.setAttribute("aria-hidden", "true");
      card.appendChild(icon);
      card.appendChild(el("h4", "hobby-card__title", h.title));
      card.appendChild(el("p", "hobby-card__desc", h.description));
      box.appendChild(card);
    });
  }

  function detailList(id, items) {
    var list = $(id);
    if (!list) return;
    clear(list);
    items.forEach(function (e) {
      var li = el("li", "detail-item");
      var top = el("div", "detail-item__top");
      top.appendChild(el("span", "detail-item__title", e.title));
      top.appendChild(el("span", "detail-item__year", e.year));
      li.appendChild(top);
      li.appendChild(el("p", "detail-item__desc", e.description));
      list.appendChild(li);
    });
  }

  function renderFuture(c) {
    var box = $("futureList");
    if (!box) return;
    clear(box);
    c.future.items.forEach(function (f, i) {
      var card = el("article", "roadmap-card tilt stagger-item");
      card.style.setProperty("--i", i);
      var step = el("span", "roadmap-card__step", pad(i + 1));
      step.setAttribute("aria-hidden", "true");
      card.appendChild(step);
      card.appendChild(el("span", "roadmap-card__horizon", f.horizon));
      card.appendChild(el("h3", "roadmap-card__title", f.title));
      card.appendChild(el("p", "roadmap-card__desc", f.description));
      box.appendChild(card);
    });
  }

  function renderSocial() {
    var box = $("socialLinksList");
    if (!box) return;
    clear(box);
    CFG.socialLinks.forEach(function (s) {
      var li = el("li");
      var a = el("a", "social-link");
      a.href = s.url;
      if (s.url.indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      a.appendChild(el("span", "", s.label + " ↗"));
      a.appendChild(el("span", "social-link__handle", s.handle));
      li.appendChild(a);
      box.appendChild(li);
    });
  }

  /* ------------------------------------------------------ built-with block */
  function renderCube() {
    var cube = $("cube");
    if (!cube || cube.childElementCount) return;
    CFG.cubeFaces.forEach(function (f) {
      var face = el("div", "cube__face");
      face.appendChild(el("span", "cube__icon", f.icon));
      face.appendChild(el("span", "cube__name", f.name));
      cube.appendChild(face);
    });
  }

  function renderStack(c) {
    var list = $("stackList");
    if (!list) return;
    clear(list);
    c.builtWith.stack.forEach(function (s) {
      var li = el("li", "stack-item");
      li.appendChild(el("span", "stack-item__name", s.name));
      li.appendChild(el("span", "stack-item__role", s.role));
      list.appendChild(li);
    });
  }

  var statsCounted = false;
  function renderStats(c, animate) {
    var box = $("buildStats");
    if (!box) return;
    clear(box);
    c.builtWith.stats.forEach(function (s) {
      var card = el("div", "stat");
      var val = el("span", "stat__value");
      var num = el("span", "", animate || !statsCounted ? "0" : s.value.toLocaleString(LOCALES[state.lang]));
      val.appendChild(num);
      if (s.suffix) val.appendChild(document.createTextNode(s.suffix));
      card.appendChild(val);
      card.appendChild(el("span", "stat__label", s.label));
      box.appendChild(card);
      if (animate) countUp(num, s.value, 1600);
    });
    if (animate) statsCounted = true;
  }

  function renderChat(c, mode) {
    var body = $("chatBody");
    if (!body) return;
    var my = ++tokens.chat;
    clear(body);
    var log = c.builtWith.log;
    function bubble(item) {
      var b = el("div", "bubble bubble--" + item.who);
      b.appendChild(el("span", "bubble__who", item.who === "me" ? c.builtWith.meLabel : c.builtWith.aiLabel));
      b.appendChild(document.createTextNode(item.text));
      return b;
    }
    if (mode === "empty") return;
    if (mode === "static" || reduceMotion) { log.forEach(function (i) { body.appendChild(bubble(i)); }); return; }

    (async function play() {
      for (var i = 0; i < log.length; i++) {
        if (my !== tokens.chat) return;
        if (log[i].who === "ai") {
          var typing = el("div", "bubble bubble--ai bubble--typing");
          typing.appendChild(el("i")); typing.appendChild(el("i")); typing.appendChild(el("i"));
          body.appendChild(typing);
          await wait(900);
          if (my !== tokens.chat) return;
          typing.remove();
        } else {
          await wait(500);
          if (my !== tokens.chat) return;
        }
        body.appendChild(bubble(log[i]));
      }
    })();
  }

  /* ------------------------------------------------------ draggable cube */
  function initCube() {
    var stage = $("cubeStage"), cube = $("cube");
    if (!stage || !cube) return;
    var rx = -20, ry = 30, vx = 0, vy = reduceMotion ? 0 : 0.25, dragging = false, lx = 0, ly = 0;

    stage.addEventListener("pointerdown", function (e) {
      dragging = true; lx = e.clientX; ly = e.clientY;
      stage.classList.add("is-dragging");
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      vy = dx * 0.4; vx = -dy * 0.4;
      ry += vy; rx += vx;
    });
    function end() { dragging = false; stage.classList.remove("is-dragging"); }
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);

    cube.addEventListener("keydown", function (e) {
      var step = 15;
      if (e.key === "ArrowLeft") ry -= step;
      else if (e.key === "ArrowRight") ry += step;
      else if (e.key === "ArrowUp") rx += step;
      else if (e.key === "ArrowDown") rx -= step;
      else return;
      e.preventDefault();
      apply();
    });

    function apply() {
      cube.style.setProperty("--crx", rx + "deg");
      cube.style.setProperty("--cry", ry + "deg");
    }

    var cubeVisible = false, cubeRunning = false;
    function startCubeLoop() {
      if (cubeRunning || !cubeVisible || document.hidden) return;
      cubeRunning = true;
      (function tick() {
        if (!cubeVisible || document.hidden) { cubeRunning = false; return; }
        if (!dragging) {
          vx *= 0.94;
          vy = vy * 0.96 + (reduceMotion ? 0 : 0.25) * 0.04;
          rx += vx; ry += vy;
          rx += (-20 - rx) * 0.01;
        }
        apply();
        requestAnimationFrame(tick);
      })();
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        cubeVisible = entries[0].isIntersecting;
        if (cubeVisible) startCubeLoop();
      }).observe(stage);
    } else {
      cubeVisible = true;
      startCubeLoop();
    }
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && cubeVisible) startCubeLoop();
    });
    apply();
  }

  /* ---------------------------------------------------------- scramble */
  var GLYPHS = "ABCDEFGHJKLMNPRSTUVWXYZӘҒҚҢӨҰҮҺІ#%&*+=<>/";
  var scrambles = [];
  function scramble(node) {
    if (reduceMotion || !node) return;
    var final = node.textContent;
    var frame = 0, total = 26;
    var job = { node: node, final: final, raf: 0 };
    scrambles.push(job);
    (function step() {
      var progress = frame / total;
      var out = "";
      for (var i = 0; i < final.length; i++) {
        if (final[i] === " " || i / final.length < progress) out += final[i];
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      node.textContent = out;
      frame++;
      if (frame <= total) job.raf = requestAnimationFrame(step);
      else node.textContent = final;
    })();
  }
  function cancelScrambles() {
    scrambles.forEach(function (j) { cancelAnimationFrame(j.raf); j.node.textContent = j.final; });
    scrambles = [];
  }

  /* --------------------------------------------- tilt, magnetic, cursor */
  function initPointerFx() {
    if (!finePointer || reduceMotion) return;
    var ring = $("cursorRing");
    var dot = $("cursorDot");
    if (ring && dot) document.documentElement.classList.add("has-cursor");
    var cx = innerWidth / 2, cy = innerHeight / 2, rx = cx, ry = cy, rot = 0, targetRot = 0;
    var tiltEl = null, magEl = null;

    document.addEventListener("pointermove", function (e) {
      cx = e.clientX; cy = e.clientY;
      if (dot) {
        dot.classList.add("is-active");
        dot.style.transform = "translate(" + cx + "px," + cy + "px) rotate(45deg)";
      }
      if (ring) ring.classList.add("is-active");
      var target = e.target instanceof Element ? e.target : null;

      var tl = target && target.closest(".tilt");
      if (tiltEl && tiltEl !== tl) resetTilt(tiltEl);
      tiltEl = tl;
      if (tl) {
        var r = tl.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        tl.classList.add("is-tilting");
        tl.style.setProperty("--ry", ((px - 0.5) * 10).toFixed(2) + "deg");
        tl.style.setProperty("--rx", ((0.5 - py) * 10).toFixed(2) + "deg");
        tl.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        tl.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      }

      var mg = target && target.closest(".magnetic");
      if (magEl && magEl !== mg) { magEl.style.setProperty("--tx", "0px"); magEl.style.setProperty("--ty", "0px"); }
      magEl = mg;
      if (mg) {
        var b = mg.getBoundingClientRect();
        mg.style.setProperty("--tx", ((e.clientX - b.left - b.width / 2) * 0.25).toFixed(1) + "px");
        mg.style.setProperty("--ty", ((e.clientY - b.top - b.height / 2) * 0.35).toFixed(1) + "px");
      }

      var isInteractive = !!(target && target.closest("a, button, .tilt, input, textarea, .cube-stage"));
      targetRot = isInteractive ? 45 : 0;
      if (ring) ring.classList.toggle("is-hover", isInteractive);
      if (dot) dot.classList.toggle("is-hover", isInteractive);
      wakeCursor();
    }, { passive: true });

    document.addEventListener("pointerdown", function () {
      if (ring) ring.classList.add("is-down");
      if (dot) dot.classList.add("is-down");
    });
    document.addEventListener("pointerup", function () {
      if (ring) ring.classList.remove("is-down");
      if (dot) dot.classList.remove("is-down");
    });

    document.addEventListener("pointerleave", function () {
      if (ring) ring.classList.remove("is-active");
      if (dot) dot.classList.remove("is-active");
      if (tiltEl) resetTilt(tiltEl);
    });

    function resetTilt(n) {
      n.classList.remove("is-tilting");
      n.style.setProperty("--rx", "0deg");
      n.style.setProperty("--ry", "0deg");
    }

    var cursorRunning = false;
    function wakeCursor() {
      if (cursorRunning || !ring) return;
      cursorRunning = true;
      (function follow() {
        var dx = cx - rx, dy = cy - ry, dr = targetRot - rot;
        rx += dx * 0.18; ry += dy * 0.18; rot += dr * 0.14;
        ring.style.transform = "translate(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px) rotate(" + rot.toFixed(2) + "deg)";
        if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15 && Math.abs(dr) < 0.15) {
          rx = cx; ry = cy; rot = targetRot;
          ring.style.transform = "translate(" + rx + "px," + ry + "px) rotate(" + rot + "deg)";
          cursorRunning = false;
          return;
        }
        requestAnimationFrame(follow);
      })();
    }
  }

  /* -------------------------------------------------------------- theme */
  var SUPPORTED_THEMES = ["dark", "light", "winter"];
  var THEME_COLORS = { dark: "#0c0c0b", light: "#f3efe6", winter: "#071411" };

  function initTheme() {
    var saved = store(STORAGE.theme);
    var initial = SUPPORTED_THEMES.indexOf(saved) > -1 ? saved : "dark";
    applyTheme(initial);
    document.querySelectorAll(".theme-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-theme-value");
        if (SUPPORTED_THEMES.indexOf(next) > -1) applyTheme(next);
      });
    });
  }

  function applyTheme(theme) {
    if (SUPPORTED_THEMES.indexOf(theme) === -1) theme = "dark";
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    store(STORAGE.theme, theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLORS[theme] || "#0c0c0b");
    document.querySelectorAll(".theme-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-theme-value") === theme));
    });
    updateThemeLabel();
    setSnowActive(theme === "winter");
    try {
      window.dispatchEvent(new CustomEvent("themechange", { detail: { theme: theme } }));
    } catch (e) { /* ignore */ }
  }

  function updateThemeLabel() {
    var a = t().a11y;
    var group = $("themeSwitcher");
    if (group && a.themeGroupLabel) group.setAttribute("aria-label", a.themeGroupLabel);
    var map = { dark: a.themeDark, light: a.themeLight, winter: a.themeWinter };
    document.querySelectorAll(".theme-btn").forEach(function (btn) {
      var val = btn.getAttribute("data-theme-value");
      var label = map[val];
      if (label) {
        btn.setAttribute("aria-label", label);
        btn.setAttribute("title", label);
      }
    });
  }

  /* --------------------------------------------------- winter snowfall */
  var snowRaf = 0, snowFlakes = [], snowInited = false;
  function setSnowActive(active) {
    var canvas = $("snowCanvas");
    if (!canvas || reduceMotion) return;
    if (!active) {
      if (snowRaf) { cancelAnimationFrame(snowRaf); snowRaf = 0; }
      var clearCtx = canvas.getContext("2d");
      if (clearCtx) clearCtx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resizeSnow() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    if (!snowInited) {
      snowInited = true;
      resizeSnow();
      window.addEventListener("resize", function () {
        if (state.theme === "winter") resizeSnow();
      });
      var count = window.innerWidth < 600 ? 48 : 88;
      for (var i = 0; i < count; i++) {
        snowFlakes.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          r: 1 + Math.random() * 2.6,
          vy: 0.45 + Math.random() * 1.05,
          vx: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.28 + Math.random() * 0.58,
          gold: i % 9 === 0
        });
      }
    } else {
      resizeSnow();
    }

    if (snowRaf) return;
    (function drawSnow(now) {
      if (state.theme !== "winter" || document.hidden) { snowRaf = 0; return; }
      var w = window.innerWidth, h = window.innerHeight, tSec = now * 0.001;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < snowFlakes.length; i++) {
        var f = snowFlakes[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(tSec * 0.8 + f.phase) * 0.35;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold
          ? "rgba(244, 201, 93," + (f.alpha * 0.85).toFixed(2) + ")"
          : "rgba(240, 250, 252," + f.alpha.toFixed(2) + ")";
        ctx.fill();
      }
      snowRaf = requestAnimationFrame(drawSnow);
    })(performance.now());
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && state.theme === "winter") setSnowActive(true);
  });

  /* --------------------------------------------------------- mobile menu */
  function initMenu() {
    var btn = $("menuToggle"), drawer = $("mobileDrawer");
    if (!btn || !drawer) return;
    function set(open) { btn.setAttribute("aria-expanded", String(open)); drawer.hidden = !open; updateMenuLabel(); }
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !drawer.hidden) { set(false); btn.focus(); } });
  }
  function updateMenuLabel() {
    var btn = $("menuToggle");
    if (!btn) return;
    btn.setAttribute("aria-label", btn.getAttribute("aria-expanded") === "true" ? t().a11y.closeMenu : t().a11y.openMenu);
  }

  /* ------------------------------------------------------------- form */
  function initForm() {
    var form = $("contactForm");
    if (!form) return;
    var fields = ["senderName", "senderEmail", "senderMessage"].map($);
    fields.forEach(function (f) {
      f.addEventListener("input", function () { if (f.getAttribute("aria-invalid") === "true") validate(f); });
      f.addEventListener("blur", function () { if (f.value.trim()) validate(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = t().contact.validation;
      var ok = fields.map(validate).every(Boolean);
      if (!ok) {
        status("error", v.formHasErrors);
        var bad = form.querySelector('[aria-invalid="true"]');
        if (bad) bad.focus();
        return;
      }
      var name = fields[0].value.trim(), email = fields[1].value.trim(), msg = fields[2].value.trim();
      var href = "mailto:" + CFG.contactEmail +
        "?subject=" + encodeURIComponent(v.mailSubjectPrefix + " " + name) +
        "&body=" + encodeURIComponent(name + " <" + email + ">\n\n" + msg);
      var box = $("formStatus");
      box.hidden = false;
      box.className = "form-status form-status--success";
      clear(box);
      box.appendChild(el("div", "", v.successText));
      var a = el("a", "", v.openEmailDraft + " ↗");
      a.href = href;
      box.appendChild(a);
      form.reset();
    });
  }
  function validate(input) {
    var v = t().contact.validation, val = input.value.trim(), msg = "";
    if (input.id === "senderName") msg = !val ? v.nameRequired : val.length < 2 ? v.nameTooShort : "";
    if (input.id === "senderEmail") msg = !val ? v.emailRequired : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val) ? v.emailInvalid : "";
    if (input.id === "senderMessage") msg = !val ? v.messageRequired : val.length < 10 ? v.messageTooShort : "";
    var err = $(input.id + "Error");
    if (err) err.textContent = msg;
    if (msg) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", input.id + "Error"); return false; }
    input.removeAttribute("aria-invalid");
    return true;
  }
  function status(type, msg) {
    var box = $("formStatus");
    if (!box) return;
    box.hidden = false;
    box.className = "form-status form-status--" + type;
    box.textContent = msg;
  }
  function clearFormFeedback() {
    var box = $("formStatus");
    if (box) { box.hidden = true; clear(box); }
    ["senderName", "senderEmail", "senderMessage"].forEach(function (id) {
      var i = $(id), e = $(id + "Error");
      if (i) i.removeAttribute("aria-invalid");
      if (e) e.textContent = "";
    });
  }

  /* -------------------------------------------- scroll: progress, nav, timeline */
  function initScroll() {
    var bar = $("scrollProgressBar"), header = $("siteHeader"), fill = $("timelineFill"), tl = $("timeline");
    var links = Array.from(document.querySelectorAll(".main-nav .nav-link"));
    var sections = links.map(function (l) { return document.querySelector(l.getAttribute("href")); });
    var ticking = false;

    function update() {
      ticking = false;
      var y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      if (header) header.classList.toggle("is-scrolled", y > 20);

      var active = -1;
      sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) active = i; });
      links.forEach(function (l, i) { l.classList.toggle("is-active", i === active); });

      if (fill && tl) {
        var r = tl.getBoundingClientRect();
        var p = (innerHeight * 0.6 - r.top) / r.height;
        fill.style.setProperty("--fill", Math.max(0, Math.min(1, p)) * 100 + "%");
      }
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", function () { update(); moveLangPill(); });
    update();
  }

  /* ------------------------------------------------------------ reveal */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    function onShow(node) {
      node.classList.add("is-visible");
      var title = node.querySelector(".section-title");
      if (title) scramble(title);
      if (node.querySelector("#buildStats") && !statsCounted) renderStats(t(), true);
      if (node.querySelector("#chatBody") && !state.chatPlayed) { state.chatPlayed = true; renderChat(t(), "play"); }
    }
    if (!("IntersectionObserver" in window) || reduceMotion) { items.forEach(onShow); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { onShow(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ------------------------------------------------------------ loader */
  function runLoader() {
    var loader = $("loader"), count = $("loaderCount"), mark = $("loaderMark");
    if (mark) mark.textContent = CFG.initials;
    if (!loader) return;
    if (reduceMotion) { loader.classList.add("is-done"); return; }
    var start = performance.now(), dur = 1100;
    (function step(now) {
      var p = Math.min(1, (now - start) / dur);
      if (count) count.textContent = Math.round(p * 100);
      if (p < 1) requestAnimationFrame(step);
      else setTimeout(function () { loader.classList.add("is-done"); }, 150);
    })(start);
  }

  /* ------------------------------------------------------------- boot */
  function init() {
    var year = $("currentYear");
    if (year) year.textContent = String(new Date().getFullYear());
    document.querySelectorAll(".brand__mark").forEach(function (m) { m.textContent = CFG.initials; });

    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var l = b.getAttribute("data-lang");
        if (l && l !== state.lang) applyLanguage(l, true);
      });
    });
    var replay = $("chatReplay");
    if (replay) replay.addEventListener("click", function () { state.chatPlayed = true; renderChat(t(), "play"); });

    runLoader();
    buildClockTicks();
    initTheme();
    initMenu();
    initForm();
    applyLanguage(detectLang(), false);
    initCube();
    initPointerFx();
    initScroll();
    initReveal();
    setInterval(updateClock, 1000);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveLangPill);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
