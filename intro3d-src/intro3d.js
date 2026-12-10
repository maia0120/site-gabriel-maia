/* =====================================================================
   Abertura 3D da página inicial (seção #abertura do index.html).
   Fonte do arquivo /intro3d.js, que é gerado com:
     cd intro3d-src && npm install && npm run build
   O G, o M e o A são os contornos reais da logo (glyphs.js), extrudados
   em sólidos 3D. O M tem um "prolongamento" que cresce para trás e vira
   o túnel: a câmera entra pela face do M e percorre o interior da letra.
   Tudo é controlado pela rolagem (p = 0 no topo, 1 no fim da seção).
   ===================================================================== */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, Shape, Vector2, Vector3,
  ExtrudeGeometry, PlaneGeometry, MeshStandardMaterial, MeshBasicMaterial,
  HemisphereLight, DirectionalLight, PointLight, DoubleSide, CanvasTexture,
  RepeatWrapping, ACESFilmicToneMapping, PCFShadowMap, SRGBColorSpace,
} from "three";
import { LOGO_GLYPHS } from "./glyphs.js";

const root = document.documentElement;
const section = document.getElementById("abertura");
const stage = section && section.querySelector(".intro3d-stage");
const canvas = section && section.querySelector(".intro3d-canvas");
const titleEl = section && section.querySelector(".intro3d-title");
const hintEl = section && section.querySelector(".intro3d-hint");
const veilEl = section && section.querySelector(".intro3d-veil");

/* Se algo falhar, a abertura some e o site continua exatamente como antes. */
function desligar() {
  const antes = section ? section.offsetHeight : 0;
  const passou = section && section.getBoundingClientRect().bottom <= 0;
  root.classList.remove("has-intro3d");
  root.classList.add("intro-done");
  if (passou) window.scrollBy(0, -(antes - section.offsetHeight));
}

try {
  if (section && root.classList.contains("has-intro3d")) iniciar();
} catch (e) {
  console.warn("Abertura 3D desligada:", e);
  desligar();
}

