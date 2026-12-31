import { colors } from "./theme";

const DUST = 170;
/** Cursor positions that keep pushing dots away for a moment. */
export const TRAIL = 8;

const vertex = `#version 300 es
in vec4 aFrom;   // x, y, depth, brightness in one shot
in vec4 aTo;     // the same dot in the other shot
in vec3 aRandom;
uniform vec2 uRes;
uniform vec3 uFrame;       // center x, center y, height of the portrait
uniform vec2 uTurn;
uniform float uTime, uIn, uOut, uMorph, uDot, uDim, uBack;
uniform vec3 uTrail[${TRAIL}]; // x, y, strength
out float vTone;
out float vFade;
out float vBack;

void main() {
  bool dust = aFrom.w < 0.0;
  // Every dot leaves and lands at its own moment.
  float morph = smoothstep(aRandom.x * 0.45, aRandom.x * 0.45 + 0.55, uMorph);
  vec4 dot4 = mix(aFrom, aTo, morph);
  float land = smoothstep(aRandom.x * 0.5, aRandom.x * 0.5 + 0.5, uIn);
  float leave = smoothstep(aRandom.y * 0.35, aRandom.y * 0.35 + 0.65, uOut);
  float loose = max(max(1.0 - land, leave), sin(morph * 3.14159) * 0.42);

  float a = aRandom.z * 6.28318;
  float b = aRandom.x * 2.0 - 1.0;
  vec3 away = vec3(cos(a) * sqrt(1.0 - b * b), sin(a) * sqrt(1.0 - b * b), b);
  float reach = 0.12 + 0.95 * aRandom.y * aRandom.y;

  vec3 p = vec3((dot4.xy - 0.5) * vec2(0.8, 1.0), (dot4.z - 0.5) * 0.26);
  p += away * reach * loose;
  p.xy += vec2(sin(uTime * 0.9 + a * 3.0), cos(uTime * 0.7 + a * 5.0)) * (0.0007 + 0.02 * loose);
  if (dust) {
    p = vec3(aFrom.xy, aFrom.z);
    p.xy += vec2(sin(uTime * 0.13 + a), cos(uTime * 0.11 + a * 2.0)) * 0.05;
  }

  float c = cos(uTurn.x), s = sin(uTurn.x);
  p = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s);
  c = cos(uTurn.y); s = sin(uTurn.y);
  p = vec3(p.x, p.y * c - p.z * s, p.z * c + p.y * s);
  float near = 1.0 / (1.0 - p.z * 0.45);
  vec2 at = uFrame.xy + p.xy * near * uFrame.z;

  // Burst around the cursor and drift back as the trail fades.
  float hand = min(uFrame.z, 900.0);
  float burst = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 d = at - uTrail[i].xy;
    float r = hand * (0.1 + 0.1 * aRandom.y);
    float push = uTrail[i].z * exp(-dot(d, d) / (r * r));
    if (push <= burst) continue;
    burst = push;
  }
  at += (away.xy + vec2(0.0, -0.35)) * burst * hand * (0.03 + 0.34 * aRandom.y * aRandom.y);
  loose = max(loose, burst * 0.6);

  vTone = dust ? 0.75 : clamp(dot4.w + loose * 0.12 * aRandom.y, 0.0, 1.0);
  vFade = dust ? (0.25 + 0.6 * aRandom.y) * uIn * (1.0 - uOut) : mix(1.0, 0.75, loose) * (1.0 - uOut * uDim);
  vFade *= smoothstep(0.0, 0.12, uIn);
  float size = dust ? 0.7 + 2.2 * aRandom.x * aRandom.x : (0.42 + 0.72 * dot4.w) * (1.12 - 0.5 * dot4.z * dot4.z);
  gl_PointSize = max(uDot * size * near, 1.0);
  // The dark pass: wide soft dots that keep what is behind the figure hidden until they let go.
  vBack = uBack;
  if (uBack > 0.0) {
    gl_PointSize = uDot * 5.0;
    vFade = uBack * smoothstep(0.14, 0.02, loose) * smoothstep(0.0, 0.12, uIn);
  }
  gl_Position = vec4(at / uRes * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`;

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255]
    .map((v) => (v / 255).toFixed(3))
    .join(", ");
};

const fragment = `#version 300 es
precision mediump float;
in float vTone;
in float vFade;
in float vBack;
out vec4 color;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (vBack > 0.0) {
    float cover = (1.0 - smoothstep(0.2, 0.5, d)) * vFade;
    color = vec4(vec3(${rgb(colors.bg)}) * cover, cover);
    return;
  }
  float mask = 1.0 - smoothstep(0.36, 0.5, d);
  vec3 accent = vec3(${rgb(colors.accent)});
  vec3 tint = mix(accent * 0.22, accent, smoothstep(0.02, 0.5, vTone));
  tint = mix(tint, vec3(${rgb(colors.text)}), smoothstep(0.55, 1.0, vTone) * 0.8);
  float alpha = mask * vFade * smoothstep(0.0, 0.1, vTone);
  color = vec4(tint * alpha, alpha);
}`;

type Picture = HTMLImageElement | HTMLCanvasElement;

