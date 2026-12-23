import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* ---------- materials ---------- */

const std = (color, roughness = 0.6, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });
const lacquer = (color) =>
  new THREE.MeshPhysicalMaterial({ color, metalness: 0.55, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 });
const chrome = () => std(0xd9dce0, 0.12, 1);

/* ---------- helpers ---------- */

function add(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const box = (w, h, d, r = 0.04) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2));
const cyl = (top, bottom, h, seg = 40) => new THREE.CylinderGeometry(top, bottom, h, seg);

function texture(w, h, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext("2d"), w, h);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

const display = (w, h, paint) =>
  new THREE.MeshBasicMaterial({ map: texture(w, h, paint), toneMapped: false });

function fill(g, color, x, y, w, h) {
  g.fillStyle = color;
  g.fillRect(x, y, w, h);
}

function write(g, text, x, y, size, color = "#111827", weight = 500) {
  g.fillStyle = color;
  g.font = `${weight} ${size}px system-ui, sans-serif`;
  g.fillText(text, x, y);
}

const wood = () =>
  new THREE.MeshStandardMaterial({
    roughness: 0.55,
    map: texture(512, 512, (g) => {
      fill(g, "#a9794f", 0, 0, 512, 512);
      for (let i = 0; i < 260; i++) {
        g.strokeStyle = `rgba(${70 + Math.random() * 60}, ${42 + Math.random() * 30}, 20, ${0.08 + Math.random() * 0.2})`;
        g.lineWidth = 1 + Math.random() * 2.5;
        const y = Math.random() * 512;
        g.beginPath();
        g.moveTo(0, y);
        g.bezierCurveTo(170, y + Math.random() * 14 - 7, 340, y + Math.random() * 14 - 7, 512, y);
        g.stroke();
      }
    }),
  });

function mug(parent, x, y, z, color) {
  const ceramic = std(color, 0.25);
  add(parent, cyl(0.22, 0.2, 0.48), ceramic, x, y + 0.24, z);
  add(parent, cyl(0.19, 0.19, 0.02), std(0x3b2314, 0.2), x, y + 0.485, z);
  add(parent, new THREE.TorusGeometry(0.13, 0.035, 12, 30), ceramic, x + 0.24, y + 0.25, z);
}

/* ---------- 1. Times Auto: a sedan beside a server rack ---------- */

function wheel(parent, x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0.46, z);
  parent.add(group);
  const side = Math.sign(z);
  add(group, new THREE.TorusGeometry(0.32, 0.14, 20, 48), std(0x141414, 0.85));
  add(group, cyl(0.25, 0.25, 0.14).rotateX(Math.PI / 2), std(0x2a2d31, 0.5, 0.6));
  add(group, new THREE.TorusGeometry(0.25, 0.025, 10, 48), chrome(), 0, 0, side * 0.1);
  for (let i = 0; i < 5; i++) {
    const spoke = add(group, box(0.07, 0.25, 0.05, 0.02), chrome(), 0, 0, side * 0.1);
    spoke.geometry.translate(0, 0.12, 0);
    spoke.rotation.z = (i / 5) * Math.PI * 2;
  }
  add(group, cyl(0.07, 0.07, 0.06).rotateX(Math.PI / 2), chrome(), 0, 0, side * 0.13);
}