function iniciar() {
  const mobile = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Renderizador ---------- */
  const renderer = new WebGLRenderer({ canvas, antialias: !mobile, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const INK = new Color("#121316");
  const scene = new Scene();
  scene.background = INK.clone();
  scene.fog = new Fog(INK.clone(), 400, 1600);

  const camera = new PerspectiveCamera(38, 1, 0.5, 6000);

  /* ---------- Letras GMA em 3D ---------- */
  // Centro da logo original (G, M e A juntos) para a composição girar em torno do meio.
  const CX = 408.7, CY = 74.25, DEPTH = 34, BEVEL = 3;
  const shapesOf = (d, ox) => {
    const t = d.trim().split(/\s+/), shapes = [];
    let s = null, i = 0;
    const P = () => { const x = +t[i++] + ox - CX, y = -t[i++] - CY; return [x, y]; };
    while (i < t.length) {
      const c = t[i++];
      if (c === "M") { const [x, y] = P(); s = new Shape(); s.moveTo(x, y); s.n = 0; shapes.push(s); }
      else if (c === "L") { const [x, y] = P(); s.lineTo(x, y); s.n++; }
      else if (c === "C") { const a = P(), b = P(), e = P(); s.bezierCurveTo(a[0], a[1], b[0], b[1], e[0], e[1]); s.n++; }
      else if (c === "Z") { /* fecha */ }
    }
    return shapes.filter(sh => sh.n > 1);
  };

  // No arquivo da fonte, o travessão do A é um retângulo sobreposto às pernas; em 3D isso
  // aparece como faces duplicadas. Aqui o A vira um único contorno (pernas + travessão) com o furo.
  const shapeA = ox => {
    const pt = (x, y) => new Vector2(x + ox - CX, y - CY);
    const outer = [[0.89,0],[39.82,0],[47.24,26.32],[100.63,26.32],[108,0],[147.37,0],[97.87,148.5],[50.62,148.5]];
    const hole = [[54.46,51.97],[73.35,119.02],[74.69,119.02],[93.45,51.97]];
    const sh = new Shape(outer.map(q => pt(q[0], q[1])));
    sh.holes.push(new Shape(hole.map(q => pt(q[0], q[1]))));
    return [sh];
  };

  const capMat = new MeshStandardMaterial({ color: "#FFC83D", roughness: 0.34, metalness: 0.12 });
  const sideMat = new MeshStandardMaterial({ color: "#7a5a14", roughness: 0.42, metalness: 0.55, side: DoubleSide });

  const logo = new Group();
  scene.add(logo);
  const letters = {};
  let mShapes = null;
  for (const g of LOGO_GLYPHS) {
    const shapes = g.id === "A" ? shapeA(g.x) : shapesOf(g.d, g.x);
    const geo = new ExtrudeGeometry(shapes, {
      depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: 2.2,
      bevelSegments: mobile ? 2 : 4, curveSegments: mobile ? 8 : 14,
    });
    geo.translate(0, 0, -DEPTH); // face da frente em z = 0
    const mesh = new Mesh(geo, [capMat, sideMat]);
    mesh.castShadow = true; mesh.receiveShadow = true;
    logo.add(mesh);
    letters[g.id] = mesh;
    if (g.id === "M") mShapes = shapes;
  }

  /* ---------- Túnel: o interior do M prolongado para trás ---------- */
  const TUNNEL = mobile ? 1300 : 1700;
  // Faixas de luz pintadas nas paredes (dão a sensação de velocidade).
  const stripe = document.createElement("canvas");
  stripe.width = 4; stripe.height = 128;
  const sc = stripe.getContext("2d");
  sc.fillStyle = "#000"; sc.fillRect(0, 0, 4, 128);
  const grad = sc.createLinearGradient(0, 52, 0, 76);
  grad.addColorStop(0, "rgba(255,200,61,0)"); grad.addColorStop(0.5, "rgba(255,214,110,1)"); grad.addColorStop(1, "rgba(255,200,61,0)");
  sc.fillStyle = grad; sc.fillRect(0, 52, 4, 24);
  const stripeTex = new CanvasTexture(stripe);
  stripeTex.wrapS = stripeTex.wrapT = RepeatWrapping;
  stripeTex.repeat.set(0.001, Math.round(TUNNEL / 70));
  stripeTex.colorSpace = SRGBColorSpace;

  const wallMat = new MeshStandardMaterial({
    color: "#3a2c0c", roughness: 0.5, metalness: 0.45, side: DoubleSide,
    emissive: "#FFC83D", emissiveMap: stripeTex, emissiveIntensity: 1.4,
  });
  const hiddenCap = new MeshBasicMaterial({ visible: false });
  const tunnelGeo = new ExtrudeGeometry(mShapes, { depth: 1, bevelEnabled: false, curveSegments: mobile ? 8 : 14 });
  tunnelGeo.translate(0, 0, -1);
  const tunnel = new Mesh(tunnelGeo, [hiddenCap, wallMat]);
  tunnel.position.z = -DEPTH;
  tunnel.scale.z = 0.0001;
  tunnel.visible = false;
  logo.add(tunnel);

  // Luz no fim do túnel: vista de dentro, as paredes recortam a luz no formato do M.
  const exitLight = new Mesh(new PlaneGeometry(9000, 9000), new MeshBasicMaterial({ color: "#F4F1EA", fog: false }));
  exitLight.position.z = -DEPTH - TUNNEL - 140;
  exitLight.visible = false;
  logo.add(exitLight);

  // Ponto de entrada: o "pé" central do M, logo abaixo do vértice do V.
  const ENTRY = new Vector3(312.52 + 92.3 - CX, -(-18) - CY, 0);

  /* ---------- Chão e luzes ---------- */
  const ground = new Mesh(new PlaneGeometry(4000, 4000), new MeshStandardMaterial({ color: "#16171a", roughness: 0.95, metalness: 0 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -CY - BEVEL;
  ground.receiveShadow = true;
  scene.add(ground);

  scene.add(new HemisphereLight("#fff3d6", "#121316", 0.9));
  const key = new DirectionalLight("#ffffff", 2.6);
  key.position.set(-320, 520, 520);
  key.castShadow = true;
  key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -420, right: 420, top: 300, bottom: -300, near: 100, far: 1800 });
  key.shadow.bias = -0.0004;
  key.shadow.radius = 4;
  scene.add(key);
  const rim = new DirectionalLight("#FFC83D", 1.6);
  rim.position.set(380, 160, -420);
  scene.add(rim);
  const headLamp = new PointLight("#ffe6a6", 0, 520, 1.15); // acende dentro do túnel
  scene.add(headLamp);

  /* ---------- Medidas ---------- */
  let W = 1, H = 1, FIT = 600;
  const BASE_FOV = 38;
  function medir() {
    W = stage.clientWidth || innerWidth; H = stage.clientHeight || innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const v = Math.tan((BASE_FOV * Math.PI) / 360), h = v * camera.aspect;
    // distância para a logo (com respiro e espaço para o nome embaixo) caber na tela
    FIT = Math.max(300 / h, 205 / v);
    camera.updateProjectionMatrix();
  }
  medir();
  addEventListener("resize", () => { medir(); pedirQuadro(); });

  /* ---------- Rolagem ---------- */
  let alvo = 0, p = 0;
  function lerRolagem() {
    const r = section.getBoundingClientRect();
    const total = r.height - innerHeight;
    alvo = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
    root.classList.toggle("intro-done", alvo > 0.97);
  }
  lerRolagem();
  p = alvo;
  addEventListener("scroll", () => { lerRolagem(); pedirQuadro(); }, { passive: true });

  let mx = 0, my = 0, smx = 0, smy = 0;
  if (mouse) addEventListener("pointermove", e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; pedirQuadro(); }, { passive: true });

  /* ---------- Coreografia ---------- */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const seg = (x, a, b) => clamp((x - a) / (b - a));
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeIn = t => t * t * t;
  const mix = (a, b, t) => a + (b - a) * t;
  const look = new Vector3(), pos = new Vector3(), tmp = new Vector3();
  const tunnelEndZ = -DEPTH - TUNNEL;

  function compor(t) {
    const sA = ease(seg(p, 0.06, 0.34)); // etapa 2: centralizar
    const sC = seg(p, 0.44, 0.66);       // etapa 3: aproximação até a face do M
    const sD = seg(p, 0.66, 0.93);       // dentro do túnel
    const sE = seg(p, 0.9, 1);           // saída

    // Etapa 1 → 2: a logo sai de uma posição deslocada e girada e vem para o centro.
    const vh = 2 * FIT * Math.tan((BASE_FOV * Math.PI) / 360), vw = vh * camera.aspect;
    const idle = 1 - sA;
    logo.position.set(mix(Math.min(vw * 0.14, 120), 0, sA), mix(vh * 0.06, 0, sA), mix(-60, 0, sA));
    logo.rotation.set(
      mix(0.16, 0, sA) + Math.sin(t * 0.6) * 0.03 * idle,
      mix(-0.62, 0, sA) + Math.sin(t * 0.45) * 0.06 * idle,
      mix(0.04, 0, sA)
    );

    // G e A se afastam um pouco enquanto a câmera mira o M.
    const abre = ease(sC);
    letters.G.position.x = -70 * abre;
    letters.A.position.x = 70 * abre;

    // O prolongamento do M cresce para trás (escondido atrás da própria letra).
    const cresce = ease(seg(p, 0.42, 0.6));
    tunnel.visible = cresce > 0.001;
    tunnel.scale.z = Math.max(0.0001, TUNNEL * cresce);
    exitLight.visible = sD > 0.02;       // só de dentro do túnel (as paredes recortam a luz)
    ground.visible = sD < 0.5;

    // Câmera
    const offX = smx * 70 * (1 - sC), offY = -smy * 40 * (1 - sC);
    const startPos = tmp.set(-0.1 * FIT + offX, 0.32 * FIT + offY, 1.12 * FIT);
    pos.set(mix(startPos.x, offX, sA), mix(startPos.y, 0.05 * FIT + offY, sA), mix(startPos.z, FIT, sA));
    look.set(0, mix(-30, -38, sA), 0);

    if (sC > 0) {
      const k = easeIn(sC);
      pos.set(mix(pos.x, ENTRY.x, k), mix(pos.y, ENTRY.y, k), mix(pos.z, BEVEL + 1, k));
      look.set(mix(look.x, ENTRY.x, ease(sC)), mix(look.y, ENTRY.y, ease(sC)), mix(look.z, -400, ease(sC)));
    }
    let roll = 0;
    if (sD > 0) {
      const k = ease(sD);
      const z = mix(BEVEL + 1, tunnelEndZ - 90, k);
      const sway = Math.sin(sD * Math.PI * 3) * 5 * (1 - sE);
      pos.set(ENTRY.x + sway, ENTRY.y + Math.sin(sD * Math.PI * 2) * 3, z);
      look.set(ENTRY.x - sway * 0.5, ENTRY.y + 2, z - 300);
      roll = Math.sin(sD * Math.PI) * 0.22;
    }
    camera.position.copy(pos);
    camera.up.set(Math.sin(roll), Math.cos(roll), 0);
    camera.lookAt(look);
    camera.updateMatrixWorld();
    logo.updateMatrixWorld();

    const fov = mix(BASE_FOV, mobile ? 78 : 68, ease(seg(p, 0.55, 0.72)));
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }

    // Névoa e luz: fora do túnel a cena é aberta; dentro, a luz acompanha a câmera.
    const dentro = seg(p, 0.6, 0.68);
    scene.fog.near = mix(FIT * 0.9, 30, dentro);
    scene.fog.far = mix(FIT * 3.2, 760, dentro) + 900 * sE;
    headLamp.position.copy(pos);
    headLamp.intensity = 2600 * dentro;
    wallMat.emissiveIntensity = 1.4 + Math.sin(t * 3) * 0.15;

    // Textos sobre a cena
    if (titleEl) {
      const show = seg(p, 0.18, 0.3) * (1 - seg(p, 0.42, 0.5));
      // posiciona o nome logo abaixo da logo, acompanhando a projeção 3D
      tmp.set(0, -CY - 30, 0).applyMatrix4(logo.matrixWorld).project(camera);
      const y = (-tmp.y * 0.5 + 0.5) * H;
      titleEl.style.opacity = show.toFixed(3);
      titleEl.style.transform = `translate(-50%, ${(y + (1 - show) * 18).toFixed(1)}px)`;
    }
    if (hintEl) hintEl.style.opacity = (1 - seg(p, 0.01, 0.07)).toFixed(3);
    if (veilEl) veilEl.style.opacity = seg(p, 0.95, 1).toFixed(3);
  }

  /* ---------- Laço de desenho (só quando a abertura está na tela) ---------- */
  let visivel = true, rodando = false, ultimo = performance.now();
  new IntersectionObserver(es => { visivel = es[0].isIntersecting; if (visivel) pedirQuadro(); }).observe(section);
  function pedirQuadro() { if (!rodando && visivel) { rodando = true; ultimo = performance.now(); requestAnimationFrame(quadro); } }
  function quadro(now) {
    const dt = Math.min(0.1, (now - ultimo) / 1000); ultimo = now;
    const k = 1 - Math.exp(-dt * (mobile ? 7 : 5.5));
    p = Math.abs(alvo - p) > 0.35 ? alvo : p + (alvo - p) * k; // saltos (links) não arrastam a animação
    smx += (mx - smx) * k; smy += (my - smy) * k;
    logo.updateMatrixWorld();
    compor(now / 1000);
    renderer.render(scene, camera);
    // continua animando enquanto visível (movimento leve da logo) ou enquanto o scroll ainda se acomoda
    if (visivel && (p < 0.97 || Math.abs(alvo - p) > 0.0005)) requestAnimationFrame(quadro);
    else rodando = false;
  }

  // Link direto para uma seção (ex.: /#contato): a rolagem suave do navegador pode parar
  // alguns pixels fora quando imagens terminam de carregar no caminho; aqui ela é corrigida.
  if (location.hash.length > 1) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    let vezes = 0, timer = 0;
    const corrigir = () => {
      if (!el || el === section || vezes++ > 6) return;
      const d = el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
      if (Math.abs(d) > 3) window.scrollTo({ top: scrollY + d, behavior: "instant" });
    };
    const agendar = () => { clearTimeout(timer); timer = setTimeout(corrigir, 250); };
    // corrige depois que a rolagem para e quando terminam de carregar imagens no caminho
    addEventListener("load", () => { agendar(); addEventListener("scroll", agendar, { passive: true }); setTimeout(() => removeEventListener("scroll", agendar), 4000); }, { once: true });
    addEventListener("pointerdown", () => { vezes = 99; }, { once: true });
    addEventListener("wheel", () => { vezes = 99; }, { once: true, passive: true });
    addEventListener("touchstart", () => { vezes = 99; }, { once: true, passive: true });
  }

  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); desligar(); });
  pedirQuadro();
  requestAnimationFrame(() => section.classList.add("is-ready"));
}
