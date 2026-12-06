/**
 * ============================================================================
 * Hero 3D scene — a procedurally modelled golden SHANYRAK (the crown of a
 * Kazakh yurt, symbol of home on the state emblem) floating in a particle sky.
 * Rendered with Three.js (MIT), loaded from the jsDelivr CDN at runtime.
 * Works from file:// and from InfinityFree; falls back to a CSS orb if WebGL
 * or the CDN is unavailable.
 * ============================================================================
 */
(function () {
  "use strict";

  var canvas = document.getElementById("heroCanvas");
  if (!canvas) return;

  var THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fallback() {
    document.documentElement.classList.add("no-webgl");
  }

  try {
    var probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return fallback();
  } catch (e) {
    return fallback();
  }

  import(THREE_URL).then(init).catch(fallback);

  function init(THREE) {
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.4, 10);

    /* ---------- Lights (gallery brass & warm vermilion hearth) ---------- */
    scene.add(new THREE.AmbientLight(0xf2eee6, 0.55));
    var keyLight = new THREE.PointLight(0xe84a27, 75, 38);
    keyLight.position.set(4.5, 3.5, 6);
    scene.add(keyLight);
    var rimLight = new THREE.PointLight(0xd4b483, 65, 38);
    rimLight.position.set(-6, -2, 4);
    scene.add(rimLight);
    var topLight = new THREE.DirectionalLight(0xf2eee6, 1.8);
    topLight.position.set(0, 8, 5);
    scene.add(topLight);

    /* ---------- Materials ---------- */
    var gold = new THREE.MeshStandardMaterial({ color: 0xd4b483, metalness: 0.92, roughness: 0.28, emissive: 0x2a1808, emissiveIntensity: 0.25 });
    var ember = new THREE.MeshStandardMaterial({ color: 0x3a3733, metalness: 0.85, roughness: 0.38, emissive: 0x3b1208, emissiveIntensity: 0.35 });
    var glass = new THREE.MeshBasicMaterial({ color: 0xc9b38c, wireframe: true, transparent: true, opacity: 0.28 });

    /* ---------- Shanyrak model ---------- */
    var R = 1.5;
    var shanyrak = new THREE.Group();

    var rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.12, 28, 140), gold);
    rim.rotation.x = Math.PI / 2;
    shanyrak.add(rim);

    var outerRim = new THREE.Mesh(new THREE.TorusGeometry(R * 1.13, 0.04, 12, 140), ember);
    outerRim.rotation.x = Math.PI / 2;
    outerRim.position.y = -0.1;
    shanyrak.add(outerRim);

    // Kúldіrеsh — the arched cross-bars (three in each direction)
    [-0.55, 0, 0.55].forEach(function (offset) {
      [0, 1].forEach(function (axis) {
        var half = Math.sqrt(R * R - offset * offset);
        var points = [];
        for (var i = 0; i <= 28; i++) {
          var t = i / 28;
          var s = -half + 2 * half * t;
          var y = Math.sin(Math.PI * t) * 0.62 * (half / R);
          points.push(axis ? new THREE.Vector3(offset, y, s) : new THREE.Vector3(s, y, offset));
        }
        var tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 56, 0.065, 10, false);
        shanyrak.add(new THREE.Mesh(tube, gold));
      });
    });

    // Uyk — roof poles radiating outward and downward from the crown
    var poleLen = 2.6;
    var poleGeo = new THREE.CylinderGeometry(0.022, 0.045, poleLen, 8);
    poleGeo.translate(0, -poleLen / 2, 0);
    var POLES = 40;
    for (var p = 0; p < POLES; p++) {
      var a = (p / POLES) * Math.PI * 2;
      var holder = new THREE.Object3D();
      holder.position.set(Math.cos(a) * R * 1.1, -0.06, Math.sin(a) * R * 1.1);
      holder.rotation.y = -a;
      var pole = new THREE.Mesh(poleGeo, ember);
      pole.rotation.z = 1.08;
      holder.add(pole);
      shanyrak.add(holder);
    }

    // Glowing heart under the crown (restrained vermilion-amber hearth light)
    var heart = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xe84a27, transparent: true, opacity: 0.8 })
    );
    heart.position.y = -0.35;
    shanyrak.add(heart);
    var heartLight = new THREE.PointLight(0xe84a27, 22, 8);
    heartLight.position.y = -0.35;
    shanyrak.add(heartLight);

    var tilt = new THREE.Group();
    tilt.add(shanyrak);
    var root = new THREE.Group();
    root.add(tilt);
    scene.add(root);

    /* ---------- Orbiting crystals ---------- */
    var crystals = [];
    var crystalGeos = [new THREE.IcosahedronGeometry(0.28, 0), new THREE.OctahedronGeometry(0.24, 0), new THREE.TetrahedronGeometry(0.26, 0)];
    for (var c = 0; c < 6; c++) {
      var mesh = new THREE.Mesh(crystalGeos[c % 3], c % 2 ? glass : ember);
      mesh.userData = { radius: 2.9 + (c % 3) * 0.45, speed: 0.18 + c * 0.03, phase: (c / 6) * Math.PI * 2, lift: (c % 2 ? 1 : -1) * (0.4 + c * 0.1) };
      root.add(mesh);
      crystals.push(mesh);
    }

    /* ---------- Particle sky ---------- */
    var COUNT = 1100;
    var positions = new Float32Array(COUNT * 3);
    var colors = new Float32Array(COUNT * 3);
    var palette = [new THREE.Color(0xf2eee6), new THREE.Color(0xc9b38c), new THREE.Color(0xe84a27)];
    for (var k = 0; k < COUNT; k++) {
      var r = 5 + Math.random() * 11;
      var th = Math.random() * Math.PI * 2;
      var ph = Math.acos(2 * Math.random() - 1);
      positions[k * 3] = r * Math.sin(ph) * Math.cos(th);
      positions[k * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7;
      positions[k * 3 + 2] = r * Math.cos(ph) - 4;
      var col = palette[k % 3];
      colors[k * 3] = col.r; colors[k * 3 + 1] = col.g; colors[k * 3 + 2] = col.b;
    }
    var starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
      size: 0.045, vertexColors: true, transparent: true, opacity: 0.85,
      depthWrite: false, blending: THREE.AdditiveBlending
    }));
    scene.add(stars);

    /* ---------- Interaction ---------- */
    var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener("pointermove", function (e) {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    var scrollFactor = 0;
    window.addEventListener("scroll", function () {
      scrollFactor = Math.min(1, window.scrollY / window.innerHeight);
    }, { passive: true });

    var baseX = 0, baseY = 0, baseScale = 1;
    function resize() {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (w >= 860) { baseX = 2.6; baseY = 0.1; baseScale = 1.05; }
      else { baseX = 0; baseY = 1.6; baseScale = 0.72; }
    }
    window.addEventListener("resize", resize);
    resize();

    var visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !reduceMotion) loop();
      }).observe(canvas);
    }

    var clock = new THREE.Clock();
    var running = false;

    function frame() {
      var t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      shanyrak.rotation.y = t * 0.22;
      tilt.rotation.x = 0.55 + pointer.y * 0.35 + scrollFactor * 0.6;
      tilt.rotation.z = -pointer.x * 0.3;
      root.position.set(baseX + pointer.x * 0.25, baseY + Math.sin(t * 0.9) * 0.12 + scrollFactor * 1.6, 0);
      root.scale.setScalar(baseScale * (1 - scrollFactor * 0.25));

      heart.material.opacity = 0.65 + Math.sin(t * 2.2) * 0.2;
      heartLight.intensity = 22 + Math.sin(t * 2.2) * 8;

      crystals.forEach(function (m) {
        var d = m.userData;
        var ang = d.phase + t * d.speed;
        m.position.set(Math.cos(ang) * d.radius, Math.sin(ang * 1.3) * 0.5 + d.lift * 0.6, Math.sin(ang) * d.radius);
        m.rotation.x = t * 0.8; m.rotation.y = t * 0.6;
      });

      stars.rotation.y = t * 0.015 + pointer.x * 0.05;
      stars.rotation.x = pointer.y * 0.03;

      renderer.render(scene, camera);
    }

    function loop() {
      if (running || document.hidden) return;
      running = true;
      (function tick() {
        if (!visible || reduceMotion || document.hidden) { running = false; return; }
        frame();
        requestAnimationFrame(tick);
      })();
    }
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && visible && !reduceMotion) loop();
    });

    /* ---------- Theme-reactive palette (Winter vs Default) ---------- */
    function applySceneTheme(theme) {
      var isWinter = theme === "winter";
      keyLight.color.setHex(isWinter ? 0xd9383a : 0xe84a27);
      rimLight.color.setHex(isWinter ? 0x8ad8f0 : 0xd4b483);
      topLight.color.setHex(isWinter ? 0xfff3d1 : 0xf2eee6);

      gold.color.setHex(isWinter ? 0xf4c95d : 0xd4b483);
      gold.emissive.setHex(isWinter ? 0x452b05 : 0x2a1808);
      ember.color.setHex(isWinter ? 0x163d32 : 0x3a3733);
      ember.emissive.setHex(isWinter ? 0x450d10 : 0x3b1208);
      glass.color.setHex(isWinter ? 0x8ad8f0 : 0xc9b38c);

      heart.material.color.setHex(isWinter ? 0xf4c95d : 0xe84a27);
      heartLight.color.setHex(isWinter ? 0xf4c95d : 0xe84a27);

      var pal = isWinter
        ? [new THREE.Color(0xf5f9f8), new THREE.Color(0xf4c95d), new THREE.Color(0x8ad8f0)]
        : [new THREE.Color(0xf2eee6), new THREE.Color(0xc9b38c), new THREE.Color(0xe84a27)];
      var attr = starGeo.getAttribute("color");
      if (attr) {
        for (var idx = 0; idx < COUNT; idx++) {
          var col = pal[idx % 3];
          attr.setXYZ(idx, col.r, col.g, col.b);
        }
        attr.needsUpdate = true;
      }
      if (reduceMotion) frame();
    }

    applySceneTheme(document.documentElement.getAttribute("data-theme") || "dark");
    window.addEventListener("themechange", function (e) {
      applySceneTheme((e.detail && e.detail.theme) || document.documentElement.getAttribute("data-theme"));
    });

    frame();
    document.documentElement.classList.add("webgl-ready");
    if (!reduceMotion) loop();
  }
})();