/** Spreads dots evenly over the bright parts of a shot: tighter in the light, looser in the dark. */
function scatter(image: Picture, count: number) {
  const isImage = image instanceof HTMLImageElement;
  const w = (isImage ? image.naturalWidth : image.width) / 2;
  const h = isImage ? image.naturalHeight : image.height;
  const canvas = document.createElement("canvas");
  canvas.width = w * 2;
  canvas.height = h;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, w * 2, h);
  const tone = (x: number, y: number) => data[(y * w * 2 + x) * 4] / 255;

  let area = 0;
  for (let i = 0; i < h; i += 4)
    for (let j = 0; j < w; j += 4) if (tone(j, i) > 0.035) area += 16;
  const gap = Math.sqrt((area / count) * 0.72);
  const cell = gap * 0.44;
  const columns = Math.ceil(w / cell) + 1;
  const grid = new Int32Array(columns * (Math.ceil(h / cell) + 1)).fill(-1);
  const dots: number[] = [];

  for (let i = 0; i < count * 12 && dots.length < count * 4; i++) {
    const x = ((i * 0.7548776662 + Math.random() * 0.02) % 1) * w;
    const y = ((i * 0.5698402909 + Math.random() * 0.02) % 1) * h;
    const t = tone(x | 0, y | 0);
    // The depth half bleeds into the last columns when the picture is compressed.
    if (t < 0.035 || (isImage && x > w - 6)) continue;
    // Finer dots where the face is, so the eyes and the smile stay clear.
    const depth = data[((y | 0) * w * 2 + (x | 0) + w) * 4] / 255;
    const space = gap * (1.2 - 0.35 * t) * (1.12 - 0.5 * depth * depth);
    const cx = (x / cell) | 0;
    const cy = (y / cell) | 0;
    let free = true;
    for (let v = Math.max(cy - 3, 0); free && v <= cy + 3; v++) {
      for (
        let u = Math.max(cx - 3, 0);
        u <= Math.min(cx + 3, columns - 1);
        u++
      ) {
        const other = grid[v * columns + u] ?? -1;
        if (other < 0) continue;
        if (Math.hypot(dots[other] * w - x, dots[other + 1] * h - y) < space) {
          free = false;
          break;
        }
      }
    }
    if (!free) continue;
    grid[cy * columns + cx] = dots.length;
    dots.push(x / w, y / h, depth, t);
  }
  return dots;
}

export interface DotState {
  /** Center and height of the portrait, in CSS pixels. */
  frame: [number, number, number];
  turn: [number, number];
  time: number;
  /** 0 to 1: dots fly in. */
  enter: number;
  /** 0 to 1: dots fly out. */
  leave: number;
  /** 0 is the shot the dots come from, 1 the shot they go to. */
  morph: number;
  /** Numbers of those two shots, as returned by `add`. */
  from: number;
  to: number;
  /** 0 to 1: how much loose dots fade. */
  dim: number;
  /** 0 to 1: how much the figure hides what is behind it. */
  back: number;
  /** Dot size, 1 for the portrait. */
  grain: number;
  trail: Float32Array;
}

/**
 * Sets up WebGL, or returns null when it is missing. `add` turns a picture into
 * dots and returns its number, and `draw` paints one frame.
 */
export function createDots(canvas: HTMLCanvasElement, count: number) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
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
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // Every shot uses the same number of dots, so each dot has a place in all of them.
  const total = Math.round(count * 1.15);
  const attribute = (name: string, size: number, buffer: WebGLBuffer) => {
    const location = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
  };
  const store = (data: Float32Array) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buffer;
  };
  const random = Float32Array.from({ length: (total + DUST) * 3 }, Math.random);
  attribute("aRandom", 3, store(random));
  // Loose dust around the portrait. A negative brightness marks it.
  const dust = Array.from({ length: DUST }, () => [
    (Math.random() - 0.5) * 2.4,
    (Math.random() - 0.5) * 1.3,
    Math.random() - 0.5,
    -1,
  ]).flat();
  const shots: WebGLBuffer[] = [];

  /** With `share` below 1 fewer places are used, so a small shape still reads as dots. */
  const add = (image: Picture, share = 1) => {
    const dots = scatter(image, count * share);
    const data = new Float32Array((total + DUST) * 4);
    for (let i = 0; i < total * 4; i++) data[i] = dots[i % dots.length];
    data.set(dust, total * 4);
    return shots.push(store(data)) - 1;
  };
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const u = Object.fromEntries(
    [
      "uRes",
      "uFrame",
      "uTurn",
      "uTime",
      "uIn",
      "uOut",
      "uDim",
      "uBack",
      "uMorph",
      "uDot",
      "uTrail",
    ].map((name) => [name, gl.getUniformLocation(program, name)]),
  );

  const draw = (state: DotState) => {
    const ratio = canvas.width / canvas.clientWidth;
    const [x, y, height] = state.frame;
    // How far apart the dots sit on screen decides how big they are.
    const spacing = Math.sqrt((height * height * 0.8 * 0.5) / total);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.uRes, canvas.clientWidth, canvas.clientHeight);
    gl.uniform3f(u.uFrame, x, y, height);
    gl.uniform2f(u.uTurn, ...state.turn);
    gl.uniform1f(u.uTime, state.time);
    gl.uniform1f(u.uIn, state.enter);
    gl.uniform1f(u.uOut, state.leave);
    gl.uniform1f(u.uDim, state.dim);
    gl.uniform1f(u.uMorph, state.morph);
    gl.uniform1f(u.uDot, spacing * ratio * 1.12 * state.grain);
    gl.uniform3fv(u.uTrail, state.trail);
    attribute("aFrom", 4, shots[state.from]);
    attribute("aTo", 4, shots[state.to]);
    if (state.back > 0) {
      gl.uniform1f(u.uBack, state.back);
      gl.drawArrays(gl.POINTS, 0, total);
    }
    gl.uniform1f(u.uBack, 0);
    // Loose dots are dim and spread out, so fewer of them do.
    gl.drawArrays(gl.POINTS, 0, Math.round(total * (1 - 0.6 * state.leave)));
    if (state.leave < 1) gl.drawArrays(gl.POINTS, total, DUST);
  };
  return { add, draw };
}
