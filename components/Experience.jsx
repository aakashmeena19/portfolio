"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";


const STOPS = [
  { brand: "SMCET", job: "B.Tech Computer Science", dates: "2022 to 2026", role: "B.Tech in Computer Science", company: "Sawai Madhopur College of Engineering and Technology", time: "Aug 2022 to Jul 2026", text: "CGPA 8.94 out of 10.", color: "#059669" },
  { brand: "Digital Whopper", job: "Full Stack Intern", dates: "Jun to Aug 2025", role: "Full Stack Developer Intern", company: "Digital Whopper, Jaipur", time: "Jun to Aug 2025", text: "Responsive interfaces and reusable React components.", color: "#2563eb" },
  { brand: "Phoenix Softwares", job: "Software Developer", dates: "Sep 2025 to now", role: "Software Developer", company: "Phoenix Advanced Softwares, Jaipur", time: "Sep 2025 to present", text: "Full stack apps, admin dashboards, REST APIs, car data scraping and AI agents with tool calling.", color: "#7c3aed" },
];


const bend = (d) => Math.sin(d * 0.035) * 6;

const CSS = `
.jr-slot { display:grid; grid-template-rows:0fr; transition:grid-template-rows .7s cubic-bezier(.2,.8,.2,1); }
.jr-slot.in { grid-template-rows:1fr; }
.jr-card { opacity:0; transform:perspective(900px) translate(40vw,-40px) rotateY(-45deg) scale(.6); transition:transform .8s cubic-bezier(.2,.8,.2,1), opacity .5s, margin .5s; }
.jr-slot:not(.in) > div { overflow:hidden; }
.jr-slot.in .jr-card { opacity:1; transform:none; }
@media (prefers-reduced-motion: reduce) { .jr-slot, .jr-card { transition:none; } }
`;

