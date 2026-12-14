import { processor } from "./processor";
import {
  Group,
  BufferGeometry,
  Curve,
  Vector3,
  TubeGeometry,
  Mesh,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
  BufferAttribute,
  Quaternion,
} from "three";

const tau = Math.PI * 2;
const { sin, cos } = Math;

class Path extends Curve<Vector3> {
  constructor(private index: number) {
    super();
  }

  getPoint(u: number, p = new Vector3()) {
    const t = u * tau;
    switch (this.index) {
      case 1:
        return p.set(2.85 * cos(t), 1.8 * sin(2 * t), 1.32 * sin(t));
      case 2: {
        const r = 2.34 + 0.5 * cos(5 * t);
        return p.set(r * cos(t), r * sin(t), 1.18 * sin(5 * t));
      }
      case 3:
        return p.set(2.15 * sin(3 * t), 2.15 * sin(2 * t), 1.5 * cos(t));
      case 4:
        return p.set(2.65 * cos(t), 2.5 * sin(t), 1.48 * cos(3 * t));
      default:
        return p.set(sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.29 * sin(3 * t));
    }
  }
}

// The transported frame keeps the brushed grooves continuous around each loop.
function form(index: number) {
  const path = new Path(index);
  const radius = [0.86, 0.94, 0.69, 0.65, 1.02][index];
  const tube = new TubeGeometry(path, 320, radius, 96, true);
  const { position, normal } = tube.attributes;
  const shade = new Float32Array(position.count);
  const points = path.getSpacedPoints(64).slice(1);
  const delta = new Vector3();
  const p = new Vector3();
  const n = new Vector3();
  // Approximate ambient occlusion from the solid angle of neighboring arcs.
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    n.fromBufferAttribute(normal, i);
    let occlusion = 0;
    for (const center of points) {
      delta.subVectors(center, p);
      const d2 = delta.lengthSq();
      occlusion += Math.max(0, delta.dot(n)) / (d2 * Math.sqrt(d2));
    }
    shade[i] = Math.exp((-occlusion * radius * path.getLength()) / 180);
  }
  tube.setAttribute("light", new BufferAttribute(shade, 1));
  tube.center();
  return tube;
}

const vertexShader = `
  attribute float light;
  varying vec3 vN;
  varying vec3 vP;
  varying vec2 vUv;
  varying float ao;
  void main() {
    vN = normalMatrix * normal;
    vP = (modelViewMatrix * vec4(position, 1.)).xyz;
    vUv = uv;
    ao = light;
    gl_Position = projectionMatrix * vec4(vP, 1.);
  }
`;

const fragmentShader = `
  varying vec3 vN;
  varying vec3 vP;
  varying vec2 vUv;
  varying float ao;
  uniform vec3 tint;

  float strip(float d, float w, float blur) {
    return 1. - smoothstep(w - blur, w + blur, abs(d));
  }

  // Studio reflections with long soft boxes, a warm horizon and cool side lights.
  vec3 studio(vec3 r) {
    float y = r.y + .23*r.x - .16*r.z;
    float x = r.x + .24*r.z;
    vec3 steel = vec3(.84,.91,1.);
    vec3 c = vec3(.02,.03,.04);
    c += steel*.14*smoothstep(.03,.85,y);
    c += steel*.82*strip(y-.62,.19,.21);
    c += steel*.94*strip(y-.35,.036,.032);
    c += tint*.54*strip(y+.45,.14,.22);
    c += tint*.97*strip(y+.61,.028,.03);
    c += steel*.52*strip(x-.89,.14,.21);
    c += steel*.76*strip(x+.85,.065,.075);
    c += steel*.95*strip(x-.72,.027,.026);
    return c;
  }

  void main() {
    vec3 N = normalize(vN);
    vec3 eye = normalize(vec3(-vP.xy*.039, 1.));
    float edge = pow(1. - clamp(dot(eye,N),0.,1.), 3.);
    float groove = vUv.y * 148.;
    float strength = 1. - smoothstep(.18,.61,fwidth(groove));
    float ridge = sin(groove*6.283185)*strength;
    vec3 bitangent = normalize(dFdx(vP)*dFdy(vUv.x)-dFdy(vP)*dFdx(vUv.x));
    vec3 brushed = normalize(N + .028*ridge*bitangent);
    vec3 R = reflect(-eye,brushed);
    vec3 color = studio(R);
    color *= .82 + .13*sin(4.*N.y-3.*N.x);
    color *= .93 + .085*ridge;
    color *= .24 + .76*ao;
    color += tint * (.008 + .08*max(0.,N.x-N.y))*ao;
    color += vec3(.8,.92,1.) * edge * (.48 + .62*ao);
    // Roll off the brightest reflections without clipping their color.
    float peak = max(color.r, max(color.g, color.b));
    float shoulder = (.74 + .26 * (1. - exp(-max(0.,peak-.74)*3.))) / max(.74,peak);
    color = mix(min(color,vec3(1.)),color*shoulder,.47);
    color += (fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.037;
    gl_FragColor = vec4(color,1.);
  }
`;

