"use client";

import { useEffect, useRef } from "react";
import { CALENDAR, GATES, bookedSlots, seeded, type GateKey } from "@/components/hero/pipeline";

/**
 * "The pipeline engine": ~600 leads drift in from the left, pass three gates
 * (Captured → Qualified → Booked), thin out at each, and the survivors settle as
 * signal-coloured points in a calendar grid. Everything is one gl.POINTS draw
 * call; motion lives in the vertex shader, driven by time / pointer / gate uniforms.
 *
 * Plain WebGL (no three.js): three's WebGLRenderer alone is ~130 KB gzipped,
 * over the 60 KB budget for this chunk.
 */

const MOVERS = 600;
const GATE_DOTS = 44;
const DPR_CAP = 1.5;
const TILT_RAD = (4 * Math.PI) / 180;

// kind: 0 mover, 1 gate dot, 2 empty slot, 3 booked slot
const VERT = `
attribute vec4 aData;   // seed, lane (-1..1), fate (0..3) or gate index, kind
attribute vec2 aPos;    // target slot (movers) or fixed position, normalised 0..1
uniform float uTime;
uniform vec2 uTilt;     // radians
uniform float uGate;    // -1 none, else 0..2
uniform vec3 uGates;    // gate x positions
uniform float uCalX;    // calendar left edge
uniform float uPx;      // device pixel scale
uniform float uSlotPx;
varying float vAlpha;
varying float vSignal;
varying float vKind;

float gateX(float i) { return i < 0.5 ? uGates.x : (i < 1.5 ? uGates.y : uGates.z); }

void main() {
  float seed = aData.x;
  float lane = aData.y;
  float fate = aData.z;
  float kind = aData.w;
  vec2 p = aPos;
  float alpha = 1.0;
  float signal = 0.0;
  float size = 2.6;
  float z = 0.0;

  if (kind < 0.5) {
    float speed = 0.045 + seed * 0.035;
    float t = fract(uTime * speed + seed * 7.137);
    float x = mix(-0.04, uCalX, t);
    float passed = step(uGates.x, x) + step(uGates.y, x) + step(uGates.z, x);
    float spread = 0.31 - passed * 0.055;
    float y = 0.5 + lane * spread + sin(uTime * 0.7 + seed * 40.0) * 0.012;
    alpha = 0.35 + 0.55 * fract(seed * 13.7);
    if (fate < 2.5) {
      float gx = gateX(fate + 0.0);
      // Rejected at the gate after its fate: fade out just past it.
      alpha *= 1.0 - smoothstep(gx, gx + 0.035, x);
      p = vec2(x, y);
    } else {
      float k = smoothstep(uGates.z, uCalX, x);
      p = mix(vec2(x, y), aPos, k);
      signal = k;
      alpha = mix(alpha, 1.0, k) * (1.0 - smoothstep(0.96, 1.0, t));
    }
    alpha *= smoothstep(-0.04, 0.04, x);
    // Highlight leads around the focused gate.
    if (uGate > -0.5) {
      float near = 1.0 - smoothstep(0.0, 0.06, abs(p.x - gateX(uGate)));
      alpha = min(1.0, alpha + near * 0.5);
      size += near * 1.2;
    }
    size += seed * 1.8;
    z = lane * 0.18;
  } else if (kind < 1.5) {
    bool on = abs(fate - uGate) < 0.5;
    alpha = on ? 1.0 : 0.55;
    signal = on ? 1.0 : 0.0;
    size = on ? 3.4 : 2.6;
  } else {
    size = uSlotPx;
    bool bookedOn = uGate > 1.5;
    alpha = kind > 2.5 ? (bookedOn ? 1.0 : 0.88) : 0.5;
    signal = kind > 2.5 ? 1.0 : 0.0;
  }

  // Normalised 0..1 (y down) → clip space, then a small tilt with perspective.
  vec3 q = vec3(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, z);
  float cy = cos(uTilt.x), sy = sin(uTilt.x);
  q = vec3(cy * q.x + sy * q.z, q.y, -sy * q.x + cy * q.z);
  float cx = cos(uTilt.y), sx = sin(uTilt.y);
  q = vec3(q.x, cx * q.y - sx * q.z, sx * q.y + cx * q.z);
  float w = 1.0 - q.z * 0.25;
  gl_Position = vec4(q.xy, 0.0, w);
  gl_PointSize = size * uPx;
  vAlpha = alpha;
  vSignal = signal;
  vKind = kind;
}`;

const FRAG = `
precision mediump float;
uniform vec3 uInk;
uniform vec3 uSignal;
varying float vAlpha;
varying float vSignal;
varying float vKind;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a;
  if (vKind > 1.5 && vKind < 2.5) {
    // Empty calendar slot: square outline.
    float edge = max(abs(c.x), abs(c.y));
    a = step(0.38, edge) * step(edge, 0.5);
  } else if (vKind > 2.5) {
    a = step(max(abs(c.x), abs(c.y)), 0.5);
  } else {
    a = 1.0 - smoothstep(0.38, 0.5, length(c));
  }
  vec3 col = mix(uInk, uSignal, vSignal);
  gl_FragColor = vec4(col, a * vAlpha);
}`;

