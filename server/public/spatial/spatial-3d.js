/**
 * AVENTA SPATIAL 3D WEBGL ENGINE
 * Powered by Three.js & TWEEN.js
 */

(function () {
  const canvas = document.getElementById('hero-webgl-canvas');
  if (!canvas) return;

  // Scene & Camera
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x121316, 0.045);

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / (window.innerHeight * 0.94), 0.1, 1000);
  camera.position.set(0, 2.2, 7.8);

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Controls
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxDistance = 13;
  controls.minDistance = 3.2;
  controls.maxPolarAngle = Math.PI / 2 + 0.08;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.1;

  // Studio Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
  scene.add(ambientLight);

  const keySpot = new THREE.SpotLight(0xfff6ec, 4.2);
  keySpot.position.set(5, 8, 5);
  keySpot.angle = Math.PI / 5;
  keySpot.penumbra = 0.8;
  keySpot.castShadow = true;
  keySpot.shadow.mapSize.width = 2048;
  keySpot.shadow.mapSize.height = 2048;
  scene.add(keySpot);

  const brassRim = new THREE.PointLight(0xcdb07a, 3.8, 14);
  brassRim.position.set(-6, 3, -4);
  scene.add(brassRim);

  const fillLight = new THREE.DirectionalLight(0xdbe3ed, 1.2);
  fillLight.position.set(0, 4, 6);
  scene.add(fillLight);

  // Reflective Studio Floor
  const floorGeo = new THREE.PlaneGeometry(32, 32);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x0f1013,
    roughness: 0.38,
    metalness: 0.55
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.8;
  floor.receiveShadow = true;
  scene.add(floor);

  // Concentric Pedestal Glow Rings
  const ringGeo = new THREE.RingGeometry(2.8, 2.84, 64);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xcdb07a, side: THREE.DoubleSide, transparent: true, opacity: 0.35 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -1.79;
  scene.add(ring);

  // --- FINISH MATERIALS & PRESETS ---
  const finishPresets = {
    rosegold: {
      name: "PVD Rose Gold",
      color: 0xd68574,
      metalness: 0.95,
      roughness: 0.18,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15
    },
    gold: {
      name: "PVD Brush Gold",
      color: 0xd9b35b,
      metalness: 0.94,
      roughness: 0.28,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2
    },
    black: {
      name: "Jet Black PVD",
      color: 0x1d1e21,
      metalness: 0.88,
      roughness: 0.45,
      clearcoat: 0.2,
      clearcoatRoughness: 0.3
    },
    chrome: {
      name: "Mirror Chrome",
      color: 0xf5f7fa,
      metalness: 0.98,
      roughness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.05
    },
    satin: {
      name: "Satin Stainless Steel",
      color: 0xc4c7cc,
      metalness: 0.92,
      roughness: 0.38,
      clearcoat: 0.3,
      clearcoatRoughness: 0.2
    }
  };

  let activeFinishKey = 'rosegold';
  const metalMaterial = new THREE.MeshPhysicalMaterial(finishPresets.rosegold);

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.1,
    roughness: 0.1,
    transmission: 0.9,
    transparent: true,
    opacity: 0.65,
    ior: 1.52,
    thickness: 0.5
  });

  // --- PROCEDURAL 3D HARDWARE MODELS ---
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const models = {};

  // 1. TOWEL RACK MODEL
  function buildTowelRack() {
    const group = new THREE.Group();
    group.name = "towelRack";

    const wallMounts = new THREE.Group();
    const frame = new THREE.Group();
    const rods = new THREE.Group();
    const lowerBar = new THREE.Group();

    group.add(wallMounts);
    group.add(frame);
    group.add(rods);
    group.add(lowerBar);

    // Flanges
    const flangeGeo = new THREE.CylinderGeometry(0.28, 0.32, 0.12, 32);
    const leftFlange = new THREE.Mesh(flangeGeo, metalMaterial);
    leftFlange.rotation.x = Math.PI / 2;
    leftFlange.position.set(-2.0, 0, -1.0);
    leftFlange.castShadow = true;
    wallMounts.add(leftFlange);

    const rightFlange = leftFlange.clone();
    rightFlange.position.set(2.0, 0, -1.0);
    wallMounts.add(rightFlange);

    // Frame Side Arms
    const armGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.2, 24);
    const leftArm = new THREE.Mesh(armGeo, metalMaterial);
    leftArm.rotation.x = Math.PI / 2;
    leftArm.position.set(-2.0, 0, -0.4);
    leftArm.castShadow = true;
    frame.add(leftArm);

    const rightArm = leftArm.clone();
    rightArm.position.set(2.0, 0, -0.4);
    frame.add(rightArm);

    // Front connector bar
    const frontBarGeo = new THREE.CylinderGeometry(0.09, 0.09, 4.08, 32);
    const frontBar = new THREE.Mesh(frontBarGeo, metalMaterial);
    frontBar.rotation.z = Math.PI / 2;
    frontBar.position.set(0, 0, 0.2);
    frontBar.castShadow = true;
    frame.add(frontBar);

    // 4 Upper Shelf Rods
    const rodGeo = new THREE.CylinderGeometry(0.055, 0.055, 3.96, 32);
    for (let i = 0; i < 4; i++) {
      const rod = new THREE.Mesh(rodGeo, metalMaterial);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(0, 0.04, -0.75 + (i * 0.24));
      rod.castShadow = true;
      rods.add(rod);
    }

    // Lower Drying Bar
    const dropGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.45, 24);
    const leftDrop = new THREE.Mesh(dropGeo, metalMaterial);
    leftDrop.position.set(-1.85, -0.28, 0.0);
    lowerBar.add(leftDrop);

    const rightDrop = leftDrop.clone();
    rightDrop.position.set(1.85, -0.28, 0.0);
    lowerBar.add(rightDrop);

    const lowerBarGeo = new THREE.CylinderGeometry(0.075, 0.075, 3.8, 32);
    const lowBar = new THREE.Mesh(lowerBarGeo, metalMaterial);
    lowBar.rotation.z = Math.PI / 2;
    lowBar.position.set(0, -0.48, 0.0);
    lowBar.castShadow = true;
    lowerBar.add(lowBar);

    group.subGroups = { wallMounts, frame, rods, lowerBar };
    return group;
  }

  // 2. GLASS CORNER SHELF MODEL
  function buildGlassCorner() {
    const group = new THREE.Group();
    group.name = "glassCorner";

    // 8mm Triangular Glass Shelf with Chamfer
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(2.4, 0);
    shape.quadraticCurveTo(2.4, 2.4, 0, 2.4);
    shape.lineTo(0, 0);

    const extrudeSettings = { depth: 0.12, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.02, bevelThickness: 0.02 };
    const glassGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    const glassMesh = new THREE.Mesh(glassGeo, glassMaterial);
    glassMesh.rotation.x = Math.PI / 2;
    glassMesh.position.set(-1.2, 0, -1.2);
    glassMesh.castShadow = true;
    group.add(glassMesh);

    // Heavy Brass Clamps
    const clampGeo = new THREE.BoxGeometry(0.24, 0.35, 0.32);
    const clamp1 = new THREE.Mesh(clampGeo, metalMaterial);
    clamp1.position.set(-1.1, 0, 0.2);
    clamp1.castShadow = true;
    group.add(clamp1);

    const clamp2 = clamp1.clone();
    clamp2.position.set(0.2, 0, -1.1);
    group.add(clamp2);

    // Curved Safety Guard Rail
    const railCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(1.1, 0.25, -1.1),
      new THREE.Vector3(1.4, 0.25, 1.4),
      new THREE.Vector3(-1.1, 0.25, 1.1)
    );
    const railGeo = new THREE.TubeGeometry(railCurve, 32, 0.04, 16, false);
    const rail = new THREE.Mesh(railGeo, metalMaterial);
    rail.castShadow = true;
    group.add(rail);

    group.subGroups = { glass: glassMesh, clamps: [clamp1, clamp2], rail };
    return group;
  }

  // 3. LIQUID SOAP DISPENSER MODEL
  function buildSoapDispenser() {
    const group = new THREE.Group();
    group.name = "soapDispenser";

    // Wall Bracket
    const wallFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.1, 32), metalMaterial);
    wallFlange.rotation.x = Math.PI / 2;
    wallFlange.position.set(0, 0, -0.9);
    group.add(wallFlange);

    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.9, 24), metalMaterial);
    arm.rotation.x = Math.PI / 2;
    arm.position.set(0, 0, -0.45);
    group.add(arm);

    const ringBracket = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.08, 16, 48), metalMaterial);
    ringBracket.rotation.x = Math.PI / 2;
    ringBracket.position.set(0, 0, 0);
    group.add(ringBracket);

    // Frosted Glass Bottle
    const bottleGeo = new THREE.CylinderGeometry(0.64, 0.64, 1.6, 32);
    const bottle = new THREE.Mesh(bottleGeo, glassMaterial);
    bottle.position.set(0, 0.2, 0);
    bottle.castShadow = true;
    group.add(bottle);

    // Brass Pump Head & Nozzle
    const pumpCap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.25, 32), metalMaterial);
    pumpCap.position.set(0, 1.1, 0);
    group.add(pumpCap);

    const pumpStem = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 24), metalMaterial);
    pumpStem.position.set(0, 1.45, 0);
    group.add(pumpStem);

    const pumpHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.5), metalMaterial);
    pumpHead.position.set(0, 1.7, 0.1);
    group.add(pumpHead);

    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.4, 16), metalMaterial);
    nozzle.rotation.x = Math.PI / 3;
    nozzle.position.set(0, 1.62, 0.42);
    group.add(nozzle);

    group.subGroups = { bottle, pump: [pumpCap, pumpStem, pumpHead, nozzle] };
    return group;
  }

  // 4. COMMERCIAL SAFETY GRAB BAR MODEL
  function buildGrabBar() {
    const group = new THREE.Group();
    group.name = "grabBar";

    // 18" Heavy Tubular SS 304 Bar
    const mainBarGeo = new THREE.CylinderGeometry(0.16, 0.16, 4.2, 32);
    const mainBar = new THREE.Mesh(mainBarGeo, metalMaterial);
    mainBar.rotation.z = Math.PI / 2;
    mainBar.castShadow = true;
    group.add(mainBar);

    // Textured Knurled Anti-slip Sleeve
    const knurlGeo = new THREE.CylinderGeometry(0.175, 0.175, 2.4, 32);
    const knurlMat = metalMaterial.clone();
    knurlMat.roughness = 0.85;
    const knurlSleeve = new THREE.Mesh(knurlGeo, knurlMat);
    knurlSleeve.rotation.z = Math.PI / 2;
    group.add(knurlSleeve);

    // Left and Right 90-degree Wall Mount Elbows
    const elbowGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.7, 24);
    const leftElbow = new THREE.Mesh(elbowGeo, metalMaterial);
    leftElbow.rotation.x = Math.PI / 2;
    leftElbow.position.set(-2.0, 0, -0.35);
    group.add(leftElbow);

    const rightElbow = leftElbow.clone();
    rightElbow.position.set(2.0, 0, -0.35);
    group.add(rightElbow);

    // Concealed Flange Covers
    const flangeGeo = new THREE.CylinderGeometry(0.38, 0.42, 0.14, 32);
    const leftFlange = new THREE.Mesh(flangeGeo, metalMaterial);
    leftFlange.rotation.x = Math.PI / 2;
    leftFlange.position.set(-2.0, 0, -0.7);
    leftFlange.castShadow = true;
    group.add(leftFlange);

    const rightFlange = leftFlange.clone();
    rightFlange.position.set(2.0, 0, -0.7);
    group.add(rightFlange);

    group.subGroups = { bar: mainBar, knurl: knurlSleeve, flanges: [leftFlange, rightFlange] };
    return group;
  }

  // 5. 4-IN-1 ARCHITECTURAL KHUTI
  function buildKhuti() {
    const group = new THREE.Group();
    group.name = "khuti";

    // Heavy Mounting Backing Plate
    const plateGeo = new THREE.BoxGeometry(4.2, 0.48, 0.14);
    const plate = new THREE.Mesh(plateGeo, metalMaterial);
    plate.castShadow = true;
    group.add(plate);

    // 4 CNC Square Hooks
    const hookGeo = new THREE.BoxGeometry(0.24, 0.45, 0.45);
    for (let i = 0; i < 4; i++) {
      const hook = new THREE.Mesh(hookGeo, metalMaterial);
      hook.position.set(-1.5 + (i * 1.0), -0.05, 0.28);
      hook.castShadow = true;
      group.add(hook);

      const tip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.14), metalMaterial);
      tip.position.set(-1.5 + (i * 1.0), 0.18, 0.44);
      group.add(tip);
    }

    return group;
  }

  // Register all models
  models.towelRack = buildTowelRack();
  models.glassCorner = buildGlassCorner();
  models.soapDispenser = buildSoapDispenser();
  models.grabBar = buildGrabBar();
  models.khuti = buildKhuti();

  // Initial model
  let currentModelKey = 'towelRack';
  rootGroup.add(models.towelRack);

  // Model Specs metadata dictionary
  const modelSpecs = {
    towelRack: {
      name: "Rachnam 24” Towel Rack",
      code: "MODEL: RCH-06 · SS 304",
      grade: "Austenitic SS 304 Alloy",
      load: "45 kg Dynamic Tested",
      coating: "Multi-Layer Vacuum PVD",
      mfg: "Rajkot, Gujarat - 360 002"
    },
    glassCorner: {
      name: "Beveled Glass Corner Shelf",
      code: "MODEL: VZ-01 · 8MM TOUGHENED",
      grade: "Diamond-Cut Tempered Glass & Brass",
      load: "25 kg Load Capacity",
      coating: "PVD Guard Rail + Polished Edges",
      mfg: "Rajkot, Gujarat - 360 002"
    },
    soapDispenser: {
      name: "Brass Pump Soap Dispenser",
      code: "MODEL: RCH-11 · FROSTED GLASS",
      grade: "SS 304 Ring & Heavy Brass Pump",
      load: "Leak-Proof Tested (100k cycles)",
      coating: "Vacuum PVD / High Gloss Mirror",
      mfg: "Rajkot, Gujarat - 360 002"
    },
    grabBar: {
      name: "18” Designer Safety Grab Bar",
      code: "MODEL: VZ-5408 · SS 304 HEAVY",
      grade: "Solid Thick-Wall Austenitic Steel",
      load: "150+ kg Accessible Safety Rated",
      coating: "Knurled Anti-Slip Texture + PVD",
      mfg: "Rajkot, Gujarat - 360 002"
    },
    khuti: {
      name: "4-in-1 Multipurpose Khuti",
      code: "MODEL: VZ-5409 · QUAD HOOK",
      grade: "CNC Machined Brass & SS 304",
      load: "30 kg Combined Load Capacity",
      coating: "PVD Gold / Jet Black / Chrome",
      mfg: "Rajkot, Gujarat - 360 002"
    }
  };

  // --- PUBLIC API EXPORTS FOR HTML CONTROLS ---

  window.switchSpatialModel = function (key, btnElem) {
    if (key === currentModelKey || !models[key]) return;

    // Update active tab buttons
    document.querySelectorAll('.model-tab-btn').forEach(b => b.classList.remove('active'));
    if (btnElem) btnElem.classList.add('active');

    // Smooth transition
    new TWEEN.Tween(rootGroup.scale)
      .to({ x: 0.01, y: 0.01, z: 0.01 }, 350)
      .easing(TWEEN.Easing.Quadratic.In)
      .onComplete(() => {
        rootGroup.remove(models[currentModelKey]);
        currentModelKey = key;
        rootGroup.add(models[key]);

        // Update Specs HUD
        const specs = modelSpecs[key];
        if (specs) {
          document.getElementById('hud-model-title').innerText = specs.name;
          document.getElementById('hud-model-code').innerText = specs.code;
          document.getElementById('hud-model-grade').innerText = specs.grade;
          document.getElementById('hud-model-load').innerText = specs.load;
          document.getElementById('hud-model-coating').innerText = specs.coating;
          
          // Update WhatsApp CTA
          const waLink = `https://wa.me/919737247396?text=${encodeURIComponent(`Hello Aventa, I customized the 3D Showroom and want to enquire about ${specs.name} (${specs.code}) in ${finishPresets[activeFinishKey].name}.`)}`;
          const waBtn = document.getElementById('hero-wa-btn');
          if (waBtn) waBtn.href = waLink;
        }

        new TWEEN.Tween(rootGroup.scale)
          .to({ x: 1, y: 1, z: 1 }, 450)
          .easing(TWEEN.Easing.Cubic.Out)
          .start();
      })
      .start();
  };

  window.setSpatialFinish = function (key, btnElem) {
    activeFinishKey = key;
    const preset = finishPresets[key];
    if (!preset) return;

    document.querySelectorAll('.dock-swatch').forEach(s => s.classList.remove('active'));
    if (btnElem) btnElem.classList.add('active');

    document.getElementById('hud-model-finish').innerText = preset.name;

    // Update WhatsApp link
    const specs = modelSpecs[currentModelKey];
    const waLink = `https://wa.me/919737247396?text=${encodeURIComponent(`Hello Aventa, I customized the 3D Showroom and want to enquire about ${specs.name} in ${preset.name}.`)}`;
    const waBtn = document.getElementById('hero-wa-btn');
    if (waBtn) waBtn.href = waLink;

    // Morph metallic material
    const startColor = metalMaterial.color.clone();
    const endColor = new THREE.Color(preset.color);

    new TWEEN.Tween({ t: 0 })
      .to({ t: 1 }, 550)
      .easing(TWEEN.Easing.Quadratic.Out)
      .onUpdate(({ t }) => {
        metalMaterial.color.lerpColors(startColor, endColor, t);
        metalMaterial.metalness = THREE.MathUtils.lerp(metalMaterial.metalness, preset.metalness, t);
        metalMaterial.roughness = THREE.MathUtils.lerp(metalMaterial.roughness, preset.roughness, t);
        metalMaterial.clearcoat = THREE.MathUtils.lerp(metalMaterial.clearcoat, preset.clearcoat, t);
      })
      .start();
  };

  let isExploded = false;
  window.toggleSpatialExplode = function () {
    if (currentModelKey !== 'towelRack') {
      window.switchSpatialModel('towelRack', document.querySelector('[data-model="towelRack"]'));
    }

    isExploded = !isExploded;
    const btn = document.getElementById('tool-explode-btn');
    if (btn) btn.classList.toggle('active', isExploded);

    const sub = models.towelRack.subGroups;
    if (!sub) return;

    new TWEEN.Tween(sub.wallMounts.position)
      .to({ z: isExploded ? -1.8 : 0 }, 800)
      .easing(TWEEN.Easing.Cubic.Out)
      .start();

    new TWEEN.Tween(sub.rods.position)
      .to({ y: isExploded ? 0.75 : 0 }, 800)
      .easing(TWEEN.Easing.Cubic.Out)
      .start();

    new TWEEN.Tween(sub.lowerBar.position)
      .to({ y: isExploded ? -0.75 : 0 }, 800)
      .easing(TWEEN.Easing.Cubic.Out)
      .start();
  };

  let isWireframe = false;
  window.toggleSpatialWireframe = function () {
    isWireframe = !isWireframe;
    metalMaterial.wireframe = isWireframe;
    glassMaterial.wireframe = isWireframe;
    const btn = document.getElementById('tool-wireframe-btn');
    if (btn) btn.classList.toggle('active', isWireframe);
  };

  window.toggleSpatialSpin = function () {
    controls.autoRotate = !controls.autoRotate;
    const btn = document.getElementById('tool-spin-btn');
    if (btn) btn.classList.toggle('active', controls.autoRotate);
  };

  window.resetSpatialCamera = function () {
    new TWEEN.Tween(camera.position)
      .to({ x: 0, y: 2.2, z: 7.8 }, 800)
      .easing(TWEEN.Easing.Cubic.Out)
      .start();
    controls.target.set(0, 0, 0);
  };

  // --- ANIMATION LOOP ---
  function animate(time) {
    requestAnimationFrame(animate);
    TWEEN.update();
    controls.update();

    // Floating levitation
    const lev = Math.sin(time * 0.0016) * 0.04;
    rootGroup.position.y = 0.3 + lev;

    renderer.render(scene, camera);
  }
  animate();

  // Resize Listener
  window.addEventListener('resize', () => {
    if (!canvas) return;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });

})();
