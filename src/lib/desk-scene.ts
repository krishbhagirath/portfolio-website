import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { CSS3DObject, CSS3DRenderer } from "three/addons/renderers/CSS3DRenderer.js";
import { drawRoads, makeRoads, seeded } from "./street-map";

/** What the sticky note says. This is a bit of fun, not security: anyone can press "Skip to website". */
const LOGIN = { username: "krish", password: "portfolio" };

interface DeskOptions {
  root: HTMLElement;
  stage: HTMLElement;
  onSeated: (seated: boolean) => void;
  onLogin: () => void;
}

const TAP_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 14a8 8 0 0 1-8 8M18 11v-1a2 2 0 0 0-4 0M14 10V9a2 2 0 0 0-4 0v1M10 9.5V4a2 2 0 0 0-4 0v10M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`;

type Vec = [number, number, number];
type Axis = 0 | 1 | 2;

/** Something on the desk. It has one position for wide screens and one for tall phones. */
interface Prop {
  group: T.Group;
  wide: Vec;
  tall: Vec;
  onClick?: () => void;
}

const SCREEN = { width: 3.2, height: 2, y: 1.72, z: -0.526, px: [1200, 750] };
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);

// ---------------------------------------------------------------- small building helpers

const matte = (color: number, roughness = 0.6, metalness = 0, extra: T.MeshStandardMaterialParameters = {}) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });

function put(parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0) {
  const mesh = new T.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const box = (parent: T.Object3D, [w, h, d]: Vec, material: T.Material, at: Vec, radius = 0.03) =>
  put(parent, new RoundedBoxGeometry(w, h, d, 4, Math.min(radius, w / 2.01, h / 2.01, d / 2.01)), material, ...at);

const tube = (parent: T.Object3D, top: number, bottom: number, height: number, material: T.Material, at: Vec, sides = 40) =>
  put(parent, new T.CylinderGeometry(top, bottom, height, sides), material, ...at);

const spin = (profile: [number, number][]) => new T.LatheGeometry(profile.map(([x, y]) => new T.Vector2(x, y)), 48);

function painted(w: number, h: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext("2d")!);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

// ---------------------------------------------------------------- the things on the desk

const steel = () => matte(0xa9adb0, 0.3, 0.9);
const slate = () => matte(0x2f3a40, 0.45, 0.35);

function buildRoom(scene: T.Scene) {
  const wall = put(scene, new T.PlaneGeometry(60, 30), matte(0x34383b, 0.95), 0, 6, -2.6);
  wall.castShadow = false;
  const random = seeded(5);
  const wood = painted(2048, 1024, (ctx) => {
    ctx.fillStyle = "#7a5138";
    ctx.fillRect(0, 0, 2048, 1024);
    for (let i = 0; i < 520; i++) {
      const y = random() * 1024, a = random() * 6;
      ctx.strokeStyle = random() < 0.6 ? `rgba(50,28,16,${random() * 0.22})` : `rgba(190,135,95,${random() * 0.14})`;
      ctx.lineWidth = 0.6 + random() * 2.6;
      ctx.beginPath();
      for (let x = 0; x <= 2048; x += 64) ctx.lineTo(x, y + Math.sin(x / 340 + a) * 7 + Math.sin(x / 120 + a * 2) * 2);
      ctx.stroke();
    }
  });
  box(scene, [10.4, 0.2, 4.5], matte(0xffffff, 0.55, 0, { map: wood }), [0, -0.1, 0.55], 0.06);
  for (const x of [-4.8, 4.8]) box(scene, [0.18, 5, 3.8], matte(0x17191a), [x, -2.7, 0.5]);
  box(scene, [4.7, 0.03, 1.75], matte(0x24282a, 0.95), [0, 0.012, 1.55], 0.015); // desk mat
}

function buildMonitor(group: T.Group, screen: HTMLElement) {
  const { width: w, height: h, y } = SCREEN;
  const black = matte(0x1b1d1f, 0.42, 0.3), metal = matte(0x8d9295, 0.35, 0.8);
  box(group, [w + 0.16, h + 0.16, 0.1], black, [0, y, -0.03], 0.05);
  box(group, [2.3, 1.3, 0.16], black, [0, y, -0.12], 0.07);
  box(group, [0.36, 1.3, 0.1], metal, [0, 0.72, -0.22], 0.04);
  box(group, [1.25, 0.05, 0.8], metal, [0, 0.03, -0.12], 0.024);

  // The login page is real HTML behind the 3D picture. This plane cuts a see-through hole for it.
  const hole = put(group, new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: 0, opacity: 0, blending: T.NoBlending }), 0, y, 0.024);
  hole.castShadow = hole.receiveShadow = false;
  const page = new CSS3DObject(screen);
  page.scale.setScalar(w / SCREEN.px[0]);
  page.position.set(0, y, 0.02);
  group.add(page);

  // Sticky note on the corner, curling a little at the bottom
  const paper = new T.PlaneGeometry(0.62, 0.62, 1, 12);
  const p = paper.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, (0.31 - p.getY(i)) ** 2 * 0.28);
  paper.computeVertexNormals();
  const material = matte(0xffffff, 0.9, 0, { side: T.DoubleSide });
  const note = put(group, paper, material, w / 2 + 0.02, y - h / 2 + 0.23, 0.035);
  note.rotation.z = -0.06;
  const write = () => {
    material.map = painted(512, 512, (ctx) => {
      ctx.fillStyle = "#bcdcec";
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = "#a9cfe2";
      ctx.fillRect(0, 0, 512, 70);
      ctx.fillStyle = "#1c2b36";
      ctx.font = "500 44px 'Shantell Sans', cursive";
      ctx.fillText("username", 46, 142);
      ctx.fillText("password", 46, 316);
      ctx.font = "600 74px 'Shantell Sans', cursive";
      ctx.fillText(LOGIN.username, 46, 218);
      ctx.fillText(LOGIN.password, 46, 394);
    });
    material.needsUpdate = true;
  };
  write();
  Promise.all(["500 44px 'Shantell Sans'", "600 74px 'Shantell Sans'"].map((f) => document.fonts.load(f))).then(write, () => {});
  return note;
}

function buildKeyboard(scene: T.Scene) {
  const board = new T.Group();
  board.position.set(-0.25, 0.05, 1.5);
  board.rotation.x = 0.05;
  scene.add(board);
  box(board, [2.3, 0.08, 0.82], matte(0xc9ccce, 0.45, 0.3), [0, 0.02, 0], 0.035);
  const cap = new RoundedBoxGeometry(0.132, 0.06, 0.132, 3, 0.02), light = matte(0xf1f1ee, 0.7), dark = matte(0x4b5256, 0.7);
  const keys: { mesh: T.Mesh; press: number }[] = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 14; c++) {
      if (r === 4 && c > 3 && c < 9) continue; // space bar goes here
      const edge = c === 0 || c === 13 || (r === 4 && c < 4);
      keys.push({ mesh: put(board, cap, edge ? dark : light, -1.02 + c * 0.157, 0.085, -0.31 + r * 0.155), press: 0 });
    }
  }
  keys.push({ mesh: box(board, [0.76, 0.06, 0.132], light, [0, 0.085, 0.31], 0.02), press: 0 });

  const mouse = put(scene, new T.SphereGeometry(0.2, 40, 24), matte(0xe9e9e6, 0.4), 1.45, 0.05, 1.55);
  mouse.scale.set(0.8, 0.55, 1.25);
  return keys;
}

/** The black and white pattern of a real ball: 12 pentagons and 20 hexagons. */
function soccerTexture() {
  const pos = new T.IcosahedronGeometry(1).attributes.position;
  const corners: T.Vector3[] = [], faces: T.Vector3[] = [];
  for (let i = 0; i < pos.count; i += 3) {
    const tri = [0, 1, 2].map((k) => new T.Vector3().fromBufferAttribute(pos, i + k).normalize());
    faces.push(tri[0].clone().add(tri[1]).add(tri[2]).normalize());
    for (const v of tri) if (!corners.some((c) => c.distanceTo(v) < 0.01)) corners.push(v);
  }
  // Each panel is the area closest to its own flat face; these are the faces' distances from the centre.
  const panels = [
    ...corners.map((v) => ({ v: v.clone().divideScalar(2.32744), black: true })),
    ...faces.map((v) => ({ v: v.clone().divideScalar(2.26728), black: false })),
  ];
  const w = 1024, h = 512;
  return painted(w, h, (ctx) => {
    const image = ctx.createImageData(w, h);
    for (let j = 0; j < h; j++) {
      const s = Math.sin((j / h) * Math.PI), y = Math.cos((j / h) * Math.PI);
      for (let i = 0; i < w; i++) {
        const a = (i / w) * 2 * Math.PI, x = -Math.cos(a) * s, z = Math.sin(a) * s;
        let best = -9, next = -9, black = false;
        for (const panel of panels) {
          const d = x * panel.v.x + y * panel.v.y + z * panel.v.z;
          if (d > best) {
            next = best;
            best = d;
            black = panel.black;
          } else if (d > next) next = d;
        }
        const seam = clamp((best - next) / 0.006, 0, 1);
        const shade = black ? 30 + 6 * seam : 120 + 118 * seam;
        const at = (j * w + i) * 4;
        image.data[at] = image.data[at + 1] = image.data[at + 2] = shade;
        image.data[at + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  });
}

function buildBall(group: T.Group) {
  const ball = put(group, new T.SphereGeometry(0.5, 64, 48), matte(0xffffff, 0.5, 0, { map: soccerTexture() }));
  ball.rotation.set(0.5, 0.4, 0.2);
  let hop = 0;
  return {
    kick: () => { hop = 1; },
    update: (dt: number) => {
      if (hop <= 0) return;
      hop = Math.max(0, hop - dt * 1.15);
      const k = 1 - hop;
      ball.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 0.75 * (1 - k);
      ball.rotation.x += dt * 5 * hop;
    },
  };
}

function buildLamp(group: T.Group, shadowSize: number) {
  const paint = slate(), metal = steel();
  tube(group, 0.42, 0.46, 0.08, paint, [0, 0.04, 0]);
  const rod = (a: T.Vector3, b: T.Vector3) => {
    const along = b.clone().sub(a);
    const mesh = tube(group, 0.028, 0.028, along.length(), metal, [0, 0, 0], 16);
    mesh.position.copy(a).addScaledVector(along, 0.5);
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), along.normalize());
  };
  const elbow = new T.Vector3(-0.42, 1.5, 0), top = new T.Vector3(0.5, 2.55, 0.25);
  rod(new T.Vector3(0, 0.08, 0), elbow);
  rod(elbow, top);
  put(group, new T.SphereGeometry(0.07, 20, 16), paint, elbow.x, elbow.y, elbow.z);

  const head = new T.Group();
  head.position.copy(top);
  head.rotation.set(-0.28, 0, 0.42);
  group.add(head);
  put(head, spin([[0.06, 0.16], [0.13, 0.14], [0.17, 0], [0.36, -0.34], [0.345, -0.34], [0.155, -0.01], [0, 0.1]]), matte(0x2f3a40, 0.45, 0.35, { side: T.DoubleSide }));
  const glass = new T.MeshBasicMaterial();
  put(head, new T.SphereGeometry(0.13, 24, 16), glass, 0, -0.17, 0).castShadow = false;
  const beam = new T.SpotLight(0xffeedd, 0, 9, 0.95, 0.75, 1.6);
  beam.position.set(0, -0.2, 0);
  beam.castShadow = true;
  beam.shadow.mapSize.set(shadowSize, shadowSize);
  beam.shadow.radius = 5;
  beam.shadow.normalBias = 0.03;
  beam.target.position.set(0.05, -3, 0);
  head.add(beam, beam.target);

  let on = true, level = 0;
  return {
    toggle: () => { on = !on; },
    update: (dt: number, age: number) => {
      const target = on ? clamp((age - 0.5) / 0.9, 0, 1) : 0;
      level += (target - level) * Math.min(1, dt * 9);
      beam.intensity = level * 38;
      glass.color.setRGB(0.16 + level * 1.1, 0.16 + level * 1.02, 0.16 + level * 0.92);
    },
  };
}

function buildNucleo(group: T.Group) {
  const random = seeded(23);
  const print = painted(700, 1000, (ctx) => {
    ctx.fillStyle = "#eef0f0";
    ctx.fillRect(0, 0, 700, 1000);
    ctx.strokeStyle = "#cfd6d8";
    ctx.lineWidth = 3;
    for (let i = 0; i < 46; i++) {
      let x = 120 + random() * 460, y = 290 + random() * 640;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, (y += random() * 80));
      ctx.lineTo((x += random() * 70 - 35), (y += 36));
      ctx.lineTo(x, y + random() * 60);
      ctx.stroke();
    }
    ctx.fillStyle = "#070808";
    ctx.fillRect(0, 262, 250, 14);
    ctx.fillRect(450, 262, 250, 14);
    ctx.fillStyle = "#1d3b57";
    ctx.font = "600 34px Gabarito, sans-serif";
    ctx.fillText("NUCLEO-F446RE", 225, 420);
    ctx.font = "700 56px Gabarito, sans-serif";
    ctx.fillText("STM32", 265, 880);
  });
  const black = matte(0x16181a), silver = matte(0xc3c7ca, 0.3, 0.9), gold = matte(0xd8b66a, 0.3, 0.9);
  box(group, [0.72, 0.035, 1.03], matte(0xe6e9e9, 0.5), [0, 0.075, 0], 0.012);
  put(group, new T.PlaneGeometry(0.7, 1.01), matte(0xffffff, 0.55, 0, { map: print }), 0, 0.0935, 0).rotation.x = -Math.PI / 2;
  const pins = new T.InstancedMesh(new T.BoxGeometry(0.012, 0.1, 0.012), gold, 38);
  const at = new T.Matrix4();
  [-0.315, 0.315].forEach((x, side) => {
    box(group, [0.055, 0.09, 0.68], black, [x, 0.14, 0.13], 0.006);
    for (let i = 0; i < 19; i++) pins.setMatrixAt(side * 19 + i, at.makeTranslation(x, 0.2, -0.19 + i * 0.0355));
  });
  group.add(pins);
  for (const x of [-0.2, 0.2]) box(group, [0.045, 0.09, 0.42], black, [x, 0.14, 0.12], 0.006);
  box(group, [0.17, 0.03, 0.17], black, [0, 0.11, 0.11], 0.008);
  box(group, [0.11, 0.03, 0.11], black, [0.05, 0.11, -0.36], 0.006);
  box(group, [0.13, 0.07, 0.13], silver, [-0.02, 0.13, -0.49], 0.01);
  tube(group, 0.03, 0.03, 0.03, matte(0x2f6fd0, 0.4), [-0.1, 0.12, -0.17], 20);
  tube(group, 0.03, 0.03, 0.03, black, [0.1, 0.12, -0.17], 20);
  for (const x of [-0.3, 0.3]) for (const z of [-0.45, 0.45]) tube(group, 0.02, 0.02, 0.06, black, [x, 0.03, z], 12);
  group.rotation.y = -0.3;
  return box(group, [0.022, 0.02, 0.03], new T.MeshBasicMaterial({ color: 0x6dff9a }), [0.13, 0.11, -0.29], 0.004); // LED
}

function buildBreadboard(group: T.Group) {
  const pitch = 0.034, across = 1.06, deep = 0.72, top = 0.12;
  const column = (c: number) => (c - 14.5) * pitch;
  // Rows from the back: power rail, five holes, gap, five holes, power rail
  const rows = [-0.31, -0.276, ...[0, 1, 2, 3, 4].map((i) => -0.2 + i * pitch), ...[0, 1, 2, 3, 4].map((i) => 0.064 + i * pitch), 0.276, 0.31];
  const print = painted(1060, 720, (ctx) => {
    ctx.fillStyle = "#f1f0ea";
    ctx.fillRect(0, 0, 1060, 720);
    ctx.fillStyle = "#cfcec7";
    ctx.fillRect(0, 349, 1060, 22);
    [[30, "#c2453f"], [104, "#3569b0"], [616, "#c2453f"], [690, "#3569b0"]].forEach(([y, color]) => {
      ctx.fillStyle = color as string;
      ctx.fillRect(24, y as number, 1012, 4);
    });
    ctx.fillStyle = "#3b3d3e";
    for (const z of rows) for (let c = 0; c < 30; c++) ctx.fillRect(530 + column(c) * 1000 - 6, 360 + z * 1000 - 6, 12, 12);
  });
  box(group, [across, top, deep], matte(0xe9e8e1, 0.6), [0, top / 2, 0], 0.015);
  put(group, new T.PlaneGeometry(across - 0.02, deep - 0.02), matte(0xffffff, 0.65, 0, { map: print }), 0, top + 0.002, 0).rotation.x = -Math.PI / 2;

  // Jumper wires: [colour, from column, from row, to column, to row, height]
  const wires: [number, number, number, number, number, number][] = [
    [0xc93a34, 2, 0, 5, 3, 0.16],
    [0x23272a, 4, 13, 8, 10, 0.15],
    [0x2f7fd0, 7, 4, 19, 5, 0.3],
    [0x3a9d5d, 10, 11, 23, 9, 0.26],
    [0xe08a2c, 20, 3, 26, 8, 0.24],
    [0xe9e9e6, 25, 1, 28, 4, 0.15],
  ];
  for (const [color, c1, r1, c2, r2, height] of wires) {
    const a = new T.Vector3(column(c1), top, rows[r1]), b = new T.Vector3(column(c2), top, rows[r2]);
    const up = (v: T.Vector3, y: number) => v.clone().setY(top + y);
    const curve = new T.CatmullRomCurve3([a, up(a, height * 0.5), up(a.clone().lerp(b, 0.5), height), up(b, height * 0.5), b]);
    put(group, new T.TubeGeometry(curve, 32, 0.011, 8), matte(color, 0.45));
    for (const end of [a, b]) box(group, [0.03, 0.07, 0.03], matte(0x1b1d1f, 0.5), [end.x, top + 0.035, end.z], 0.005);
  }

  // A chip across the middle, a resistor and a small LED
  box(group, [0.27, 0.05, 0.12], matte(0x17191b, 0.5), [column(14), top + 0.045, 0], 0.008);
  const legs = matte(0xc3c7ca, 0.3, 0.9);
  for (let i = 0; i < 8; i++) for (const z of [-0.064, 0.064]) box(group, [0.01, 0.05, 0.01], legs, [column(10.5 + i), top + 0.025, z], 0.002);
  tube(group, 0.016, 0.016, 0.075, matte(0xcfae7c, 0.6), [column(3), top + 0.03, rows[8]], 16).rotation.z = Math.PI / 2;
  tube(group, 0.003, 0.003, 0.15, legs, [column(3), top + 0.03, rows[8]], 8).rotation.z = Math.PI / 2;
  const bulb = matte(0xe0443c, 0.3, 0, { emissive: 0xc0281f, emissiveIntensity: 0.9 });
  tube(group, 0.026, 0.026, 0.05, bulb, [column(26), top + 0.055, rows[11]], 20);
  put(group, new T.SphereGeometry(0.026, 20, 12), bulb, column(26), top + 0.08, rows[11]);
  group.rotation.y = 0.12;
}

function buildPencils(group: T.Group) {
  put(group, spin([[0, 0.02], [0.23, 0.02], [0.25, 0.05], [0.27, 0.62], [0.245, 0.62], [0.225, 0.07], [0, 0.07]]), matte(0xd9d8d2, 0.7, 0, { side: T.DoubleSide }));
  const pencils: [number, number, number][] = [[0xa94b45, -0.1, 0.04], [0x3f6d8c, 0.1, 0.06], [0x4f7d62, 0.02, -0.1], [0x202325, -0.04, 0.1]];
  pencils.forEach(([color, x, z], i) => {
    const pencil = new T.Group(), length = 0.86 + i * 0.05;
    pencil.position.set(x * 0.7, 0.08, z * 0.7);
    pencil.rotation.set(z * 1.3, 0, -x * 1.6);
    group.add(pencil);
    tube(pencil, 0.032, 0.032, length, matte(color, 0.5), [0, length / 2, 0], 6);
    tube(pencil, 0.008, 0.032, 0.1, matte(0xd9b38c, 0.8), [0, length + 0.05, 0], 12);
    tube(pencil, 0.001, 0.009, 0.03, matte(0x222222), [0, length + 0.112, 0], 8);
  });
}

function buildHeadphones(group: T.Group) {
  const paint = slate(), metal = steel(), shell = matte(0x232628, 0.5), pad = matte(0x4b5256, 0.95);
  tube(group, 0.32, 0.34, 0.05, paint, [0, 0.025, 0]);
  tube(group, 0.03, 0.03, 1.36, metal, [0, 0.7, 0], 16);
  tube(group, 0.05, 0.05, 0.26, paint, [0, 1.39, 0], 20).rotation.x = Math.PI / 2;
  put(group, new T.TorusGeometry(0.42, 0.035, 16, 60, Math.PI), shell, 0, 1.02, 0).scale.set(1, 1, 1.7);
  for (const side of [-1, 1]) {
    tube(group, 0.2, 0.2, 0.13, shell, [side * 0.42, 0.92, 0]).rotation.z = Math.PI / 2;
    put(group, new T.TorusGeometry(0.14, 0.06, 16, 40), pad, side * 0.345, 0.92, 0).rotation.y = Math.PI / 2;
    tube(group, 0.12, 0.12, 0.012, metal, [side * 0.49, 0.92, 0]).rotation.z = Math.PI / 2;
  }
  group.rotation.y = -0.35;
}

function buildCube(group: T.Group) {
  const size = 0.2;
  const cube = new T.Group();
  cube.position.y = size * 1.5;
  group.add(cube);
  group.rotation.y = 0.55;
  const plastic = matte(0x101112, 0.45), block = new RoundedBoxGeometry(size * 0.985, size * 0.985, size * 0.985, 2, 0.018);
  const sticker = new RoundedBoxGeometry(size * 0.84, size * 0.84, 0.012, 2, 0.005);
  const colors = [0xb8232f, 0xe8701a, 0xf2f2ee, 0xf0c419, 0x1f9a55, 0x1f5fb8].map((c) => matte(c, 0.35));
  const pieces: T.Group[] = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    const piece = new T.Group();
    piece.position.set(x, y, z).multiplyScalar(size);
    cube.add(piece);
    pieces.push(piece);
    put(piece, block, plastic);
    [x, y, z].forEach((v, axis) => {
      if (!v) return;
      const face = put(piece, sticker, colors[axis * 2 + (v < 0 ? 1 : 0)]);
      face.position.setComponent(axis, v * size * 0.497);
      if (axis === 0) face.rotation.y = Math.PI / 2;
      if (axis === 1) face.rotation.x = Math.PI / 2;
    });
  }

  // To turn a side, its nine pieces move into a temporary group, which rotates and hands them back.
  const names = ["x", "y", "z"] as const;
  const start = () => {
    const axis = Math.floor(Math.random() * 3) as Axis;
    const layer = (Math.random() < 0.5 ? -1 : 1) * size;
    const side = new T.Group();
    cube.add(side);
    cube.updateWorldMatrix(true, true);
    pieces.filter((p) => Math.abs(p.position.getComponent(axis) - layer) < 0.05).forEach((p) => side.attach(p));
    return { side, axis, direction: Math.random() < 0.5 ? -1 : 1, k: 0 };
  };
  const finish = ({ side, axis, direction }: ReturnType<typeof start>) => {
    side.rotation[names[axis]] = (direction * Math.PI) / 2;
    side.updateWorldMatrix(true, true);
    for (const piece of [...side.children]) {
      cube.attach(piece);
      piece.position.divideScalar(size).round().multiplyScalar(size);
    }
    cube.remove(side);
  };
  for (let i = 0; i < 9; i++) finish(start());

  let turn: ReturnType<typeof start> | null = null;
  return {
    turn: () => { turn ??= start(); },
    update: (dt: number) => {
      if (!turn) return;
      turn.k = Math.min(1, turn.k + dt * 2.2);
      turn.side.rotation[names[turn.axis]] = turn.direction * turn.k * turn.k * (3 - 2 * turn.k) * (Math.PI / 2);
      cube.position.y = size * 1.5 + Math.sin(turn.k * Math.PI) * 0.2; // lift, so the corners clear the desk
      if (turn.k === 1) {
        cube.position.y = size * 1.5;
        finish(turn);
        turn = null;
      }
    },
  };
}

function buildLoginPage(touch: boolean) {
  const page = document.createElement("div");
  page.className = "desk-screen";
  page.innerHTML = `
    <canvas width="${SCREEN.px[0]}" height="${SCREEN.px[1]}"></canvas>
    <form autocomplete="off" novalidate>
      <h1>Welcome</h1>
      <label>Username<input name="username" type="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="next"></label>
      <label>Password<input name="password" type="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="go"></label>
      <button type="submit">Log in</button>
      <p role="alert">${touch ? "Tap the note to fill this in." : ""}</p>
    </form>`;
  drawRoads(page.querySelector("canvas")!.getContext("2d")!, makeRoads(SCREEN.px[0], SCREEN.px[1], seeded(11)));
  const find = <E extends Element>(selector: string) => page.querySelector<E>(selector)!;
  return {
    page,
    form: find<HTMLFormElement>("form"),
    username: find<HTMLInputElement>("[name=username]"),
    password: find<HTMLInputElement>("[name=password]"),
    button: find<HTMLButtonElement>("form button"),
    message: find<HTMLParagraphElement>("form p"),
  };
}

// ---------------------------------------------------------------- the scene

export function createDesk({ root, stage, onSeated, onLogin }: DeskOptions) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(pointer: coarse)").matches;
  const cleanup = new AbortController();
  const listen = { signal: cleanup.signal };

  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.75 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const pageRenderer = new CSS3DRenderer();
  stage.append(pageRenderer.domElement, renderer.domElement);

  const scene = new T.Scene();
  scene.background = new T.Color(0x0c0d0e);
  const pmrem = new T.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  pmrem.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.2;
  const camera = new T.PerspectiveCamera(32, 1, 0.05, 80);

  // light
  scene.add(new T.HemisphereLight(0xdfe8f0, 0x2a211c, 0.55));
  const key = new T.DirectionalLight(0xe8eef5, 0.75);
  key.position.set(-3, 7, 6);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(touch ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -4 });
  key.shadow.radius = 7;
  key.shadow.normalBias = 0.03;
  const fromScreen = new T.PointLight(0xbfd2e0, 2.2, 5);
  fromScreen.position.set(0, 1.5, 1.2);
  const behindScreen = new T.PointLight(0xcfdde8, 9, 7, 1.7);
  behindScreen.position.set(0, 1.75, -1.45);
  scene.add(key, fromScreen, behindScreen);

  // things
  const login = buildLoginPage(touch);
  const props: Prop[] = [];
  const place = (wide: Vec, tall: Vec, onClick?: () => void) => {
    const prop: Prop = { group: new T.Group(), wide, tall, onClick };
    scene.add(prop.group);
    props.push(prop);
    return prop;
  };
  buildRoom(scene);
  const keys = buildKeyboard(scene);
  const note = buildMonitor(place([0, 0, -0.55], [0, 0, -0.55], () => sit()).group, login.page);
  const ballProp = place([3.05, 0.5, 0.95], [1.55, 0.31, 0.75], () => ball.kick());
  const ball = buildBall(ballProp.group);
  const lampProp = place([-3.35, 0, -0.75], [-2.05, 0, -1.65], () => lamp.toggle());
  const lamp = buildLamp(lampProp.group, touch ? 512 : 1024);
  const led = buildNucleo(place([2.35, 0, 2.05], [1.05, 0, 2.35]).group);
  buildPencils(place([-2.45, 0, 0.55], [-1.5, 0, 1.35]).group);
  buildHeadphones(place([2.55, 0, -0.75], [1.95, 0, -1.05]).group);
  const cubeProp = place([-3.15, 0, 1.7], [-1.12, 0, 2.2], () => cube.turn());
  const cube = buildCube(cubeProp.group);
  buildBreadboard(place([-2.05, 0, 1.95], [-0.05, 0, 2.4]).group);

  // ---- small tap icons over the things that do something; each goes away once it has been used
  const layer = document.createElement("div");
  layer.className = "desk-hints";
  stage.append(layer);
  const hint = (prop: Prop, x: number, y: number, z: number) => {
    const icon = document.createElement("span");
    icon.innerHTML = TAP_ICON;
    layer.append(icon);
    return { prop, icon, offset: new T.Vector3(x, y, z) };
  };
  const hints = [hint(ballProp, 0, 0.72, 0), hint(cubeProp, 0, 0.85, 0), hint(lampProp, 0.55, 3, 0.25)];
  const spot = new T.Vector3();
  const placeHints = () => {
    layer.style.opacity = String(clamp(1 - at * 4, 0, 1));
    layer.classList.toggle("is-off", goal !== 0);
    for (const { prop, icon, offset } of hints) {
      spot.copy(offset).multiply(prop.group.scale).add(prop.group.position).project(camera);
      icon.style.left = `${(spot.x + 1) * 50}%`;
      icon.style.top = `${(1 - spot.y) * 50}%`;
    }
  };

  // ---- camera: 0 = at the desk, 1 = sitting at the screen, 2 = inside the screen
  const shots = [0, 1, 2].map(() => ({ from: new T.Vector3(), to: new T.Vector3() }));
  let at = 0, start = 0, goal = 0, moved = 0, duration = 1;
  const moveTo = (next: number, ms: number) => {
    start = at;
    goal = next;
    moved = performance.now();
    duration = still ? 1 : ms;
  };

  const fit = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const aspect = w / h, tall = aspect < 0.85;
    camera.aspect = aspect;
    camera.fov = tall ? 46 : 32;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    pageRenderer.setSize(w, h);
    login.page.classList.toggle("is-small", tall || h < 560);
    hints[2].icon.hidden = tall; // the lamp head is behind the monitor on phones
    for (const prop of props) prop.group.position.set(...(tall ? prop.tall : prop.wide));
    ballProp.group.scale.setScalar(tall ? 0.62 : 1);

    const slope = 2 * Math.tan((camera.fov * Math.PI) / 360);
    const distance = (width: number, height: number) => Math.max(width / (slope * aspect), height / slope);
    const [desk, seat, inside] = shots;

    const far = distance(tall ? 4.7 : 8, 3.95) + 0.6;
    desk.to.set(0, tall ? 1.05 : 1.27, 0);
    desk.from.set(0, desk.to.y + far * 0.24, far);

    // On phones the screen sits higher up, and moves into the visible part when the keyboard opens.
    const near = distance(tall ? 3.95 : 4.4, 2.55);
    const view = window.visualViewport;
    const keyboard = view && view.scale < 1.05 && view.height < innerHeight * 0.8;
    const middle = keyboard ? (view.offsetTop + view.height * 0.52) / h : tall ? 0.4 : 0.5;
    seat.to.set(tall ? 0.14 : 0.12, SCREEN.y + (middle - 0.5) * slope * near, SCREEN.z);
    seat.from.copy(seat.to).setZ(SCREEN.z + near);

    inside.to.set(0, SCREEN.y, SCREEN.z);
    inside.from.copy(inside.to).setZ(SCREEN.z + Math.min(SCREEN.width / (slope * aspect), SCREEN.height / slope) * 0.55);
  };
  const resize = new ResizeObserver(fit);
  resize.observe(stage);
  window.visualViewport?.addEventListener("resize", fit, listen);
  fit();

  // ---- sitting down and logging in
  login.form.inert = true;
  const sit = () => {
    if (goal !== 0) return;
    moveTo(1, 1500);
    login.form.inert = false;
    onSeated(true);
    // Phones would pop their keyboard over the note, so let people tap the field themselves.
    if (!touch) setTimeout(() => goal === 1 && login.username.focus({ preventScroll: true }), still ? 50 : 1500);
  };
  const stand = () => {
    if (goal !== 1) return;
    (document.activeElement as HTMLElement | null)?.blur();
    moveTo(0, 1200);
    login.form.inert = true;
    onSeated(false);
  };
  const pressKey = () => {
    keys[Math.floor(Math.random() * keys.length)].press = 1;
  };
  const same = (input: HTMLInputElement, answer: string) => input.value.trim().toLowerCase() === answer;

  login.form.addEventListener("input", () => {
    pressKey();
    login.message.textContent = "";
  }, listen);
  login.username.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || login.password.value) return;
    e.preventDefault();
    login.password.focus({ preventScroll: true });
  }, listen);
  login.form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (goal !== 1) return;
    if (same(login.username, LOGIN.username) && same(login.password, LOGIN.password)) {
      (document.activeElement as HTMLElement | null)?.blur();
      login.page.classList.add("is-in");
      moveTo(2, 1300);
      setTimeout(() => !cleanup.signal.aborted && onLogin(), still ? 0 : 900);
      return;
    }
    login.message.textContent = "Not quite. Check the sticky note.";
    login.form.classList.remove("is-wrong");
    void login.form.offsetWidth; // restart the shake
    login.form.classList.add("is-wrong");
    if (!touch) (same(login.username, LOGIN.username) ? login.password : login.username).focus({ preventScroll: true });
  }, listen);
  const fillIn = () => {
    login.username.value = LOGIN.username;
    login.password.value = LOGIN.password;
    login.message.textContent = "";
    pressKey();
    if (!touch) login.button.focus({ preventScroll: true });
  };

  // ---- pointing at things
  const ray = new T.Raycaster(), pointer = new T.Vector2();
  const lean = { x: 0, y: 0, toX: 0, toY: 0 };
  const pick = (e: MouseEvent) => {
    const target = e.target as Element;
    if (target.closest(".desk-bar, .desk-sit")) return null;
    const tapped = hints.find((h) => h.icon.contains(target));
    if (tapped) return { prop: tapped.prop, isNote: false };
    const area = stage.getBoundingClientRect();
    pointer.set(((e.clientX - area.left) / area.width) * 2 - 1, 1 - ((e.clientY - area.top) / area.height) * 2);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(props.map((p) => p.group), true)[0]?.object;
    if (!hit) return null;
    let top: T.Object3D = hit;
    while (top.parent !== scene) top = top.parent!;
    return { prop: props.find((p) => p.group === top)!, isNote: hit === note };
  };
  root.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    lean.toX = e.clientX / innerWidth - 0.5;
    lean.toY = e.clientY / innerHeight - 0.5;
    const found = goal < 2 ? pick(e) : null;
    root.style.cursor = found && (found.isNote || (goal === 0 && found.prop.onClick)) ? "pointer" : "";
  }, listen);
  root.addEventListener("click", (e) => {
    const found = pick(e);
    if (!found) return;
    if (goal === 1 && found.isNote) return fillIn();
    if (goal !== 0) return;
    found.prop.onClick?.();
    hints.find((h) => h.prop === found.prop)?.icon.classList.add("is-used");
  }, listen);
  addEventListener("keydown", (e) => { if (e.key === "Escape") stand(); }, listen);

  // ---- every frame
  const eye = new T.Vector3(), look = new T.Vector3();
  const seat = { from: shots[1].from.clone(), to: shots[1].to.clone() }; // eases towards the real seat when the keyboard opens
  let last = 0, born = 0;
  const frame = (now: number) => {
    born ||= now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    at = start + (goal - start) * easeInOut(clamp((now - moved) / duration, 0, 1));
    const glide = at < 0.01 || still ? 1 : Math.min(1, dt * 8);
    seat.from.lerp(shots[1].from, glide);
    seat.to.lerp(shots[1].to, glide);
    const [a, b, f] = at <= 1 ? [shots[0], seat, at] : [seat, shots[2], at - 1];
    eye.lerpVectors(a.from, b.from, f);
    look.lerpVectors(a.to, b.to, f);
    if (!still && !touch) {
      lean.x += (lean.toX - lean.x) * 0.05;
      lean.y += (lean.toY - lean.y) * 0.05;
      const amount = 1 - clamp(at, 0, 1);
      eye.x += lean.x * (1.5 * amount + 0.06);
      eye.y -= lean.y * (0.7 * amount + 0.03);
    }
    camera.position.copy(eye);
    camera.lookAt(look);
    camera.updateMatrixWorld();
    placeHints();

    lamp.update(dt, still ? 9 : (now - born) / 1000);
    ball.update(dt);
    cube.update(dt);
    led.visible = still || now % 1400 < 900;
    for (const k of keys) {
      if (k.press <= 0) continue;
      k.press = Math.max(0, k.press - dt * 7);
      k.mesh.position.y = 0.085 - Math.sin(k.press * Math.PI) * 0.03;
    }
    renderer.render(scene, camera);
    pageRenderer.render(scene, camera);
  };
  renderer.setAnimationLoop(frame);

  return {
    toggleSeat: () => (goal === 0 ? sit() : stand()),
    dispose: () => {
      cleanup.abort();
      resize.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((object) => {
        const mesh = object as T.Mesh;
        mesh.geometry?.dispose();
        for (const material of [mesh.material ?? []].flat() as T.MeshStandardMaterial[]) {
          material.map?.dispose();
          material.dispose();
        }
      });
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      stage.replaceChildren();
    },
  };
}
