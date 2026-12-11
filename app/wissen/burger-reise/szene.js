// ── 3D-Szene der Burger-Reise ────────────────────────────────────────────────
// Reines three.js, ohne React. Die Seite steuert Schritt, Szenario und Hinweistexte
// über setZustand(); Karten, Story-Balken und Steuerung rendert React.
import * as THREE from 'three';

// Zustand der Darmzotten je Schritt (ab Schritt 5)
const DARM_BASIS = {
  mit:  [null, null, null, null,
    { fall: 1, abbau: 0, ent: 0,    immun: 0, h: 1,    loop: 0 },
    { fall: 1, abbau: 0, ent: 0.55, immun: 1, h: 0.92, loop: 0 },
    { fall: 1, abbau: 0, ent: 1,    immun: 1, h: 0.14, loop: 1 },
    { fall: 1, abbau: 0, ent: 1,    immun: 1, h: 0.05, loop: 1 }],
  ohne: [null, null, null, null,
    { fall: 1, abbau: 0, ent: 0, immun: 0, h: 1, loop: 0 },
    { fall: 1, abbau: 1, ent: 0, immun: 0, h: 1, loop: 0 },
    { fall: 1, abbau: 1, ent: 0, immun: 0, h: 1, loop: 1 },
    { fall: 1, abbau: 1, ent: 0, immun: 0, h: 1, loop: 1 }],
};

// Szenario „Zöliakie + glutenfreies Brötchen“ nutzt die ruhigen Zustände ohne Gluten
const DARM = { mit: DARM_BASIS.mit, ohne: DARM_BASIS.ohne };