function extrude(shape, depth, bevel) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 8, curveSegments: 32,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function sedan(parent) {
  const car = new THREE.Group();
  parent.add(car);
  const paint = lacquer(0x1d3f6e);

  // lower body with wheel arches, drawn from the side
  const body = new THREE.Shape();
  body.moveTo(-2.15, 0.45);
  body.lineTo(-1.95, 0.42);
  body.absarc(-1.38, 0.46, 0.56, Math.PI, 0, true);
  body.lineTo(0.82, 0.42);
  body.absarc(1.38, 0.46, 0.56, Math.PI, 0, true);
  body.lineTo(2.12, 0.46);
  body.quadraticCurveTo(2.32, 0.7, 2.12, 0.92);
  body.quadraticCurveTo(1.5, 1.08, 0.95, 1.14);
  body.lineTo(-1.45, 1.18);
  body.quadraticCurveTo(-2.1, 1.16, -2.2, 0.95);
  body.quadraticCurveTo(-2.28, 0.65, -2.15, 0.45);
  add(car, extrude(body, 1.5, 0.12), paint);

  // glass house
  const cabin = new THREE.Shape();
  cabin.moveTo(1.0, 1.14);
  cabin.quadraticCurveTo(0.45, 1.68, 0.05, 1.74);
  cabin.quadraticCurveTo(-0.55, 1.8, -0.95, 1.66);
  cabin.lineTo(-1.55, 1.18);
  cabin.lineTo(1.0, 1.14);
  add(car, extrude(cabin, 1.28, 0.08), std(0x10161f, 0.04, 0.9));

  // roof and pillars
  const roof = new THREE.CatmullRomCurve3([
    [1.04, 1.18], [0.5, 1.64], [0.05, 1.81], [-0.55, 1.84], [-1.0, 1.7], [-1.62, 1.22],
  ].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  [-0.68, 0.68].forEach((z) => add(car, new THREE.TubeGeometry(roof, 60, 0.05, 10), paint, 0, 0, z));
  add(car, box(0.8, 0.07, 1.34, 0.035), paint, -0.3, 1.8, 0);
  [-0.74, 0.74].forEach((z) => add(car, box(0.09, 0.62, 0.04), paint, -0.22, 1.46, z));

  // mirrors, handles, lamps, grille, plate
  [-1, 1].forEach((s) => {
    add(car, box(0.2, 0.15, 0.26, 0.07), paint, 0.88, 1.24, s * 0.96);
    [-0.75, 0.25].forEach((x) => add(car, box(0.24, 0.045, 0.04, 0.02), chrome(), x, 0.98, s * 0.885));
    add(car, box(2.4, 0.035, 0.02), chrome(), 0, 0.62, s * 0.875);
    add(car, box(0.12, 0.14, 0.42, 0.06), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d0, emissiveIntensity: 0.7 }), 2.2, 0.82, s * 0.53);
    add(car, box(0.1, 0.13, 0.44, 0.05), new THREE.MeshStandardMaterial({ color: 0x8f1010, emissive: 0xb01212, emissiveIntensity: 0.6 }), -2.27, 0.9, s * 0.52);
  });
  add(car, box(0.08, 0.24, 0.6, 0.04), std(0x0c0e11, 0.4, 0.5), 2.3, 0.7, 0);
  add(car, box(0.04, 0.14, 0.5, 0.01), std(0xf4f4f2, 0.5), -2.34, 0.68, 0);

  [-1.38, 1.38].forEach((x) => [-0.79, 0.79].forEach((z) => wheel(car, x, z)));
  return car;
}

function timesAuto(group) {
  const car = sedan(group);
  car.position.z = 0.35;
  car.scale.setScalar(0.95);

  const rack = new THREE.Group();
  rack.position.set(-1.7, 0, -1.6);
  group.add(rack);
  add(rack, box(1.1, 2.8, 0.8, 0.05), std(0x202327, 0.45, 0.6), 0, 1.4, 0);
  const lights = [];
  for (let i = 0; i < 9; i++) {
    const y = 0.3 + i * 0.28;
    add(rack, box(0.95, 0.2, 0.04, 0.01), std(0x33373d, 0.35, 0.7), 0, y, 0.41);
    for (let j = 0; j < 3; j++) {
      lights.push(add(rack, box(0.045, 0.045, 0.02), new THREE.MeshBasicMaterial({ color: 0x3ee089 }), -0.36 + j * 0.1, y, 0.44));
    }
  }
  return (t) =>
    lights.forEach((light, i) => light.material.color.setHex(Math.sin(t * 3 + i * 2.3) > -0.2 ? 0x3ee089 : 0x14532d));
}

/* ---------- 2. V3Cars: a desk with the admin panel ---------- */