function cssColor(name: string, fallback: [number, number, number]): [number, number, number] {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const m = value.match(/^#([0-9a-f]{6})$/i);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function buildData() {
  const rand = seeded(11);
  const booked = bookedSlots().filter((s) => s.booked);
  const slots = bookedSlots();
  const total = MOVERS + GATES.length * GATE_DOTS + slots.length;
  const data = new Float32Array(total * 4);
  const pos = new Float32Array(total * 2);
  let i = 0;

  for (let m = 0; m < MOVERS; m++, i++) {
    const r = rand();
    // Survival roughly follows the pipeline card: 42 → 27 → 11.
    const fate = r < 0.36 ? 0 : r < 0.6 ? 1 : r < 0.8 ? 2 : 3;
    const slot = booked[m % booked.length];
    data.set([rand(), rand() * 2 - 1, fate, 0], i * 4);
    pos.set([slot.x, slot.y], i * 2);
  }
  GATES.forEach((gate, g) => {
    for (let d = 0; d < GATE_DOTS; d++, i++) {
      data.set([0, 0, g, 1], i * 4);
      pos.set([gate.x, 0.18 + (d / (GATE_DOTS - 1)) * 0.64], i * 2);
    }
  });
  for (const s of slots) {
    data.set([0, 0, 0, s.booked ? 3 : 2], i * 4);
    pos.set([s.x, s.y], i * 2);
    i++;
  }
  return { data, pos, count: total };
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("shader");
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log ?? "compile failed");
  }
  return shader;
}

export default function PipelineCanvas({
  activeGate,
  onReady,
}: {
  activeGate: GateKey | null;
  onReady: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gateRef = useRef(-1);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    gateRef.current = activeGate ? GATES.findIndex((g) => g.key === activeGate) : -1;
  }, [activeGate]);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) return;

    let program: WebGLProgram | null = null;
    let vs: WebGLShader | null = null;
    let fs: WebGLShader | null = null;
    try {
      vs = compile(gl, gl.VERTEX_SHADER, VERT);
      fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      program = gl.createProgram();
      if (!program) throw new Error("program");
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("link failed");
    } catch {
      return; // Static SVG stays visible.
    }
    gl.useProgram(program);

    const { data, pos, count } = buildData();
    const dataBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, dataBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const aData = gl.getAttribLocation(program, "aData");
    gl.enableVertexAttribArray(aData);
    gl.vertexAttribPointer(aData, 4, gl.FLOAT, false, 0, 0);

    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uTime = u("uTime");
    const uTilt = u("uTilt");
    const uGate = u("uGate");
    const uPx = u("uPx");
    const uSlotPx = u("uSlotPx");
    gl.uniform3f(u("uGates"), GATES[0].x, GATES[1].x, GATES[2].x);
    gl.uniform1f(u("uCalX"), CALENDAR.x0);
    gl.uniform3fv(u("uInk"), cssColor("--color-on-system", [0.95, 0.95, 0.93]));
    gl.uniform3fv(u("uSignal"), cssColor("--color-signal", [0.78, 1, 0.24]));

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uPx, dpr);
      const cellH = ((CALENDAR.y1 - CALENDAR.y0) / CALENDAR.rows) * h;
      const cellW = ((CALENDAR.x1 - CALENDAR.x0) / CALENDAR.cols) * w;
      gl.uniform1f(uSlotPx, Math.min(cellW * 0.72, cellH * 0.62) * dpr);
    };
    resize();

    // Pointer tilts the camera by up to ±4°, eased.
    const tiltTarget = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      tiltTarget.x = (e.clientX / window.innerWidth - 0.5) * 2 * TILT_RAD;
      tiltTarget.y = (e.clientY / window.innerHeight - 0.5) * 2 * TILT_RAD;
    };

    let raf = 0;
    let running = false;
    let last = performance.now();
    let elapsed = 0;
    let readySent = false;

    const frame = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      tilt.x += (tiltTarget.x - tilt.x) * Math.min(1, dt * 3);
      tilt.y += (tiltTarget.y - tilt.y) * Math.min(1, dt * 3);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uTilt, tilt.x, tilt.y);
      gl.uniform1f(uGate, gateRef.current);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
      if (!readySent) {
        readySent = true;
        onReadyRef.current();
      }
    };

    let onScreen = true;
    const sync = () => {
      const shouldRun = onScreen && document.visibilityState === "visible";
      if (shouldRun && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
      sync();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", onPointer, { passive: true });
    sync();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointer);
      gl.deleteBuffer(dataBuf);
      gl.deleteBuffer(posBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />;
}
