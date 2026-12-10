/* =====================================================================
   Abertura 3D da página inicial (seção #abertura do index.html).
   Fonte do arquivo /intro3d.js, gerado com:
     cd intro3d-src && npm install && npm run build

   A logo é a mesma do cabeçalho: placa amarela com cantos arredondados,
   GMA e "SOLUÇÕES DIGITAIS" em relevo escuro (contornos reais de
   img/gma-logo.svg, em glyphs.js). Ela flutua no espaço, sem chão.
   O M se prolonga para trás e vira o túnel. No fim do túnel o desenho
   fica transparente no formato do M: por ali já se vê a seção Início,
   que fica parada embaixo da abertura até a câmera sair.
   Tudo é controlado pela rolagem (p = 0 no topo da seção, 1 no fim).
   ===================================================================== */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, Shape, ShapePath, Vector2, Vector3,
  ExtrudeGeometry, PlaneGeometry, MeshStandardMaterial, MeshBasicMaterial,
  HemisphereLight, DirectionalLight, PointLight, DoubleSide, CanvasTexture, NoBlending,
  RepeatWrapping, NeutralToneMapping, PCFShadowMap, SRGBColorSpace,
} from "three";
import { GLYPHS, LOGO_USES } from "./glyphs.js";

const root = document.documentElement;
const main = document.getElementById("conteudo");
const section = document.getElementById("abertura");
const stage = section && section.querySelector(".intro3d-stage");
const canvas = section && section.querySelector(".intro3d-canvas");
const hintEl = section && section.querySelector(".intro3d-hint");

/* Se algo falhar, a abertura some e o site continua exatamente como antes. */
function desligar() {
  const passou = section && section.getBoundingClientRect().bottom <= innerHeight;
  const antes = section ? section.offsetHeight : 0;
  root.classList.remove("has-intro3d", "intro-pin");
  root.classList.add("intro-reveal", "intro-done");
  for (const el of [document.getElementById("inicio"), document.getElementById("inicio")?.nextElementSibling]) if (el) el.style.transform = "";
  if (passou) window.scrollBy(0, -(antes - innerHeight));
}

try {
  if (section && main && root.classList.contains("has-intro3d")) iniciar();
} catch (e) {
  console.warn("Abertura 3D desligada:", e);
  desligar();
}