function v3cars(group) {
  add(group, box(5, 0.16, 2.6, 0.04), wood(), 0, 1.1, 0);
  [-2.3, 2.3].forEach((x) =>
    [-1.1, 1.1].forEach((z) => add(group, box(0.1, 1.05, 0.1, 0.03), std(0x26282c, 0.4, 0.8), x, 0.52, z))
  );

  const aluminium = std(0xb9bdc3, 0.3, 0.85);
  add(group, box(3.3, 2, 0.09, 0.04), std(0x17181a, 0.35, 0.4), 0, 2.55, -0.55);
  add(group, new THREE.PlaneGeometry(3.18, 1.88), display(1272, 752, (g) => {
    fill(g, "#f6f7f9", 0, 0, 1272, 752);
    fill(g, "#161b26", 0, 0, 236, 752);
    write(g, "V3Cars Admin", 30, 58, 28, "#ffffff", 700);
    ["Dashboard", "Brands", "Models", "Variants", "Specifications", "Articles", "Leads"].forEach((item, i) => {
      if (i === 3) fill(g, "#2b3446", 14, 108 + i * 52, 208, 40);
      write(g, item, 30, 136 + i * 52, 22, i === 3 ? "#ffffff" : "#9ca3af");
    });
    write(g, "Variants", 276, 66, 36, "#111827", 700);
    fill(g, "#1d4ed8", 1070, 34, 160, 44);
    write(g, "Add variant", 1092, 63, 20, "#ffffff", 600);
    fill(g, "#ffffff", 268, 108, 970, 610);
    ["Model", "Fuel", "Transmission", "Status"].forEach((head, i) =>
      write(g, head, 300 + i * 245, 152, 19, "#6b7280", 600)
    );
    const fuels = ["Petrol", "Diesel", "CNG", "Electric"];
    for (let row = 0; row < 10; row++) {
      const y = 180 + row * 52;
      fill(g, "#eceef1", 290, y, 926, 1);
      fill(g, "#d1d5db", 300, y + 19, 110 + ((row * 37) % 80), 13);
      write(g, fuels[row % 4], 545, y + 33, 19);
      write(g, row % 3 ? "Manual" : "Automatic", 790, y + 33, 19);
      write(g, row % 4 === 2 ? "Draft" : "Live", 1035, y + 33, 19, row % 4 === 2 ? "#b45309" : "#047857", 600);
    }
  }), 0, 2.55, -0.502);
  add(group, box(0.26, 0.55, 0.08), aluminium, 0, 1.45, -0.65);
  add(group, box(1.1, 0.05, 0.62, 0.02), aluminium, 0, 1.2, -0.58);

  add(group, box(1.9, 0.07, 0.68, 0.03), aluminium, -0.2, 1.215, 0.55);
  const key = box(0.11, 0.035, 0.1, 0.015);
  const keycap = std(0x2b2d31, 0.6);
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 14; col++) add(group, key, keycap, -1.04 + col * 0.129, 1.265, 0.31 + row * 0.125);
  add(group, box(0.8, 0.035, 0.1, 0.015), keycap, -0.2, 1.265, 0.815);
  add(group, box(0.3, 0.12, 0.46, 0.06), std(0xe8e8e6, 0.3), 1.15, 1.23, 0.55);

  mug(group, -1.95, 1.18, 0.3, 0xf1ede4);
  const book = add(group, box(0.7, 0.1, 0.95, 0.02), std(0x7a2e2e, 0.7), 1.95, 1.23, 0.1);
  book.rotation.y = -0.25;
  const pen = add(group, cyl(0.025, 0.025, 0.8, 16), chrome(), 1.95, 1.31, 0.15);
  pen.rotation.set(Math.PI / 2, 0, 0.4);
  return () => {};
}

/* ---------- 3. SalonLock: barber chair, mirror and the booking app ---------- */

