"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { dotFlow, swing } from "@/lib/dotFlow";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { shapeGradients } from "@/lib/theme";

interface Shape {
  /** Outline: 0 pebble, 1 scallop, 2 clover, 3 cushion, 4 flower. */
  kind: number;
  /** Which entry of shapeGradients colors it. */
  gradient: number;
  /** Center in the hero, as a share of the screen's width and height. */
  hero: [number, number];
  /** Horizontal center further down the page, near an edge and clear of the text. */
  edge: number;
  /** Radius as a share of the screen height. */
  size: number;
  /** How fast it scrolls. Closer shapes move faster. */
  depth: number;
  /** Turning speed. */
  spin: number;
}

const SHAPES: Shape[] = [
  { kind: 3, gradient: 0, hero: [0.86, 0.36], edge: 0.945, size: 0.17, depth: 0.55, spin: 0.16 },
  { kind: 0, gradient: 1, hero: [0.13, 0.7], edge: 0.96, size: 0.125, depth: 0.8, spin: -0.2 },
  { kind: 1, gradient: 2, hero: [0.98, 0.84], edge: 0.975, size: 0.095, depth: 0.42, spin: 0.24 },
  { kind: 0, gradient: 2, hero: [0.24, 0.3], edge: 0.965, size: 0.055, depth: 0.95, spin: 0.3 },
  { kind: 3, gradient: 0, hero: [-0.12, 0.93], edge: 0.04, size: 0.165, depth: 0.62, spin: -0.14 },
  { kind: 0, gradient: 1, hero: [-0.1, 0.35], edge: 0.045, size: 0.125, depth: 0.82, spin: 0.2 },
];

const COUNT = SHAPES.length;

/** Outlines a shape goes through, one step each time the dots change theirs. */
const OUTLINES = [3, 0, 1, 4, 2];

const vertex = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

const fragment = `#version 300 es
precision highp float;
out vec4 color;
uniform vec2 uRes;
uniform float uTime;
uniform float uSpeed;
uniform vec4 uShape[${COUNT}]; // x, y, radius, rotation
uniform vec2 uLook[${COUNT}];  // stretch, opacity
uniform int uKind[${COUNT}];
uniform int uNext[${COUNT}];   // the outline it is turning into
uniform float uMorph;
uniform vec3 uColor[${COUNT * 3}];

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

float radius(int kind, float a) {
  if (kind == 0) return 1.0 + 0.09 * sin(2.0 * a + 0.6) + 0.06 * sin(3.0 * a);
  if (kind == 1) return 1.0 + 0.07 * cos(9.0 * a);
  if (kind == 2) return 1.0 + 0.17 * cos(4.0 * a);
  if (kind == 3) return pow(pow(cos(a), 4.0) + pow(sin(a), 4.0), -0.25);
  return 1.0 + 0.14 * cos(5.0 * a);
}

// 0 at the center, 1 on the outline. The edge ripples more while scrolling.
float field(int i, vec2 p) {
  float a = atan(p.y, p.x);
  float ripple = (0.012 + 0.05 * uSpeed) * sin(3.0 * a + uTime * 1.7);
  float r = radius(uKind[i], a);
  if (uMorph > 0.0) r = mix(r, radius(uNext[i], a), uMorph);
  return length(p) / (r + ripple);
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec4 result = vec4(0.0);

  for (int i = 0; i < ${COUNT}; i++) {
    vec4 s = uShape[i];
    vec2 p = frag - s.xy;
    if (s.z < 1.0 || dot(p, p) > s.z * s.z * 2.6) continue;

    // Squash and stretch along the scroll direction, then rotate.
    float stretch = 1.0 + uLook[i].x;
    p = p / s.z * vec2(stretch, 1.0 / stretch);
    float c = cos(s.w), n = sin(s.w);
    vec2 q = mat2(c, -n, n, c) * p;

    float d = field(i, q);
    float px = 1.5 / s.z;
    float mask = 1.0 - smoothstep(1.0 - px, 1.0 + px, d);
    if (mask <= 0.0) continue;

    // Puffy surface: height falls off towards the outline.
    vec2 e = vec2(0.03, 0.0);
    vec2 slope = vec2(field(i, q + e.xy) - d, field(i, q + e.yx) - d) / e.x;
    slope = transpose(mat2(c, -n, n, c)) * slope;
    vec3 normal = normalize(vec3(slope * pow(min(d, 1.0), 2.5) * 1.5, 1.0));

    // Three colors flow through each other.
    vec2 flow = q * 0.75 + float(i) * 7.3;
    flow += 0.55 * vec2(noise(flow + uTime * 0.16), noise(flow.yx - uTime * 0.13));
    float t = noise(flow + vec2(uTime * 0.12, uSpeed * 0.6));
    vec3 tint = mix(uColor[i * 3], uColor[i * 3 + 1], smoothstep(0.12, 0.52, t));
    tint = mix(tint, uColor[i * 3 + 2], smoothstep(0.48, 0.88, t));

    float light = dot(normal, normalize(vec3(-0.45, -0.65, 0.75)));
    vec3 lit = tint * (0.42 + 0.72 * max(light, 0.0));
    lit += 0.2 * pow(max(light, 0.0), 22.0);
    lit += (hash(frag + uTime) - 0.5) * 0.035;

    float alpha = mask * uLook[i].y;
    result = vec4(lit * alpha, alpha) + result * (1.0 - alpha);
  }
  color = result;
}`;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

