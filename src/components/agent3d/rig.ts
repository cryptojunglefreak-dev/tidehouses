import {
  AmbientLight,
  Bone,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DataTexture,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Material,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  Skeleton,
  SkinnedMesh,
  SRGBColorSpace,
  Texture,
  Vector2,
  WebGLRenderer,
} from "three";
import { fabricNormals, floralNormals, grainNormals, woodColor } from "./textures";

/** The quantised model written by tools/agent3d (see README). */
export interface AgentModel {
  head: {
    scale: number;
    bones: { name: string; parent: number; pos: number[] }[];
    meshes: MeshEntry[];
  };
  data: string;
}
type Ref = number[];
interface MeshEntry {
  mat: string;
  n: number;
  pos: Ref;
  nor: Ref;
  ao: Ref;
  idx: Ref;
  uv?: Ref;
  ski?: Ref;
  skin?: Ref;
  wgt?: Ref;
  node?: string;
  at?: number[];
  morph?: Record<string, Ref>;
}

/** What the frame around the figure covers, in model units (the figure is 1.632 tall). */
export const FRAME = { w: 1.12, h: 1.86, foot: 0.1 };
export const FIGURE_H = 1.632;

export interface Pose {
  /** Seconds. */
  t: number;
  /** Radians: 0 = towards the viewer, + = to the viewer's right. */
  yaw: number;
  /** Walk cycle phase and amount (0 standing … 1 walking … 1.4 running). */
  phase: number;
  walk: number;
  /** Where he looks, −1…1 (right and up positive), on top of the body's direction. */
  lookX: number;
  lookY: number;
  smile: number;
  talk: number;
  blink: number;
  /** 0…1: holds the tablet out towards the viewer. */
  show: number;
  /** 0…1: lifts the little house. */
  offer: number;
  think: number;
  hop: number;
}

const STANCE = 0.42; // rad: how far the thigh swings when walking
const THIGH = 0.275;
const SHIN = 0.28;
/** Distance covered per step (half a cycle), in model units, at walk = 1. */
export const STEP = 2 * (THIGH + SHIN) * Math.sin(STANCE) * 0.94;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function decode(b64: string) {
  const s = atob(b64);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out.buffer;
}

/** Undoes the exporter's per-channel delta coding (the typed array wraps around by itself). */
function undelta<T extends Int16Array | Int8Array | Uint8Array | Uint16Array>(a: T, ch: number): T {
  const n = a.length / ch;
  const out = a.slice() as T;
  for (let c = 0; c < ch; c++) {
    let v = 0;
    for (let i = 0; i < n; i++) {
      v += a[c * n + i];
      out[i * ch + c] = v;
    }
  }
  return out;
}

function softbox(scene: Scene, color: string, power: number, w: number, h: number, pos: [number, number, number]) {
  const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide }));
  m.position.set(...pos);
  m.lookAt(0, 0, 0);
  scene.add(m);
}

/** A bright living room: big window on his left, warm wall on the right, wooden floor. */
function studio() {
  const s = new Scene();
  s.background = new Color("#b9b2a8").multiplyScalar(0.62);
  softbox(s, "#fffaf2", 9, 5, 7, [6, 4, 4]);
  softbox(s, "#f0f6ff", 4.2, 6, 5, [-6, 3, 4]);
  softbox(s, "#ffffff", 3.4, 6, 3, [0, 8, 1]);
  softbox(s, "#dff0ff", 5, 3, 6, [-5, 3, -6]);
  softbox(s, "#fff1dd", 4, 3, 6, [6, 3, -5]);
  softbox(s, "#c79a66", 0.7, 12, 12, [0, -5, 0]);
  return s;
}