function salonLock(group) {
  const leather = new THREE.MeshPhysicalMaterial({ color: 0x5b2a1c, roughness: 0.42, clearcoat: 0.35 });
  const steel = chrome();

  const chair = new THREE.Group();
  chair.position.set(-0.55, 0, 0);
  chair.rotation.y = 0.45;
  group.add(chair);
  add(chair, cyl(0.72, 0.82, 0.12), steel, 0, 0.07, 0);
  add(chair, cyl(0.14, 0.18, 0.75), steel, 0, 0.5, 0);
  add(chair, box(1.35, 0.3, 1.2, 0.14), leather, 0, 1.05, 0);
  const back = add(chair, box(1.2, 1.55, 0.28, 0.14), leather, 0, 1.92, -0.62);
  back.rotation.x = -0.14;
  add(chair, box(0.62, 0.34, 0.26, 0.13), leather, 0, 2.89, -0.77);
  [-0.12, 0.12].forEach((x) => add(chair, cyl(0.03, 0.03, 0.3, 12), steel, x, 2.66, -0.74));
  [-0.76, 0.76].forEach((x) => {
    add(chair, box(0.2, 0.12, 1.05, 0.06), leather, x, 1.5, 0.02);
    add(chair, cyl(0.05, 0.05, 0.42, 16), steel, x, 1.27, 0.34);
    add(chair, cyl(0.05, 0.05, 0.42, 16), steel, x, 1.27, -0.34);
  });
  [-0.4, 0.4].forEach((x) => {
    const bar = add(chair, cyl(0.04, 0.04, 0.9, 16), steel, x, 0.72, 0.8);
    bar.rotation.x = -0.75;
  });
  add(chair, box(1.05, 0.07, 0.36, 0.03), steel, 0, 0.4, 1.12);

  const mirror = new THREE.Group();
  mirror.position.set(1.25, 0, -1.35);
  mirror.rotation.y = -0.25;
  group.add(mirror);
  add(mirror, box(1.55, 2.7, 0.12, 0.06), wood(), 0, 2.15, 0);
  add(mirror, box(1.33, 2.48, 0.02), std(0xdfe7ea, 0.02, 1), 0, 2.15, 0.07);
  [-0.55, 0.55].forEach((x) => add(mirror, box(0.1, 0.8, 0.1), wood(), x, 0.4, 0));

  const phone = new THREE.Group();
  phone.position.set(1.55, 1.35, 0.75);
  phone.rotation.y = -0.3;
  group.add(phone);
  add(phone, box(1.15, 2.3, 0.11, 0.05), std(0x1c1d20, 0.25, 0.7), 0, 0, 0);
  add(phone, new THREE.PlaneGeometry(1.05, 2.18), display(420, 872, (g) => {
    fill(g, "#ffffff", 0, 0, 420, 872);
    write(g, "9:41", 28, 42, 22, "#111827", 600);
    write(g, "Book appointment", 28, 106, 34, "#111827", 700);
    write(g, "Choose a staff member", 28, 156, 21, "#6b7280");
    ["#c9a08a", "#8d6e63", "#b98d73", "#6d4c41"].forEach((color, i) => {
      g.fillStyle = color;
      g.beginPath();
      g.arc(68 + i * 95, 218, 34, 0, Math.PI * 2);
      g.fill();
    });
    write(g, "Available times", 28, 312, 24, "#111827", 600);
    ["10:00", "10:45", "11:30", "12:15", "2:00", "2:45", "3:30", "4:15", "5:00"].forEach((time, i) => {
      const x = 28 + (i % 3) * 126;
      const y = 338 + Math.floor(i / 3) * 82;
      fill(g, i === 4 ? "#111827" : "#f3f4f6", x, y, 110, 62);
      write(g, time, x + 25, y + 40, 23, i === 4 ? "#ffffff" : "#374151", 600);
    });
    write(g, "Haircut and styling", 28, 642, 24, "#111827", 600);
    write(g, "45 minutes", 28, 678, 20, "#6b7280");
    fill(g, "#111827", 28, 760, 364, 72);
    write(g, "Confirm booking", 118, 806, 25, "#ffffff", 600);
  }), 0, 0, 0.058);
  add(group, cyl(0.45, 0.5, 0.2), std(0xece8e1, 0.5), 1.55, 0.1, 0.75);

  [[0x2f5d50, 0.95], [0xc7923e, 0.7], [0xe9e4da, 0.82]].forEach(([color, h], i) => {
    const x = -2.1 + i * 0.36, z = -1.2 + (i % 2) * 0.25;
    add(group, cyl(0.14, 0.14, h), std(color, 0.18, 0.1), x, h / 2, z);
    add(group, cyl(0.055, 0.055, 0.18), std(0x17181a, 0.4), x, h + 0.09, z);
  });
  return (t) => (phone.position.y = 1.35 + Math.sin(t * 1.1) * 0.04);
}