const wrap = (v: number, min: number, max: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * Soft shapes that float behind the page. They bounce in, turn slowly, squash
 * with scroll speed and lean away from the cursor. On the front page they travel
 * with the dots: they cross from side to side, gather when the dots do, and change outline at the same time. Decorative: without WebGL
 * the page simply has no shapes, and with reduced motion they hold still.
 */
export default function Background() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();
  const isHome = useRef(pathname === "/");

  useEffect(() => {
    isHome.current = pathname === "/";
  }, [pathname]);

  useGSAP(() => {
    const el = canvas.current;
    const gl = el?.getContext("webgl2", { antialias: false, powerPreference: "low-power" });
    if (!el || !gl) return;
    const program = createProgram(gl);
    if (!program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uRes = uniform("uRes");
    const uTime = uniform("uTime");
    const uSpeed = uniform("uSpeed");
    const uShape = uniform("uShape");
    const uLook = uniform("uLook");
    const uKind = uniform("uKind");
    const uNext = uniform("uNext");
    const uMorph = uniform("uMorph");
    gl.uniform3fv(
      uniform("uColor"),
      SHAPES.flatMap((s) =>
        shapeGradients[s.gradient].flatMap((hex) => {
          const n = parseInt(hex.slice(1), 16);
          return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
        }),
      ),
    );

    let vw = 0;
    let vh = 0;
    let scale = 1;
    // Drops when the device cannot keep up. The shapes are soft, so it barely shows.
    let quality = 1;
    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      scale = Math.min(window.devicePixelRatio, vw < 1024 ? 1 : 1.25) * quality;
      el.width = Math.round(vw * scale);
      el.height = Math.round(vh * scale);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(uRes, el.width, el.height);
    };

    const state = SHAPES.map(() => ({ grow: 0, x: 0, y: 0, vx: 0, vy: 0, nearX: 0, nearY: 0, near: 0 }));
    const pointer = { x: -1e4, y: -1e4, active: false };
    const shapeData = new Float32Array(COUNT * 4);
    const lookData = new Float32Array(COUNT * 2);
    let lastScroll = window.scrollY;
    let stretch = 0;
    let stretchV = 0;
    // 1 in the hero, 0 below it and on the other pages.
    let hero = isHome.current && window.scrollY < window.innerHeight ? 1 : 0;

    const draw = (time: number, delta: number) => {
      const step = Math.min(delta / 16.67, 3);
      // With the dots on the page, the shapes ride on their trailing position.
      const scroll = dotFlow.on ? dotFlow.pos : window.scrollY;
      const { hold, home, stage, morph } = dotFlow;
      const jump = Math.abs(scroll - lastScroll) > vh;
      const velocity = jump ? 0 : (scroll - lastScroll) / vh / step;
      lastScroll = scroll;

      // An underdamped spring gives the jelly wobble after a scroll.
      stretchV += (gsap.utils.clamp(-0.3, 0.3, velocity * 5) - stretch) * 0.09 * step;
      stretchV *= Math.pow(0.86, step);
      stretch += stretchV * step;

      const inHero = isHome.current ? gsap.utils.clamp(0, 1, 1.25 - (scroll / vh) * 1.4) : 0;
      hero += (inHero - hero) * Math.min(0.08 * step, 1);
      const small = vw < 1024;
      // The big words beside the rolling list reach the left edge, so the shapes there wait until those have gone.
      const wheel = isHome.current && document.querySelector("[data-gate]");
      const wait = wheel ? gsap.utils.clamp(0, 1, (wheel.getBoundingClientRect().bottom / vh - 0.6) / 0.6) : 0;
      // They also step out at the very end, so the name and the links there stay clear.
      const left = (ScrollTrigger.maxScroll(window) - scroll) / vh;
      const bow = isHome.current ? gsap.utils.clamp(0, 1, (0.5 - left) / 0.4) : 0;

      SHAPES.forEach((shape, i) => {
        const s = state[i];
        const size = shape.size * vh * (small ? 0.62 : 1) * (0.78 + 0.22 * hero);
        // Phones have little free space, so the shapes stay at the edges.
        const heroX = small ? [1.0, 1.13, 1.0, 1.3, -0.04, -0.2][i] : shape.hero[0];
        const heroY = small ? [0.27, 0.68, 0.95, 0.09, 0.97, 0.4][i] : shape.hero[1];
        const edge = shape.edge + (small ? (shape.edge > 0.5 ? 0.07 : -0.07) : 0);
        const aside =
          (shape.edge < 0.5 ? wait * 0.13 : 0) * (1 - hero) + (shape.edge < 0.5 ? 1 : -1) * bow * 0.14;
        // The shapes on the right cross the screen with the dots, the ones on the left swap places with them.
        const side = dotFlow.on && stage ? swing(dotFlow.way, dotFlow.trips, i * 0.022) : 1;
        const across = 0.5 + (edge - 0.5) * side;
        let x = (across + (heroX - across) * hero - aside) * vw;
        let y = wrap(heroY - (scroll / vh) * shape.depth, -0.35, 1.35) * vh;
        // While the dots hold a shape, the ones on the right gather around it. When the dots
        // break up they fly back out to the edge, where they stay clear of the text.
        const joins = dotFlow.on && shape.edge > 0.5 ? hold * (1 - hero) : 0;
        // Lower beside the first shape, which has a link above it.
        const [start, arc] = stage < 2 ? [-0.55, 1.8] : [-1.75, 2.3];
        const angle = start + (i / 3) * arc + Math.sin(time * 0.35 + i) * 0.14 + (1 - hold) * 1.6;
        const reach = home[2] * 0.5 + size * 0.45;
        const follow = 1 - Math.pow(0.84, step);
        s.nearX += ((home[0] + Math.cos(angle) * reach - x) * joins - s.nearX) * follow;
        s.nearY += ((home[1] + Math.sin(angle) * reach - y) * joins - s.nearY) * follow;
        s.near += (joins - s.near) * follow;
        x += s.nearX;
        y += s.nearY;
        const floatY = Math.sin(time * 0.7 + i * 1.9) * 0.014 * vh;

        // Lean away from the cursor and spring back.
        let pushX = 0;
        let pushY = 0;
        if (pointer.active) {
          const dx = x + s.x - pointer.x;
          const dy = y + s.y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          const force = Math.max(0, 1 - distance / (size * 2.1)) * size * 0.75;
          pushX = (dx / distance) * force + (pointer.x / vw - 0.5) * -26 * shape.depth;
          pushY = (dy / distance) * force + (pointer.y / vh - 0.5) * -26 * shape.depth;
        }
        s.vx = (s.vx + (pushX - s.x) * 0.045 * step) * Math.pow(0.87, step);
        s.vy = (s.vy + (pushY - s.y) * 0.045 * step) * Math.pow(0.87, step);
        s.x += s.vx * step;
        s.y += s.vy * step;

        shapeData.set(
          [
            (x + s.x) * scale,
            (y + s.y + floatY) * scale,
            size * s.grow * (1 - 0.5 * s.near) * scale,
            time * shape.spin + stretch * 2.2 + Math.sign(shape.spin) * (stage + morph) * 1.9 + ((s.x + x) / vh) * 2 + (1 - s.grow) * 3,
          ],
          i * 4,
        );
        const rest = small ? 0.5 : 0.85;
        // Fainter in the middle, so the text they pass behind stays easy to read.
        const clear = 0.35 + 0.65 * Math.pow(Math.max(Math.abs(side), s.near), 3);
        lookData.set([stretch + (s.vy / vh) * 4, rest * clear * (1 - hero)], i * 2);
      });

      const outline = (offset: number) =>
        SHAPES.map(({ kind }) => OUTLINES[(OUTLINES.indexOf(kind) + stage + offset) % OUTLINES.length]);
      gl.uniform1iv(uKind, outline(0));
      gl.uniform1iv(uNext, outline(1));
      gl.uniform1f(uMorph, morph * morph * (3 - 2 * morph));
      gl.uniform1f(uTime, time);
      gl.uniform1f(uSpeed, Math.min(Math.abs(stretch) * 3, 1));
      gl.uniform4fv(uShape, shapeData);
      gl.uniform2fv(uLook, lookData);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    resize();
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      let lost = false;
      let frame = 0;
      let pendingDelta = 0;
      let samples = 0;
      let sampled = 0;
      const tick = (time: number, delta: number) => {
        if (lost) return;
        pendingDelta += delta;
        // Slower than about 36 frames a second over 30 frames: draw fewer pixels.
        sampled += Math.min(delta, 200);
        if (++samples === 30) {
          if (sampled / samples > 28 && quality > 0.4) {
            quality *= 0.65;
            resize();
            frame = 0; // Resizing clears the canvas, so this frame must be drawn.
          }
          samples = sampled = 0;
        }
        // Phones draw every second frame to save battery.
        if (vw < 1024 && frame++ % 2) return;
        draw(time, pendingDelta);
        pendingDelta = 0;
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        Object.assign(pointer, { x: e.clientX, y: e.clientY, active: true });
      };
      const onLeave = () => {
        pointer.active = false;
      };
      const onLost = () => {
        lost = true;
      };

      gsap.to(state, {
        grow: 1,
        duration: 2.4,
        ease: "elastic.out(1, 0.65)",
        stagger: 0.14,
        delay: 0.3,
      });
      gsap.ticker.add(tick);
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      el.addEventListener("webglcontextlost", onLost);
      return () => {
        gsap.ticker.remove(tick);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("webglcontextlost", onLost);
      };
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      const still = () => {
        resize();
        state.forEach((s) => (s.grow = 1));
        // One quiet frame with the shapes at the screen edges.
        hero = 0;
        lastScroll = window.scrollY;
        draw(4, 0.001);
      };
      still();
      window.addEventListener("resize", still);
      return () => window.removeEventListener("resize", still);
    });
  });

  return (
    <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-0 size-full" />
  );
}