function iniciar() {
  const mobile = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Renderizador ---------- */
  const renderer = new WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5)); // mais leve = mais fluido
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping; // preserva o amarelo da marca
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const INK = new Color("#121316");
  renderer.setClearColor(INK, 1);

  const scene = new Scene();
  scene.fog = new Fog(INK.clone(), 400, 1600);
  const camera = new PerspectiveCamera(36, 1, 0.5, 8000);

  /* ---------- Contornos da logo ---------- */
  // Centro da logo no arquivo SVG (viewBox 169 300 475 247).
  const CX = 406.5, CY = 423.5;
  function glyphShapes(d, ox, oy) {
    const t = d.trim().split(/\s+/), sp = new ShapePath();
    let i = 0;
    const P = () => { const x = +t[i++] + ox - CX, y = -(+t[i++] + oy - CY); return [x, y]; };
    while (i < t.length) {
      const c = t[i++];
      if (c === "M") { const [x, y] = P(); sp.moveTo(x, y); }
      else if (c === "L") { const [x, y] = P(); sp.lineTo(x, y); }
      else if (c === "C") { const a = P(), b = P(), e = P(); sp.bezierCurveTo(a[0], a[1], b[0], b[1], e[0], e[1]); }
    }
    sp.subPaths = sp.subPaths.filter(s => s.curves.length > 1); // tira o "M x y" solto depois do Z
    return sp.toShapes(); // furos (O, D, A…) detectados pelo próprio three
  }
  // No SVG o travessão do A grande é um retângulo sobreposto às pernas; em 3D isso gera
  // faces duplicadas. Aqui ele vira um contorno único (pernas + travessão) com o furo.
  function shapeBigA(ox, oy) {
    const pt = q => new Vector2(q[0] + ox - CX, -(-q[1] + oy - CY));
    const sh = new Shape([[0.89,0],[39.82,0],[47.24,26.32],[100.63,26.32],[108,0],[147.37,0],[97.87,148.5],[50.62,148.5]].map(pt));
    sh.holes.push(new Shape([[54.46,51.97],[73.35,119.02],[74.69,119.02],[93.45,51.97]].map(pt)));
    return [sh];
  }

  /* ---------- Placa amarela com cantos arredondados (proporção do selo do cabeçalho) ---------- */
  const PW = 652, PH = 406, PR = 80, PD = 44;
  const plateShape = new Shape();
  {
    const x = -PW / 2, y = -PH / 2, w = PW, h = PH, r = PR;
    plateShape.moveTo(x + r, y); plateShape.lineTo(x + w - r, y); plateShape.quadraticCurveTo(x + w, y, x + w, y + r);
    plateShape.lineTo(x + w, y + h - r); plateShape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    plateShape.lineTo(x + r, y + h); plateShape.quadraticCurveTo(x, y + h, x, y + h - r);
    plateShape.lineTo(x, y + r); plateShape.quadraticCurveTo(x, y, x + r, y);
  }
  const plateGeo = new ExtrudeGeometry(plateShape, { depth: PD, bevelEnabled: true, bevelThickness: 6, bevelSize: 6, bevelSegments: mobile ? 3 : 6, curveSegments: mobile ? 10 : 20 });
  plateGeo.translate(0, 0, -PD); // face da frente em z = 6 (chanfro)
  const yellow = new MeshStandardMaterial({ color: "#FFC83D", roughness: 0.42, metalness: 0.05 });
  const yellowSide = new MeshStandardMaterial({ color: "#e9ad1f", roughness: 0.5, metalness: 0.1 });
  const plate = new Mesh(plateGeo, [yellow, yellowSide]);
  plate.receiveShadow = true; plate.castShadow = true;

  /* ---------- Letras em relevo escuro ---------- */
  const inkCap = new MeshStandardMaterial({ color: "#1A1405", roughness: 0.5, metalness: 0.2 });
  const inkSide = new MeshStandardMaterial({ color: "#2a200a", roughness: 0.45, metalness: 0.35, side: DoubleSide });
  const FACE = 6;   // frente da placa (z)
  const BIG = 18;   // altura do relevo de GMA
  const SMALL = 6;  // altura do relevo de "SOLUÇÕES DIGITAIS"

  const logo = new Group(); // tudo o que flutua
  scene.add(logo);
  logo.add(plate);
  const big = {}, smallText = new Group();
  let mShapes = null;
  logo.add(smallText);
  for (const u of LOGO_USES) {
    if (!GLYPHS[u.g]) continue; // espaço entre as palavras
    const isBig = u.g.startsWith("glyph-0");
    const shapes = u.g === "glyph-0-2" ? shapeBigA(u.x, u.y) : glyphShapes(GLYPHS[u.g], u.x, u.y);
    const geo = new ExtrudeGeometry(shapes, isBig
      ? { depth: BIG - 4, bevelEnabled: true, bevelThickness: 2, bevelSize: 1.4, bevelSegments: mobile ? 2 : 3, curveSegments: mobile ? 8 : 14 }
      : { depth: SMALL, bevelEnabled: false, curveSegments: mobile ? 4 : 7 });
    if (isBig) geo.translate(0, 0, 2);
    const mesh = new Mesh(geo, [inkCap, inkSide]);
    mesh.castShadow = true; mesh.receiveShadow = true;
    if (isBig) {
      mesh.position.z = FACE - 1;
      logo.add(mesh);
      big[u.g === "glyph-0-0" ? "G" : u.g === "glyph-0-1" ? "M" : "A"] = mesh;
      if (u.g === "glyph-0-1") mShapes = shapes;
    } else { mesh.position.z = FACE - 0.5; smallText.add(mesh); }
  }

  /* ---------- Túnel: o interior do M prolongado para trás ---------- */
  const TUNNEL = mobile ? 1250 : 1600;
  const stripe = document.createElement("canvas");
  stripe.width = 4; stripe.height = 128;
  const sc = stripe.getContext("2d");
  sc.fillStyle = "#000"; sc.fillRect(0, 0, 4, 128);
  const grad = sc.createLinearGradient(0, 50, 0, 78);
  grad.addColorStop(0, "rgba(255,200,61,0)"); grad.addColorStop(0.5, "rgba(255,214,110,1)"); grad.addColorStop(1, "rgba(255,200,61,0)");
  sc.fillStyle = grad; sc.fillRect(0, 50, 4, 28);
  const stripeTex = new CanvasTexture(stripe);
  stripeTex.wrapS = stripeTex.wrapT = RepeatWrapping;
  stripeTex.repeat.set(0.001, Math.round(TUNNEL / 75));
  stripeTex.colorSpace = SRGBColorSpace;
  const wallMat = new MeshStandardMaterial({
    color: "#2b2210", roughness: 0.5, metalness: 0.5, side: DoubleSide,
    emissive: "#FFC83D", emissiveMap: stripeTex, emissiveIntensity: 1.3,
  });
  const tunnelGeo = new ExtrudeGeometry(mShapes, { depth: 1, bevelEnabled: false, curveSegments: mobile ? 8 : 14 });
  tunnelGeo.translate(0, 0, -1);
  const tunnel = new Mesh(tunnelGeo, [new MeshBasicMaterial({ visible: false }), wallMat]);
  tunnel.position.z = FACE + 1;
  tunnel.scale.z = 0.0001;
  tunnel.visible = false;
  logo.add(tunnel);

  // Fim do túnel: "janela" transparente. Vista de dentro, as paredes a recortam no formato
  // do M, e por ela aparece a seção Início, que está logo embaixo da abertura.
  const windowMat = new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, blending: NoBlending, fog: false, toneMapped: false });
  const exitWindow = new Mesh(new PlaneGeometry(20000, 20000), windowMat);
  exitWindow.position.z = FACE + 1 - TUNNEL - 2;
  exitWindow.visible = false;
  logo.add(exitWindow);

  // Ponto de entrada: o "pé" central do M, logo abaixo do vértice do V.
  const ENTRY = new Vector3(312.52 + 92.3 - CX, -(452.99 - 18 - CY), 0);
  const FRONT_M = FACE - 1 + BIG; // face da frente do M

  /* ---------- Luzes (sem chão: a logo flutua; as letras fazem sombra na placa) ---------- */
  scene.add(new HemisphereLight("#fff6e0", "#1b1c20", 1.5));
  const key = new DirectionalLight("#ffffff", 2.4);
  key.position.set(-260, 360, 520);
  key.castShadow = true;
  key.shadow.mapSize.set(mobile ? 512 : 1024, mobile ? 512 : 1024);
  Object.assign(key.shadow.camera, { left: -420, right: 420, top: 320, bottom: -320, near: 200, far: 1600 });
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.6;
  scene.add(key);
  const rim = new DirectionalLight("#ffe2a0", 1.3);
  rim.position.set(420, -120, -300);
  scene.add(rim);
  const fill = new DirectionalLight("#cfd6ff", 0.35);
  fill.position.set(300, 80, 400);
  scene.add(fill);
  const headLamp = new PointLight("#ffe6a6", 0, 520, 1.15); // acende dentro do túnel
  scene.add(headLamp);

  /* ---------- Medidas ---------- */
  let W = 1, H = 1, FIT = 600, START = 900;
  const logo2d = section.querySelector(".intro3d-fallback span");
  const BASE_FOV = 36;
  function medir() {
    W = stage.clientWidth || innerWidth; H = stage.clientHeight || innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const v = Math.tan((BASE_FOV * Math.PI) / 360), h = v * camera.aspect;
    FIT = Math.max((PW / 2 + (camera.aspect < 0.8 ? 110 : 70)) / h, (PH / 2 + 80) / v); // a placa inteira com respiro
    // distância em que a placa 3D, de frente, fica do mesmo tamanho da logo reta da entrada
    const px = logo2d ? logo2d.getBoundingClientRect().width : 0;
    START = px > 20 ? (PW * H) / (2 * v * px) : FIT * 0.6;
    camera.updateProjectionMatrix();
  }
  medir();

  /* ---------- Rolagem ----------
     A seção #abertura tem margem negativa embaixo (altura da tela): o Início começa
     "embaixo" da abertura. Durante o túnel, as seções seguintes ficam paradas no topo
     (variável --pin), então a saída do túnel já mostra o Início no lugar certo e, quando
     a abertura termina, a página continua dali sem salto. */
  let alvo = 0, p = 0;
  // Medidas guardadas (ler o layout a cada rolagem causava as "travadinhas").
  let secTop = 0, total = 1, stageH = innerHeight;
  const fixados = [document.getElementById("inicio")].filter(Boolean);
  if (fixados[0] && fixados[0].nextElementSibling) fixados.push(fixados[0].nextElementSibling);
  function medirSecao() {
    stageH = stage.offsetHeight || innerHeight;
    secTop = section.getBoundingClientRect().top + scrollY;
    total = Math.max(1, section.offsetHeight - stageH);
  }
  let pinAtual = null, revealAtual = null, doneAtual = null;
  function lerRolagem() {
    const y = scrollY - secTop;
    alvo = Math.min(1, Math.max(0, y / total));
    // Durante o túnel o Início fica parado no topo, embaixo da abertura.
    const heroTop = total - y;
    const pin = alvo >= 0.45 && heroTop > 0.5 ? Math.round(-heroTop) : 0;
    if (pin !== pinAtual) {
      pinAtual = pin;
      const t = pin ? `translate3d(0,${pin}px,0)` : "";
      for (const el of fixados) { el.style.transform = t; el.style.willChange = pin ? "transform" : ""; }
      root.classList.toggle("intro-pin", !!pin);
    }
    const rv = alvo > 0.72, dn = alvo >= 0.999;
    if (rv !== revealAtual) { revealAtual = rv; root.classList.toggle("intro-reveal", rv); }
    if (dn !== doneAtual) { doneAtual = dn; root.classList.toggle("intro-done", dn); }
  }

  /* Freio no Início: quem sai do túnel rolando rápido (ou com o embalo do dedo) para no
     começo das informações em vez de passar direto. Não age em cliques do menu. */
  let ultimoY = scrollY, freioAte = 0, freioMax = 0, entradaAte = 0, menuAte = 0;
  const marcaEntrada = () => { entradaAte = performance.now() + 1400; };
  addEventListener("wheel", marcaEntrada, { passive: true });
  addEventListener("touchmove", marcaEntrada, { passive: true });
  addEventListener("touchend", marcaEntrada, { passive: true });
  addEventListener("keydown", marcaEntrada);
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest('a[href^="#"]')) menuAte = performance.now() + 4000; }, true);
  function freio() {
    const fim = secTop + total, y = scrollY, agora = performance.now();
    if (agora > menuAte && agora < entradaAte && ultimoY < fim - 1 && y > fim + 1) { freioAte = agora + 700; freioMax = agora + 1800; }
    if (agora < freioAte && y > fim + 1) {
      // enquanto o embalo continuar empurrando para baixo, o freio segura (até ~1,8 s)
      freioAte = Math.min(freioMax, agora + 350);
      window.scrollTo({ top: fim, behavior: "instant" });
    }
    ultimoY = scrollY;
  }

  medirSecao();
  lerRolagem();
  p = alvo;
  addEventListener("scroll", () => { freio(); lerRolagem(); pedirQuadro(); }, { passive: true });
  addEventListener("resize", () => { medir(); medirSecao(); lerRolagem(); pedirQuadro(); });
  addEventListener("load", () => { medirSecao(); lerRolagem(); });

  let mx = 0, my = 0, smx = 0, smy = 0;
  if (mouse) addEventListener("pointermove", e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; pedirQuadro(); }, { passive: true });

  /* ---------- Coreografia ---------- */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const seg = (x, a, b) => clamp((x - a) / (b - a));
  const easeInOut2 = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeIn = t => t * t * t;
  const mix = (a, b, t) => a + (b - a) * t;
  const look = new Vector3(), pos = new Vector3();
  const END_Z = FACE + 1 - TUNNEL;

  // Entrada automática (2,4 s), independente da rolagem; quem já chegou rolado não a vê.
  let inicioEntrada = Infinity, entrada = scrollY > 40 ? 1 : 0;
  const DURACAO_ENTRADA = 2400;
  function compor(t) {
    if (entrada < 1) entrada = clamp((performance.now() - inicioEntrada) / DURACAO_ENTRADA);
    const sA = ease(seg(p, 0.03, 0.3));      // etapa 2: sai da inclinação e centraliza
    const sC = seg(p, 0.42, 0.6);            // etapa 3: aproximação até a face do M
    const sD = seg(p, 0.6, 0.985);           // dentro do túnel até a saída

    // Etapa 1 → 2: flutuando, inclinada de lado; depois de frente e no centro.
    const vh = 2 * FIT * Math.tan((BASE_FOV * Math.PI) / 360), vw = vh * camera.aspect;
    const bob = 1 - sC;
    logo.position.set(
      mix(camera.aspect < 0.8 ? -vw * 0.04 : Math.min(vw * 0.1, 90), 0, sA), // no celular em pé, sem cortar a borda
      mix(vh * 0.04, 0, sA) + Math.sin(t * 0.9) * 7 * bob,
      mix(-80, 0, sA)
    );
    logo.rotation.set(
      mix(0.12, 0, sA) + Math.sin(t * 0.55) * 0.025 * bob,
      mix(-0.58, 0, sA) + Math.sin(t * 0.4) * (0.05 * (1 - sA) + 0.012 * sA) * bob,
      mix(0.06, 0, sA)
    );

    // O M se prolonga para trás (escondido dentro da placa) enquanto a câmera se aproxima.
    const cresce = ease(seg(p, 0.4, 0.58));
    tunnel.visible = cresce > 0.001;
    tunnel.scale.z = Math.max(0.0001, TUNNEL * cresce);

    // Câmera
    const off = 1 - sC;
    const ox = smx * 60 * off, oy = -smy * 36 * off;
    pos.set(mix(-0.06 * FIT, 0, sA) + ox, mix(0.18 * FIT, 0.02 * FIT, sA) + oy, mix(1.1 * FIT, FIT, sA));
    look.set(0, mix(-10, 0, sA), 0);
    if (sC > 0) {
      const k = easeIn(sC), k2 = ease(sC);
      pos.set(mix(pos.x, ENTRY.x, k), mix(pos.y, ENTRY.y, k), mix(pos.z, FRONT_M + 2, k));
      look.set(mix(look.x, ENTRY.x, k2), mix(look.y, ENTRY.y, k2), mix(look.z, -500, k2));
    }
    let roll = 0;
    if (sD > 0) {
      const k = mix(sD, easeInOut2(sD), 0.35); // velocidade quase constante no túnel
      const z = mix(FRONT_M + 2, END_Z - 6, k); // termina atravessando a saída
      const sway = Math.sin(sD * Math.PI * 3) * 5;
      pos.set(ENTRY.x + sway, ENTRY.y + Math.sin(sD * Math.PI * 2) * 3, z);
      look.set(ENTRY.x - sway * 0.5, ENTRY.y + 2, z - 300);
      roll = Math.sin(sD * Math.PI) * 0.2;
    }
    // Entrada automática: a logo aparece reta (igual à imagem) e vai para o fundo,
    // girando e ganhando volume, até a pose inclinada onde a pessoa começa a rolar.
    if (entrada < 1) {
      const e = ease(entrada);
      logo.position.multiplyScalar(e);
      logo.rotation.set(logo.rotation.x * e, logo.rotation.y * e, logo.rotation.z * e);
      pos.set(mix(0, pos.x, e), mix(0, pos.y, e), mix(START, pos.z, e));
      look.set(mix(0, look.x, e), mix(0, look.y, e), mix(0, look.z, e));
    }
    // reta e de frente, a placa recebe mais luz para ter o mesmo amarelo da logo plana
    renderer.toneMappingExposure = mix(1.7, 1, ease(seg(entrada, 0, 0.6)));
    camera.position.copy(pos);
    camera.up.set(Math.sin(roll), Math.cos(roll), 0);
    camera.lookAt(look);
    const fov = mix(BASE_FOV, mobile ? 80 : 70, ease(seg(p, 0.52, 0.66)));
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }

    // Dentro da letra só o túnel importa: a placa e as outras letras somem.
    const dentro = sD > 0;
    plate.visible = !dentro;
    smallText.visible = !dentro;
    big.G.visible = big.A.visible = !dentro;
    exitWindow.visible = sD > 0.005;
    renderer.shadowMap.autoUpdate = !dentro; // sombra só importa fora do túnel

    // Névoa e luz do túnel
    const tun = seg(p, 0.56, 0.64);
    scene.fog.near = mix(FIT * 1.2, 30, tun);
    scene.fog.far = mix(FIT * 4, 820, tun);
    headLamp.position.copy(pos);
    headLamp.intensity = 2600 * tun;
    wallMat.emissiveIntensity = 1.3 + Math.sin(t * 3) * 0.12;

    if (hintEl) hintEl.style.opacity = (seg(entrada, 0.75, 1) * (1 - seg(p, 0.01, 0.06))).toFixed(3);
  }

  /* ---------- Laço de desenho (só quando a abertura está na tela) ---------- */
  let visivel = true, rodando = false, ultimo = performance.now();
  new IntersectionObserver(es => { visivel = es[0].isIntersecting; if (visivel) pedirQuadro(); }).observe(section);
  function pedirQuadro() { if (!rodando && visivel) { rodando = true; ultimo = performance.now(); requestAnimationFrame(quadro); } }
  function quadro(now) {
    const dt = Math.min(0.1, (now - ultimo) / 1000); ultimo = now;
    const k = 1 - Math.exp(-dt * (mobile ? 6 : 5)); // movimento macio, sem trancos
    // saltos (links do menu) não arrastam a animação; no fim, segue a rolagem exata
    p = Math.abs(alvo - p) > 0.3 || Math.abs(alvo - p) < 0.0004 ? alvo : p + (alvo - p) * k;
    smx += (mx - smx) * k; smy += (my - smy) * k;
    compor(now / 1000);
    // depois da saída do túnel o desenho é só transparência: some de vez
    const fora = p >= 0.985 || camera.position.z < END_Z - 3;
    canvas.style.visibility = fora ? "hidden" : "";
    if (!fora) renderer.render(scene, camera);
    if (visivel && (p < 0.985 || Math.abs(alvo - p) > 0.0005)) requestAnimationFrame(quadro);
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
    addEventListener("load", () => { agendar(); addEventListener("scroll", agendar, { passive: true }); setTimeout(() => removeEventListener("scroll", agendar), 4000); }, { once: true });
    addEventListener("pointerdown", () => { vezes = 99; }, { once: true });
    addEventListener("wheel", () => { vezes = 99; }, { once: true, passive: true });
    addEventListener("touchstart", () => { vezes = 99; }, { once: true, passive: true });
  }

  // Prepara todos os materiais antes (o túnel e a saída travavam na primeira vez que apareciam).
  {
    const antes = [tunnel.visible, exitWindow.visible];
    tunnel.visible = exitWindow.visible = true;
    try { renderer.compile(scene, camera); } catch (e) {}
    [tunnel.visible, exitWindow.visible] = antes;
  }

  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); desligar(); });
  pedirQuadro();
  requestAnimationFrame(() => {
    section.classList.add("is-ready");
    inicioEntrada = performance.now() + 450; // segura a logo reta um instante antes de ir para o fundo
    pedirQuadro();
  });
}
