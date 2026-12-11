/**
 * GPU WebGL Liquid Silk / Iridescent Mesh Shader Background
 * Inspired by dev.meta.ai fluid ambient gradients.
 * Renders behind light/white sections while dark sections keep their Space Black background.
 */
(function () {
  "use strict";

  const canvas = document.getElementById("metaShaderCanvas");
  if (!canvas) return;

  const gl =
    canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }) ||
    canvas.getContext("experimental-webgl", { alpha: false, antialias: false });

  if (!gl) {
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
      float pointerPull = exp(-distToMouse * 2.0) * 0.24;
      p += (mouseOffset - p) * pointerPull;

      float t = u_time * 0.19 + u_scroll * 1.15;

      // Double domain-warping for flowing dev.meta.ai silk ribbons
      vec2 q = vec2(
        fbm(p * 1.3 + vec2(0.0, t * 0.6)),
        fbm(p * 1.3 + vec2(5.2, -t * 0.5))
      );

      vec2 r = vec2(
        fbm(p * 1.6 + 2.5 * q + vec2(1.7, 9.2) + t * 0.45),
        fbm(p * 1.6 + 2.5 * q + vec2(8.3, 2.8) - t * 0.38)
      );

      float f = fbm(p * 1.5 + 2.1 * r);

      float ridge = pow(clamp(1.0 - abs(f - 0.52) * 3.0, 0.0, 1.0), 2.0);
      float glow = smoothstep(0.24, 0.92, f);

      // Light / Pearl iridescent Meta AI palette (keeps dark typography super legible)
      vec3 lightBase = vec3(0.968, 0.975, 0.992);
      vec3 lightSky = vec3(0.66, 0.84, 1.00);
      vec3 lightLav = vec3(0.79, 0.76, 0.99);
      vec3 lightCyan = vec3(0.58, 0.92, 0.99);

      vec3 col = mix(lightBase, lightLav, smoothstep(0.18, 0.85, q.y) * 0.55);
      col = mix(col, lightSky, glow * 0.60);
      col = mix(col, lightCyan, ridge * 0.52);
      col = mix(col, vec3(0.74, 0.88, 1.0), pointerPull * 0.65);

      // Micro-dithering to eliminate gradient banding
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

  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let currentMouseX = 0.5;
  let currentMouseY = 0.5;
  let lastPointerTime = 0;
  let rafId = null;
  let lightSectionVisible = true;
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

  function updatePointer(clientX, clientY) {
    targetMouseX = clientX / Math.max(window.innerWidth, 1);
    targetMouseY = 1.0 - clientY / Math.max(window.innerHeight, 1);
    lastPointerTime = performance.now();
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "pointermove",
    (e) => updatePointer(e.clientX, e.clientY),
    { passive: true }
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  function renderFrame(now) {
    resize();
    const elapsed = (now - startTime) * 0.001;

    // Gentle autonomous Lissajous drift on handhelds / idle pointers
    if (!prefersReducedMotion && now - lastPointerTime > 2600) {
      targetMouseX = 0.5 + Math.sin(elapsed * 0.42) * 0.22;
      targetMouseY = 0.5 + Math.cos(elapsed * 0.31) * 0.18;
    }

    currentMouseX += (targetMouseX - currentMouseX) * 0.05;
    currentMouseY += (targetMouseY - currentMouseY) * 0.05;

    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const scrollRatio = Math.min(Math.max((window.scrollY || 0) / maxScroll, 0), 1);

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, prefersReducedMotion ? 1.5 : elapsed);
    gl.uniform2f(uMouse, currentMouseX, currentMouseY);
    gl.uniform1f(uScroll, scrollRatio);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!prefersReducedMotion && !document.hidden && (lightSectionVisible || isThemeLight())) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  }

  function isThemeLight() {
    return document.documentElement.getAttribute("data-theme") === "light";
  }

  function ensureRunning() {
    if (!prefersReducedMotion && !document.hidden && (lightSectionVisible || isThemeLight()) && !rafId) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  // Only animate while a white/light section is near the viewport (or Pure Light mode is active)
  if ("IntersectionObserver" in window) {
    const visibleSet = new Set();
    const lightObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        });
        lightSectionVisible = visibleSet.size > 0;
        ensureRunning();
      },
      { rootMargin: "220px 0px" }
    );

    document.querySelectorAll(".surface-light").forEach((sec) => {
      lightObserver.observe(sec);
    });
  }

  const themeObserver = new MutationObserver(() => {
    ensureRunning();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else {
      ensureRunning();
    }
  });

  resize();
  rafId = requestAnimationFrame(renderFrame);
})();