function eyeTexture() {
  const W = 512;
  const H = 64;
  const d = new Uint8Array(W * H * 4);
  const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const pupil = hex("#05090c");
  const dark = hex("#0b3f4c");
  const mid = hex("#1f8797");
  const light = hex("#4fb9c4");
  const white = hex("#fffdfa");
  const lerp = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * clamp(t, 0, 1));
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const a = (x / W) * 180;
      const ang = (y / H) * Math.PI * 2;
      const fibre = 0.5 + 0.5 * Math.sin(ang * 23 + Math.sin(ang * 7) * 3);
      let c: number[];
      if (a < 20.5) c = pupil;
      else if (a < 22) c = lerp(pupil, dark, (a - 20.5) / 1.5);
      else if (a < 37) c = lerp(lerp(dark, mid, (a - 22) / 6), light, clamp((a - 26) / 10, 0, 1) * (0.25 + 0.5 * fibre) * (0.65 - 0.35 * Math.sin(ang)));
      else if (a < 40) c = lerp(mid, dark, (a - 37) / 3);
      else if (a < 41.6) c = lerp(dark, white, (a - 40) / 1.6);
      else c = white;
      d.set([c[0], c[1], c[2], 255], (y * W + x) * 4);
    }
  const t = new DataTexture(d, W, H);
  t.colorSpace = SRGBColorSpace;
  t.magFilter = LinearFilter;
  t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.wrapT = RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

