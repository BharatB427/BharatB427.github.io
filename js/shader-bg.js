/**
 * GPU WebGL Liquid Silk / Iridescent Mesh Shader Background
 * Inspired by dev.meta.ai fluid ambient gradients.
 * Zero dependencies; falls back gracefully to CSS ambient orbs if WebGL is unavailable.
 */
(function () {
  "use strict";

  const canvas = document.getElementById("metaShaderCanvas");
  if (!canvas) return;

  const gl =
    canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }) ||
    canvas.getContext("experimental-webgl", { alpha: false, antialias: false });

  if (!gl) {
    // Keep CSS ambient orbs visible as fallback
    canvas.style.display = "none";
    return;
  }

  document.documentElement.classList.add("has-webgl-shader");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const VERT_SRC = `
    attribute vec2 a_position;
    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_scroll;
    uniform float u_light;

    // Hash & 2D smooth value noise
    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
      for (int i = 0; i < 4; i++) {
        v += amp * noise(p);
        p = rot * p * 2.02 + vec2(1.7, 9.2);
        amp *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      float aspect = u_resolution.x / max(u_resolution.y, 1.0);

      vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
      vec2 mouseOffset = (u_mouse - 0.5) * vec2(aspect, 1.0);

      // Subtle pointer gravity & scroll phase
      float distToMouse = length(p - mouseOffset);
      float pointerPull = exp(-distToMouse * 2.1) * 0.22;
      p += (mouseOffset - p) * pointerPull;

      float t = u_time * 0.16 + u_scroll * 0.35;

      // Double domain-warping for flowing Meta-AI / silk wave ribbons
      vec2 q = vec2(
        fbm(p * 1.35 + vec2(0.0, t * 0.6)),
        fbm(p * 1.35 + vec2(5.2, -t * 0.5))
      );

      vec2 r = vec2(
        fbm(p * 1.65 + 2.4 * q + vec2(1.7, 9.2) + t * 0.45),
        fbm(p * 1.65 + 2.4 * q + vec2(8.3, 2.8) - t * 0.38)
      );

      float f = fbm(p * 1.55 + 2.1 * r);

      // Luminous silk ridge highlights
      float ridge = pow(clamp(1.0 - abs(f - 0.52) * 3.1, 0.0, 1.0), 2.2);
      float glow = smoothstep(0.28, 0.92, f);

      // Dark mode palette (dev.meta.ai obsidian + Meta blue + cyan + electric indigo)
      vec3 darkBase = vec3(0.012, 0.016, 0.032);
      vec3 metaBlue = vec3(0.02, 0.45, 0.98);
      vec3 metaCyan = vec3(0.06, 0.78, 0.98);
      vec3 metaIndigo = vec3(0.36, 0.28, 0.95);
      vec3 darkCol = mix(darkBase, metaIndigo * 0.46, smoothstep(0.15, 0.75, q.x));
      darkCol = mix(darkCol, metaBlue * 0.72, glow * 0.75);
      darkCol += metaCyan * ridge * 0.42;
      darkCol += vec3(0.45, 0.72, 1.0) * pointerPull * 0.45;

      // Subtle vignette for crisp center headline readability
      float vignette = smoothstep(1.35, 0.25, length(uv - 0.5) * 1.15);
      darkCol *= mix(0.48, 1.0, vignette);

      // Pure Light mode palette (Apple pearl + airy Meta sky-blue + soft lavender)
      vec3 lightBase = vec3(0.975, 0.980, 0.992);
      vec3 lightSky = vec3(0.76, 0.89, 1.0);
      vec3 lightLav = vec3(0.84, 0.82, 0.99);
      vec3 lightCyan = vec3(0.72, 0.95, 0.99);
      vec3 lightCol = mix(lightBase, lightLav, smoothstep(0.2, 0.85, q.y) * 0.48);
      lightCol = mix(lightCol, lightSky, glow * 0.52);
      lightCol = mix(lightCol, lightCyan, ridge * 0.45);

      vec3 col = mix(darkCol, lightCol, u_light);

      // Micro-dithering to eliminate color banding
      float dither = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * (1.0 / 255.0);
      col += dither;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vert = compileShader(gl.VERTEX_SHADER, VERT_SRC);
  const frag = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vert || !frag) {
    canvas.style.display = "none";
    return;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    canvas.style.display = "none";
    return;
  }

  gl.useProgram(program);

  const posBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "u_resolution");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uMouse = gl.getUniformLocation(program, "u_mouse");
  const uScroll = gl.getUniformLocation(program, "u_scroll");
  const uLight = gl.getUniformLocation(program, "u_light");

  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let currentMouseX = 0.5;
  let currentMouseY = 0.5;
  let currentLight = document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0;
  let rafId = null;
  const startTime = performance.now();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.floor(window.innerWidth * dpr));
    const height = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      targetMouseX = e.clientX / Math.max(window.innerWidth, 1);
      targetMouseY = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    },
    { passive: true }
  );

  function renderFrame(now) {
    resize();
    const elapsed = (now - startTime) * 0.001;
    const targetLight = document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0;

    currentMouseX += (targetMouseX - currentMouseX) * 0.05;
    currentMouseY += (targetMouseY - currentMouseY) * 0.05;
    currentLight += (targetLight - currentLight) * 0.08;

    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const scrollRatio = Math.min(Math.max((window.scrollY || 0) / maxScroll, 0), 1);

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, prefersReducedMotion ? 1.5 : elapsed);
    gl.uniform2f(uMouse, currentMouseX, currentMouseY);
    gl.uniform1f(uScroll, scrollRatio);
    gl.uniform1f(uLight, currentLight);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!prefersReducedMotion && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  // Re-render once when theme changes even in reduced-motion mode
  const themeObserver = new MutationObserver(() => {
    if (prefersReducedMotion) {
      currentLight = document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0;
      renderFrame(performance.now());
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !prefersReducedMotion && !rafId) {
      rafId = requestAnimationFrame(renderFrame);
    }
  });

  resize();
  rafId = requestAnimationFrame(renderFrame);
})();