export function starteSzene(container, optionen = {}) {
  const $ = (id) => elemente[id];
  const elemente = baueOverlay(container);
  const schrift = getComputedStyle(document.body).fontFamily || 'sans-serif';
  let schritt = 0, schrittZeit = 0, modell = 'mit', ohneGluten = false;
  let hinweisDaten = { h: '', h2: '', warn: false };
  let rafId = 0, zoomMeldung = false;

  // ════════════════════════════════════════════════════════════════════════════
  // Renderer – flacher, moderner Look: Cel-Shading und klare Konturen
  // ════════════════════════════════════════════════════════════════════════════
  const box = container;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.dataset.szene = ''; renderer.domElement.setAttribute('aria-hidden', 'true'); box.insertBefore(renderer.domElement, box.firstChild);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xdde8e0, 1.6));
  const licht = new THREE.DirectionalLight(0xffffff, 1.6); licht.position.set(3, 8, 9); scene.add(licht);

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

  const stufen = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255]), 3, 1);
  stufen.minFilter = stufen.magFilter = THREE.NearestFilter; stufen.needsUpdate = true;
  const toon = (farbe, extra = {}) => new THREE.MeshToonMaterial({ color: farbe, gradientMap: stufen, ...extra });
  const flach = (farbe, extra = {}) => new THREE.MeshBasicMaterial({ color: farbe, ...extra });
  const KONTUR = '#1B4332';
  const konturMat = (o = 0.85) => new THREE.MeshBasicMaterial({ color: KONTUR, side: THREE.BackSide, transparent: true, opacity: o, depthWrite: false });
  const durchsichtig = (mats, o) => mats.forEach(m => { m.transparent = true; m.opacity = o * (m.userData.basis || 1); m.depthWrite = o > 0.99 && !m.userData.kontur; });

  // ════════════════════════════════════════════════════════════════════════════
  // Welt 1: Kind als flache Silhouette, Organe davor
  // ════════════════════════════════════════════════════════════════════════════
  const koerperWelt = new THREE.Group(); scene.add(koerperWelt);
  const ZK = -1.0;                       // Ebene der Silhouette (hinter den Organen)
  function linieAus(punkte, farbe, o = 1) {
    const g = new THREE.BufferGeometry().setFromPoints(punkte.map(p => v3(p.x, p.y, 0)));
    return new THREE.Line(g, new THREE.LineBasicMaterial({ color: farbe, transparent: true, opacity: o }));
  }
  // Oberkörper mit T-Shirt
  const rumpfForm = new THREE.Shape();
  rumpfForm.moveTo(-0.62, 5.3); rumpfForm.lineTo(-0.62, 5.0);
  rumpfForm.bezierCurveTo(-1.4, 4.85, -2.5, 4.75, -2.75, 3.9);
  rumpfForm.bezierCurveTo(-2.95, 2.4, -2.85, -1.5, -2.7, -3.6);
  rumpfForm.bezierCurveTo(-2.6, -4.5, -1.8, -4.7, 0, -4.7);
  rumpfForm.bezierCurveTo(1.8, -4.7, 2.6, -4.5, 2.7, -3.6);
  rumpfForm.bezierCurveTo(2.85, -1.5, 2.95, 2.4, 2.75, 3.9);
  rumpfForm.bezierCurveTo(2.5, 4.75, 1.4, 4.85, 0.62, 5.0);
  rumpfForm.lineTo(0.62, 5.3); rumpfForm.lineTo(-0.62, 5.3);
  const shirt = new THREE.Mesh(new THREE.ShapeGeometry(rumpfForm, 48), flach('#DCEEE3'));
  shirt.position.z = ZK; koerperWelt.add(shirt);
  const shirtLinie = linieAus(rumpfForm.getPoints(64), KONTUR, 0.35); shirtLinie.position.z = ZK + 0.01; koerperWelt.add(shirtLinie);
  // Kragen
  const kragen = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.82, 32, 1, Math.PI * 1.05, Math.PI * 0.9), flach('#C5E3D1'));
  kragen.position.set(0, 5.05, ZK + 0.005); koerperWelt.add(kragen);
  // Hals und Kopf
  const HAUT = '#F6D9C6', HAUT_DUNKEL = '#EBC2A8';
  const hals = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.9), flach(HAUT)); hals.position.set(0, 5.45, ZK - 0.01); koerperWelt.add(hals);
  [-1, 1].forEach(sx => { const ohr = new THREE.Mesh(new THREE.CircleGeometry(0.3, 32), flach(HAUT_DUNKEL)); ohr.scale.y = 1.3; ohr.position.set(sx * 1.38, 6.75, ZK - 0.005); koerperWelt.add(ohr); });
  const kopf = new THREE.Mesh(new THREE.CircleGeometry(1.45, 64), flach(HAUT)); kopf.scale.y = 1.06; kopf.position.set(0, 6.8, ZK); koerperWelt.add(kopf);
  // Arme und Beine – im letzten Schritt bewegt sich die Figur (hüpfen oder liegen)
  function glied(laenge, radius, farbe) {
    const g = new THREE.Group(), m = new THREE.Mesh(new THREE.CapsuleGeometry(radius, laenge, 4, 16), flach(farbe));
    m.position.y = -laenge / 2; g.add(m); return g;
  }
  const arme = [-1, 1].map(sx => {
    const ober = glied(1.7, 0.32, HAUT); ober.position.set(sx * 2.55, 4.3, ZK - 0.02);
    const aermel = glied(0.55, 0.42, '#DCEEE3'); aermel.position.y = 0.15; ober.add(aermel);
    const unter = glied(1.55, 0.29, HAUT); unter.position.y = -1.7; ober.add(unter);
    const hand = new THREE.Mesh(new THREE.CircleGeometry(0.36, 24), flach(HAUT_DUNKEL)); hand.position.set(0, -1.7, 0.01); unter.add(hand);
    koerperWelt.add(ober); return { sx, ober, unter };
  });
  const beine = [-1, 1].map(sx => {
    const bein = glied(3.0, 0.6, '#5B7FA6'); bein.position.set(sx * 1.2, -4.1, ZK - 0.03);
    const schuh = new THREE.Mesh(new THREE.CircleGeometry(0.55, 24), flach('#2F3A35')); schuh.scale.x = 1.35; schuh.position.set(sx * 0.22, -3.55, 0.01); bein.add(schuh);
    koerperWelt.add(bein); return { sx, bein };
  });
  function setzeArme(winkel, beuge, z) {
    arme.forEach(a => { a.ober.rotation.z = a.sx * winkel; a.unter.rotation.z = a.sx * beuge; a.ober.position.z = z; });
  }
  // Haare als flache Form mit Pony
  const haar = new THREE.Shape(), RH = 1.52;
  haar.moveTo(Math.cos(Math.PI * 1.08) * RH, 6.8 + Math.sin(Math.PI * 1.08) * RH * 1.06);
  haar.absarc(0, 6.8, RH, Math.PI * 1.08, -Math.PI * 0.08, true);
  haar.bezierCurveTo(1.3, 7.1, 1.0, 7.45, 0.55, 7.38);
  haar.bezierCurveTo(0.3, 7.62, -0.05, 7.4, -0.25, 7.5);
  haar.bezierCurveTo(-0.6, 7.62, -1.1, 7.35, -1.47, 6.55);
  const haarMesh = new THREE.Mesh(new THREE.ShapeGeometry(haar, 32), flach('#4A3426'));
  haarMesh.position.z = ZK + 0.02; haarMesh.scale.set(1, 1, 1);
  // Höhe der Haarkappe an den ovalen Kopf anpassen
  haarMesh.geometry.translate(0, -6.8, 0); haarMesh.geometry.scale(1, 1.06, 1); haarMesh.geometry.translate(0, 6.8, 0);
  koerperWelt.add(haarMesh);
  // Gesicht: schlicht und flach
  const AUGE = '#1F2A24', zf = ZK + 0.03;
  const augenListe = [], glanzListe = [], brauenListe = [];
  [-1, 1].forEach(sx => {
    const a = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), flach(AUGE)); a.scale.y = 1.25; a.position.set(sx * 0.5, 6.98, zf); koerperWelt.add(a); augenListe.push(a);
    const g = new THREE.Mesh(new THREE.CircleGeometry(0.035, 12), flach('#ffffff')); g.position.set(sx * 0.5 + 0.04, 7.04, zf + 0.005); koerperWelt.add(g); glanzListe.push(g);
    const br = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.065), flach('#4A3426')); br.position.set(sx * 0.5, 7.27, zf); br.rotation.z = sx * -0.12; br.userData.sx = sx; koerperWelt.add(br); brauenListe.push(br);
    const w = new THREE.Mesh(new THREE.CircleGeometry(0.2, 24), flach('#F2A99A', { transparent: true, opacity: 0.55 })); w.scale.y = 0.7; w.position.set(sx * 0.82, 6.6, zf); koerperWelt.add(w);
  });
  const nase = linieAus(new THREE.EllipseCurve(0, 6.66, 0.1, 0.07, Math.PI * 1.1, Math.PI * 1.9).getPoints(12), '#C98F72'); nase.position.z = zf; koerperWelt.add(nase);
  const mundPos = v3(0, 6.3, zf);
  const laecheln = linieAus(new THREE.EllipseCurve(0, 6.38, 0.3, 0.16, Math.PI * 1.15, Math.PI * 1.85).getPoints(20), '#8A3B33'); laecheln.position.z = zf; koerperWelt.add(laecheln);
  const schmollen = linieAus(new THREE.EllipseCurve(0, 6.2, 0.24, 0.12, Math.PI * 0.2, Math.PI * 0.8).getPoints(16), '#8A3B33'); schmollen.position.z = zf; schmollen.visible = false; koerperWelt.add(schmollen);
  const mundOffen = new THREE.Mesh(new THREE.CircleGeometry(0.28, 32), flach('#7A2E2E')); mundOffen.position.copy(mundPos); mundOffen.position.z += 0.005; koerperWelt.add(mundOffen);
  const zunge = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), flach('#D9766C')); zunge.position.set(0, 6.22, zf + 0.01); koerperWelt.add(zunge);

  // Folgen-Illustration (letzter Schritt)
  const folgen = new THREE.Group(); folgen.visible = false; koerperWelt.add(folgen);
  const glut = new THREE.Mesh(new THREE.CircleGeometry(2.3, 48), flach('#E76F51', { transparent: true, opacity: 0.25, depthWrite: false }));
  glut.position.set(0, -0.6, 0.95); folgen.add(glut);
  const blitze = [];
  [[-2.7, 0.2, 0.3], [2.75, -0.4, -0.35], [-2.5, -2.0, 0.5], [2.6, -2.3, -0.2]].forEach(([x, y, w]) => {
    const pfad = new THREE.CurvePath();
    const pkte = [[0, 0.5], [0.22, 0.18], [-0.08, 0.02], [0.2, -0.32]].map(([a, b]) => v3(a, b, 0));
    for (let i = 0; i < pkte.length - 1; i++) pfad.add(new THREE.LineCurve3(pkte[i], pkte[i + 1]));
    const m = new THREE.Mesh(new THREE.TubeGeometry(pfad, 24, 0.06, 8), flach('#E25B47'));
    m.position.set(x + Math.sign(x) * 0.35, y, 1.0); m.rotation.z = w + (x > 0 ? -0.3 : 0.3); folgen.add(m); blitze.push(m);
  });
  function sprite(malen, breite, hoehe) {
    const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * hoehe / breite); malen(c.getContext('2d'), c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); sp.scale.set(breite, hoehe, 1); return sp;
  }
  const zzz = sprite((g) => { g.fillStyle = '#2D6A4F'; g.font = `800 150px ${schrift}`; g.fillText('Z', 20, 230); g.font = `800 110px ${schrift}`; g.fillText('z', 190, 150); g.font = `800 80px ${schrift}`; g.fillText('z', 320, 90); }, 2.0, 1.0);
  zzz.position.set(1.85, 7.9, 0); folgen.add(zzz);
  function batterie(stand, farbe) {
    return sprite((g, w, h) => {
      g.lineWidth = 22; g.strokeStyle = '#1B4332'; g.fillStyle = '#ffffff';
      const r = 36, x = 20, y = 20, bw = w - 90, bh = h - 40;
      g.beginPath(); g.roundRect(x, y, bw, bh, r); g.fill(); g.stroke();
      g.fillStyle = '#1B4332'; g.beginPath(); g.roundRect(x + bw + 8, h / 2 - 45, 40, 90, 14); g.fill();
      g.fillStyle = farbe; const pad = 30, segB = (bw - pad * 2 - 30) / 4;
      for (let i = 0; i < stand; i++) { g.beginPath(); g.roundRect(x + pad + i * (segB + 10), y + pad, segB, bh - pad * 2, 14); g.fill(); }
    }, 1.7, 0.81);
  }
  const batterieLeer = batterie(1, '#E76F51'), batterieVoll = batterie(4, '#52B788');
  const folgenWelt = new THREE.Group(); folgenWelt.visible = false; scene.add(folgenWelt);
  [batterieLeer, batterieVoll].forEach(b => folgenWelt.add(b));
  const matte = new THREE.Group(); folgenWelt.add(matte);
  { const f = new THREE.Shape(); const x0 = -9.6, x1 = 9.2, y0 = -3.55, y1 = -3.0, r = 0.27;
    f.moveTo(x0 + r, y0); f.lineTo(x1 - r, y0); f.quadraticCurveTo(x1, y0, x1, y0 + r); f.lineTo(x1, y1 - r); f.quadraticCurveTo(x1, y1, x1 - r, y1);
    f.lineTo(x0 + r, y1); f.quadraticCurveTo(x0, y1, x0, y1 - r); f.lineTo(x0, y0 + r); f.quadraticCurveTo(x0, y0, x0 + r, y0);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(f, 8), flach('#B9D7C6')); m.position.z = ZK - 0.2; matte.add(m);
    const kissen = new THREE.Mesh(new THREE.CircleGeometry(1, 32), flach('#FFFFFF')); kissen.scale.set(1.5, 0.55, 1); kissen.position.set(-7.3, -2.55, ZK - 0.15); matte.add(kissen); }

  // Organe: matt mit Kontur
  function rohr(kurve, radius, farbe, seg = 200) {
    const mat = toon(farbe, { transparent: true }), k = konturMat(); k.userData = { kontur: true, basis: 0.85 };
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.TubeGeometry(kurve, seg, radius, 18), mat));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(kurve, seg, radius + 0.035, 18), k));
    koerperWelt.add(g); return [mat, k];
  }
  const magenPos = v3(-0.7, 1.75, 0.2);
  // beginnt hinter dem Gesicht (wie der Rachen) und kommt erst unter dem Kinn nach vorne
  const speiseKurve = new THREE.CatmullRomCurve3([v3(0, 6.25, ZK - 0.15), v3(0, 5.35, ZK - 0.12), v3(-0.05, 4.8, -0.6), v3(-0.15, 4.2, -0.15), v3(-0.35, 3.1, 0), v3(-0.5, 2.5, 0.08), magenPos.clone().add(v3(0.05, 0.25, 0))]);
  const speiseMats = rohr(speiseKurve, 0.15, '#F1B3A1', 90);
  const magenMat = toon('#EFA07F', { transparent: true }), magenK = konturMat(); magenK.userData = { kontur: true, basis: 0.85 };
  const magen = new THREE.Group();
  const magenKern = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), magenMat);
  const magenHuelle = new THREE.Mesh(new THREE.SphereGeometry(1.035, 48, 32), magenK);
  magen.add(magenKern, magenHuelle); magen.scale.set(1.25, 0.82, 0.75); magen.rotation.z = -0.45; magen.position.copy(magenPos); koerperWelt.add(magen);
  const dp = [v3(0.3, 1.4, 0.25), v3(0.95, 1.05, 0.35), v3(1.05, 0.55, 0.3), v3(0.55, 0.35, 0.45)];
  for (let r = 0; r < 6; r++) { const y = 0.15 - r * 0.42, dir = r % 2 ? 1 : -1;
    for (let k = 0; k <= 6; k++) dp.push(v3(dir * (-1.45 + k * (2.9 / 6)), y + Math.sin(k * 1.7 + r) * 0.1, 0.35 + Math.sin(k * 1.3 + r * 2) * 0.32)); }
  dp.push(v3(1.35, -2.45, 0.2), v3(1.75, -2.35, 0.05));
  const duennKurve = new THREE.CatmullRomCurve3(dp, false, 'catmullrom', 0.4);
  const duennMats = rohr(duennKurve, 0.17, '#F4A79A', 700);
  const dickKurve = new THREE.CatmullRomCurve3([v3(1.85, -2.4, -0.1), v3(2.15, -1.2, -0.25), v3(2.15, 0.35, -0.3), v3(1.6, 0.85, -0.15), v3(0.2, 0.75, 0.1),
    v3(-1.4, 0.85, -0.15), v3(-2.1, 0.4, -0.3), v3(-2.15, -1.2, -0.25), v3(-1.75, -2.45, -0.1), v3(-0.8, -2.7, 0.05), v3(-0.3, -3.2, 0)]);
  rohr(dickKurve, 0.33, '#DE9479', 300);

  // Burger – Schichten geteilt in Rest und Bissen, flache Farben mit Kontur
  const burgerPos = v3(1.75, 6.15, 0.9);
  const MITTE = Math.atan2(mundPos.x - burgerPos.x, mundPos.z - burgerPos.z), KEIL = 0.95;
  const burger = new THREE.Group(), biss = new THREE.Group();
  burger.position.copy(burgerPos); biss.position.copy(burgerPos); burger.scale.setScalar(0.85); biss.scale.setScalar(0.85);
  koerperWelt.add(burger, biss);
  function schicht(r, h, y, farbe) {
    const mat = toon(farbe, { side: THREE.DoubleSide });
    const rest = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.98, h, 48, 1, false, MITTE + KEIL / 2, Math.PI * 2 - KEIL), mat);
    const teil = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.98, h, 12, 1, false, MITTE - KEIL / 2, KEIL), mat);
    rest.position.y = teil.position.y = y; burger.add(rest); biss.add(teil);
  }
  schicht(0.55, 0.2, 0.1, '#E0A962'); schicht(0.6, 0.04, 0.22, '#7DBA5A'); schicht(0.57, 0.17, 0.32, '#6E4330');
  schicht(0.6, 0.03, 0.42, '#F4C553'); schicht(0.48, 0.05, 0.465, '#E25B47');
  { const mat = toon('#E6AE68', { side: THREE.DoubleSide }), phiM = Math.atan2(Math.cos(MITTE), -Math.sin(MITTE));
    const rest = new THREE.Mesh(new THREE.SphereGeometry(0.56, 48, 20, phiM + KEIL / 2, Math.PI * 2 - KEIL, 0, Math.PI / 2), mat);
    const teil = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 20, phiM - KEIL / 2, KEIL, 0, Math.PI / 2), mat);
    [rest, teil].forEach(m => { m.scale.y = 0.62; m.position.y = 0.49; }); burger.add(rest); biss.add(teil);
    const sesam = flach('#FFF6E3');
    for (let i = 0; i < 22; i++) { const th = Math.random() * 6.28, ph = 0.2 + Math.random() * 0.9;
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), sesam); s.scale.set(1, 0.5, 1.6);
      s.position.set(Math.sin(th) * Math.sin(ph) * 0.56, 0.49 + Math.cos(ph) * 0.35, Math.cos(th) * Math.sin(ph) * 0.56); s.lookAt(0, -2, 0);
      let d = Math.atan2(s.position.x, s.position.z) - MITTE; d = Math.atan2(Math.sin(d), Math.cos(d));
      (Math.abs(d) < KEIL / 2 ? biss : burger).add(s); } }
  const gfFahne = sprite((g, w, h) => {
    g.fillStyle = '#7A5A3A'; g.fillRect(w * 0.08, h * 0.1, 10, h * 0.85);
    g.fillStyle = '#52B788'; g.beginPath(); g.roundRect(w * 0.08 + 10, h * 0.1, w * 0.84, h * 0.5, 22); g.fill();
    g.fillStyle = '#ffffff'; g.font = `800 ${Math.round(h * 0.3)}px ${schrift}`; g.textBaseline = 'middle'; g.fillText('glutenfrei', w * 0.14, h * 0.36);
  }, 1.5, 0.75);
  gfFahne.position.set(0.05, 0.95, 0); gfFahne.visible = false; burger.add(gfFahne);
  const bolus = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), toon('#C98A55')); koerperWelt.add(bolus);
  const goldMat = toon('#F2C14E', { emissive: '#7A5A10', emissiveIntensity: 0.25 }), breiMat = toon('#A8744A');
  const stuecke = Array.from({ length: 44 }, (_, i) => {
    const gl = i < 20, m = new THREE.Mesh(new THREE.IcosahedronGeometry(gl ? 0.065 : 0.05, 0), gl ? goldMat : breiMat); koerperWelt.add(m);
    return { m, gl, dir: v3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(), r: 0.2 + Math.random() * 0.45, phase: Math.random() * 6,
      zielU: 0.03 + Math.random() * 0.38, off: v3(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(0.1), verz: Math.random() * 0.8 };
  });

  // ════════════════════════════════════════════════════════════════════════════
  // Zwischenwelt für den Zoom: aufgeschnittenes Dünndarm-Stück mit Ringfalten
  // ════════════════════════════════════════════════════════════════════════════
  const tunnelWelt = new THREE.Group(); tunnelWelt.visible = false; scene.add(tunnelWelt);
  function samtTextur(rx, ry) {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    g.fillStyle = '#E99183'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4200; i++) { const x = Math.random() * 512, y = Math.random() * 512, r = 2.4 + Math.random() * 2.2;
      g.fillStyle = Math.random() < 0.5 ? '#F7B3A6' : '#F4A497'; g.beginPath(); g.arc(x, y, r, 0, 6.28); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t;
  }
  const RI = 1.45, RA = 1.9, LAENGE = 9;
  tunnelWelt.add(new THREE.Mesh(new THREE.CylinderGeometry(RI, RI, LAENGE, 96, 1, true, Math.PI / 2, Math.PI).rotateX(-Math.PI / 2),
    toon('#ffffff', { map: samtTextur(4, 6), side: THREE.DoubleSide })));
  tunnelWelt.add(new THREE.Mesh(new THREE.CylinderGeometry(RA, RA, LAENGE, 96, 1, true, Math.PI / 2, Math.PI).rotateX(-Math.PI / 2), toon('#F5E8D8')));
  { const c = document.createElement('canvas'); c.width = 256; c.height = 8; const g = c.getContext('2d');
    [[0, .2, '#F2A497'], [.2, .45, '#F8D3C4'], [.45, .88, '#D7675C'], [.88, 1, '#F5E8D8']].forEach(([a, b, f]) => { g.fillStyle = f; g.fillRect(a * 256, 0, (b - a) * 256, 8); });
    const band = new THREE.CanvasTexture(c); band.colorSpace = THREE.SRGBColorSpace;
    [-1, 1].forEach(sx => { const k = new THREE.Mesh(new THREE.PlaneGeometry(RA - RI, LAENGE), new THREE.MeshBasicMaterial({ map: band, side: THREE.DoubleSide }));
      k.rotation.x = -Math.PI / 2; if (sx < 0) k.rotation.z = Math.PI; k.position.set(sx * (RI + RA) / 2, 0, 0); tunnelWelt.add(k); });
    const rc = document.createElement('canvas'); rc.width = rc.height = 512; const rg = rc.getContext('2d'), sk = 256 / RA;
    [[RA, '#F5E8D8'], [1.85, '#D7675C'], [1.66, '#F8D3C4'], [1.55, '#F2A497']].forEach(([r, f]) => { rg.fillStyle = f; rg.beginPath(); rg.arc(256, 256, r * sk, 0, 6.28); rg.fill(); });
    const ringTex = new THREE.CanvasTexture(rc); ringTex.colorSpace = THREE.SRGBColorSpace;
    [-1, 1].forEach(sz => { const r = new THREE.Mesh(new THREE.RingGeometry(RI, RA, 96, 1, Math.PI, Math.PI), new THREE.MeshBasicMaterial({ map: ringTex, side: THREE.DoubleSide })); r.position.z = sz * LAENGE / 2; tunnelWelt.add(r); });
  }
  const falteMat = toon('#ffffff', { map: samtTextur(6, 1) });
  const falten = [];
  for (let zz = -LAENGE / 2 + 0.45; zz < LAENGE / 2 - 0.2; zz += 0.52) {
    const bogen = Math.PI * (0.55 + Math.random() * 0.35);
    const f = new THREE.Mesh(new THREE.TorusGeometry(RI - 0.05, 0.13 + Math.random() * 0.05, 14, 80, bogen), falteMat);
    f.rotation.z = Math.PI + (Math.PI - bogen) / 2 + (Math.random() - .5) * 0.5; f.position.z = zz; tunnelWelt.add(f); falten.push(f);
  }
  const zielFalteZ = falten[Math.floor(falten.length / 2)].position.z;

  // ════════════════════════════════════════════════════════════════════════════
  // Welt 2: ganz nah im Dünndarm (Gewebestück von der Seite)
  // ════════════════════════════════════════════════════════════════════════════
  const darmWelt = new THREE.Group(); darmWelt.visible = false; scene.add(darmWelt);
  const W = box.clientWidth / box.clientHeight < 1.1 ? 4.6 : 7.4, D = 1.8, T = 1.0;
  const GESUND = '#F2A497', ENTZ = '#D9534F';
  const vorneCanvas = document.createElement('canvas'); vorneCanvas.width = 1024; vorneCanvas.height = 256;
  const texVorne = new THREE.CanvasTexture(vorneCanvas); texVorne.colorSpace = THREE.SRGBColorSpace;
  const misch = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
  function maleVorne(ent, krypt) {
    const g = vorneCanvas.getContext('2d'), w = vorneCanvas.width, h = vorneCanvas.height;
    [[0, .34, misch(GESUND, ENTZ, ent * 0.75)], [.34, .55, '#F8D3C4'], [.55, .86, '#D7675C'], [.86, 1, '#F5E8D8']].forEach(([a, b, f]) => { g.fillStyle = f; g.fillRect(0, a * h, w, (b - a) * h); });
    const tiefe = h * lerp(0.17, 0.31, krypt), br = lerp(5, 7, krypt); g.fillStyle = misch('#D07C72', '#9A3434', ent * 0.6);
    for (let x = 0.12; x < W; x += 0.24) { const px = x / W * w; g.beginPath(); g.moveTo(px - br / 2, 0); g.lineTo(px - br / 2, tiefe - br / 2); g.arc(px, tiefe - br / 2, br / 2, Math.PI, 0, true); g.lineTo(px + br / 2, 0); g.fill(); }
    g.strokeStyle = 'rgba(27,67,50,.55)'; g.lineWidth = 6; g.strokeRect(0, 0, w, h);
    texVorne.needsUpdate = true;
  }
  const obenMat = toon(GESUND), seitenMat = toon('#EDBFAE');
  const block = new THREE.Mesh(new THREE.BoxGeometry(W, T, D), [seitenMat, seitenMat, obenMat, toon('#F5E8D8'), new THREE.MeshBasicMaterial({ map: texVorne }), seitenMat]);
  block.position.y = -T / 2; darmWelt.add(block);
  const schatten = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: '#12261C', transparent: true, opacity: 0.08, depthWrite: false }));
  schatten.rotation.x = -Math.PI / 2; schatten.scale.set(W * 0.62, D * 0.9, 1); schatten.position.y = -T - 0.02; darmWelt.add(schatten);
  const profil = [[0.140, 0], [0.098, 0.05], [0.082, 0.14], [0.078, 0.45], [0.075, 0.70], [0.067, 0.84], [0.052, 0.93], [0.032, 0.98], [0, 1]].map(([r, y]) => new THREE.Vector2(r, y));
  const zotten = [];
  for (let x = -W / 2 + 0.16; x < W / 2 - 0.1; x += 0.24) for (let z = -D / 2 + 0.17, r = 0; z < D / 2 - 0.1; z += 0.23, r++)
    zotten.push({ x: x + (r % 2 ? 0.06 : -0.03), z, hoehe: 1.0 + Math.random() * 0.3, phase: Math.random() * 6.28, ton: Math.random() });
  const zMesh = new THREE.InstancedMesh(new THREE.LatheGeometry(profil, 14), toon('#ffffff'), zotten.length); darmWelt.add(zMesh);
  const gluten = Array.from({ length: 30 }, () => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08, 0), goldMat); darmWelt.add(m);
    return { m, x: (Math.random() - .5) * (W - 0.4), z: (Math.random() - .5) * (D - 0.3), verz: Math.random() * 0.6, prog: 0, rot: Math.random() * 6, phase: Math.random(), gr: 0.8 + Math.random() * 0.6 }; });
  const immunMat = toon('#2D6A4F');
  const immun = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 1), immunMat); darmWelt.add(m);
    return { m, x: (Math.random() - .5) * (W - 0.4), z: -D / 2 + 0.25 + Math.random() * (D - 0.4), phase: Math.random() * 6, verz: i / 22, s: 0 }; });
  const naehrMat = toon('#6CC6DC', { emissive: '#1E7D93', emissiveIntensity: 0.3 });
  const naehr = Array.from({ length: 30 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 10), naehrMat); darmWelt.add(m);
    return { m, x: (Math.random() - .5) * (W - 0.4), z: (Math.random() - .5) * (D - 0.4), phase: Math.random(), zufall: Math.random(), richt: Math.random() < 0.5 ? -1 : 1 }; });

  // ════════════════════════════════════════════════════════════════════════════
  // Kamera, Weltwechsel, Animation
  // ════════════════════════════════════════════════════════════════════════════
  const KAMERA_KOERPER = [
    { ziel: v3(0.35, 5.9, 0), off: v3(0.9, 0.3, 10.5) },
    { ziel: v3(0.05, 4.6, 0), off: v3(0.9, 0.2, 11.5) },
    { ziel: magenPos.clone().add(v3(0.2, 0.2, 0)), off: v3(0.7, 0.3, 7.6) },
    { ziel: v3(0.1, -0.4, 0.2), off: v3(0.6, 0.3, 9.6) },
    { ziel: v3(0.15, 2.2, 0), off: v3(0.5, 0.4, 29) },
  ];
  let darmKam = { pos: v3(0, 2, 10), ziel: v3(0, 0.6, 0) };
  function abstandsFaktor() { return camera.aspect < 0.9 ? Math.min(1.5, 0.85 / camera.aspect) : 1; }
  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    const hf = THREE.MathUtils.degToRad(camera.fov / 2);
    const d = Math.max((W / 2 + 0.55) / (Math.tan(hf) * camera.aspect), 2.5 / Math.tan(hf));
    darmKam = { pos: v3(0, 0.95 + d * 0.22, d), ziel: v3(0, 0.55, 0) };
  }
  const beobachter = new ResizeObserver(resize); beobachter.observe(box);

  const kamPos = v3(0.9, 6.2, 11), kamZiel = v3(0.35, 5.9, 0);
  let welt = 'koerper', blende = 0, blendeRichtung = 0, halten = 0, springeKamera = false, zoom = null;
  const z = { fall: 0, abbau: 0, ent: 0, immun: 0, h: 1, loop: 0 };
  let letzteMalung = '';
  const dummy = new THREE.Object3D(), farbe = new THREE.Color(), cG = new THREE.Color(GESUND), cE = new THREE.Color(ENTZ), cH = new THREE.Color('#F7BCB0');
  const proj = new THREE.Vector3(), tmp = new THREE.Vector3();
  const uhr = new THREE.Clock();

  function bild() {
    const dt = Math.min(uhr.getDelta(), 0.05), zeit = uhr.elapsedTime;
    schrittZeit += dt;

    const zielWelt = schritt >= 4 && schritt <= 7 ? 'darm' : 'koerper';
    // Vorwärts in den Darm: echter Kameraflug von außen bis an die Zotten
    if (zielWelt === 'darm' && welt === 'koerper' && !zoom && schritt === 4) { zoom = { t: 0, pos: kamPos.clone(), ziel: kamZiel.clone() }; }
    if (zoom) {
      zoom.t += dt; const T = zoom.t;
      if (T < 1.3) welt = 'koerper'; else if (T < 2.9) welt = 'tunnel'; else welt = 'darm';
      const blitz = Math.max(smooth(1.05, 1.3, T) * (1 - smooth(1.3, 1.6, T)), smooth(2.65, 2.9, T) * (1 - smooth(2.9, 3.2, T)));
      $('blende').style.opacity = blitz.toFixed(3); $('blendeText').textContent = '';
      $('zoomtext').style.opacity = T < 4.0 ? 1 : 0;
      if (T >= 4.4) { zoom = null; schrittZeit = 0; gluten.forEach(g => g.prog = 0); }
    } else $('zoomtext').style.opacity = 0;
    if (!zoom && zielWelt !== welt && blendeRichtung === 0) { blendeRichtung = 1; halten = 0; $('blendeText').textContent = zielWelt === 'darm' ? 'Zurück in den Dünndarm …' : schritt === 8 ? 'Und so fühlt sich das an …' : 'Zurück in den Bauch …'; }
    if (zoom) { /* Blende steuert der Zoom selbst */ }
    else if (blendeRichtung === 1) { blende += dt * 2.6; if (blende >= 1) { blende = 1; welt = zielWelt; blendeRichtung = 2; springeKamera = true; } }
    else if (blendeRichtung === 2) { halten += dt; if (halten > 0.9) blendeRichtung = -1; }
    else if (blendeRichtung === -1) { blende -= dt * 2.0; if (blende <= 0) { blende = 0; blendeRichtung = 0; } }
    if (!zoom) $('blende').style.opacity = blende.toFixed(3);
    koerperWelt.visible = welt === 'koerper'; tunnelWelt.visible = welt === 'tunnel'; darmWelt.visible = welt === 'darm';
    if (welt !== 'koerper') folgenWelt.visible = false;

    let zielPos, zielBlick;
    if (zoom) {
      const T = zoom.t;
      if (T < 1.3) {                                   // 1) von außen an den Dünndarm heran
        const k = smooth(0, 1.3, T), ein = k * k;
        const duo = duennKurve.getPointAt(0.12), nah = duo.clone().add(v3(0.12, 0.08, 0.42));
        kamPos.copy(zoom.pos).lerp(nah, ein); kamZiel.copy(zoom.ziel).lerp(duo, Math.min(1, k * 1.4));
      } else if (T < 2.9) {                            // 2) in den aufgeschnittenen Darmschlauch, auf eine Falte zu
        const k = smooth(1.3, 2.9, T), af = abstandsFaktor();
        const start = { pos: v3(0.4, 3.4 * af, 9.0 * af), ziel: v3(0, -0.9, 0) }, mitte = { pos: v3(0.2, 0.9, 3.0), ziel: v3(0, -1.0, zielFalteZ - 1) };
        const ende = { pos: v3(0.05, -0.95, zielFalteZ + 0.36), ziel: v3(0, -1.4, zielFalteZ) };
        if (k < 0.5) { const q = smooth(0, 0.5, k); kamPos.copy(start.pos).lerp(mitte.pos, q); kamZiel.copy(start.ziel).lerp(mitte.ziel, q); }
        else { const q = smooth(0.5, 1, k); kamPos.copy(mitte.pos).lerp(ende.pos, q * q); kamZiel.copy(mitte.ziel).lerp(ende.ziel, q); }
      } else {                                         // 3) von oben hinab zu den Zotten, dann in die Seitenansicht
        const k = smooth(2.9, 4.4, T);
        kamPos.copy(v3(0.05, 2.2, 0.35)).lerp(darmKam.pos, k); kamZiel.copy(v3(0, 0.6, 0)).lerp(darmKam.ziel, k);
      }
      zielPos = kamPos.clone(); zielBlick = kamZiel.clone();
    } else if (welt === 'koerper' && schritt === 8) {
      const krank = modell === 'mit', hf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const breite = krank ? 19.5 : 10.5, hoehe = krank ? 10.5 : 21;
      const d = Math.max(breite / 2 / (hf * camera.aspect), hoehe / 2 / hf) * 1.08;
      zielBlick = krank ? v3(-0.2, 0.6, 0) : v3(-0.3, 1.6, 0); zielPos = zielBlick.clone().add(v3(0.4, 0.3, d));
    } else if (welt === 'koerper') { const k = KAMERA_KOERPER[Math.min(schritt, 3)]; zielBlick = k.ziel.clone(); zielPos = k.ziel.clone().add(k.off.clone().multiplyScalar(abstandsFaktor())); }
    else { zielPos = darmKam.pos.clone(); zielBlick = darmKam.ziel.clone(); }
    const kk = zoom || springeKamera ? 1 : 1 - Math.exp(-2.6 * dt); springeKamera = false;
    kamPos.lerp(zielPos, kk); kamZiel.lerp(zielBlick, kk);
    camera.position.copy(kamPos); camera.position.y += Math.sin(zeit * 0.8) * 0.02; camera.lookAt(kamZiel);

    if (welt === 'koerper') animiereKoerper(zeit); else if (welt === 'darm') animiereDarm(dt, zeit);
    zeigeHinweis();
    renderer.render(scene, camera);
    if (zoomMeldung !== !!zoom) { zoomMeldung = !!zoom; if (optionen.onZoom) optionen.onZoom(zoomMeldung); }
    rafId = requestAnimationFrame(bild);
  }

  const duennFarbe = new THREE.Color('#F4A79A'), duennEntz = new THREE.Color('#E0574A');
  function animiereKoerper(zeit) {
    const t = schrittZeit;
    const istFolgen = schritt === 8, krank = istFolgen && modell === 'mit';
    folgen.visible = istFolgen; burger.visible = !istFolgen; folgenWelt.visible = istFolgen; matte.visible = krank;
    let liegen = 0, huepf = 0;
    if (krank) liegen = smooth(0.2, 1.4, t);
    if (istFolgen && !krank) huepf = Math.abs(Math.sin(zeit * 3.4)) * smooth(0.2, 0.6, t);
    koerperWelt.rotation.z = liegen * Math.PI / 2 + (krank ? Math.sin(zeit * 1.6) * 0.012 * liegen : 0);
    koerperWelt.position.set(0, huepf * 1.4, 0);
    if (krank) setzeArme(lerp(0.12, 0.05, liegen), lerp(0.05, -0.68, liegen), lerp(ZK - 0.02, 1.25, liegen));
    else if (istFolgen) setzeArme(lerp(0.25, 2.7, huepf), 0, ZK - 0.02);
    else setzeArme(0.12, 0.05, ZK - 0.02);
    beine.forEach(b => { b.bein.rotation.z = b.sx * (istFolgen && !krank ? huepf * 0.38 : 0.02); });
    glut.visible = krank; blitze.forEach(b => b.visible = krank); zzz.visible = krank;
    batterieLeer.visible = krank; batterieVoll.visible = istFolgen && !krank;
    if (istFolgen) {
      const puls = 0.5 + 0.5 * Math.sin(zeit * 4);
      glut.material.opacity = 0.16 + 0.18 * puls; glut.scale.setScalar(1 + 0.05 * puls);
      blitze.forEach((b, i) => b.scale.setScalar(0.85 + 0.3 * (0.5 + 0.5 * Math.sin(zeit * 6 + i * 1.7))));
      const zu = (zeit * 0.35) % 1; zzz.position.set(1.85 + zu * 0.4, 7.7 + zu * 0.7, 0); zzz.material.opacity = Math.sin(zu * Math.PI);
      batterieVoll.position.set(-3.6, 8.9 + huepf * 1.4, 0);
      batterieLeer.position.set(-1.2, 4.3, 0);
    }
    // Gesicht: müde und mit Bauchweh – oder fit
    augenListe.forEach(a => a.scale.y = krank ? 0.4 : 1.25);
    glanzListe.forEach(g => g.visible = !krank);
    brauenListe.forEach(b => { b.rotation.z = krank ? b.userData.sx * 0.28 : b.userData.sx * -0.12; b.position.y = krank ? 7.2 : 7.27; });
    laecheln.visible = !krank; schmollen.visible = krank;
    laecheln.scale.set(istFolgen && !krank ? 1.35 : 1, istFolgen && !krank ? 1.35 : 1, 1);
    laecheln.position.y = istFolgen && !krank ? -2.25 : 0;
    duennMats[0].color.copy(duennFarbe).lerp(duennEntz, krank ? 0.8 : 0);
    if (istFolgen) { bolus.scale.setScalar(0.001); stuecke.forEach(s => s.m.scale.setScalar(0.001)); biss.scale.setScalar(0.001);
      durchsichtig(speiseMats, 1); durchsichtig([magenMat, magenK], 1); durchsichtig(duennMats, 1); mundOffen.scale.set(1, 0.001, 1); zunge.scale.setScalar(0.001); return; }
    const bissWeg = schritt === 0 ? 0 : schritt === 1 ? smooth(0.2, 1.3, t) : 1;
    biss.position.copy(burgerPos).lerp(mundPos, bissWeg); biss.position.y += Math.sin(bissWeg * Math.PI) * 0.4;
    biss.rotation.set(bissWeg * 0.6, 0, 0);
    biss.scale.setScalar(Math.max(0.001, 0.85 * lerp(1, 0.4, bissWeg) * (bissWeg >= 1 ? 0 : 1)));
    const auf = schritt === 1 ? smooth(0, 0.6, t) * (1 - smooth(1.15, 1.6, t)) : 0;
    mundOffen.scale.set(1, Math.max(0.001, auf * 0.75), 1); zunge.scale.setScalar(Math.max(0.001, auf));
    laecheln.visible = auf < 0.15;
    const boU = schritt === 1 ? smooth(1.3, 4.2, t) : schritt >= 2 ? 1 : 0;
    const boSicht = schritt === 1 ? (t > 1.3 ? 1 : 0) : schritt === 2 ? 1 - smooth(0.6, 1.4, t) : 0;
    speiseKurve.getPointAt(boU, tmp); bolus.position.copy(tmp);
    bolus.scale.set(boSicht, boSicht * (1 + 0.2 * Math.sin(zeit * 7) * (schritt === 1 ? 1 : 0)), boSicht);
    durchsichtig(speiseMats, schritt === 1 ? 0.35 : 1);
    durchsichtig([magenMat, magenK], schritt === 2 || schritt === 3 ? 0.35 : 1);
    durchsichtig(duennMats, schritt === 3 ? 0.42 : 1);
    const teilen = schritt === 2 ? smooth(0.6, 1.6, t) : schritt >= 3 ? 1 : 0;
    stuecke.forEach(s => {
      const w = zeit * 0.9 + s.phase;
      const imMagen = magenPos.clone().add(s.dir.clone().applyAxisAngle(v3(0, 1, 0), w * 0.6).multiplyScalar(s.r * teilen).multiply(v3(1.0, 0.7, 0.6)));
      let pos = imMagen, sc = teilen;
      if (!s.gl) sc *= schritt === 2 ? 1 - 0.3 * smooth(2.2, 3.4, t) : schritt >= 3 ? 0.7 : 1;
      const weiter = schritt >= 3 ? smooth(0.3 + s.verz, 2.6 + s.verz, t) : 0;
      if (weiter > 0) { duennKurve.getPointAt(s.zielU * weiter, tmp); const amDarm = tmp.clone().add(s.off); pos = weiter < 0.15 ? imMagen.lerp(amDarm, weiter / 0.15) : amDarm; }
      if (s.gl && ohneGluten) sc = 0;
      s.m.position.copy(pos); s.m.rotation.set(w, w * 0.7, 0); s.m.scale.setScalar(Math.max(0.001, sc));
    });
  }

  function animiereDarm(dt, zeit) {
    const ziel = DARM[modell][schritt] || DARM[modell][4];
    for (const k in z) { const tempo = k === 'h' ? 2.6 : 3.6; z[k] = lerp(z[k], ziel[k], 1 - Math.exp(-tempo * dt)); }
    zotten.forEach((v, i) => {
      dummy.position.set(v.x, 0, v.z);
      dummy.rotation.set(Math.sin(zeit * 1.2 + v.phase) * 0.04 * z.h, 0, Math.cos(zeit + v.phase) * 0.03 * z.h);
      const w = lerp(1, 1.35, 1 - z.h); dummy.scale.set(w, Math.max(0.04, z.h * v.hoehe), w);
      dummy.updateMatrix(); zMesh.setMatrixAt(i, dummy.matrix);
      farbe.copy(cG).lerp(cH, v.ton * 0.35).lerp(cE, z.ent * (0.75 + v.ton * 0.25)); zMesh.setColorAt(i, farbe);
    });
    zMesh.instanceMatrix.needsUpdate = true; zMesh.instanceColor.needsUpdate = true;
    obenMat.color.copy(cG).lerp(cE, z.ent * 0.8);
    const sig = z.ent.toFixed(2) + (1 - z.h).toFixed(2);
    if (sig !== letzteMalung) { maleVorne(z.ent, clamp((1 - z.h) * 1.1)); letzteMalung = sig; }
    const boden = 0.05 + z.h * 1.1;
    gluten.forEach(g => {
      let y, s = g.gr;
      if (z.loop > 0.5) { const u = (zeit * 0.18 + g.phase) % 1; y = lerp(boden + 2.2, boden, smooth(0, 0.45, u)); s *= smooth(0, 0.05, u) * (modell === 'mit' ? 1 - smooth(0.85, 1, u) : 1 - smooth(0.5, 0.7, u)); }
      else { g.prog = Math.min(1, g.prog + dt * 0.7); const f = smooth(g.verz * 0.5, 1, g.prog); y = lerp(boden + 2.4, boden, f); s *= (f > 0 ? 1 : 0) * (1 - z.abbau); }
      if (ohneGluten) s = 0;
      g.m.position.set(g.x, y, g.z); g.m.rotation.set(g.rot + zeit * 0.3, g.rot, 0); g.m.scale.setScalar(Math.max(0.001, s));
    });
    immun.forEach(c => {
      c.s = lerp(c.s, c.verz < z.immun - 0.02 ? 1 : 0, 1 - Math.exp(-4 * dt));
      c.m.position.set(c.x + Math.sin(zeit * 0.7 + c.phase) * 0.08, 0.12 + z.h * 0.25 + Math.sin(zeit * 1.6 + c.phase) * 0.03, c.z);
      c.m.rotation.y += dt * 0.5; c.m.scale.setScalar(Math.max(0.001, c.s * (1 + Math.sin(zeit * 3 + c.phase) * 0.06)));
    });
    const rate = clamp((z.h - 0.05) / 0.95) * 0.95;
    naehr.forEach(n => {
      const u = (zeit * 0.16 + n.phase) % 1, ok = 0.05 + z.h * 1.15;
      let x = n.x, y = lerp(ok + 2.0, ok + 0.08, smooth(0, 0.55, u)), s = smooth(0, 0.06, u);
      if (n.zufall < rate) { const k = smooth(0.55, 0.75, u); y = lerp(y, 0.2 * z.h, k); s *= 1 - k; }
      else { const k = smooth(0.55, 1, u); x += n.richt * k * 1.1; y += k * 0.25; s *= 1 - smooth(0.85, 1, u); }
      n.m.position.set(x, y, n.z); n.m.scale.setScalar(Math.max(0.001, s));
    });
  }

  function zeigeZweiten(anker, s, B, H) {
    const hw = $('hinweis2'), li = $('linie2'), pk = $('punkt2');
    if (!anker || blende > 0.05 || zoom) { hw.style.opacity = 0; li.style.opacity = 0; pk.style.opacity = 0; return; }
    proj.copy(anker).project(camera);
    const ax = (proj.x + 1) / 2 * B, ay = (1 - proj.y) / 2 * H, farbeH = '#E76F51';
    const lx = clamp(ax + Math.min(70, B * 0.14), hw.offsetWidth / 2 + 12, B - hw.offsetWidth / 2 - 12), ly = clamp(ay - Math.min(80, H * 0.16), 52, H - 30);
    hw.style.left = lx + 'px'; hw.style.top = ly + 'px'; $('hinweisPunkt2').style.background = farbeH; hw.style.opacity = 1;
    const vx = ax - lx, vy = ay - ly, len = Math.hypot(vx, vy) || 1, st = Math.min(len * 0.45, 22);
    li.setAttribute('x1', lx + vx / len * st); li.setAttribute('y1', ly + vy / len * st); li.setAttribute('x2', ax - vx / len * 6); li.setAttribute('y2', ay - vy / len * 6);
    li.style.stroke = farbeH; li.style.opacity = 1;
    pk.setAttribute('cx', ax); pk.setAttribute('cy', ay); pk.style.fill = '#fff'; pk.style.stroke = farbeH; pk.style.strokeWidth = 2.5; pk.style.opacity = 1;
  }
  function zeigeHinweis() {
    const B = box.clientWidth, H = box.clientHeight, s = hinweisDaten;
    let anker, seite = 1;
    if (welt === 'tunnel') { $('hinweis').style.opacity = 0; $('linie').style.opacity = 0; $('punkt').style.opacity = 0; zeigeZweiten(null); return; }
    if (welt === 'koerper') {
      if (schritt === 0) { anker = mundPos.clone(); seite = -1; }
      else if (schritt === 1) { anker = bolus.scale.x > 0.5 ? bolus.position.clone() : speiseKurve.getPointAt(0.35); seite = -1; }
      else if (schritt === 2) { anker = magenPos.clone().add(v3(-0.6, 0.4, 0.5)); seite = -1; }
      else if (schritt === 3) { anker = duennKurve.getPointAt(0.55).clone(); seite = -1; }
      else anker = v3(0, 0, 0);
    } else {
      if (schritt === 4 || (schritt === 6 && modell === 'ohne')) anker = v3(-W * 0.22, 1.15, D / 2 - 0.15);
      else if (schritt === 5 && modell === 'mit') { const c = immun.filter(c => c.s > 0.5).sort((a, b) => b.z - a.z)[0]; anker = c ? c.m.position.clone() : v3(W * 0.2, 0.3, D / 2); }
      else if (schritt === 5 && ohneGluten) anker = v3(W * 0.15, 1.2, D / 2 - 0.15);
      else if (schritt === 5) { const g = gluten.slice().sort((a, b) => b.z - a.z)[0]; anker = g.m.position.clone(); }
      else if (schritt === 6) anker = v3(W * 0.15, 0.05 + z.h * 1.1, D / 2 - 0.15);
      else anker = v3(W * 0.2, modell === 'mit' ? 0.7 : 1.5, 0.3);
      seite = anker.x < 0 ? -1 : 1;
    }
    let anker2 = null;
    if (welt === 'koerper' && schritt === 8) {
      if (modell === 'mit') { anker = koerperWelt.localToWorld(v3(-0.8, -0.6, 0.95)); seite = 1; anker2 = koerperWelt.localToWorld(v3(0.6, 7.3, 0)); }
      else { anker = batterieVoll.position.clone().add(v3(0.5, -0.3, 0)); seite = 1; }
    }
    zeigeZweiten(anker2, s, B, H);
    proj.copy(anker).project(camera);
    const ax = (proj.x + 1) / 2 * B, ay = (1 - proj.y) / 2 * H;
    const hw = $('hinweis'), farbeH = s.warn ? '#E76F51' : '#2D6A4F';
    const lx = clamp(ax + seite * Math.min(120, B * 0.24), hw.offsetWidth / 2 + 12, B - hw.offsetWidth / 2 - 12), ly = clamp(ay - Math.min(90, H * 0.2), 52, H - 30);
    hw.style.left = lx + 'px'; hw.style.top = ly + 'px'; $('hinweisPunkt').style.background = farbeH;
    const sicht = blende > 0.05 || zoom ? 0 : 1; hw.style.opacity = sicht;
    const li = $('linie'), pk = $('punkt'), vx = ax - lx, vy = ay - ly, len = Math.hypot(vx, vy) || 1, st = Math.min(len * 0.45, 22);
    li.setAttribute('x1', lx + vx / len * st); li.setAttribute('y1', ly + vy / len * st);
    li.setAttribute('x2', ax - vx / len * 6); li.setAttribute('y2', ay - vy / len * 6);
    li.style.stroke = farbeH; li.style.opacity = sicht;
    pk.setAttribute('cx', ax); pk.setAttribute('cy', ay); pk.style.fill = '#fff'; pk.style.stroke = farbeH; pk.style.strokeWidth = 2.5; pk.style.opacity = sicht;
  }

  texteHinweis();
  resize(); bild();

  function texteHinweis() {
    elemente.hinweisText.textContent = hinweisDaten.h || '';
    elemente.hinweisText2.textContent = hinweisDaten.h2 || '';
  }

  return {
    setZustand({ schritt: neuSchritt, szenario, hinweis }) {
      if (szenario) {
        const neuModell = szenario === 'zoeliakie-weizen' ? 'mit' : 'ohne';
        const neuOhneGluten = szenario === 'zoeliakie-glutenfrei';
        if (neuModell !== modell || neuOhneGluten !== ohneGluten) { modell = neuModell; ohneGluten = neuOhneGluten; if (schritt >= 4) schrittZeit = 0; }
        gfFahne.visible = ohneGluten;
      }
      if (typeof neuSchritt === 'number' && neuSchritt !== schritt) { schritt = neuSchritt; schrittZeit = 0; }
      if (hinweis) { hinweisDaten = hinweis; texteHinweis(); }
    },
    zoomAktiv: () => !!zoom,
    destroy() {
      cancelAnimationFrame(rafId);
      beobachter.disconnect();
      renderer.dispose();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach(x => { if (x.map) x.map.dispose(); x.dispose(); }); });
      container.querySelectorAll('[data-szene]').forEach(el => el.remove());
    },
  };
}