function buildWorld(scene) {
  const mat = (color, roughness = 0.8, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const glow = (color) => new THREE.MeshBasicMaterial({ color, toneMapped: false });
  const add = (geo, material, x, y, z, parent = scene) => {
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const canvasTexture = (w, h, paint) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    paint(c.getContext("2d"));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const speckle = (base, dots, repeat) => {
    const t = canvasTexture(256, 256, (g) => {
      g.fillStyle = base;
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 6000; i++) {
        g.fillStyle = dots[i % dots.length];
        g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat, repeat);
    return t;
  };

  scene.background = canvasTexture(4, 512, (g) => {
    const sky = g.createLinearGradient(0, 0, 0, 512);
    sky.addColorStop(0, "#3f83d6");
    sky.addColorStop(0.35, "#9cc8f2");
    sky.addColorStop(0.55, "#fde8c8");
    g.fillStyle = sky;
    g.fillRect(0, 0, 4, 512);
  });

  const cloud = canvasTexture(256, 128, (g) => {
    [[70, 80, 45], [120, 60, 58], [175, 78, 48], [128, 88, 50]].forEach(([x, y, r]) => {
      const f = g.createRadialGradient(x, y, 0, x, y, r);
      f.addColorStop(0, "rgba(255,255,255,.9)");
      f.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = f;
      g.fillRect(0, 0, 256, 128);
    });
  });
  const cloudMat = new THREE.SpriteMaterial({ map: cloud, fog: false, depthWrite: false });
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Sprite(cloudMat);
    s.position.set(-320 + i * 48, 70 + Math.random() * 60, -420);
    s.scale.set(90, 40, 1);
    scene.add(s);
  }

  const ribbon = (from, to, y, material) => {
    const pos = [], uv = [], index = [];
    for (let i = 0, d = -30; d <= 340; d += 2, i++) {
      pos.push(bend(d) + from, y, -d, bend(d) + to, y, -d);
      uv.push(0, d / 6, 1, d / 6);
      if (d < 340) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(index);
    geo.computeVertexNormals();
    add(geo, material, 0, 0, 0).castShadow = false;
  };

  const grass = new THREE.MeshStandardMaterial({ map: speckle("#5f8f43", ["#73a552", "#4d7a36", "#86a85a"], 90), roughness: 1 });
  add(new THREE.PlaneGeometry(800, 800), grass, 0, -0.05, -150).rotation.x = -Math.PI / 2;
  ribbon(-5.4, 5.4, 0, mat(0xb8afa2, 1));
  const grain = speckle("#3f444d", ["#666d78", "#24282e", "#4b515b"], 1);
  ribbon(-4.4, 4.4, 0.01, new THREE.MeshStandardMaterial({ map: grain, bumpMap: grain, bumpScale: 1.5, roughness: 0.7 }));
  const worn = new THREE.MeshStandardMaterial({ color: 0x111317, transparent: true, opacity: 0.22, depthWrite: false });
  [-2.9, -0.9, 0.9, 2.9].forEach((x) => ribbon(x - 0.3, x + 0.3, 0.015, worn));
  ribbon(-4, -3.85, 0.02, mat(0xf8fafc));
  ribbon(3.85, 4, 0.02, mat(0xf8fafc));

  const tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.09, 0.45, 4), mat(0x6c9c46, 1), 5000);
  const spot = new THREE.Object3D();
  for (let i = 0; i < 5000; i++) {
    const d = Math.random() * 300 - 20;
    spot.position.set(bend(d) + (i % 2 ? 1 : -1) * (5.8 + Math.random() ** 2 * 14), 0.15, -d);
    spot.scale.setScalar(0.5 + Math.random());
    spot.updateMatrix();
    tufts.setMatrixAt(i, spot.matrix);
  }
  scene.add(tufts);

  const metal = mat(0x9ca3af, 0.35, 0.9);
  const pole = new THREE.CylinderGeometry(0.09, 0.13, 6, 10);
  const yellow = mat(0xfacc15);
  const bark = mat(0x6b4423);
  const trunk = new THREE.CylinderGeometry(0.16, 0.28, 2, 8);
  const crown = new THREE.IcosahedronGeometry(1.1, 1);
  const leaves = [0x2f7d3b, 0x3f9648, 0x24682f].map((c) => Object.assign(mat(c, 1), { flatShading: true }));

  const light = canvasTexture(128, 128, (g) => {
    const f = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    f.addColorStop(0, "rgba(255,220,140,1)");
    f.addColorStop(1, "rgba(255,200,100,0)");
    g.fillStyle = f;
    g.fillRect(0, 0, 128, 128);
  });
  const glowing = { map: light, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false };
  const haloMat = new THREE.SpriteMaterial(glowing);
  const poolMat = new THREE.MeshBasicMaterial({ ...glowing, opacity: 0.55 });
  const poolGeo = new THREE.PlaneGeometry(8, 10).rotateX(-Math.PI / 2);
  const bulb = glow(0x9ca3af);
  const lamps = new THREE.Group();
  scene.add(lamps);

  for (let d = -20, i = 0; d < 320; d += 5, i++) {
    add(box(0.16, 0.01, 2.4), yellow, bend(d), 0.03, -d).rotation.y = -Math.atan((bend(d + 1) - bend(d - 1)) / 2);
    [-1, 1].forEach((side) => {
      add(box(0.12, 0.7, 0.12), metal, bend(d) + side * 5.1, 0.35, -d);
      const x = bend(d) + side * (11 + Math.random() * 14);
      const z = -d - Math.random() * 4;
      const size = 0.7 + Math.random() * 0.7;
      add(trunk, bark, x, size, z).scale.setScalar(size);
      [[0, 2.6, 0, 1.1], [0.7, 3, 0.2, 0.8], [-0.7, 3.1, -0.2, 0.8], [0, 3.8, 0, 0.75]].forEach(([ox, oy, oz, s]) =>
        add(crown, leaves[i % 3], x + ox * size, oy * size, z + oz * size).scale.setScalar(s * size)
      );
    });
    if (i % 4 === 0) {
      [-1, 1].forEach((side) => {
        const x = bend(d) + side * 4.9;
        add(pole, metal, bend(d) + side * 6.4, 3, -d);
        add(box(1.6, 0.1, 0.1), metal, bend(d) + side * 5.7, 6, -d);
        add(box(0.6, 0.18, 0.35), bulb, x, 5.95, -d);
        const halo = new THREE.Sprite(haloMat);
        halo.position.set(x, 5.85, -d);
        halo.scale.set(2.6, 2.6, 1);
        lamps.add(halo);
        const pool = new THREE.Mesh(poolGeo, poolMat);
        pool.position.set(x - side * 1.2, 0.05, -d);
        lamps.add(pool);
      });
    }
  }
  [-0.85, 0.85].forEach((o) => ribbon(o * 6 - 0.06, o * 6 + 0.06, 0.65, metal));

  for (let i = 0; i < 20; i++) {
    const h = 25 + Math.random() * 35;
    const rock = Object.assign(mat(i % 2 ? 0x6f819c : 0x8a9ab3, 1), { flatShading: true });
    add(new THREE.ConeGeometry(h * 1.3, h, 9), rock, -320 + i * 34, h / 2 - 2, -380 - Math.random() * 50).castShadow = false;
  }

  const signs = STOPS.map((stop, i) => {
    const d = 33 + i * 90;
    const group = new THREE.Group();
    scene.add(group);
    const face = canvasTexture(1024, 600, (g) => {
      g.fillStyle = "#0f6b45";
      g.fillRect(0, 0, 1024, 600);
      g.strokeStyle = g.fillStyle = "#ffffff";
      g.lineWidth = 14;
      g.strokeRect(26, 26, 972, 548);
      g.textAlign = "center";
      g.font = "700 108px sans-serif";
      g.fillText(stop.brand, 512, 200, 900);
      g.font = "600 76px sans-serif";
      g.fillText(stop.job, 512, 340, 900);
      g.fillStyle = "#fde68a";
      g.font = "600 66px sans-serif";
      g.fillText(stop.dates, 512, 480, 900);
    });
    [-2, 2].forEach((x) => add(box(0.22, 3.4, 0.22), metal, x, 1.7, -0.2, group));
    add(box(6, 3.5, 0.18), metal, 0, 4.2, -0.05, group);
    add(new THREE.PlaneGeometry(5.9, 3.45), new THREE.MeshBasicMaterial({ map: face, toneMapped: false }), 0, 4.2, 0.06, group);
    return { group, d };
  });

  // Car built from a side profile, so it has a real hood, cabin and wheel arches
  const car = new THREE.Group();
  scene.add(car);
  const paint = new THREE.MeshPhysicalMaterial({ color: 0x5b21b6, metalness: 0.7, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 });
  const glass = mat(0x0f172a, 0.03, 0.95);
  const rubber = mat(0x0b0b0b, 0.9);
  const extrude = (shape, width, material) => {
    const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 4, curveSegments: 20 });
    geo.translate(0, 0, -width / 2);
    geo.rotateY(Math.PI / 2);
    add(geo, material, 0, 0, 0, car);
  };
  const outline = (points) => new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));

  const lower = new THREE.Shape();
  lower.moveTo(-2.2, 0.45);
  lower.lineTo(-1.96, 0.45);
  lower.absarc(-1.4, 0.46, 0.56, Math.PI, 0, true);
  lower.lineTo(0.84, 0.45);
  lower.absarc(1.4, 0.46, 0.56, Math.PI, 0, true);
  [[2.2, 0.5], [2.25, 0.82], [1.95, 0.95], [1.05, 1.1], [-1.8, 1.17], [-2.22, 1.05]].forEach(([x, y]) => lower.lineTo(x, y));
  extrude(lower, 1.95, paint);
  extrude(outline([[-1.55, 1.15], [-0.85, 1.72], [0.3, 1.72], [1.1, 1.13]]), 1.68, glass);
  extrude(outline([[-0.95, 1.71], [-0.7, 1.82], [0.2, 1.82], [0.42, 1.71]]), 1.62, paint);

  [-0.65, 0.65].forEach((x) => {
    add(box(0.55, 0.14, 0.08), glow(0xff2d2d), x, 0.93, 2.3, car);
    add(box(0.5, 0.14, 0.08), glow(0xfffbe6), x, 0.8, -2.32, car);
  });
  [-1.15, 1.15].forEach((x) => add(box(0.28, 0.16, 0.22), paint, x, 1.25, -0.8, car));
  add(box(0.75, 0.22, 0.04), mat(0xffffff), 0, 0.68, 2.31, car);
  add(box(1.9, 0.2, 0.15), rubber, 0, 0.5, 2.24, car);
  add(box(1.1, 0.25, 0.1), rubber, 0, 0.6, -2.3, car);

  const tyre = new THREE.TorusGeometry(0.34, 0.13, 20, 48).rotateY(Math.PI / 2);
  const rim = new THREE.CylinderGeometry(0.3, 0.3, 0.35, 24).rotateZ(Math.PI / 2);
  const wheels = [];
  const chrome = mat(0xe5e7eb, 0.12, 1);
  [-1.075, 1.075].forEach((x) => {
    [-0.55, 0.65].forEach((z) => add(box(0.012, 0.6, 0.025), rubber, x, 0.82, z, car));
    [-0.3, 0.9].forEach((z) => add(box(0.03, 0.05, 0.22), chrome, x, 1.0, z, car));
    add(box(0.03, 0.05, 2.9), chrome, x, 1.15, 0.1, car);
    add(box(0.05, 0.16, 1.7), rubber, x, 0.5, 0, car);
  });
  [0.62, 0.72].forEach((y) => add(box(0.9, 0.025, 0.03), chrome, 0, y, -2.36, car));
  [-0.6, 0.6].forEach((x) => add(new THREE.CylinderGeometry(0.09, 0.09, 0.2, 16).rotateX(Math.PI / 2), chrome, x, 0.45, 2.3, car));
  [-1.02, 1.02].forEach((x) =>
    [-1.4, 1.4].forEach((z) => {
      const wheel = new THREE.Group();
      wheel.position.set(x, 0.46, z);
      car.add(wheel);
      add(tyre, rubber, 0, 0, 0, wheel);
      add(rim, mat(0x374151, 0.4, 0.8), 0, 0, 0, wheel);
      for (let k = 0; k < 5; k++) add(box(0.38, 0.56, 0.06), metal, 0, 0, 0, wheel).rotation.x = (k * Math.PI) / 5;
      wheels.push(wheel);
    })
  );

  // headlight beam on the road, visible only at night
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(5, 10).rotateX(-Math.PI / 2), poolMat);
  beam.position.set(0, 0.06, -7);
  beam.name = "beam";
  car.add(beam);

  const setNight = (night) => {
    lamps.visible = beam.visible = night;
    bulb.color.set(night ? 0xfff1c2 : 0x9ca3af);
    cloudMat.opacity = night ? 0.12 : 1;
    signs.forEach(({ group }) => group.children.at(-1).material.color.set(night ? 0x9aa0aa : 0xffffff));
  };

  return { car, wheels, signs, setNight };
}

