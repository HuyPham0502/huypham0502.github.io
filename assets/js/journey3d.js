/**
 * Three.js 3D Scrollytelling Journey Engine (Phạm Anh Huy · AI Engineer)
 * - True 3D Orthographic World with PCFSoftShadowMap over Ocean-White Paper Ground
 * - Closer Zoom (VH), Lush 3D Trees, Mountains, Lakes, Coastal Waves & Offshore Buoy
 * - Smooth 60fps 3D Chibi Character with 3 Dynamic Outfits (Student -> Engineer -> Researcher)
 * - Stage 04 Stop-Before-Future Mechanic: Chibi stops at barrier (U_NOW) while Camera glides ahead
 */

(function () {
  "use strict";

  const STAGES = [
    {
      index: 0,
      num: "01",
      shortLabel: "01 · FPTU",
      period: "2021 – Early 2025",
      title: "FPT University",
      uStart: -10,
      uEnd: 74,
      uMain: 16,
      outfit: "student",
      summary: "Earned a Bachelor's degree in Information Technology (AI Major) with Honors as a 4-time Honor Student, interned at FPT AI Quy Nhơn on akaOCR, and built a YOLOv8n Saigon Beer recognition project.",
      lessonTitle: "Data & Craftsmanship",
      lesson: "From annotating complex invoices and training Table Transformer (TaTR) past 80% mAP at FPT AI Quy Nhơn (2023) to curating a 5-class Saigon Beer dataset in early 2025, careful data engineering proved just as decisive as model selection.",
      items: [
        { type: "milestone", id: "ms-fpt", label: "B.IT in AI · FPT University (2021–2025)" },
        { type: "milestone", id: "ms-quynhon", label: "AI Intern · FPT AI Quy Nhơn (2023)" },
        { type: "project", id: "pj-akaocr", label: "akaOCR Table Transformer (TaTR > 80% mAP)" },
        { type: "project", id: "pj-beer", label: "Saigon Beer Detection (YOLOv8n · Early 2025)" }
      ]
    },
    {
      index: 1,
      num: "02",
      shortLabel: "02 · Institute",
      period: "2025 – 2026",
      title: "Coastal Engineering & Language Milestone",
      uStart: 74,
      uEnd: 140,
      uMain: 98,
      outfit: "engineer",
      summary: "Spent 9 months as a Digital Transformation Engineer at the Institute of Coastal and Offshore Engineering, deploying an Agentic RAG system for 9 researchers, while earning a TOEIC 4-Skills score in July 2025.",
      lessonTitle: "Engineering for Real Users",
      lesson: "Deploying an Agentic RAG platform for 9 researchers taught me that retrieval precision, grounded citations, and dependable workflows matter far more than flashy prototypes.",
      items: [
        { type: "project", id: "pj-rag", label: "Scientific Document Agentic RAG (9 Users)" },
        { type: "milestone", id: "ms-toeic", label: "TOEIC 4-Skills · 710 L&R / 320 S&W (07.2025)" }
      ]
    },
    {
      index: 2,
      num: "03",
      shortLabel: "03 · DI Lab",
      period: "06.2026 – Present",
      title: "AI VIET NAM & Dendrite Intelligence Lab",
      uStart: 140,
      uEnd: 196,
      uMain: 168,
      outfit: "researcher",
      summary: "Joined AI VIET NAM's Pre-Class team (06.2026) and became a Research Member at Dendrite Intelligence Lab (08.2026), focusing on Vision-Language Models (VLM), Mixture of Experts (MoE), and training a VLM from scratch in PyTorch.",
      lessonTitle: "Building from First Principles",
      lesson: "After teaching core concepts in the Pre-Class team, designing and training a Vision-Language Model from scratch in PyTorch (10.2026) gave me hands-on mastery over visual-language alignment.",
      items: [
        { type: "milestone", id: "ms-aivn", label: "AI VIET NAM Pre-Class Team (06.2026)" },
        { type: "milestone", id: "ms-dilab", label: "Research Member · Dendrite Lab (08.2026)" },
        { type: "project", id: "pj-vlm", label: "Vision-Language Model in PyTorch (10.2026)" }
      ]
    },
    {
      index: 3,
      num: "04",
      shortLabel: "04 · Future",
      period: "Future Horizon",
      title: "Master's Degree & AI Research Leadership",
      uStart: 196,
      uEnd: 264,
      uMain: 228,
      outfit: "researcher",
      future: true,
      summary: "Pursuing a Master's degree in Artificial Intelligence to become an AI researcher, join impactful projects, and lead research teams contributing to VLM, MoE, and Multimodal LLMs.",
      lessonTitle: "Direction Ahead",
      lesson: "Standing at the frontier of multimodal foundation models — combining practical engineering rigor with research leadership to serve the broader AI community.",
      items: []
    }
  ];

  const SPOTLIGHTS = {
    "ms-fpt": {
      stageIdx: 0,
      kind: "Milestone",
      dates: "2021 – 2025",
      title: "FPT University · Information Technology (AI Major)",
      summary: "Completed my Bachelor of Information Technology specializing in Artificial Intelligence, graduating with Honors and earning 4 Honor Student awards.",
      lessonTitle: "Key Takeaway",
      lesson: "Built strong mathematical, algorithmic, and deep learning foundations across computer vision and neural architectures.",
      u: 20
    },
    "ms-quynhon": {
      stageIdx: 0,
      kind: "Milestone",
      dates: "2023 · 3 Months",
      title: "AI Intern @ FPT AI Quy Nhơn",
      summary: "Joined the akaOCR team in Quy Nhơn for a 3-month internship focused on industrial document layout and table analysis.",
      lessonTitle: "My Contribution",
      lesson: "Designed the solution architecture, manually annotated invoice datasets, and ran iterative training experiments.",
      u: 34
    },
    "pj-akaocr": {
      stageIdx: 0,
      kind: "Project",
      dates: "2023",
      title: "Table Transformer (TaTR) for Invoice Parsing (akaOCR)",
      summary: "Trained Table Transformer (TaTR) models on hand-labeled invoice tables inside the akaOCR pipeline.",
      lessonTitle: "Result",
      lesson: "Surpassed 80% mAP on complex invoice table recognition through clean annotation standards and architecture tuning.",
      u: 50,
      href: "index.html#projects"
    },
    "pj-beer": {
      stageIdx: 0,
      kind: "Project",
      dates: "Early 2025",
      title: "Saigon Beer Recognition with YOLOv8n",
      summary: "Self-collected and annotated a custom dataset covering 5 Saigon Beer categories (Saigon Chill, Saigon Special, Saigon Gold, Saigon Export, and Other) and trained a lightweight YOLOv8n detector.",
      lessonTitle: "End-to-End Pipeline",
      lesson: "Managed the entire computer vision workflow independently — from image collection and 5-class bounding-box labeling to YOLOv8n training and evaluation.",
      u: 60,
      href: "index.html#projects"
    },
    "pj-rag": {
      stageIdx: 1,
      kind: "Project",
      dates: "2025 – 2026 · 9 Months",
      title: "Scientific Document Agentic RAG System",
      summary: "Built and deployed an Agentic RAG system at the Institute of Coastal and Offshore Engineering, serving 9 researchers querying the institute's scientific and research documents.",
      lessonTitle: "My Role",
      lesson: "Served as Digital Transformation Engineer across 9 months, handling document ingestion, retrieval routing, and production deployment for the research team.",
      u: 98,
      href: "index.html#projects"
    },
    "ms-toeic": {
      stageIdx: 1,
      kind: "Milestone",
      dates: "07.2025",
      title: "TOEIC 4-Skills Certification (710 L&R · 320 S&W)",
      summary: "Took the TOEIC 4-Skills examination for the first time in July 2025, scoring 710 in Listening & Reading and 320/400 in Speaking & Writing.",
      lessonTitle: "Research Readiness",
      lesson: "Validated strong English proficiency for reading scientific literature, writing technical documentation, and collaborating internationally.",
      u: 122
    },
    "ms-aivn": {
      stageIdx: 2,
      kind: "Milestone",
      dates: "06.2026",
      title: "Pre-Class Team Contributor @ AI VIET NAM",
      summary: "Joined AI VIET NAM to deepen research methodology and strengthen core AI fundamentals while supporting the Pre-Class team in preparing lesson materials.",
      lessonTitle: "Teaching & Clarity",
      lesson: "Writing clear explanations and structured lesson materials sharpened my grasp of core optimization and neural mechanics.",
      u: 156
    },
    "ms-dilab": {
      stageIdx: 2,
      kind: "Milestone",
      dates: "08.2026 – Present",
      title: "Research Member @ Dendrite Intelligence Lab",
      summary: "Became a Research Member at Dendrite Intelligence Lab (AI VIET NAM), focusing on Vision-Language Models (VLM) and Mixture of Experts (MoE).",
      lessonTitle: "Research Direction",
      lesson: "Investigating multimodal alignment, sparse Mixture of Experts routing, and scalable architecture design.",
      u: 170
    },
    "pj-vlm": {
      stageIdx: 2,
      kind: "Project",
      dates: "10.2026",
      title: "Vision-Language Model Trained from Scratch in PyTorch",
      summary: "Built and trained a Vision-Language Model from scratch in pure PyTorch to bridge visual representation learning and language modeling at the architectural level.",
      lessonTitle: "Implementation Focus",
      lesson: "Implemented vision-to-language projection, multimodal token fusion, and end-to-end training loops directly in PyTorch without relying on high-level training wrappers.",
      u: 182,
      href: "index.html#projects"
    }
  };

  // World constants
  const U_RS = -34;
  const U_START = 10;
  const U_NOW = 192;
  const U_GOAL = 264;
  const U_END = 254;
  const RW = 2.4;
  const R2 = Math.SQRT1_2;

  // Deterministic PRNG so scenery stays consistent across reloads
  function makeRng(seed) {
    let s = seed | 0;
    return function () {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function ease(x) {
    const t = Math.max(0, Math.min(1, x));
    return t * t * (3 - 2 * t);
  }

  // Lateral road curve v(u)
  function vOf(u) {
    return 7.2 * Math.sin(u * Math.PI / 32) + 2.2 * Math.cos(u * Math.PI / 52);
  }

  // World coordinate mapping along diagonal isometric axis (-u, -u)
  function pV(u, v, y) {
    return new THREE.Vector3((-u + v) * R2, y || 0, (-u - v) * R2);
  }

  function rpos(u, off) {
    const v0 = vOf(u);
    const du = 0.25;
    const dv = vOf(u + du) - v0;
    const tx = (-du + dv) * R2;
    const tz = (-du - dv) * R2;
    const len = Math.hypot(tx, tz) || 1;
    // Right-hand perpendicular vector
    const nx = -tz / len;
    const nz = tx / len;
    const base = pV(u, v0, 0);
    return new THREE.Vector3(base.x + nx * (off || 0), 0, base.z + nz * (off || 0));
  }

  function roadHeading(u) {
    const a = rpos(u, 0);
    const b = rpos(u + 0.3, 0);
    return Math.atan2(b.x - a.x, b.z - a.z);
  }

  // Shared color palette (Ocean Blue, Teal Greens, Crisp Whites)
  const PAL = {
    asphalt: 0x475569,
    shoulder: 0xdbeafe,
    line: 0xffffff,
    oceanDeep: 0x0c2a4d,
    oceanMid: 0x0369a1,
    oceanBright: 0x0284c7,
    oceanLight: 0x38bdf8,
    oceanPale: 0xbae6fd,
    padFill: 0xc8e4fb,
    padRim: 0x60a5fa,
    wallLight: 0xe6eff7,
    sand: 0xeedfc2,
    tree1: 0x3ba186,
    tree2: 0x56b99c,
    tree3: 0x2a7d68,
    pine1: 0x256d5d,
    pine2: 0x338674,
    trunk: 0x785a46,
    rock: 0x94a3b8,
    snow: 0xf8fafc,
    gold: 0xf59e0b,
    coral: 0xfb7185
  };

  function createMaterials() {
    const cache = new Map();
    return function mat(hex, opts) {
      const key = hex + JSON.stringify(opts || {});
      if (cache.has(key)) return cache.get(key);
      const m = new THREE.MeshStandardMaterial(
        Object.assign({ color: hex, roughness: 0.86, flatShading: true, side: THREE.DoubleSide }, opts || {})
      );
      cache.set(key, m);
      return m;
    };
  }

  function setShadow(obj, cast, recv) {
    obj.traverse(c => {
      if (c.isMesh) {
        c.castShadow = cast !== false;
        c.receiveShadow = recv !== false;
      }
    });
    return obj;
  }

  // Build layered road strip (BufferGeometry)
  function buildRibbon(u0, u1, half, y, off, material) {
    const step = 0.5;
    const count = Math.max(2, Math.ceil((u1 - u0) / step) + 1);
    const pos = [];
    const idx = [];
    for (let i = 0; i < count; i++) {
      const u = Math.min(u1, u0 + i * step);
      const pL = rpos(u, off - half);
      const pR = rpos(u, off + half);
      pos.push(pL.x, y, pL.z, pR.x, y, pR.z);
      if (i > 0) {
        const b = (i - 1) * 2;
        idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material);
    mesh.receiveShadow = true;
    return mesh;
  }

  // Build 3D Chibi Character with Articulated Pivots & 3 Outfits
  function buildChibi3D(M) {
    const root = new THREE.Group();
    const bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    const skinMat = M(0xffe0c8, { flatShading: false, roughness: 0.7 });
    const hairMat = M(0x1e293b, { flatShading: false, roughness: 0.8 });
    const eyeMat = M(0x0f172a, { flatShading: false, roughness: 0.3 });
    const whiteMat = M(0xffffff, { flatShading: false, roughness: 0.5 });
    const blushMat = M(0xfca5a5, { flatShading: false, roughness: 0.9 });

    // --- HEAD (Cute Chibi Proportions) ---
    const head = new THREE.Group();
    head.position.y = 1.62;
    bodyPivot.add(head);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.48, 22, 18), skinMat);
    skull.scale.set(1.06, 0.96, 1.0);
    head.add(skull);

    // Hair Dome + Side Hair
    const hairDome = new THREE.Mesh(new THREE.SphereGeometry(0.505, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
    hairDome.position.set(0, 0.04, -0.02);
    hairDome.rotation.x = -0.18;
    head.add(hairDome);

    // Cute front bangs
    for (let i = -2; i <= 2; i++) {
      const bang = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 7), hairMat);
      bang.position.set(i * 0.13, 0.24, 0.42 - Math.abs(i) * 0.04);
      bang.rotation.x = Math.PI - 0.35;
      bang.rotation.z = i * -0.12;
      head.add(bang);
    }

    // Expressive Eyes + Highlights
    [-0.17, 0.17].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), eyeMat);
      eye.scale.set(0.9, 1.25, 0.55);
      eye.position.set(ex, -0.02, 0.44);
      head.add(eye);

      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), whiteMat);
      glint.position.set(ex + 0.02, 0.015, 0.475);
      head.add(glint);

      const blush = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), blushMat);
      blush.scale.set(1.4, 0.6, 0.4);
      blush.position.set(ex * 1.45, -0.14, 0.41);
      head.add(blush);
    });

    // Researcher Glasses (visible only in researcher outfit)
    const glasses = new THREE.Group();
    const glassMat = M(0x0284c7, { flatShading: false, metalness: 0.4, roughness: 0.3 });
    [-0.17, 0.17].forEach(gx => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 8, 20), glassMat);
      rim.position.set(gx, -0.02, 0.49);
      glasses.add(rim);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.02), glassMat);
    bridge.position.set(0, -0.01, 0.49);
    glasses.add(bridge);
    head.add(glasses);

    // --- TORSO & LEGS & ARMS ---
    const torsoGroup = new THREE.Group();
    torsoGroup.position.y = 0.88;
    bodyPivot.add(torsoGroup);

    const leftLegPivot = new THREE.Group();
    leftLegPivot.position.set(-0.14, 0.62, 0);
    bodyPivot.add(leftLegPivot);

    const rightLegPivot = new THREE.Group();
    rightLegPivot.position.set(0.14, 0.62, 0);
    bodyPivot.add(rightLegPivot);

    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.34, 1.08, 0);
    bodyPivot.add(leftArmPivot);

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.34, 1.08, 0);
    bodyPivot.add(rightArmPivot);

    // Build shared limbs whose materials swap per outfit
    const legGeo = new THREE.CylinderGeometry(0.095, 0.085, 0.52, 10);
    const shoeGeo = new THREE.BoxGeometry(0.16, 0.1, 0.26);
    const armGeo = new THREE.CylinderGeometry(0.075, 0.068, 0.46, 10);
    const handGeo = new THREE.SphereGeometry(0.075, 10, 8);

    const lLegMesh = new THREE.Mesh(legGeo, M(0x334155));
    lLegMesh.position.y = -0.26;
    const lShoeMesh = new THREE.Mesh(shoeGeo, M(0x0f172a));
    lShoeMesh.position.set(0, -0.54, 0.04);
    leftLegPivot.add(lLegMesh, lShoeMesh);

    const rLegMesh = new THREE.Mesh(legGeo, M(0x334155));
    rLegMesh.position.y = -0.26;
    const rShoeMesh = new THREE.Mesh(shoeGeo, M(0x0f172a));
    rShoeMesh.position.set(0, -0.54, 0.04);
    rightLegPivot.add(rLegMesh, rShoeMesh);

    const lArmMesh = new THREE.Mesh(armGeo, M(0x0ea5e9));
    lArmMesh.position.y = -0.22;
    const lHandMesh = new THREE.Mesh(handGeo, skinMat);
    lHandMesh.position.y = -0.46;
    leftArmPivot.add(lArmMesh, lHandMesh);

    const rArmMesh = new THREE.Mesh(armGeo, M(0x0ea5e9));
    rArmMesh.position.y = -0.22;
    const rHandMesh = new THREE.Mesh(handGeo, skinMat);
    rHandMesh.position.y = -0.46;
    rightArmPivot.add(rArmMesh, rHandMesh);

    // Outfit 1: Student (White tee + Open Cyan Overshirt + Yellow Backpack)
    const outfitStudent = new THREE.Group();
    const stuTee = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.58, 12), whiteMat);
    const stuShirtL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.58, 0.36), M(0x0ea5e9));
    stuShirtL.position.set(-0.18, 0, -0.02);
    const stuShirtR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.58, 0.36), M(0x0ea5e9));
    stuShirtR.position.set(0.18, 0, -0.02);
    const stuShirtBack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.58, 0.16), M(0x0ea5e9));
    stuShirtBack.position.set(0, 0, -0.14);
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 0.22), M(0xf59e0b));
    backpack.position.set(0, 0.02, -0.28);
    outfitStudent.add(stuTee, stuShirtL, stuShirtR, stuShirtBack, backpack);
    torsoGroup.add(outfitStudent);

    // Outfit 2: Engineer (Tucked-in Pale Sky-Blue Shirt + Belt + ID Badge Lanyard)
    const outfitEngineer = new THREE.Group();
    const engShirt = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.27, 0.56, 12), M(0xbae6fd));
    engShirt.position.y = 0.02;
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.278, 0.278, 0.08, 12), M(0x0f172a));
    belt.position.y = -0.24;
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 0.04), M(0xcbd5e1));
    buckle.position.set(0, -0.24, 0.27);
    const lanyard = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 6, 16), M(0x0284c7));
    lanyard.position.set(0, 0.12, 0.17);
    lanyard.rotation.x = 0.3;
    const idCard = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.03), whiteMat);
    idCard.position.set(0, -0.02, 0.28);
    outfitEngineer.add(engShirt, belt, buckle, lanyard, idCard);
    torsoGroup.add(outfitEngineer);

    // Outfit 3: Researcher (Navy Tech Hoodie + Neural Badge + Silver Laptop)
    const outfitResearcher = new THREE.Group();
    const resHoodie = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.6, 12), M(0x074175));
    const hoodBack = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), M(0x074175));
    hoodBack.position.set(0, 0.25, -0.18);
    const neuralBadge = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), M(0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.45 }));
    neuralBadge.position.set(0, 0.08, 0.28);
    const laptop = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.03, 0.26), M(0xcbd5e1, { metalness: 0.35, roughness: 0.3 }));
    laptop.position.set(0, -0.12, 0.36);
    laptop.rotation.x = 0.2;
    outfitResearcher.add(resHoodie, hoodBack, neuralBadge, laptop);
    torsoGroup.add(outfitResearcher);

    let activeOutfit = "";
    function setOutfit(name) {
      if (activeOutfit === name) return;
      activeOutfit = name;

      outfitStudent.visible = name === "student";
      outfitEngineer.visible = name === "engineer";
      outfitResearcher.visible = name === "researcher" || name === "scholar";
      glasses.visible = name === "researcher" || name === "scholar";

      const pantsCol = name === "engineer" ? 0x0f172a : name === "researcher" ? 0x1e293b : 0x334155;
      const sleeveCol = name === "engineer" ? 0xbae6fd : name === "researcher" ? 0x074175 : 0x0ea5e9;
      const shoeCol = name === "researcher" ? 0x0284c7 : 0x0f172a;

      lLegMesh.material = M(pantsCol);
      rLegMesh.material = M(pantsCol);
      lArmMesh.material = M(sleeveCol);
      rArmMesh.material = M(sleeveCol);
      lShoeMesh.material = M(shoeCol);
      rShoeMesh.material = M(shoeCol);
    }

    setOutfit("student");
    setShadow(root, true, true);

    root.userData = {
      bodyPivot,
      leftLegPivot,
      rightLegPivot,
      leftArmPivot,
      rightArmPivot,
      setOutfit
    };
    return root;
  }

  // Procedural 3D Trees, Shrubs, Mountains, Lakes & Clouds
  function buildTree(M, rng, kind) {
    const g = new THREE.Group();
    const trunkMat = M(PAL.trunk);
    if (kind < 0.6) {
      // Broadleaf tree with clustered foliage puffs
      const h = 1.3 + rng() * 0.9;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.19, h, 7), trunkMat);
      trunk.position.y = h / 2;
      g.add(trunk);
      const col = [PAL.tree1, PAL.tree2, PAL.tree3][Math.floor(rng() * 3)];
      const fm = M(col);
      for (let i = 0; i < 4; i++) {
        const r = 0.65 + rng() * 0.38;
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), fm);
        puff.position.set((rng() - 0.5) * 0.7, h + 0.3 + rng() * 0.55, (rng() - 0.5) * 0.7);
        g.add(puff);
      }
    } else if (kind < 0.85) {
      // Layered Pine tree
      const h = 1.0 + rng() * 0.6;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, h, 7), trunkMat);
      trunk.position.y = h / 2;
      g.add(trunk);
      const pm = M(rng() > 0.5 ? PAL.pine1 : PAL.pine2);
      const tiers = [1.05, 0.82, 0.56];
      tiers.forEach((sc, idx) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(sc * 0.95, 1.45, 8), pm);
        cone.position.y = h + 0.5 + idx * 0.78;
        g.add(cone);
      });
    } else {
      // Flowering Coastal Shrub
      const sm = M(PAL.tree2);
      for (let i = 0; i < 3; i++) {
        const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42 + rng() * 0.25, 0), sm);
        bush.scale.y = 0.78;
        bush.position.set((rng() - 0.5) * 0.65, 0.32, (rng() - 0.5) * 0.65);
        g.add(bush);
      }
      const fcol = [PAL.line, PAL.gold, PAL.coral][Math.floor(rng() * 3)];
      const flm = M(fcol, { flatShading: false });
      for (let i = 0; i < 3; i++) {
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), flm);
        fl.position.set((rng() - 0.5) * 0.7, 0.55 + rng() * 0.15, (rng() - 0.5) * 0.7);
        g.add(fl);
      }
    }
    return setShadow(g, true, true);
  }

  function buildMountain(M, rng) {
    const g = new THREE.Group();
    const R = 4.6 + rng() * 2.2;
    const H = 7.5 + rng() * 5.0;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.52, R, H * 0.45, 9), M(PAL.pine1));
    base.position.y = H * 0.225;
    const mid = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.24, R * 0.52, H * 0.32, 9), M(PAL.rock));
    mid.position.y = H * 0.45 + H * 0.16;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(R * 0.24, H * 0.25, 9), M(PAL.snow));
    cap.position.y = H * 0.77 + H * 0.12;
    g.add(base, mid, cap);

    // Satellite peaks
    const sats = 2 + Math.floor(rng() * 2);
    for (let i = 0; i < sats; i++) {
      const ang = (i / sats) * Math.PI * 2 + rng() * 0.6;
      const sr = 2.4 + rng() * 1.4;
      const sh = 3.6 + rng() * 3.2;
      const sp = new THREE.Mesh(new THREE.ConeGeometry(sr, sh, 8), M(PAL.pine2));
      sp.position.set(Math.cos(ang) * (R * 0.72), sh / 2, Math.sin(ang) * (R * 0.72));
      g.add(sp);
    }
    return setShadow(g, true, true);
  }

  function buildLake(M, rng, lakesAnim) {
    const g = new THREE.Group();
    const rad = 3.8 + rng() * 1.8;
    const bank = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad + 0.5, 0.14, 14), M(PAL.sand, { flatShading: false }));
    bank.position.y = 0.06;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.85, rad * 0.85, 0.18, 14), M(PAL.oceanBright, { flatShading: false, roughness: 0.35 }));
    water.position.y = 0.08;
    g.add(bank, water);

    // Animated ripples
    const ripple = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 0.65, 20),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    ripple.rotation.x = -Math.PI / 2;
    ripple.position.y = 0.2;
    g.add(ripple);

    // Tiny jumping fish
    const fish = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 6), M(0xf97316));
    fish.position.set(0.6, 0.25, 0.2);
    g.add(fish);

    // Reeds
    for (let i = 0; i < 5; i++) {
      const a = rng() * Math.PI * 2;
      const reed = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.9, 5), M(PAL.tree3));
      reed.position.set(Math.cos(a) * rad * 0.9, 0.45, Math.sin(a) * rad * 0.9);
      g.add(reed);
    }

    lakesAnim.push({ ripple, fish, phase: rng() * 6 });
    return setShadow(g, false, true);
  }

  function buildCloud(M, rng) {
    const g = new THREE.Group();
    const cm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 });
    const puffs = 3 + Math.floor(rng() * 2);
    for (let i = 0; i < puffs; i++) {
      const r = 0.85 + rng() * 0.65;
      const p = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), cm);
      p.scale.set(1.15, 0.68, 0.95);
      p.position.set((i - puffs / 2) * 0.95, (rng() - 0.5) * 0.3, (rng() - 0.5) * 0.45);
      g.add(p);
    }
    return g;
  }

  // Build crisp 2-Column CanvasTexture Highway Gantry Sign (posts behind board, zero z-fighting)
  function buildGantry(M, numText, titleText, periodText, isFuture) {
    const g = new THREE.Group();
    const postMat = M(isFuture ? PAL.oceanLight : PAL.oceanMid);
    const w = 4.15;

    // Support posts and horizontal crossbeam positioned BEHIND the sign board
    [-w, w].forEach(px => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.9, 0.22), postMat);
      post.position.set(px, 2.45, -0.24);
      g.add(post);
    });

    const beam = new THREE.Mesh(new THREE.BoxGeometry(w * 2 + 0.3, 0.2, 0.2), postMat);
    beam.position.set(0, 4.9, -0.24);
    g.add(beam);

    // High-res CanvasTexture sign board (2-column layout: Stage Number | Title + Period)
    const cvs = document.createElement("canvas");
    cvs.width = 1600;
    cvs.height = 380;
    const c = cvs.getContext("2d");

    c.fillStyle = isFuture ? "#ffffff" : "#0c2a4d";
    c.beginPath();
    c.roundRect(18, 18, 1564, 344, 36);
    c.fill();

    c.lineWidth = isFuture ? 14 : 10;
    if (isFuture) c.setLineDash([36, 22]);
    c.strokeStyle = isFuture ? "#0ea5e9" : "#38bdf8";
    c.stroke();
    c.setLineDash([]);

    // Left column: large bold stage number
    c.fillStyle = isFuture ? "#0284c7" : "#38bdf8";
    c.font = "700 154px system-ui, -apple-system, 'Segoe UI', sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(numText, 165, 194);

    // Vertical divider line
    c.strokeStyle = isFuture ? "rgba(14, 165, 233, 0.4)" : "rgba(125, 211, 252, 0.35)";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(300, 68);
    c.lineTo(300, 312);
    c.stroke();

    // Right column: Title + Period (auto-fit font size so zero text ever overflows)
    const maxW = 1190;
    let titleSize = 74;
    c.font = `700 ${titleSize}px system-ui, -apple-system, 'Segoe UI', sans-serif`;
    while (c.measureText(titleText).width > maxW && titleSize > 44) {
      titleSize -= 2;
      c.font = `700 ${titleSize}px system-ui, -apple-system, 'Segoe UI', sans-serif`;
    }
    c.fillStyle = isFuture ? "#0c2a4d" : "#ffffff";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText(titleText, 355, 146);

    c.fillStyle = isFuture ? "#0369a1" : "#bae6fd";
    c.font = "600 50px ui-monospace, 'Cascadia Mono', Consolas, monospace";
    c.fillText(periodText, 355, 248);

    const tex = new THREE.CanvasTexture(cvs);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;

    // Shared group so boardBack & frontFace rotate identically around the same pivot
    const boardGroup = new THREE.Group();
    boardGroup.position.set(0, 5.15, 0.02);
    boardGroup.rotation.x = -0.18;

    const boardBack = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 2.04, 0.18),
      M(isFuture ? PAL.oceanPale : PAL.oceanDeep)
    );
    const frontFace = new THREE.Mesh(
      new THREE.PlaneGeometry(8.42, 1.94),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
    frontFace.position.z = 0.11;

    boardGroup.add(boardBack, frontFace);
    g.add(boardGroup);

    return setShadow(g, true, true);
  }

  // Signature 3D Buildings
  function padDisc(M, r) {
    const g = new THREE.Group();
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, 0.14, 36),
      M(PAL.padFill, { flatShading: false, roughness: 0.95 })
    );
    disc.position.y = 0.07;
    disc.receiveShadow = true;

    const rim = new THREE.Mesh(
      new THREE.RingGeometry(r - 0.22, r + 0.04, 36),
      M(PAL.padRim, { flatShading: false, roughness: 0.9 })
    );
    rim.rotation.x = -Math.PI / 2;
    rim.position.y = 0.145;
    rim.receiveShadow = true;

    g.add(disc, rim);
    return g;
  }

  function buildCampusFPT(M, spinList) {
    const g = new THREE.Group();
    g.add(padDisc(M, 6.2));

    // Terraced U-shaped alabaster/ocean-blue modern blocks
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.2, 2.2), M(PAL.wallLight));
    b1.position.set(0, 1.15, -1.6);
    const gBand1 = new THREE.Mesh(new THREE.BoxGeometry(5.86, 0.65, 2.26), M(PAL.oceanBright, { roughness: 0.25 }));
    gBand1.position.set(0, 1.4, -1.6);

    const b2 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.4, 3.6), M(PAL.oceanPale));
    b2.position.set(-2.0, 1.75, 0.8);
    const gBand2 = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.2, 3.66), M(PAL.oceanMid, { roughness: 0.25 }));
    gBand2.position.set(-2.0, 2.2, 0.8);

    const b3 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 3.2), M(PAL.wallLight));
    b3.position.set(2.0, 1.45, 0.8);
    const roofGreen = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.2, 2.0), M(PAL.tree1));
    roofGreen.position.set(0, 2.35, -1.6);

    g.add(b1, gBand1, b2, gBand2, b3, roofGreen);

    // Floating Rotating Graduation Cap over the main tower
    const cap = new THREE.Group();
    cap.position.set(-2.0, 4.5, 0.8);
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.5), M(PAL.oceanDeep));
    board.rotation.y = Math.PI / 4;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.45, 12), M(PAL.oceanDeep));
    crown.position.y = -0.22;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.45, 6), M(PAL.gold));
    tassel.position.set(0.75, -0.2, 0.2);
    cap.add(board, crown, tassel);
    g.add(cap);
    spinList.push({ obj: cap, speed: 0.9, bob: 0.22 });

    const topMarker = new THREE.Object3D();
    topMarker.position.set(-2.0, 5.4, 0.8);
    g.add(topMarker);
    g.userData.topMarker = topMarker;

    return setShadow(g, true, true);
  }

  function buildMarineInstitute(M, spinList, buoysAnim) {
    const g = new THREE.Group();
    g.add(padDisc(M, 6.0));

    // Cool-Alabaster & Deep Ocean Blue Coastal Research Building
    const base = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.4, 3.8), M(PAL.wallLight));
    base.position.set(0, 1.25, -0.8);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(5.68, 0.85, 3.88), M(PAL.oceanBright, { roughness: 0.2 }));
    glass.position.set(0, 1.6, -0.8);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.5, 2.4), M(PAL.oceanPale));
    upper.position.set(0, 3.15, -0.8);

    // Telemetry / Radar Mast
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 2.0, 8), M(PAL.oceanDeep));
    mast.position.set(0.8, 4.8, -0.8);
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8, 0, Math.PI), M(0xffffff));
    dish.position.set(0.8, 5.5, -0.8);
    dish.rotation.x = -0.6;
    g.add(base, glass, upper, mast, dish);
    spinList.push({ obj: dish, speed: 0.75 });

    const topMarker = new THREE.Object3D();
    topMarker.position.set(0, 5.9, -0.8);
    g.add(topMarker);
    g.userData.topMarker = topMarker;

    return setShadow(g, true, true);
  }

  function buildOffshoreBuoy(M, buoysAnim) {
    const g = new THREE.Group();
    const flt = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.85, 0.85, 14), M(PAL.gold));
    flt.position.y = 0.4;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 2.1, 8), M(PAL.oceanDeep));
    mast.position.y = 1.6;
    const solar = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.65), M(PAL.oceanMid));
    solar.position.set(0, 2.1, 0.2);
    solar.rotation.x = 0.45;
    const beacon = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), M(PAL.coral, { emissive: 0xe11d48, emissiveIntensity: 0.5 }));
    beacon.position.y = 2.75;
    g.add(flt, mast, solar, beacon);

    const topMarker = new THREE.Object3D();
    topMarker.position.set(0, 3.3, 0);
    g.add(topMarker);
    g.userData.topMarker = topMarker;

    buoysAnim.push({ obj: g, phase: 0.7 });
    return setShadow(g, true, true);
  }

  function buildDendriteLab(M, spinList) {
    const g = new THREE.Group();
    g.add(padDisc(M, 5.8));

    const podium = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.1, 0.7, 18), M(0xffffff));
    podium.position.y = 0.4;
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 2.8, 12), M(PAL.oceanDeep, { roughness: 0.25 }));
    dome.position.y = 2.1;
    const glassRing = new THREE.Mesh(new THREE.CylinderGeometry(2.85, 2.85, 0.9, 12), M(PAL.oceanBright, { roughness: 0.15 }));
    glassRing.position.y = 2.2;
    g.add(podium, dome, glassRing);

    // Floating Rotating 3D Neural Constellation (VLM & MoE symbol)
    const neural = new THREE.Group();
    neural.position.y = 4.9;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), M(PAL.oceanLight, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 }));
    neural.add(core);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), M(0xffffff, { emissive: 0x38bdf8, emissiveIntensity: 0.35 }));
      node.position.set(Math.cos(a) * 1.15, (i % 2 === 0 ? 0.3 : -0.3), Math.sin(a) * 1.15);
      neural.add(node);
    }
    g.add(neural);
    spinList.push({ obj: neural, speed: 1.1, bob: 0.18 });

    const topMarker = new THREE.Object3D();
    topMarker.position.set(0, 5.8, 0);
    g.add(topMarker);
    g.userData.topMarker = topMarker;

    return setShadow(g, true, true);
  }

  function buildKiosk(M, accentHex) {
    const g = new THREE.Group();
    g.add(padDisc(M, 3.0));
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.5, 1.4), M(0xffffff));
    base.position.y = 0.32;
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.5, 0.4), M(PAL.oceanDeep));
    stand.position.y = 1.25;

    const screenGroup = new THREE.Group();
    screenGroup.position.y = 2.45;
    screenGroup.rotation.x = -0.2;
    const screen = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.45, 0.22), M(PAL.oceanDeep));
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.15),
      new THREE.MeshBasicMaterial({ color: accentHex })
    );
    glow.position.z = 0.125;
    screenGroup.add(screen, glow);
    g.add(base, stand, screenGroup);

    const topMarker = new THREE.Object3D();
    topMarker.position.set(0, 3.85, 0);
    g.add(topMarker);
    g.userData.topMarker = topMarker;

    return setShadow(g, true, true);
  }

  function buildGhostMonument(M, w, h, d, spinList, symbolType) {
    const g = new THREE.Group();
    const boxGeo = new THREE.BoxGeometry(w, h, d);
    const ghostMat = new THREE.MeshBasicMaterial({ color: PAL.oceanLight, transparent: true, opacity: 0.14 });
    const mesh = new THREE.Mesh(boxGeo, ghostMat);
    mesh.position.y = h / 2;

    const edges = new THREE.EdgesGeometry(boxGeo);
    const lineMat = new THREE.LineDashedMaterial({ color: PAL.oceanBright, dashSize: 0.35, gapSize: 0.25 });
    const wire = new THREE.LineSegments(edges, lineMat);
    wire.computeLineDistances();
    wire.position.y = h / 2;
    g.add(mesh, wire);

    // Floating symbol above translucent monument
    const sym = new THREE.Group();
    sym.position.y = h + 1.3;
    const symMat = new THREE.MeshBasicMaterial({ color: PAL.oceanBright, transparent: true, opacity: 0.72 });
    if (symbolType === "msc") {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 1.4), symMat);
      cap.rotation.y = Math.PI / 4;
      sym.add(cap);
    } else if (symbolType === "paper") {
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.25, 0.9), symMat);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.25, 0.75), symMat);
      b2.position.y = 0.28;
      sym.add(b1, b2);
    } else {
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), symMat);
      sym.add(star);
    }
    g.add(sym);
    spinList.push({ obj: sym, speed: 0.7, bob: 0.25 });

    const topMarker = new THREE.Object3D();
    topMarker.position.set(0, h + 2.3, 0);
    g.add(topMarker);
    g.userData.topMarker = topMarker;

    return g;
  }

  // Roadblock Barrier right before Stage 04 future road
  function buildBarrier(M) {
    const g = new THREE.Group();
    const postMat = M(PAL.oceanDeep);
    [-1.8, 1.8].forEach(px => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.1, 0.14), postMat);
      post.position.set(px, 0.55, 0);
      g.add(post);
    });
    for (let i = -3; i <= 3; i++) {
      const plank = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.36, 0.12),
        M(i % 2 === 0 ? 0xffffff : 0xff8a3d)
      );
      plank.position.set(i * 0.54, 0.85, 0);
      g.add(plank);
    }
    return setShadow(g, true, true);
  }

  /* ==========================================================================
     MAIN WORLD BUILDER (Shared for Teaser & Full Modes)
     ========================================================================== */
  function createWorld(canvas, fullMode) {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -300, 500);
    const DIR = new THREE.Vector3(-1, 1.02, -1).normalize();
    const SIN = DIR.y;

    // Ground shadow-catcher plane (reveals CSS paper grid underneath)
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(1200, 1200),
      new THREE.ShadowMaterial({ opacity: 0.11 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Lighting (balanced so whites, ice-blue pads, and slate road keep crisp contrast)
    const hemi = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 0.88);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffffff, 1.02);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0008;
    sun.shadow.camera.left = -65;
    sun.shadow.camera.right = 65;
    sun.shadow.camera.top = 65;
    sun.shadow.camera.bottom = -65;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 210;
    scene.add(sun);
    scene.add(sun.target);

    const SL = new THREE.Vector3(-6, -60, 34).normalize();
    const SR = new THREE.Vector3().crossVectors(SL, new THREE.Vector3(0, 1, 0)).normalize();
    const SU = new THREE.Vector3().crossVectors(SR, SL).normalize();
    const TX = 130 / 2048;

    const M = createMaterials();
    const rng = makeRng(202608);
    const spinList = [];
    const buoysAnim = [];
    const lakesAnim = [];
    const wavesAnim = [];
    const cloudsAnim = [];
    const growItems = [];
    const labelAnchors = [];

    function registerGrow(obj, u, scaleTarget, growYOnly) {
      obj.userData.baseScale = scaleTarget || 1;
      obj.userData.u = u;
      obj.userData.gy = !!growYOnly;
      growItems.push(obj);
      scene.add(obj);
      return obj;
    }

    // --- 1. ROAD & FUTURE DASHED PATH ---
    scene.add(buildRibbon(U_RS, U_NOW + 3, RW + 0.34, 0.08, 0, M(PAL.shoulder, { flatShading: false, roughness: 0.95 })));
    scene.add(buildRibbon(U_RS, U_NOW + 3, RW, 0.11, 0, M(PAL.asphalt, { flatShading: false, roughness: 0.92 })));
    scene.add(buildRibbon(U_RS, U_NOW + 3, 0.06, 0.13, -(RW - 0.24), M(PAL.line, { flatShading: false })));
    scene.add(buildRibbon(U_RS, U_NOW + 3, 0.06, 0.13, RW - 0.24, M(PAL.line, { flatShading: false })));

    for (let u = U_RS; u < U_NOW; u += 3.2) {
      scene.add(buildRibbon(u, Math.min(U_NOW + 2, u + 1.5), 0.07, 0.13, 0, M(PAL.line, { flatShading: false })));
    }

    // Dashed Future Road (U_NOW + 3 to U_GOAL + 10)
    scene.add(buildRibbon(U_NOW + 3, U_GOAL + 10, RW, 0.03, 0, new THREE.MeshBasicMaterial({ color: PAL.oceanLight, transparent: true, opacity: 0.16 })));
    for (let u = U_NOW + 3.5; u < U_GOAL + 10; u += 2.0) {
      scene.add(buildRibbon(u, u + 1.0, 0.07, 0.05, -RW, new THREE.MeshBasicMaterial({ color: PAL.oceanBright })));
      scene.add(buildRibbon(u, u + 1.0, 0.07, 0.05, RW, new THREE.MeshBasicMaterial({ color: PAL.oceanBright })));
    }

    // Roadblock Barrier right before Stage 04
    const barrier = buildBarrier(M);
    const barPos = rpos(U_NOW + 2.8, 0);
    barrier.position.copy(barPos);
    barrier.rotation.y = roadHeading(U_NOW + 2.8);
    registerGrow(barrier, U_NOW + 2.8, 1, true);

    // --- 2. OCEAN SHORELINE & WAVES AROUND STAGE 02 (clear of road asphalt!) ---
    const seaCenter = rpos(102, 22);
    const beach = new THREE.Mesh(
      new THREE.CylinderGeometry(12.5, 13.5, 0.12, 24),
      M(PAL.sand, { flatShading: false, roughness: 0.95 })
    );
    beach.position.set(seaCenter.x, 0.04, seaCenter.z);
    beach.receiveShadow = true;
    scene.add(beach);

    const oceanWater = new THREE.Mesh(
      new THREE.CylinderGeometry(10.5, 11.2, 0.16, 24),
      M(PAL.oceanBright, { flatShading: false, roughness: 0.35 })
    );
    oceanWater.position.set(seaCenter.x + 0.6, 0.06, seaCenter.z + 0.8);
    oceanWater.receiveShadow = true;
    scene.add(oceanWater);

    for (let i = 0; i < 4; i++) {
      const wave = new THREE.Mesh(
        new THREE.BoxGeometry(6.5 - i * 0.9, 0.08, 0.32),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 })
      );
      wave.position.set(seaCenter.x + 0.5, 0.18, seaCenter.z + (i - 1.5) * 2.4);
      wave.rotation.y = -0.35;
      scene.add(wave);
      wavesAnim.push({ obj: wave, baseZ: wave.position.z, phase: i * 1.4 });
    }

    // Helper: clean walkway linking main road to landmark pads
    function addWalkway(u, offTarget) {
      const pRoad = rpos(u, offTarget < 0 ? -RW : RW);
      const pPad = rpos(u, offTarget);
      const dx = pPad.x - pRoad.x;
      const dz = pPad.z - pRoad.z;
      const dist = Math.hypot(dx, dz);
      const walk = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.06, dist),
        M(PAL.shoulder, { flatShading: false, roughness: 0.95 })
      );
      walk.position.set((pRoad.x + pPad.x) / 2, 0.04, (pRoad.z + pPad.z) / 2);
      walk.rotation.y = Math.atan2(dx, dz);
      walk.receiveShadow = true;
      scene.add(walk);
    }

    // --- 3. SIGNATURE 3D LANDMARKS & MILESTONES ---
    const FRONT_Y = 1.25 * Math.PI;
    const FACE_Y = 1.25 * Math.PI - 0.12;

    // 2-Column Highway Gantry Stage Signs
    const gates = [
      { u: 4, num: "01", title: "FPT University", period: "2021 – Early 2025", future: false },
      { u: 78, num: "02", title: "Coastal & Offshore Eng.", period: "2025 – 2026", future: false },
      { u: 144, num: "03", title: "Dendrite Intelligence Lab", period: "06.2026 – Present", future: false },
      { u: 202, num: "04", title: "Future Research Horizon", period: "M.Sc. · VLM & MoE", future: true }
    ];
    gates.forEach(gt => {
      const gMesh = buildGantry(M, gt.num, gt.title, gt.period, gt.future);
      const gp = rpos(gt.u, 0);
      gMesh.position.copy(gp);
      gMesh.rotation.y = FRONT_Y;
      registerGrow(gMesh, gt.u, 1, true);
    });

    // Stage 01: FPT University (u=20), FPT AI Quy Nhơn (u=38), akaOCR (u=46), Saigon Beer YOLOv8n (u=60)
    const fptCampus = buildCampusFPT(M, spinList);
    fptCampus.position.copy(rpos(20, -10.5));
    fptCampus.rotation.y = FACE_Y;
    addWalkway(20, -10.5);
    registerGrow(fptCampus, 20, 1, true);
    labelAnchors.push({ key: "place-fpt", text: "FPT University · 2021–2025", kind: "place", spotId: "ms-fpt", obj: fptCampus.userData.topMarker, u: 20 });

    const qnKiosk = buildKiosk(M, PAL.oceanBright);
    qnKiosk.position.copy(rpos(34, 7.5));
    qnKiosk.rotation.y = FACE_Y;
    registerGrow(qnKiosk, 34, 1, true);
    labelAnchors.push({ key: "ms-quynhon", text: "FPT AI Quy Nhơn · 2023", kind: "tap", spotId: "ms-quynhon", obj: qnKiosk.userData.topMarker, u: 34 });

    const akaKiosk = buildKiosk(M, PAL.oceanMid);
    akaKiosk.position.copy(rpos(50, 7.5));
    akaKiosk.rotation.y = FACE_Y;
    registerGrow(akaKiosk, 50, 1, true);
    labelAnchors.push({ key: "pj-akaocr", text: "akaOCR · TaTR > 80%", kind: "pin", spotId: "pj-akaocr", obj: akaKiosk.userData.topMarker, u: 50 });

    const beerKiosk = buildKiosk(M, PAL.gold);
    beerKiosk.position.copy(rpos(60, -7.8));
    beerKiosk.rotation.y = FACE_Y;
    registerGrow(beerKiosk, 60, 1, true);
    labelAnchors.push({ key: "pj-beer", text: "Saigon Beer · YOLOv8n (Early 2025)", kind: "pin", spotId: "pj-beer", obj: beerKiosk.userData.topMarker, u: 60 });

    // Stage 02: Institute of Coastal and Offshore Engineering (u=98) + Buoy + TOEIC (u=122)
    const marStation = buildMarineInstitute(M, spinList, buoysAnim);
    marStation.position.copy(rpos(98, -10.5));
    marStation.rotation.y = FACE_Y;
    addWalkway(98, -10.5);
    registerGrow(marStation, 98, 1, true);
    labelAnchors.push({ key: "place-icoe", text: "Institute of Coastal & Offshore Eng.", kind: "place", obj: marStation.userData.topMarker, u: 98 });

    const buoy = buildOffshoreBuoy(M, buoysAnim);
    buoy.position.set(seaCenter.x + 2, 0.15, seaCenter.z + 2.5);
    registerGrow(buoy, 102, 1, true);
    labelAnchors.push({ key: "pj-rag", text: "Agentic RAG (9 Users)", kind: "pin", spotId: "pj-rag", obj: buoy.userData.topMarker, u: 102 });

    const toeicKiosk = buildKiosk(M, PAL.gold);
    toeicKiosk.position.copy(rpos(122, -7.5));
    toeicKiosk.rotation.y = FACE_Y;
    registerGrow(toeicKiosk, 122, 1, true);
    labelAnchors.push({ key: "ms-toeic", text: "TOEIC 4-Skills · 07.2025", kind: "tap", spotId: "ms-toeic", obj: toeicKiosk.userData.topMarker, u: 122 });

    // Stage 03: AI VIET NAM Pre-Class (u=156) + Dendrite Lab (u=170) + PyTorch VLM (u=182)
    const aivnKiosk = buildKiosk(M, PAL.oceanLight);
    aivnKiosk.position.copy(rpos(156, 7.5));
    aivnKiosk.rotation.y = FACE_Y;
    registerGrow(aivnKiosk, 156, 1, true);
    labelAnchors.push({ key: "ms-aivn", text: "AI VIET NAM Pre-Class · 06.2026", kind: "tap", spotId: "ms-aivn", obj: aivnKiosk.userData.topMarker, u: 156 });

    const diLab = buildDendriteLab(M, spinList);
    diLab.position.copy(rpos(170, -10.5));
    diLab.rotation.y = FACE_Y;
    addWalkway(170, -10.5);
    registerGrow(diLab, 170, 1, true);
    labelAnchors.push({ key: "place-dilab", text: "Dendrite Intelligence Lab · 08.2026", kind: "place", spotId: "ms-dilab", obj: diLab.userData.topMarker, u: 170 });

    const vlmKiosk = buildKiosk(M, 0x38bdf8);
    vlmKiosk.position.copy(rpos(182, 7.5));
    vlmKiosk.rotation.y = FACE_Y;
    registerGrow(vlmKiosk, 182, 1, true);
    labelAnchors.push({ key: "pj-vlm", text: "PyTorch VLM · 10.2026", kind: "pin", spotId: "pj-vlm", obj: vlmKiosk.userData.topMarker, u: 182 });

    // Stage 04 Future Ghost Monuments (u=218, 236, 252)
    const ghostMsc = buildGhostMonument(M, 4.2, 4.8, 3.8, spinList, "msc");
    ghostMsc.position.copy(rpos(218, -9.5));
    ghostMsc.rotation.y = FACE_Y;
    registerGrow(ghostMsc, 218, 1, true);
    labelAnchors.push({ key: "fut-msc", text: "Master's Degree (M.Sc. in AI)", kind: "place", obj: ghostMsc.userData.topMarker, u: 218 });

    const ghostPaper = buildGhostMonument(M, 3.6, 5.2, 3.6, spinList, "paper");
    ghostPaper.position.copy(rpos(236, 9.5));
    ghostPaper.rotation.y = FACE_Y;
    registerGrow(ghostPaper, 236, 1, true);
    labelAnchors.push({ key: "fut-pub", text: "VLM & MoE Research", kind: "place", obj: ghostPaper.userData.topMarker, u: 236 });

    const ghostLead = buildGhostMonument(M, 4.0, 5.6, 4.0, spinList, "star");
    ghostLead.position.copy(rpos(252, -9.0));
    ghostLead.rotation.y = FACE_Y;
    registerGrow(ghostLead, 252, 1, true);
    labelAnchors.push({ key: "fut-lead", text: "AI Researcher & Team Leadership", kind: "place", obj: ghostLead.userData.topMarker, u: 252 });

    // --- 4. SCATTERED LUSH VEGETATION, LAKES, MOUNTAINS & CLOUDS ---
    const claimed = [];
    // Protect landmark footprints
    [
      [20, -10.5, 7.5], [34, 7.5, 4.5], [50, 7.5, 4.5], [60, -7.8, 4.5], [98, -10.5, 7.5], [102, 22, 14.5],
      [122, -7.5, 4.5], [156, 7.5, 4.5], [170, -10.5, 7.5], [182, 7.5, 4.5],
      [218, -9.5, 6], [236, 9.5, 6], [252, -9.0, 6]
    ].forEach(([u, off, rad]) => {
      const p = rpos(u, off);
      claimed.push({ x: p.x, z: p.z, r: rad });
    });

    function isFree(wx, wz, minR) {
      for (const c of claimed) {
        if (Math.hypot(wx - c.x, wz - c.z) < c.r + minR) return false;
      }
      return true;
    }

    // Scenic Lakes
    [[60, -14], [134, 15]].forEach(([lu, loff]) => {
      const lp = rpos(lu, loff);
      if (isFree(lp.x, lp.z, 5.5)) {
        const lake = buildLake(M, rng, lakesAnim);
        lake.position.copy(lp);
        registerGrow(lake, lu, 1, false);
        claimed.push({ x: lp.x, z: lp.z, r: 6.0 });
      }
    });

    // Distant Rolling Mountains
    for (let u = -10; u <= U_GOAL + 10; u += 22) {
      const side = rng() > 0.5 ? 1 : -1;
      const mp = rpos(u, side * (22 + rng() * 10));
      if (isFree(mp.x, mp.z, 7.5)) {
        const mtn = buildMountain(M, rng);
        mtn.position.copy(mp);
        registerGrow(mtn, u, 0.9 + rng() * 0.35, false);
        claimed.push({ x: mp.x, z: mp.z, r: 8.0 });
      }
    }

    // Abundant Trees & Shrubs along both sides of the road
    for (let u = U_RS + 6; u <= U_GOAL + 24; u += 2.8) {
      for (let side of [-1, 1]) {
        if (rng() < 0.32) continue;
        const dist = 5.4 + rng() * 13;
        const tp = rpos(u, side * dist);
        if (isFree(tp.x, tp.z, 2.0)) {
          const tree = buildTree(M, rng, rng());
          tree.position.copy(tp);
          tree.rotation.y = rng() * Math.PI * 2;
          registerGrow(tree, u, 0.75 + rng() * 0.5, false);
          claimed.push({ x: tp.x, z: tp.z, r: 1.8 });
        }
      }
    }

    // Soft Floating Clouds strictly along the outer scenic margins (never crossing over road, Chibi, or signs)
    let cloudIdx = 0;
    for (let u = 6; u <= U_GOAL + 15; u += 26) {
      const side = cloudIdx % 2 === 0 ? 1 : -1;
      cloudIdx++;
      const off = side * (28 + rng() * 12);
      const cp = rpos(u, off);
      const cld = buildCloud(M, rng);
      cld.position.set(cp.x, 10.5 + rng() * 2.5, cp.z);
      scene.add(cld);
      cloudsAnim.push({ obj: cld, baseX: cp.x, baseZ: cp.z, speed: 0.25 + rng() * 0.2, phase: rng() * 10 });
    }

    // --- 5. OUR 3D CHIBI CHARACTER ---
    const chibi = buildChibi3D(M);
    chibi.scale.setScalar(1.2);
    scene.add(chibi);

    return {
      renderer, scene, cam, sun, SR, SU, TX, DIR, SIN,
      chibi, spinList, buoysAnim, lakesAnim, wavesAnim, cloudsAnim, growItems, labelAnchors
    };
  }

  /* ==========================================================================
     MOUNT TEASER ON INDEX.HTML
     ========================================================================== */
  function mountTeaser(container) {
    const canvas = container.querySelector("canvas");
    if (!canvas || typeof THREE === "undefined") return;

    const w = createWorld(canvas, false);
    let u = 10;
    let walkPhase = 0;
    let timeSec = 0;
    let lastTs = performance.now();
    let VH = 18;

    function resize() {
      const rect = container.getBoundingClientRect();
      const W = Math.max(1, rect.width);
      const H = Math.max(1, rect.height);
      const a = W / H;
      VH = Math.max(13.5, 19.5 / a);
      w.cam.left = (-VH * a) / 2;
      w.cam.right = (VH * a) / 2;
      w.cam.top = VH / 2;
      w.cam.bottom = -VH / 2;
      w.cam.updateProjectionMatrix();
      w.renderer.setSize(W, H, false);
    }
    window.addEventListener("resize", resize);
    resize();

    const look = new THREE.Vector3();

    function frame(ts) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      timeSec += dt;

      u += dt * 4.8;
      if (u > U_NOW - 4) u = 8;

      walkPhase += dt * 9.5;
      const stage = STAGES.find(s => u >= s.uStart && u < s.uEnd) || STAGES[0];
      w.chibi.userData.setOutfit(stage.outfit);

      const cp = rpos(u, 0);
      w.chibi.position.copy(cp);
      w.chibi.position.y = 0.12;
      w.chibi.rotation.y = roadHeading(u);

      // Smooth continuous walk gait
      const ud = w.chibi.userData;
      ud.leftLegPivot.rotation.x = Math.sin(walkPhase) * 0.55;
      ud.rightLegPivot.rotation.x = -Math.sin(walkPhase) * 0.55;
      ud.leftArmPivot.rotation.x = -Math.sin(walkPhase) * 0.45;
      ud.rightArmPivot.rotation.x = Math.sin(walkPhase) * 0.45;
      ud.bodyPivot.position.y = Math.abs(Math.sin(walkPhase)) * 0.08;

      // Shift camera target slightly LEFT on screen (+R2, -R2) so road & Chibi stay visible on the right side
      const W = container.clientWidth;
      const sh = W >= 960 ? 3.8 : 0;
      const cPos = rpos(u + 2.5, 0);
      look.set(cPos.x + R2 * sh, 0, cPos.z - R2 * sh);
      w.cam.position.copy(look).addScaledVector(w.DIR, 160);
      w.cam.lookAt(look);

      // Snap directional shadow to texel grid
      const lx = Math.round(look.x / w.TX) * w.TX;
      const lz = Math.round(look.z / w.TX) * w.TX;
      w.sun.target.position.set(lx, 0, lz);
      w.sun.position.set(lx + 6, 60, lz - 34);

      // Scenery animations
      w.growItems.forEach(o => {
        const k = ease((u + 28 - o.userData.u) / 10);
        const s = o.userData.baseScale;
        o.visible = k > 0 && o.userData.u > u - 26;
        if (o.visible) {
          if (o.userData.gy) o.scale.set(s, Math.max(0.001, k * s), s);
          else o.scale.setScalar(Math.max(0.001, k * s));
        }
      });

      w.spinList.forEach(sp => {
        sp.obj.rotation.y += dt * sp.speed;
      });
      w.buoysAnim.forEach(b => {
        b.obj.position.y = 0.15 + Math.sin(timeSec * 1.5 + b.phase) * 0.12;
      });

      w.renderer.render(w.scene, w.cam);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ==========================================================================
     MOUNT FULL SCROLLYTELLING JOURNEY ON JOURNEY.HTML
     ========================================================================== */
  function mountFull(root) {
    const canvas = root.querySelector(".j3d-canvas");
    const labelsLayer = root.querySelector(".j3d-labels");
    const cardEl = root.querySelector(".j3d-card");
    const pillsEl = root.querySelector(".j3d-stage-pills");
    if (!canvas || !cardEl || typeof THREE === "undefined") return;

    const w = createWorld(canvas, true);
    let uTarget = U_START;
    let uSmooth = U_START;
    let activeStageIdx = -1;
    let activeSpotId = null;
    let cardExpanded = false;
    let walkPhase = 0;
    let walkAmp = 0;
    let timeSec = 0;
    let lastTs = performance.now();
    let VH = 28;

    const labelEls = new Map();

    // Quick-jump stage pills
    if (pillsEl) {
      pillsEl.innerHTML = STAGES.map((st, idx) => `
        <button class="j3d-stage-pill" data-stage="${idx}">${st.shortLabel}</button>
      `).join("");

      pillsEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".j3d-stage-pill");
        if (!btn) return;
        const idx = parseInt(btn.dataset.stage, 10);
        scrollToU(STAGES[idx].uMain);
      });
    }

    function scrollToU(targetU) {
      const rect = root.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const scrollable = root.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const frac = Math.max(0, Math.min(1, (targetU - U_START) / (U_END - U_START)));
      window.scrollTo({ top: docTop + frac * scrollable, behavior: "smooth" });
    }

    function computeScrollU() {
      const rect = root.getBoundingClientRect();
      const scrollable = root.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return U_START;
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));
      if (p > 0.015) root.classList.add("moved");
      else root.classList.remove("moved");
      return U_START + p * (U_END - U_START);
    }

    function renderCard() {
      if (activeSpotId && SPOTLIGHTS[activeSpotId]) {
        const sp = SPOTLIGHTS[activeSpotId];
        const st = STAGES[sp.stageIdx];
        cardEl.classList.remove("next");
        cardEl.innerHTML = `
          <div class="k"><span class="stage-badge">${sp.kind}</span><span>Stage ${st.num} / 04 · ${sp.dates}</span></div>
          <h3>${sp.title}</h3>
          <p class="summary">${sp.summary}</p>
          <button class="more-btn" data-action="toggle-more">${cardExpanded ? "Less ↑" : "Details & Impact ↓"}</button>
          <p class="lesson"><span>${sp.lessonTitle}</span>${sp.lesson}</p>
          <div class="spot-actions">
            <button class="back-btn" data-action="back-stage">← Back to stage</button>
            ${sp.href ? `<a class="go-btn" href="${sp.href}">View on Portfolio →</a>` : ""}
          </div>
        `;
      } else {
        const st = STAGES[Math.max(0, activeStageIdx)];
        cardEl.classList.toggle("next", !!st.future);
        const itemsHtml = st.items.length
          ? `<div class="pj-label">Key Milestones &amp; Projects</div>
             <div class="pj">
               ${st.items.map(it => `<button class="pj-btn" data-spot="${it.id}"><span>${it.label}</span><span>→</span></button>`).join("")}
             </div>`
          : "";

        cardEl.innerHTML = `
          <div class="k"><span class="stage-badge">Stage ${st.num}</span><span>${st.num} / 04 · ${st.period}</span></div>
          <h3>${st.title}</h3>
          <p class="summary">${st.summary}</p>
          <button class="more-btn" data-action="toggle-more">${cardExpanded ? "Less ↑" : "More insights ↓"}</button>
          <p class="lesson"><span>${st.lessonTitle}</span>${st.lesson}</p>
          ${itemsHtml}
        `;
      }
      cardEl.classList.toggle("full", cardExpanded);
    }

    cardEl.addEventListener("click", (e) => {
      const act = e.target.closest("[data-action]");
      if (act) {
        const type = act.dataset.action;
        if (type === "toggle-more") {
          cardExpanded = !cardExpanded;
          cardEl.classList.toggle("full", cardExpanded);
          act.textContent = cardExpanded ? "Less ↑" : (activeSpotId ? "Details & Impact ↓" : "More insights ↓");
        } else if (type === "back-stage") {
          activeSpotId = null;
          cardExpanded = false;
          renderCard();
        }
        return;
      }

      const spotBtn = e.target.closest("[data-spot]");
      if (spotBtn) {
        const sid = spotBtn.dataset.spot;
        if (SPOTLIGHTS[sid]) {
          activeSpotId = sid;
          cardExpanded = true;
          scrollToU(SPOTLIGHTS[sid].u);
          renderCard();
        }
      }
    });

    labelsLayer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-spot]");
      if (btn) {
        const sid = btn.dataset.spot;
        if (SPOTLIGHTS[sid]) {
          activeSpotId = sid;
          cardExpanded = true;
          scrollToU(SPOTLIGHTS[sid].u);
          renderCard();
        }
      }
    });

    function resize() {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const a = W / H;
      const mob = W < 860;
      // Closer, richer zoom than Ninh's default so Chibi & scenery feel detailed
      VH = mob ? Math.max(24, 22 / a) : Math.max(24, 34 / a);
      w.cam.left = (-VH * a) / 2;
      w.cam.right = (VH * a) / 2;
      w.cam.top = VH / 2;
      w.cam.bottom = -VH / 2;
      w.cam.updateProjectionMatrix();
      w.renderer.setSize(W, H, false);
    }
    window.addEventListener("resize", resize);
    resize();

    const tmpVec = new THREE.Vector3();
    const look = new THREE.Vector3();

    const navEl = document.querySelector(".nav-bar");
    const hintEl = root.querySelector(".j3d-hint");

    function padRect(rect, pad, extraBottom) {
      return {
        left: rect.left - pad,
        right: rect.right + pad,
        top: rect.top - pad,
        bottom: rect.bottom + pad + (extraBottom || 0)
      };
    }

    function updateLabels(uc2, W, H) {
      const placed = [padRect(cardEl.getBoundingClientRect(), 14)];
      if (navEl) placed.push(padRect(navEl.getBoundingClientRect(), 12));
      if (pillsEl) placed.push(padRect(pillsEl.getBoundingClientRect(), 12));
      if (hintEl && !root.classList.contains("moved")) {
        placed.push(padRect(hintEl.getBoundingClientRect(), 10));
      }

      w.labelAnchors.forEach(a => {
        let el = labelEls.get(a.key);
        if (!el) {
          el = document.createElement(a.spotId ? "button" : "div");
          if (a.kind === "pin") {
            el.className = "j3d-pin";
            el.innerHTML = `<span class="pin-badge">PROJECT</span><span>${a.text}</span><span>→</span>`;
          } else {
            el.className = `j3d-ms ${a.kind === "place" ? "place" : "tap"}`;
            el.textContent = a.text;
          }
          if (a.spotId) el.dataset.spot = a.spotId;
          labelsLayer.appendChild(el);
          labelEls.set(a.key, el);
        }

        // Project 3D anchor to 2D screen coordinates
        a.obj.getWorldPosition(tmpVec);
        tmpVec.project(w.cam);

        const sx = (tmpVec.x * 0.5 + 0.5) * W;
        const sy = (-tmpVec.y * 0.5 + 0.5) * H;

        const inRange = Math.abs(a.u - uc2) < 40;
        const inBounds = sx > 52 && sx < W - 52 && sy > 136 && sy < H - 40;

        if (!inRange || !inBounds) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        el.style.left = `${sx}px`;
        el.style.top = `${sy}px`;

        const r = el.getBoundingClientRect();
        const rWithStem = { left: r.left, right: r.right, top: r.top, bottom: r.bottom + 22 };
        const collides = placed.some(b => !(rWithStem.right < b.left || rWithStem.left > b.right || rWithStem.bottom < b.top || rWithStem.top > b.bottom));

        if (collides) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
        } else {
          el.style.opacity = "1";
          el.style.pointerEvents = a.spotId ? "auto" : "none";
          placed.push(padRect(r, 8, 24));
        }
      });
    }

    function frame(ts) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      timeSec += dt;

      uTarget = computeScrollU();
      const diff = uTarget - uSmooth;
      uSmooth += diff * Math.min(1, dt * 4.5);

      // CRITICAL STAGE 04 LOGIC:
      // Chibi stops smoothly at U_NOW (right before barrier), while camera (uSmooth) keeps gliding forward!
      const uc = Math.min(uSmooth, U_NOW);
      const prevUc = w.chibi.userData.prevUc !== undefined ? w.chibi.userData.prevUc : uc;
      const charSpeed = Math.abs(uc - prevUc) / Math.max(0.001, dt);
      w.chibi.userData.prevUc = uc;

      // Smooth blended walking amplitude (eliminates jerky snapping!)
      const targetAmp = charSpeed > 0.25 ? Math.min(1, charSpeed / 8) : 0;
      walkAmp += (targetAmp - walkAmp) * Math.min(1, dt * 8);
      walkPhase += dt * (4 + charSpeed * 0.8);

      // Determine active stage from camera/scroll progress (switches to Stage 04 past U_NOW + 1.5)
      let st = STAGES[0];
      for (let i = STAGES.length - 1; i >= 0; i--) {
        if (uSmooth >= STAGES[i].uStart) { st = STAGES[i]; break; }
      }
      if (st.index !== activeStageIdx) {
        activeStageIdx = st.index;
        activeSpotId = null;
        cardExpanded = false;
        renderCard();

        if (pillsEl) {
          pillsEl.querySelectorAll(".j3d-stage-pill").forEach((p, i) => {
            p.classList.toggle("active", i === activeStageIdx);
          });
        }
      }

      // Position Chibi along road at clamped `uc`
      const charStage = STAGES.find(s => uc >= s.uStart && uc < s.uEnd) || STAGES[2];
      w.chibi.userData.setOutfit(charStage.outfit);

      const cp = rpos(uc, 0);
      w.chibi.position.copy(cp);
      w.chibi.position.y = 0.12;
      w.chibi.rotation.y = roadHeading(uc);

      // Silky smooth blended walking & breathing pose
      const ud = w.chibi.userData;
      ud.leftLegPivot.rotation.x = walkAmp * Math.sin(walkPhase) * 0.55;
      ud.rightLegPivot.rotation.x = -walkAmp * Math.sin(walkPhase) * 0.55;
      ud.leftArmPivot.rotation.x = -walkAmp * Math.sin(walkPhase) * 0.45;
      ud.rightArmPivot.rotation.x = walkAmp * Math.sin(walkPhase) * 0.45;
      const idleBreath = (1 - walkAmp) * Math.sin(timeSec * 2.2) * 0.025;
      ud.bodyPivot.position.y = walkAmp * Math.abs(Math.sin(walkPhase)) * 0.08 + idleBreath;

      // Camera leads uSmooth (unclamped!) so user can scroll past barrier into Stage 04 future
      const W = window.innerWidth;
      const H = window.innerHeight;
      const desktop = W >= 900;
      const ahead = desktop ? 2.2 : 3.4;
      const uc2 = uSmooth + ahead;

      // Shift camera target slightly LEFT on screen (+R2, -R2) so road & Chibi stay cleanly right of the bottom-left .j3d-card
      const shL = W >= 1450 ? 2.6 : (desktop ? 3.8 : 0);
      const lookRoad = rpos(uc2, 0);
      look.set(lookRoad.x + R2 * shL, 0, lookRoad.z - R2 * shL);

      w.cam.position.copy(look).addScaledVector(w.DIR, 160);
      w.cam.lookAt(look);

      // Snap shadows to texel grid
      const lx = Math.round(look.x / w.TX) * w.TX;
      const lz = Math.round(look.z / w.TX) * w.TX;
      w.sun.target.position.set(lx, 0, lz);
      w.sun.position.set(lx + 6, 60, lz - 34);

      // Pop-up entrance culling & animations
      const half = (VH / 2) / w.SIN;
      const lo = uc2 + half * 0.96;
      const hi = uc2 - half - 22;

      w.growItems.forEach(o => {
        const k = ease((lo + 2 - o.userData.u) / 9);
        const s = o.userData.baseScale;
        o.visible = k > 0 && o.userData.u > hi;
        if (o.visible) {
          if (o.userData.gy) o.scale.set(s, Math.max(0.001, k * s), s);
          else o.scale.setScalar(Math.max(0.001, k * s));
        }
      });

      w.spinList.forEach(sp => {
        sp.obj.rotation.y += dt * sp.speed;
        if (sp.bob) {
          sp.obj.position.y += Math.sin(timeSec * 2 + sp.obj.position.x) * 0.003;
        }
      });

      w.buoysAnim.forEach(b => {
        b.obj.position.y = 0.15 + Math.sin(timeSec * 1.5 + b.phase) * 0.12;
        b.obj.rotation.z = Math.sin(timeSec * 1.2 + b.phase) * 0.04;
      });

      w.wavesAnim.forEach(wv => {
        wv.obj.position.z = wv.baseZ + Math.sin(timeSec * 1.3 + wv.phase) * 0.7;
        wv.obj.material.opacity = 0.35 + 0.3 * Math.sin(timeSec * 1.5 + wv.phase);
      });

      w.lakesAnim.forEach(lk => {
        const rp = (timeSec * 0.45 + lk.phase) % 1;
        lk.ripple.scale.setScalar(0.5 + rp * 2.2);
        lk.ripple.material.opacity = (1 - rp) * 0.5;
        const jp = Math.max(0, Math.sin(timeSec * 2.2 + lk.phase));
        lk.fish.position.y = 0.15 + jp * 0.65;
      });

      w.cloudsAnim.forEach(cl => {
        const drift = Math.sin(timeSec * cl.speed + cl.phase) * 1.1;
        cl.obj.position.x = cl.baseX - R2 * drift;
        cl.obj.position.z = cl.baseZ - R2 * drift;
      });

      w.renderer.render(w.scene, w.cam);
      updateLabels(uc2, W, H);
      requestAnimationFrame(frame);
    }

    if (window.location.hash) {
      const m = window.location.hash.match(/^#stage-(\d)$/);
      if (m) {
        const idx = parseInt(m[1], 10) - 1;
        if (STAGES[idx]) {
          setTimeout(() => scrollToU(STAGES[idx].uMain), 180);
        }
      }
    }

    renderCard();
    requestAnimationFrame(frame);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('[data-j3d="teaser"]').forEach(mountTeaser);
    document.querySelectorAll('[data-j3d="full"]').forEach(mountFull);
  });
})();