/* ---------- 4. Publishing: laptop with an article, stacked magazines ---------- */

function publishing(group) {
  const aluminium = std(0xc3c6ca, 0.28, 0.9);
  const laptop = new THREE.Group();
  laptop.position.set(0.3, 0, 0.2);
  laptop.rotation.y = -0.15;
  group.add(laptop);

  add(laptop, box(3.2, 0.13, 2.15, 0.05), aluminium, 0, 0.1, 0.2);
  const key = box(0.16, 0.025, 0.15, 0.01);
  const keycap = std(0x232529, 0.6);
  for (let row = 0; row < 5; row++)
    for (let col = 0; col < 14; col++) add(laptop, key, keycap, -1.23 + col * 0.19, 0.175, -0.55 + row * 0.18);
  add(laptop, box(1.1, 0.01, 0.6), std(0xaeb1b6, 0.35, 0.8), 0, 0.17, 0.82);

  const lid = new THREE.Group();
  lid.position.set(0, 0.16, -0.88);
  lid.rotation.x = -0.2;
  laptop.add(lid);
  add(lid, box(3.2, 2.05, 0.08, 0.035), aluminium, 0, 1.03, 0);
  add(lid, new THREE.PlaneGeometry(3.04, 1.89), display(1216, 756, (g) => {
    fill(g, "#ffffff", 0, 0, 1216, 756);
    write(g, "The Daily Drive", 60, 78, 42, "#111827", 800);
    ["News", "Reviews", "Guides", "Compare"].forEach((item, i) => write(g, item, 700 + i * 125, 74, 23, "#4b5563"));
    fill(g, "#111827", 60, 112, 1096, 3);
    const sky = g.createLinearGradient(0, 150, 0, 510);
    sky.addColorStop(0, "#8fb3d1");
    sky.addColorStop(1, "#e8d3bb");
    g.fillStyle = sky;
    g.fillRect(60, 150, 660, 360);
    fill(g, "#4b5058", 60, 430, 660, 80);
    fill(g, "#9f2d22", 220, 372, 330, 68);
    fill(g, "#7f231b", 290, 325, 180, 52);
    g.fillStyle = "#15171a";
    [285, 485].forEach((x) => {
      g.beginPath();
      g.arc(x, 442, 34, 0, Math.PI * 2);
      g.fill();
    });
    write(g, "What to check before buying", 60, 578, 40, "#111827", 700);
    write(g, "your first used car", 60, 628, 40, "#111827", 700);
    for (let i = 0; i < 3; i++) fill(g, "#d1d5db", 60, 662 + i * 26, i === 2 ? 420 : 660, 10);
    for (let i = 0; i < 4; i++) {
      const y = 150 + i * 142;
      fill(g, ["#b9c4b1", "#c8b4a0", "#aab6c6", "#c7a9a9"][i], 760, y, 130, 100);
      for (let j = 0; j < 3; j++) fill(g, j ? "#d1d5db" : "#374151", 912, y + 14 + j * 30, j === 2 ? 150 : 240, 12);
    }
  }), 0, 1.03, 0.042);

  const paper = std(0xf2efe8, 0.9);
  [0x8a3b2f, 0x31485e, 0xd8cdb4, 0x2f4f43].forEach((color, i) => {
    const issue = new THREE.Group();
    issue.position.set(-2.15, 0.09 + i * 0.15, 0.45);
    issue.rotation.y = 0.35 - i * 0.17;
    group.add(issue);
    add(issue, box(1.15, 0.11, 1.55, 0.008), paper);
    add(issue, box(1.19, 0.025, 1.59, 0.008), std(color, 0.55), 0, 0.068, 0);
  });
  mug(group, 2.35, 0, 0.7, 0x2b3a4a);
  const pencil = add(group, cyl(0.035, 0.035, 1, 6), std(0xd9a21b, 0.5), 1.9, 0.045, 1.35);
  pencil.rotation.set(Math.PI / 2, 0, 1.2);
  return () => {};
}

export const BUILDERS = [timesAuto, v3cars, salonLock, publishing];