function blobShadow() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 2, 64, 64, 62);
  r.addColorStop(0, "rgba(9,30,40,.62)");
  r.addColorStop(0.45, "rgba(9,30,40,.30)");
  r.addColorStop(1, "rgba(9,30,40,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

/** The 3D agent: builds the figure from the model file, poses it and renders it to a transparent canvas. */
export class AgentRig {
  readonly canvas: HTMLCanvasElement;
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(13, FRAME.w / FRAME.h, 1, 20);
  private root = new Group();
  private bones: Record<string, Bone> = {};
  private rest: Record<string, [number, number, number]> = {};
  private nodes: Record<string, Object3D> = {};
  private morphs: Mesh[] = [];
  private shadows: Mesh[] = [];
  private screen: CanvasTexture;
  private sizeKey = "";

  constructor(model: AgentModel, tablet: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power", preserveDrawingBuffer: false });
    const r = this.renderer;
    r.setClearColor(0, 0);
    r.outputColorSpace = SRGBColorSpace;
    r.toneMapping = NeutralToneMapping;
    r.toneMappingExposure = 1;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;
    this.canvas = r.domElement;

    const pm = new PMREMGenerator(r);
    this.scene.environment = pm.fromScene(studio(), 0.035).texture;
    this.scene.environmentIntensity = 0.62;
    pm.dispose();
    this.scene.add(new AmbientLight("#dfe9ee", 0.12));
    const key = new DirectionalLight("#fff6ec", 2.0);
    key.position.set(2.1, 3.3, 3.0);
    key.target.position.set(0, 0.85, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -0.75, right: 0.75, top: 0.95, bottom: -0.95, near: 1, far: 8 });
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.006;
    key.shadow.radius = 5;
    const rim = new DirectionalLight("#e6f6ff", 1.1);
    rim.position.set(-2.6, 2.4, -2.2);
    this.scene.add(key, key.target, rim, this.root);

    const fov = (this.camera.fov * Math.PI) / 360;
    const dist = FRAME.h / 2 / Math.tan(fov);
    const cy = FRAME.h / 2 - FRAME.foot;
    this.camera.position.set(0, cy + dist * Math.sin(0.055), dist * Math.cos(0.055));
    this.camera.lookAt(0, cy, 0);

    this.screen = new CanvasTexture(tablet);
    this.screen.colorSpace = SRGBColorSpace;
    this.screen.anisotropy = 4;
    this.build(model);

    const blob = blobShadow();
    for (let i = 0; i < 3; i++) {
      const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, toneMapped: false }));
      m.rotation.x = -Math.PI / 2;
      m.renderOrder = -1;
      this.shadows.push(m);
      this.scene.add(m);
    }
  }

  private materials(): Record<string, Material> {
    const aniso = (t: Texture) => {
      t.wrapS = t.wrapT = RepeatWrapping;
      t.anisotropy = 4;
      return t;
    };
    const floral = aniso(floralNormals());
    const fabric = aniso(fabricNormals());
    const grain = aniso(grainNormals());
    const wood = aniso(woodColor());
    const std = (o: ConstructorParameters<typeof MeshStandardMaterial>[0]) => new MeshStandardMaterial({ vertexColors: true, ...o });
    const phys = (o: ConstructorParameters<typeof MeshPhysicalMaterial>[0]) => new MeshPhysicalMaterial({ vertexColors: true, ...o });
    return {
      skin: phys({ color: "#188aa2", roughness: 0.5, sheen: 0.35, sheenRoughness: 0.5, sheenColor: new Color("#5fc3d3") }),
      shirt: phys({ color: "#f2f2f2", roughness: 0.78, normalMap: floral, normalScale: new Vector2(0.2, 0.2), sheen: 0.25, sheenColor: new Color("#ffffff"), sheenRoughness: 0.6 }),
      shirt2: std({ color: "#f5f5f5", roughness: 0.75 }),
      tie: std({ color: "#f3f2f0", roughness: 0.55, normalMap: fabric, normalScale: new Vector2(0.06, 0.06) }),
      trousers: std({ color: "#212f4f", roughness: 0.8, normalMap: grain, normalScale: new Vector2(0.1, 0.1) }),
      leather: phys({ color: "#08090b", roughness: 0.34, specularIntensity: 0.7, clearcoat: 0.35, clearcoatRoughness: 0.2 }),
      sole: std({ color: "#101114", roughness: 0.7 }),
      lace: std({ color: "#1c1e22", roughness: 0.8 }),
      metal: std({ color: "#c9c6c1", roughness: 0.28, metalness: 0.95 }),
      glass: std({ color: "#0c0f13", roughness: 0.16, metalness: 0.2, vertexColors: false }),
      screen: new MeshBasicMaterial({ map: this.screen, toneMapped: false }),
      wood: std({ color: "#ffffff", map: wood, roughness: 0.62 }),
      wooddark: std({ color: "#57402f", roughness: 0.7 }),
      brow: std({ color: "#0c3a4a", roughness: 0.7, normalMap: grain }),
      eye: phys({ map: eyeTexture(), roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05 }),
      glint: new MeshBasicMaterial({ color: "#ffffff", toneMapped: false, side: DoubleSide }),
      mouth: std({ color: "#0a2f38", roughness: 0.6 }),
      teeth: std({ color: "#fdfaf4", roughness: 0.3 }),
    };
  }

  private build({ head, data }: AgentModel) {
    const buf = decode(data);
    const mats = this.materials();
    const list = head.bones.map((b) => {
      const o = new Bone();
      o.name = b.name;
      this.bones[b.name] = o;
      return o;
    });
    head.bones.forEach((b, i) => {
      const p = b.parent >= 0 ? head.bones[b.parent].pos : [0, 0, 0];
      const at: [number, number, number] = [b.pos[0] - p[0], b.pos[1] - p[1], b.pos[2] - p[2]];
      this.rest[b.name] = at;
      list[i].position.set(...at);
      if (b.parent >= 0) list[b.parent].add(list[i]);
      else this.root.add(list[i]);
    });
    const skeleton = new Skeleton(
      list,
      head.bones.map((b) => new Matrix4().makeTranslation(-b.pos[0], -b.pos[1], -b.pos[2])),
    );
    const headPos = head.bones.find((b) => b.name === "head")!.pos;
    const floats = (ref: Ref, k: number, ch: number, T: typeof Int16Array | typeof Int8Array) => Float32Array.from(undelta(new T(buf, ref[0], ref[1]), ch), (v) => v * k);

    for (const e of head.meshes) {
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(floats(e.pos, head.scale, 3, Int16Array), 3));
      g.setAttribute("normal", new Float32BufferAttribute(floats(e.nor, 1 / 127, 3, Int8Array), 3));
      const ao = undelta(new Uint8Array(buf, e.ao[0], e.ao[1]), 1);
      const col = new Float32Array(e.n * 3);
      for (let i = 0; i < e.n; i++) {
        // occlusion with a hint of bounced light, so creases stay colourful instead of grey
        const a = Math.pow(ao[i] / 255, 1.25);
        col[i * 3] = mix(0.16, 1, a);
        col[i * 3 + 1] = mix(0.15, 1, a);
        col[i * 3 + 2] = mix(0.15, 1, a);
      }
      g.setAttribute("color", new BufferAttribute(col, 3));
      if (e.uv) g.setAttribute("uv", new Float32BufferAttribute(floats(e.uv, 1 / 8000, 2, Int16Array), 2));
      g.setIndex(new BufferAttribute(undelta(new Uint16Array(buf, e.idx[0], e.idx[1]), 1), 1));
      const mat = mats[e.mat];
      let mesh: Mesh;
      if (e.node) {
        let node = this.nodes[e.node];
        if (!node) {
          node = this.nodes[e.node] = new Group();
          node.position.set(e.at![0] - headPos[0], e.at![1] - headPos[1], e.at![2] - headPos[2]);
          this.bones.head.add(node);
        }
        if (e.morph) {
          g.morphTargetsRelative = true;
          g.morphAttributes.position = ["open", "calm"].map((k) => new Float32BufferAttribute(floats(e.morph![k], head.scale, 3, Int16Array), 3));
        }
        mesh = new Mesh(g, mat);
        if (e.morph) {
          mesh.morphTargetInfluences = [0, 0];
          this.morphs.push(mesh);
        }
        node.add(mesh);
      } else {
        const idx = new Uint16Array(e.n * 4);
        const wgt = new Float32Array(e.n * 4);
        if (e.ski) {
          const s = undelta(new Uint8Array(buf, e.ski[0], e.ski[1]), 1);
          for (let i = 0; i < e.n; i++) {
            idx[i * 4] = s[i];
            wgt[i * 4] = 1;
          }
        } else {
          const s = undelta(new Uint8Array(buf, e.skin![0], e.skin![1]), 3);
          const w = undelta(new Uint8Array(buf, e.wgt![0], e.wgt![1]), 3);
          for (let i = 0; i < e.n; i++)
            for (let k = 0; k < 3; k++) {
              idx[i * 4 + k] = s[i * 3 + k];
              wgt[i * 4 + k] = w[i * 3 + k] / 255;
            }
        }
        g.setAttribute("skinIndex", new BufferAttribute(idx, 4));
        g.setAttribute("skinWeight", new BufferAttribute(wgt, 4));
        const sm = new SkinnedMesh(g, mat);
        sm.bind(skeleton, new Matrix4());
        sm.normalizeSkinWeights();
        mesh = sm;
        this.root.add(mesh);
      }
      mesh.frustumCulled = false;
      mesh.castShadow = !["screen", "glint", "eye"].includes(e.mat);
      mesh.receiveShadow = !["screen", "glint"].includes(e.mat);
    }
  }

  /** Tell the renderer that the tablet's picture changed. */
  refreshTablet() {
    this.screen.needsUpdate = true;
  }

  private legs(p: Pose) {
    const B = this.bones;
    const w = Math.min(1.35, p.walk);
    const still = 1 - clamp(p.walk * 2.2, 0, 1);
    let low = 1e9;
    const feet: { x: number; z: number; y: number }[] = [];
    for (const [s, sg, off] of [
      ["L", 1, 0],
      ["R", -1, Math.PI],
    ] as const) {
      const a = p.phase + off;
      const swing = Math.max(0, Math.cos(a)); // the leg travels forward
      const thigh = STANCE * w * (Math.sin(a) + 0.16) + 0.10 * w * swing;
      const knee = w * (1.02 * Math.pow(swing, 1.35) + 0.14) + 0.02;
      const splay = (0.095 + (sg > 0 ? 0.012 : 0)) * still;
      // the sole stays flat while it carries him; toes up before the heel lands, heel up at push-off
      const flat = thigh - knee;
      const pitch = w * (0.26 * Math.max(0, Math.sin(a)) * (0.35 + 0.65 * swing) - 0.42 * Math.pow(Math.max(0, -Math.sin(a)), 2) * (0.4 + 0.6 * swing));
      B["leg" + s].rotation.set(-thigh, 0, sg * splay);
      B["shin" + s].rotation.set(knee, 0, 0);
      B["foot" + s].rotation.set(flat - pitch, sg * 0.16 * still, -sg * splay, "ZXY");
      // where the sole is, to keep him standing on the ground
      const kx = Math.sin(thigh) * THIGH;
      const ky = -Math.cos(thigh) * THIGH * Math.cos(splay);
      const ax = kx + Math.sin(flat) * SHIN;
      const ay = ky - Math.cos(flat) * SHIN * Math.cos(splay);
      const heel = ay - 0.085 * Math.cos(pitch) - 0.07 * Math.sin(pitch);
      const toe = ay - 0.085 * Math.cos(pitch) + 0.165 * Math.sin(pitch);
      const sole = Math.min(heel, toe);
      low = Math.min(low, sole);
      feet.push({ x: sg * (0.082 + Math.sin(splay) * 0.56), z: ax + 0.045, y: sole });
    }
    const hipsToLeg = 0.05;
    B.hips.position.y = -low + hipsToLeg + p.hop * 0.16;
    return { feet, low };
  }

  apply(p: Pose) {
    const B = this.bones;
    const N = this.nodes;
    const w = clamp(p.walk, 0, 1.4);
    const still = 1 - clamp(w * 2, 0, 1);
    const breathe = Math.sin(p.t * 1.9) * (0.5 + 0.5 * still);
    const s1 = Math.sin(p.phase);
    const c2 = Math.cos(p.phase * 2);
    this.root.rotation.y = p.yaw;

    const { feet, low } = this.legs(p);
    B.hips.position.x = -s1 * 0 + Math.cos(p.phase) * 0.012 * w + Math.sin(p.t * 0.7) * 0.006 * still;
    B.hips.rotation.set(0.03 * w, -s1 * 0.13 * w, Math.cos(p.phase) * 0.035 * w);
    B.spine.rotation.set(0.05 * w + breathe * 0.006, s1 * 0.10 * w, -Math.cos(p.phase) * 0.03 * w + Math.sin(p.t * 0.7) * 0.010 * still);
    B.chest.rotation.set(breathe * 0.010 - 0.02 * p.show, s1 * 0.12 * w, -Math.cos(p.phase) * 0.015 * w);

    // head: looks where asked, steadies itself while walking, nods a little when talking
    const nod = p.talk * (Math.sin(p.t * 7.3) * 0.022 + Math.sin(p.t * 3.1) * 0.03);
    const hy = clamp(p.lookX, -1, 1) * 0.55 + Math.sin(p.t * 0.53) * 0.03 * still;
    const hx = -clamp(p.lookY, -1, 1) * 0.26 - 0.04 * w + nod - p.think * 0.10 - c2 * 0.018 * w;
    B.head.rotation.set(hx, hy, Math.sin(p.t * 0.9) * 0.018 * still + p.think * 0.13 - s1 * 0.02 * w + p.talk * Math.sin(p.t * 2.3) * 0.03);

    // face
    const ex = clamp(p.lookX, -1, 1) * 0.34 - p.think * 0.25;
    const ey = clamp(p.lookY, -1, 1) * 0.24 + p.think * 0.30;
    for (const s of ["L", "R"] as const) {
      const sg = s === "L" ? 1 : -1;
      N["eye" + s].rotation.set(-ey, ex, 0);
      const wide = p.talk * 0.05 + p.think * 0.06 - p.smile * 0.03;
      N["lidU" + s].rotation.x = mix(-wide - ey * 0.35, 1.30, p.blink);
      N["lidD" + s].rotation.x = mix(-0.02 - p.smile * 0.07, -0.34, p.blink);
      N["brow" + s].position.y = this.browY + 0.008 * p.smile + 0.012 * (p.think * (sg > 0 ? 1.2 : -0.2)) + 0.006 * p.talk * Math.sin(p.t * 4.1 + 1) - 0.004 * p.blink;
      N["brow" + s].rotation.z = sg * (0.05 * p.smile - 0.10 * p.think * (sg > 0 ? -1 : 1));
    }
    const jaw = p.talk * clamp(0.42 + 0.38 * Math.sin(p.t * 17) + 0.30 * Math.sin(p.t * 10.3 + 1.3), 0, 1);
    const calm = clamp(1 - p.smile, 0, 1) * (1 - jaw);
    for (const m of this.morphs) {
      m.morphTargetInfluences![0] = jaw;
      m.morphTargetInfluences![1] = calm * 0.85;
    }

    // arms: the house on one palm, the tablet in the other hand
    const sh = p.show;
    const of = p.offer;
    const sw = s1 * w;
    B.armL.rotation.set(0.05 * sw - 0.40 * sh + breathe * 0.008, -0.10 * sh, 0.02 * sw + 0.02 * c2 * w + 0.04 * sh);
    B.foreL.rotation.set(-0.03 * sw - 0.55 * sh, 0.04 * sh, 0);
    B.handL.rotation.set(0.80 * sh - 0.02 * sw, 0.06 * sh - p.yaw * 0.12, -0.10 * sh + 0.03 * c2 * w);
    B.armR.rotation.set(-0.05 * sw - 0.34 * of + breathe * 0.008, 0, -0.02 * c2 * w - 0.05 * of);
    B.foreR.rotation.set(0.03 * sw - 0.20 * of, 0, 0);
    // keep the house level whatever the arm does
    B.handR.rotation.set(0.02 * sw + 0.54 * of - B.chest.rotation.x - B.spine.rotation.x - B.hips.rotation.x, 0, 0.02 * c2 * w + 0.05 * of);

    // soft contact shadows on whatever he walks on
    const cy = Math.cos(p.yaw);
    const sy = Math.sin(p.yaw);
    feet.forEach((f, i) => {
      const m = this.shadows[i];
      const up = f.y - low + p.hop * 0.16;
      m.position.set(f.x * cy + f.z * sy, 0.002, -f.x * sy + f.z * cy);
      m.scale.set(0.20 + 0.12 * Math.abs(sy), 0.34 - 0.10 * Math.abs(sy), 1);
      (m.material as MeshBasicMaterial).opacity = clamp(0.95 - up * 5, 0.12, 0.95);
    });
    const big = this.shadows[2];
    big.position.set(0, 0.001, 0.02);
    big.scale.set(0.78, 0.46, 1);
    (big.material as MeshBasicMaterial).opacity = 0.55 - p.hop * 0.3;
  }
  private get browY() {
    return (this._browY ??= this.nodes.browL.position.y);
  }
  private _browY?: number;

  render(pxW: number, pxH: number) {
    const key = `${pxW}x${pxH}`;
    if (key !== this.sizeKey) {
      this.sizeKey = key;
      this.renderer.setPixelRatio(1);
      this.renderer.setSize(pxW, pxH, false);
    }
    this.renderer.render(this.scene, this.camera);
  }

  /** For weak devices: no cast shadows. */
  lite() {
    this.renderer.shadowMap.enabled = false;
    this.scene.traverse((o) => {
      if ((o as DirectionalLight).isDirectionalLight) o.castShadow = false;
    });
  }

  get lost() {
    return this.renderer.getContext().isContextLost();
  }
}