export default function Experience() {
  const section = useRef(null);
  const canvasRef = useRef(null);
  const probe = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xdbe7f3, 80, 480);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;

    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x4d7c3f, 0.8));
    const sun = new THREE.DirectionalLight(0xffe4b0, 2.6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(4096, 4096);
    sun.shadow.radius = 4;
    sun.shadow.bias = -0.0005;
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, far: 100 });
    sun.shadow.camera.updateProjectionMatrix();
    scene.add(sun, sun.target);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.5, 900);
    const { car, wheels, signs, setNight } = buildWorld(scene);
    const hemi = scene.children.find((o) => o.isHemisphereLight);
    const daySky = scene.background;
    const nightSky = new THREE.Color(0x0a1128);
    let dark = null;

    // soft glow around lamps and bright reflections, like a real camera
    const composer = new EffectComposer(renderer);
    composer.renderTarget1.samples = composer.renderTarget2.samples = 4;
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.2, 0.4, 0.92);
    [new RenderPass(scene, camera), bloom, new OutputPass()].forEach((pass) => composer.addPass(pass));

    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(w, h);
      camera.aspect = w / h;
      camera.fov = w < h ? 72 : 55;
      camera.updateProjectionMatrix();
      signs.forEach(({ group, d }) => {
        group.position.set(bend(d) + (w < h ? 4.2 : 7), 0, -d);
        group.scale.setScalar(w < h ? 0.65 : 1);
        group.rotation.y = -0.18;
      });
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = 0;
    renderer.setAnimationLoop(() => {
      const rect = section.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const p = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
      const before = pos;
      pos += (p - pos) * (still ? 1 : 0.06);
      const d = 18 + pos * 180;
      const x = bend(d) - 1.9;
      car.position.set(x, still ? 0 : Math.sin(d * 3) * 0.008, -d); // slight road bounce
      car.rotation.y = -Math.atan((bend(d + 2) - bend(d - 2)) / 4);
      wheels.forEach((wheel) => (wheel.rotation.x -= ((pos - before) * 180) / 0.46));
      camera.position.set(bend(d - 9) - 0.2, 3.9, -(d - 9.5));
      camera.lookAt(bend(d + 14), 2.2, -(d + 14));
      // handheld camera shake and a wider view while the car is moving fast
      const speed = still ? 0 : Math.min(1, Math.abs(pos - before) * 120);
      camera.position.y += Math.sin(performance.now() * 0.02) * 0.03 * speed;
      camera.fov = (canvas.clientWidth < canvas.clientHeight ? 72 : 55) + speed * 7;
      camera.updateProjectionMatrix();
      sun.position.set(x + 18, 24, -d + 12);
      sun.target.position.set(x, 0, -d - 8);

      // cards are added one by one and stay on screen
      setCount(rect.top < window.innerHeight * 0.4 ? Math.min(3, Math.floor(pos * 2 + 0.3) + 1) : 0);
      const night = getComputedStyle(probe.current).display !== "none";
      if (night !== dark) {
        dark = night;
        setNight(night);
        scene.background = night ? nightSky : daySky;
        scene.environment = night ? null : env.texture;
        scene.fog.color.set(night ? 0x0a1128 : 0xdbe7f3);
        hemi.intensity = night ? 0.5 : 0.8;
        sun.intensity = night ? 0.35 : 2.6;
        sun.color.set(night ? 0x9db8ff : 0xffe4b0);
        bloom.strength = night ? 0.6 : 0.15;
      }
      composer.render();
    });

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      daySky.dispose();
      env.dispose();
      pmrem.dispose();
      composer.passes.forEach((pass) => pass.dispose?.());
      composer.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section ref={section} id="experience" className={` relative h-[400vh] scroll-mt-[76px] text-slate-900 dark:text-slate-100`}>
      <style>{CSS}</style>
      <div className="sticky top-0 h-svh overflow-hidden bg-sky-200 dark:bg-slate-950">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <span ref={probe} aria-hidden="true" className="hidden dark:block" />
        <div className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-24">
          <h2 className={`font-bold text-3xl tracking-tight sm:text-5xl`}>My journey</h2>
          <ol className="mt-4 flex max-w-sm flex-col-reverse">
            {STOPS.map((s, i) => (
              <li key={s.role} className={`jr-slot ${i < count ? "in" : ""}`}>
                <div className="min-h-0">
                  <div className="jr-card mb-2 rounded-lg border border-slate-200 bg-white/95 px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-[#0b101a]/90 sm:px-5 sm:py-4" style={{ borderTop: `2px solid ${s.color}` }}>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">{s.time}</p>
                    <h3 className={`font-bold text-lg leading-tight tracking-tight text-violet-700 dark:text-violet-400 sm:text-2xl`}>{s.role}</h3>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{s.company}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-7">{s.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