const poses = [
  [0.57, -0.68, -0.08],
  [0.38, -0.24, 0.63],
  [0.35, 0.52, -0.14],
  [0.47, -0.42, 0.23],
  [0.28, 0.6, 0.68],
];
const colors = [
  [1, 0.4, 0.06],
  [1, 0.38, 0.06],
  [0.88, 0.52, 0.24],
  [0.64, 0.76, 0.9],
  [1, 0.45, 0.13],
];

export function mountScene(canvas: HTMLCanvasElement, initial: number, ready: () => void) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4.8, 4.8, 4.8, -4.8, 0.1, 50);
  camera.position.z = 15;
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { tint: { value: new Vector3(...colors[initial]) } },
  });
  const mesh = new Group();
  const chip = processor();
  const loop = new Mesh(initial ? form(initial) : new BufferGeometry(), material);
  chip.model.visible = initial === 0;
  loop.visible = !chip.model.visible;
  mesh.add(loop, chip.model);
  scene.add(mesh);
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const drag = new Quaternion();
  const step = new Quaternion();
  const axis = new Vector3();
  let current = initial,
    frame = 0,
    time = 0,
    previous = 0,
    first = true;
  let pointer: number | null = null,
    x = 0,
    y = 0;
  let vx = 0,
    vy = 0,
    lastMove = 0;
  let visible = true;
  let tiltX = 0,
    tiltY = 0,
    targetX = 0,
    targetY = 0;
  function parallax(e: PointerEvent) {
    if (e.pointerType !== "mouse" || motion.matches || pointer !== null) return;
    targetX = (e.clientY / innerHeight - 0.5) * 0.24;
    targetY = (e.clientX / innerWidth - 0.5) * 0.32;
  }
  let spread = 0,
    targetSpread = 0;

  function rotate(dx: number, dy: number) {
    axis.set(dy, dx, 0);
    const angle = axis.length();
    if (angle) drag.premultiply(step.setFromAxisAngle(axis.normalize(), angle)).normalize();
  }

  function render(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(50, now - previous);
    if (!motion.matches && pointer === null) {
      if (dt < 30) {
        schedule();
        return;
      }
      time += dt * 0.00046;
      rotate((vx * dt) / 16, (vy * dt) / 16);
      const damping = Math.exp(-dt / 200);
      vx *= damping;
      vy *= damping;
    }
    previous = now;
    const [a, b, c] = poses[current];
    const blend = 1 - Math.exp(-dt / 180);
    tiltX = motion.matches ? 0 : tiltX + (targetX - tiltX) * blend;
    tiltY = motion.matches ? 0 : tiltY + (targetY - tiltY) * blend;
    mesh.rotation.set(
      a + tiltX + 0.16 * sin(time),
      b + tiltY + 0.27 * sin(time * 0.74),
      c + 0.13 * sin(time * 0.85),
    );
    if (current === 0) {
      spread = motion.matches
        ? targetSpread
        : spread + (targetSpread - spread) * (1 - Math.exp(-dt / 145));
      chip.animate(time, spread);
    }
    mesh.quaternion.premultiply(drag);
    mesh.position.y = 0.09 * sin(time * 1.6);
    renderer.render(scene, camera);
    if (first) {
      first = false;
      ready();
    }
    if (!motion.matches && pointer === null) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  const resize = new ResizeObserver(() => {
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2, 1280 / Math.max(1, canvas.clientWidth)),
    );
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    schedule();
  });
  resize.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  });
  visibility.observe(canvas);
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    x = e.clientX;
    y = e.clientY;
    vx = vy = 0;
  }
  function move(e: PointerEvent) {
    if (e.pointerId !== pointer) return;
    vx = (e.clientX - x) * 0.008;
    vy = (e.clientY - y) * 0.008;
    lastMove = e.timeStamp;
    rotate(vx, vy);
    x = e.clientX;
    y = e.clientY;
    schedule();
  }
  function up(e: PointerEvent) {
    if (e.pointerId === pointer) {
      if (e.timeStamp - lastMove > 80 || motion.matches) vx = vy = 0;
      pointer = null;
      schedule();
    }
  }
  function key(e: KeyboardEvent) {
    const arrows = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
    const i = arrows.indexOf(e.key);
    if (i < 0) return;
    e.preventDefault();
    rotate(0.18 * cos((i * Math.PI) / 2), 0.18 * sin((i * Math.PI) / 2));
    schedule();
  }
  window.addEventListener("pointermove", parallax);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("lostpointercapture", up);
  canvas.addEventListener("keydown", key);
  canvas.addEventListener("webglcontextrestored", schedule);
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", schedule);
  schedule();

  return {
    expand(value: boolean) {
      targetSpread = value ? 1 : 0;
      schedule();
    },
    select(index: number) {
      if (current === index) return;
      current = index;
      drag.identity();
      time = vx = vy = 0;
      chip.model.visible = index === 0;
      loop.visible = index !== 0;
      if (index !== 0) {
        loop.geometry.dispose();
        loop.geometry = form(index);
      }
      material.uniforms.tint.value.set(...colors[index]);
      schedule();
    },
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", parallax);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("lostpointercapture", up);
      canvas.removeEventListener("keydown", key);
      canvas.removeEventListener("webglcontextrestored", schedule);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
      loop.geometry.dispose();
      chip.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