// Overlay-Elemente (Pfeile, Hinweise, Blende) im Container anlegen
function baueOverlay(container) {
  const neu = (tag, klasse, eltern = container) => { const el = document.createElement(tag); if (klasse) el.className = klasse; el.dataset.szene = ''; eltern.appendChild(el); return el; };
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('class', 'br-pfeile'); svg.dataset.szene = ''; svg.setAttribute('aria-hidden', 'true'); container.appendChild(svg);
  const e = {};
  ['linie', 'linie2'].forEach(id => { e[id] = document.createElementNS(svgNS, 'line'); svg.appendChild(e[id]); });
  ['punkt', 'punkt2'].forEach(id => { e[id] = document.createElementNS(svgNS, 'circle'); e[id].setAttribute('r', '4.5'); svg.appendChild(e[id]); });
  e.hinweis = neu('div', 'br-hinweis'); e.hinweis.setAttribute('aria-hidden', 'true');
  e.hinweisPunkt = neu('i', '', e.hinweis); e.hinweisText = neu('span', '', e.hinweis);
  e.hinweis2 = neu('div', 'br-hinweis'); e.hinweis2.setAttribute('aria-hidden', 'true');
  e.hinweisPunkt2 = neu('i', '', e.hinweis2); e.hinweisText2 = neu('span', '', e.hinweis2);
  e.blende = neu('div', 'br-blende'); e.blendeText = neu('span', '', e.blende);
  e.zoomtext = neu('div', 'br-zoomtext'); e.zoomtext.textContent = 'Wir zoomen in den Dünndarm …';
  return e;
}
