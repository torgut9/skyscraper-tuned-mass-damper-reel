/* ============================================================================
 *  POWER GRID, EXPLAINED · EP. 14 — "730-TON BALL INSIDE?!"
 *  Full-Bleed 3D Cel-Shaded Three.js Engineering Explainer World (1080x1920)
 *  100% Deterministic: ZERO Math.random(), ZERO Date.now(), ZERO rAF.
 * ============================================================================ */
(function (global) {
  "use strict";

  const C = global.CelStudio3D;
  if (!C) {
    throw new Error("CelStudio3D must be loaded before world3d.js");
  }

  // --------------------------------------------------------------------------
  // 1. Master Beat Timestamps (Placeholder — will lock to Whisper timestamps)
  // --------------------------------------------------------------------------
  const T = {
    hook: 0.00,           // 0.00-4.86 "They hung a 730-ton wrecking ball inside this skyscraper. On purpose."
    openLoop: 5.48,       // 5.48-9.40 "Without it, people on the top floor would get seasick. In a building."
    ruler: 9.86,          // 9.86-14.81 "Tall towers aren't rigid. Wind bends 101 floors like a ruler flicked on a desk."
    stifferProblem: 15.54,// 15.54-17.98 "Making it stiffer just makes it heavier and worse."
    passive: 18.98,       // 18.98-27.82 "So engineers hang a massive steel pendulum near the top. It swings opposite..."
    nameTmd: 28.46,       // 28.46-29.80 "That's a tuned mass damper." (Gold Name-It-Last banner!)
    activeRehook: 30.38,  // 30.38-35.86 "But wind shifts every second. A dumb pendulum can't keep up. Modern dampers go active."
    sensors: 36.54,       // 36.54-39.06 "Sensors read sway thousands of times a second."
    actuators: 39.70,     // 39.70-43.52 "Electric motors and hydraulic actuators push the mass out of phase."
    controlLoop: 44.32,   // 44.32-48.88 "A giant feedback control loop, like a thermostat scaled to 730 tons."
    eddySlosh: 49.58,     // 49.58-55.55 "Others use sloshing tanks or magnetic eddy-current brakes, where electricity turns motion into heat."
    taipeiPayoff: 56.04,  // 56.04-64.50 "Taipei 101's 5.5-meter gold ball, heavier than a jumbo jet, cuts sway by 40% in typhoons and quakes."
    quakeRehook: 65.10,   // 65.10-69.56 "And in an earthquake, the ball doesn't just hang. It fights the building's own motion."
    engage: 70.38,        // 70.38-78.80 "Would you live on the 100th floor in a typhoon? Yes or no, comment. Follow and send..."
    finaleLoop: 79.42,    // 79.42-87.10 "Next up, why elevators never fall even when the cable snaps. Smart towers out-think the storm, on purpose."
    duration: 87.10,
  };

  // --------------------------------------------------------------------------
  // 2. Camera Spline Keyframes (Numeric literals for audit_camera.py VM)
  //    Exact Match-Frame Loop: t = 0.00 and t = 86.50 share identical pos/look/fov!
  // --------------------------------------------------------------------------
  const CAM_KEYS = [
    // T.hook (0.00 - 5.48): Dramatic typhoon hero angle on 101-story tower + cutaway gold sphere
    { t: 0.00, pos: [-15.5, 58.5, 36.0], look: [0.0, 56.5, 0.0], fov: 56 },
    { t: 2.40, pos: [-7.5, 57.5, 31.5], look: [0.0, 56.5, 0.0], fov: 54 },
    { t: 5.00, pos: [-2.5, 65.5, 22.0], look: [0.0, 65.2, 0.0], fov: 54 },

    // T.openLoop (5.48 - 9.86): Glide into 100th-floor penthouse lounge — coffee mug, table & swinging lamp centered!
    { t: 7.40, pos: [0.4, 66.4, 15.0], look: [0.4, 65.8, -1.2], fov: 56 },
    { t: 9.70, pos: [-10.5, 50.0, 38.0], look: [0.0, 44.0, 0.0], fov: 56 },

    // T.ruler & T.stifferProblem (9.86 - 18.98): Whole 101-story sway -> separated flexing 3D ruler -> steel bracing + red stress
    { t: 12.00, pos: [-26.5, 22.8, 39.0], look: [-21.0, 19.0, 21.0], fov: 52 },
    { t: 14.80, pos: [-22.5, 22.2, 36.8], look: [-18.5, 19.2, 19.5], fov: 50 },
    { t: 17.60, pos: [-14.0, 17.5, 34.0], look: [0.0, 15.0, 0.0], fov: 54 },

    // T.passive & T.nameTmd (18.98 - 30.38): Upper damper chamber — 730-ton gold sphere + 8 cables + hydraulic pistons
    { t: 20.80, pos: [-10.5, 57.2, 23.5], look: [0.0, 56.5, 0.0], fov: 54 },
    { t: 24.40, pos: [6.5, 56.8, 21.0], look: [0.0, 56.5, 0.0], fov: 52 },
    { t: 27.80, pos: [0.8, 57.8, 23.0], look: [0.0, 56.5, 0.0], fov: 54 },
    { t: 30.20, pos: [-8.0, 58.2, 25.0], look: [0.0, 56.5, 0.0], fov: 55 },

    // T.activeRehook & T.sensors (30.38 - 39.70): Storm flips violently, passive lags -> ACTIVE MODE + 1,000+ Hz sensors
    { t: 33.40, pos: [-14.5, 59.0, 29.5], look: [0.0, 56.8, 0.0], fov: 56 },
    { t: 36.60, pos: [-8.2, 57.4, 21.5], look: [-1.5, 56.2, -0.5], fov: 52 },
    { t: 39.60, pos: [-6.8, 56.4, 16.5], look: [-4.2, 55.6, -1.0], fov: 50 },

    // T.actuators & T.controlLoop (39.70 - 49.58): Servos + hydraulic actuators -> 3D control console + thermostat icon centered!
    { t: 42.60, pos: [1.5, 56.2, 18.2], look: [-1.2, 56.0, 0.0], fov: 52 },
    { t: 45.60, pos: [-5.0, 56.8, 16.5], look: [-5.4, 56.4, 2.2], fov: 52 },
    { t: 48.50, pos: [-5.8, 57.0, 17.5], look: [-2.0, 56.2, 1.0], fov: 52 },

    // T.eddySlosh (49.58 - 56.04): Tighter center-third framing -> LIQUID SLOSH TANK (49.35-51.1s) -> full N|Cu|S EDDY-CURRENT DAMPER (52.0-55.0s)
    { t: 49.35, pos: [46.5, 52.8, 19.2], look: [46.5, 52.8, -6.0], fov: 50 },
    { t: 51.10, pos: [48.0, 52.8, 19.2], look: [48.0, 52.8, -6.0], fov: 50 },
    { t: 52.20, pos: [57.5, 53.0, 20.5], look: [57.5, 53.0, -6.0], fov: 50 },
    { t: 55.00, pos: [57.2, 53.2, 20.8], look: [57.5, 53.0, -6.0], fov: 50 },

    // T.taipeiPayoff (56.04 - 65.10): Center Taipei 101 by 56.1s! (730 TONS / 5.5 M / 40% LESS SWAY)
    { t: 56.30, pos: [19.0, 49.0, 58.0], look: [0.0, 44.0, 0.0], fov: 56 },
    { t: 61.20, pos: [14.0, 48.0, 62.0], look: [0.0, 44.0, 0.0], fov: 56 },
    { t: 64.50, pos: [-18.0, 32.0, 52.0], look: [0.0, 18.0, 0.0], fov: 56 },

    // T.quakeRehook (65.10 - 70.38): Seismic P/S-wave ground rings at base -> surge up to active gold sphere fighting quake!
    { t: 66.80, pos: [-26.0, 24.0, 48.0], look: [0.0, 8.0, 0.0], fov: 56 },
    { t: 69.00, pos: [-9.5, 57.5, 24.0], look: [0.0, 56.5, 0.0], fov: 54 },
    { t: 70.30, pos: [-6.0, 58.5, 24.5], look: [0.0, 56.5, 0.0], fov: 54 },

    // T.engage (70.38 - 79.42): High-altitude dynamic orbit around glowing 100th-floor observation deck
    { t: 73.20, pos: [16.5, 68.0, 26.0], look: [0.0, 65.0, 0.0], fov: 54 },
    { t: 76.20, pos: [20.0, 66.5, 10.0], look: [0.0, 64.5, 0.0], fov: 54 },
    { t: 79.20, pos: [14.0, 62.0, 34.0], look: [0.0, 56.0, 0.0], fov: 56 },

    // T.finaleLoop (79.42 - 87.10): Calm hero zoom-out recap -> exact seamless match-frame return to t=0.00!
    { t: 83.20, pos: [-2.0, 56.0, 48.0], look: [0.0, 52.0, 0.0], fov: 56 },
    { t: 87.10, pos: [-15.5, 58.5, 36.0], look: [0.0, 56.5, 0.0], fov: 56 },
  ];

  // --------------------------------------------------------------------------
  // 3. Single-Source-of-Truth Physics & Telemetry State: getState(t)
  //    Drives ALL 3D animations, 3D screens/dials/scopes, AND 2D HUD pills!
  // --------------------------------------------------------------------------
  function getState(t) {
    // Periodic loop frequency so t=0 and t=T.duration match phase seamlessly!
    const loopCycles = 26; // exact integer cycles over T.duration
    const omegaBase = (loopCycles * Math.PI * 2) / T.duration;

    // Storm & Wind Profile
    const isRehookStorm = t >= T.activeRehook && t < T.activeRehook + 5.0;
    const isQuake = t >= T.quakeRehook && t < T.engage;
    const isPassive = t >= T.passive && t < T.activeRehook;
    const isActive = t >= T.activeRehook + 3.2;

    // Wind direction flips violently during activeRehook
    const windFlip = isRehookStorm ? C.smoothstep((t - T.activeRehook) / 0.8) : 0;
    const windDir = 1.0 - 2.0 * windFlip; // +1 right, -1 left during storm flip
    const windSpeed = isRehookStorm ? 2.4 : isQuake ? 1.5 : 1.35;

    // Building sway amplitude (radians at top)
    let swayAmp = 0.042;
    if (t >= T.openLoop && t < T.ruler) {
      swayAmp = 0.034; // Keeps penthouse mug + lamp centered in 9:16 while visibly tilting horizon & sloshing coffee!
    } else if (t >= T.ruler && t < T.passive) {
      swayAmp = 0.064; // Big flexing tower + ruler demo
    } else if (isPassive) {
      // Damper engages and cuts sway by 40%!
      const dampIn = C.smoothstep((t - (T.passive + 4.5)) / 2.2);
      swayAmp = C.lerp(0.056, 0.024, dampIn);
    } else if (t >= T.activeRehook && t < T.activeRehook + 3.5) {
      // Sudden storm shift catches passive damper off-guard -> sway spikes!
      swayAmp = 0.068;
    } else if (t >= T.activeRehook + 3.5 && t < T.quakeRehook) {
      // Active control locks down sway smoothly
      swayAmp = 0.019;
    } else if (isQuake) {
      // Seismic base jolt
      swayAmp = 0.054;
    } else if (t >= T.engage && t < T.finaleLoop) {
      swayAmp = 0.026;
    } else if (t >= T.finaleLoop) {
      const loopU = C.smoothstep((t - T.finaleLoop) / (T.duration - T.finaleLoop));
      swayAmp = C.lerp(0.022, 0.042, loopU);
    }

    // Quake high-frequency lateral base jolt
    const quakeEnv = isQuake ? Math.sin(C.clamp01((t - T.quakeRehook) / (T.engage - T.quakeRehook)) * Math.PI) : 0;
    const quakeBaseX = quakeEnv * Math.sin(t * 14.5) * 1.15;

    // Tower sway angle (exact sinusoidal cycle so t=0 and t=duration match!)
    const towerPhase = t * omegaBase;
    const towerSway = Math.sin(towerPhase) * swayAmp + quakeEnv * Math.sin(t * 11.0) * 0.024;

    // Sphere pendulum swing angle (180 degrees out of phase when damping!)
    let sphereLag = Math.PI; // Ideal 180° opposition
    let sphereAmp = 0.34;
    if (t >= T.activeRehook && t < T.activeRehook + 3.2) {
      // Passive lag fault: phase drifts to 65° (danger!)
      sphereLag = Math.PI * 0.38;
      sphereAmp = 0.22;
    } else if (isActive && !isQuake) {
      sphereLag = Math.PI;
      sphereAmp = 0.36;
    } else if (isQuake) {
      sphereLag = Math.PI;
      sphereAmp = 0.46;
    }
    const sphereAngle = Math.sin(towerPhase + sphereLag) * sphereAmp;

    // Heavy steel cross-bracing & red stress crack visibility during T.stifferProblem
    const braceAmt = C.smoothPulse(t, T.stifferProblem - 0.1, T.passive - 0.3, 0.45);

    // Active Control Mode & Sensor pulse (ZERO premature flash at 30s — turns on cleanly at 34.48s "Modern dampers go active"!)
    const activeStart = 34.48;
    const activeMode = t >= activeStart && t < T.finaleLoop + 2.0;
    const passiveFault = t >= T.activeRehook && t < activeStart;

    // Dramatic Typhoon Storm Atmosphere Factor (1.0 = slate-teal typhoon storm, 0.0 = calm bright cel sky)
    // Seamless match-frame loop: stormFactor = 1.0 at BOTH t = 0.00s and t = T.duration!
    let stormFactor = 1.0;
    if (t < 10.5) {
      stormFactor = 1.0;
    } else if (t < 18.5) {
      stormFactor = 1.0 - 0.72 * C.smoothstep((t - 10.5) / 5.5);
    } else if (t < 30.0) {
      stormFactor = 0.18;
    } else if (t < 35.8) {
      stormFactor = C.lerp(0.18, 1.0, C.smoothstep((t - 30.0) / 1.2));
    } else if (t < 55.6) {
      stormFactor = C.lerp(1.0, 0.28, C.smoothstep((t - 35.8) / 2.2));
    } else if (t < 75.5) {
      stormFactor = C.lerp(0.28, 1.0, C.smoothstep((t - 55.6) / 1.0));
    } else if (t < 83.2) {
      stormFactor = C.lerp(1.0, 0.25, C.smoothstep((t - 75.5) / 2.5));
    } else {
      stormFactor = C.lerp(0.25, 1.0, C.smoothstep((t - 83.2) / (T.duration - 83.2)));
    }

    // Control Loop stage (0: MEASURE, 1: COMPARE, 2: CORRECT)
    const loopStage = Math.floor((t * 1.15) % 3);

    // Sway reduction metric (always consistent with max numbers!)
    let swayReductionPct = 40;
    if (t < T.passive + 4.5) swayReductionPct = 0;
    else if (passiveFault) swayReductionPct = 12;
    else if (isPassive) swayReductionPct = Math.round(C.lerp(0, 40, C.smoothstep((t - (T.passive + 4.5)) / 2.5)));
    else swayReductionPct = 40;

    // Telemetry status label for 3D screens AND 2D HUD
    let modeLabel = "TYPHOON LOAD";
    let modeColor = "#FFC42E";
    if (passiveFault) {
      modeLabel = "PASSIVE LAG!";
      modeColor = "#FF4B4B";
    } else if (isQuake) {
      modeLabel = "SEISMIC ACTIVE";
      modeColor = "#FF4B4B";
    } else if (activeMode) {
      modeLabel = "ACTIVE LOCK";
      modeColor = "#22C55E";
    } else if (isPassive && t >= T.passive + 4.5) {
      modeLabel = "PASSIVE DAMPED";
      modeColor = "#2EA8FF";
    }

    return {
      t: t,
      windDir: windDir,
      windSpeed: windSpeed,
      swayAmp: swayAmp,
      towerPhase: towerPhase,
      towerSway: towerSway,
      sphereAngle: sphereAngle,
      sphereLag: sphereLag,
      braceAmt: braceAmt,
      activeMode: activeMode,
      passiveFault: passiveFault,
      isQuake: isQuake,
      quakeEnv: quakeEnv,
      quakeBaseX: quakeBaseX,
      loopStage: loopStage,
      swayReductionPct: swayReductionPct,
      modeLabel: modeLabel,
      modeColor: modeColor,
      stormFactor: stormFactor,
      thermostatPop: C.smoothPulse(t, T.controlLoop + 1.4, T.eddySlosh - 0.5, 0.38),
      scaleMarkersPop: C.smoothPulse(t, T.taipeiPayoff + 0.4, T.quakeRehook - 0.5, 0.4),
      forceArrowsPop:
        C.smoothPulse(t, T.passive + 2.2, T.nameTmd - 0.3, 0.35) +
        C.smoothPulse(t, T.actuators + 0.3, T.controlLoop - 0.25, 0.35),
    };
  }

  // --------------------------------------------------------------------------
  // 4. Main World Builder: window.initWorld3D(canvas)
  // --------------------------------------------------------------------------
  function initWorld3D(canvas) {
    const studio = C.createCelRenderer(canvas, {
      fov: 56,
      near: 0.35,
      far: 620,
      clearColor: 0x4592d6,
      fogColor: 0x7cb6e6,
      fogDensity: 0.00072,
    });
    const scene = studio.scene;
    const camera = studio.camera;
    const renderer = studio.renderer;
    const addCel = C.addCel;
    const makeToon = studio.makeToonMat;

    const obstacles = C.createObstacleTracker();

    // ------------------------------------------------------------------------
    // A. Sky, Storm Clouds, Rolling Terrain, River, Skyline & Living Highway
    // ------------------------------------------------------------------------
    const sky = C.buildSkyAndClouds(scene, { radius: 380, cloudCount: 16, sunPos: [120, 130, -180] });

    const terrain = C.buildRollingTerrainAndRiver(scene, {
      flatZones: [
        { x: 0, z: 0, rx: 32, rz: 30 },
        { x: 52, z: -6, rx: 24, rz: 22 },
        { x: -64, z: -22, rx: 34, rz: 28 },
        { x: 96, z: -28, rx: 30, rz: 26 },
        { x: 0, z: 34, rx: 95, rz: 10 },
      ],
      riverCenterX: function (z) {
        return -34 - Math.sin((z + 30) * 0.045) * 6.5;
      },
      isTreeBlocked: function (tx, tz) {
        if (Math.hypot(tx, tz) < 30) return true;
        if (Math.hypot(tx - 52, tz + 6) < 24) return true;
        if (Math.hypot(tx + 64, tz + 22) < 32) return true;
        if (Math.hypot(tx - 96, tz + 28) < 28) return true;
        if (Math.abs(tz - 34) < 7) return true;
        if (Math.abs(tx + 34) < 9) return true;
        return false;
      },
      treeCount: 95,
    });

    // Surrounding Metropolis Skylines + Dense Urban Ring Around Taipei 101 Plaza!
    const cityLeft = C.buildCitySkyline(scene, [-66, 0, -22], { withACs: false });
    const cityRight = C.buildCitySkyline(scene, [98, 0, -28], { withACs: false });
    obstacles.addBox("city_left", -66, 18, -22, 48, 36, 44);
    obstacles.addBox("city_right", 98, 18, -28, 48, 36, 44);

    // Dense Stylized Cel-Shaded Metropolis Ring Surrounding Taipei 101 (outside all camera corridors!)
    const metroRingGroup = new THREE.Group();
    scene.add(metroRingGroup);
    const metroCols = ["#435C7A", "#364E6B", "#526D8E", "#3B6678", "#5A6B82", "#7E6B5C"];
    const metroSpecs = [
      // Rear-left & rear-center urban density behind Taipei 101
      [-28, -24, 9.0, 28, 9.0],
      [-15, -28, 10.5, 36, 10.5],
      [0, -32, 11.0, 32, 11.0],
      [16, -28, 10.0, 38, 10.0],
      [29, -24, 9.5, 26, 9.5],
      [-34, -10, 9.5, 22, 9.5],
      [-36, 6, 9.0, 19, 9.0],
      [-40, 20, 8.5, 16, 8.5],
      // Right-side urban infill between Taipei 101 and Twin Tower (all below y=30 so y=48+ flight corridor is 100% clear!)
      [24, -12, 8.5, 24, 8.5],
      [28, 4, 8.5, 21, 8.5],
      [34, 18, 9.0, 18, 9.0],
      [48, 18, 9.5, 20, 9.5],
      [68, 16, 9.0, 22, 9.0],
      // Far-back towering skyline silhouettes
      [-24, -48, 12.0, 44, 12.0],
      [-6, -52, 13.0, 48, 13.0],
      [14, -50, 12.5, 42, 12.5],
      [36, -44, 11.5, 38, 11.5],
    ];
    metroSpecs.forEach(function (mb, idx) {
      const mx = mb[0], mz = mb[1], mw = mb[2], mh = mb[3], md = mb[4];
      const colHex = metroCols[idx % metroCols.length];
      const sideMat = makeToon(0xffffff, {
        map: C.createBuildingWindowTex(3, Math.max(4, Math.round(mh / 4)), colHex, "#1D2C42"),
        emissive: 0xffd15c,
        emissiveMap: C.createWindowEmissiveTex(3, Math.max(4, Math.round(mh / 4))),
        emissiveIntensity: 0.85,
      });
      const topMat = makeToon(colHex);
      addCel(
        metroRingGroup,
        new THREE.BoxGeometry(mw, mh, md),
        [sideMat, sideMat, topMat, topMat, sideMat, sideMat],
        { pos: [mx, mh * 0.5, mz], hull: 0.12 }
      );
      addCel(metroRingGroup, new THREE.BoxGeometry(mw * 0.45, 2.0, md * 0.45), makeToon(0x2a394f), {
        pos: [mx, mh + 1.0, mz],
      });
      obstacles.addBox("metro_" + idx, mx, mh * 0.5, mz, mw + 0.8, mh + 2.2, md + 0.8);
    });

    // Living Highway & Traffic with River Arch Bridge
    const road = C.buildRoadAndTraffic(scene, {
      z: 34.0,
      xStart: -88,
      xEnd: 118,
      bridgeX: -34.0,
      carCount: 8,
    });

    // ------------------------------------------------------------------------
    // B. Hero 101-Story Taipei-101-Inspired Supertall Skyscraper at (0, 0, 0)
    // ------------------------------------------------------------------------
    const towerRoot = new THREE.Group();
    scene.add(towerRoot);

    // Ground plaza pad
    addCel(towerRoot, new THREE.BoxGeometry(34, 0.6, 34), makeToon(0x7d90a8), { pos: [0, 0.3, 0] });
    addCel(towerRoot, new THREE.BoxGeometry(22, 1.0, 22), makeToon(0x5d7088), { pos: [0, 0.8, 0] });

    // Seismic P/S-Wave Expanding Ground Rings (visible during T.quakeRehook)
    const quakeRings = [];
    const quakeRingGeo = new THREE.TorusGeometry(1.0, 0.24, 8, 36);
    for (let i = 0; i < 4; i++) {
      const qMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xff4b4b : 0xff9f1c,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      });
      const qm = new THREE.Mesh(quakeRingGeo, qMat);
      qm.rotation.x = Math.PI / 2;
      qm.position.set(0, 0.9, 0);
      scene.add(qm);
      quakeRings.push({ mesh: qm, mat: qMat, phase: i * 0.25 });
    }

    // Main Swaying Tower Hierarchy (pivoted at base y=0)
    const towerSwayGroup = new THREE.Group();
    towerRoot.add(towerSwayGroup);

    // Materials for Taipei-101-inspired cel-shaded glass & jade-steel pagoda
    const glassWallTex = C.createBuildingWindowTex(5, 6, "#2D7A8C", "#163547");
    const glassEmTex = C.createWindowEmissiveTex(5, 6);
    const towerGlassMat = makeToon(0xffffff, {
      map: glassWallTex,
      emissive: 0xffd15c,
      emissiveMap: glassEmTex,
      emissiveIntensity: 0.72,
    });
    const jadeTrimMat = makeToon(0x28998c);
    const goldBandMat = makeToon(0xffc42e);
    const steelDarkMat = makeToon(0x2d3b52);
    const steelLightMat = makeToon(0x8ea3bd);

    // Cutaway Fade Group (fades outer front/side glass panels cleanly before camera enters chamber/penthouse!)
    const cutawayFadeMats = [];
    function makeCutawayMat(colorHex, extra) {
      const m = makeToon(colorHex, Object.assign({ transparent: true, opacity: 1.0 }, extra || {}));
      cutawayFadeMats.push(m);
      return m;
    }
    const cutawayGlassMat = makeCutawayMat(0x52b6c8, { emissive: 0x1a566b, emissiveIntensity: 0.25 });
    const cutawayTrimMat = makeCutawayMat(0x28998c);

    // Base Pedestal (y = 0.8..10.0)
    addCel(towerSwayGroup, new THREE.BoxGeometry(16.5, 9.2, 16.5), makeToon(0x3a566e), {
      pos: [0, 5.4, 0],
      hull: 0.14,
    });
    addCel(towerSwayGroup, new THREE.BoxGeometry(17.4, 1.0, 17.4), goldBandMat, { pos: [0, 10.0, 0], hull: 0.08 });

    // Red Foundation Stress Crack Glow (pops during T.ruler when steel bracing weighs tower down!)
    const stressGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff3b3b,
      transparent: true,
      opacity: 0.0,
    });
    const stressRing = new THREE.Mesh(new THREE.BoxGeometry(17.8, 2.2, 17.8), stressGlowMat);
    stressRing.position.set(0, 1.8, 0);
    towerSwayGroup.add(stressRing);

    // 8 Iconic Outward-Flaring Pagoda Tiers (Tiers 0..5 solid, Tier 6 = Damper Chamber y=52..62, Tier 7 = Penthouse y=62..69)
    const tierH = 7.0;
    for (let ti = 0; ti < 6; ti++) {
      const yBot = 10.0 + ti * tierH;
      const wBot = 14.2 - ti * 0.25;
      const wTop = wBot + 1.15; // Iconic Taipei-101 outward flare!
      const tierGeo = new THREE.CylinderGeometry(wTop * 0.72, wBot * 0.72, tierH, 4);
      tierGeo.rotateY(Math.PI / 4);
      addCel(towerSwayGroup, tierGeo, towerGlassMat, {
        pos: [0, yBot + tierH * 0.5, 0],
        hull: 0.12,
      });
      // Pagoda cornice collar + upturned gold corner accents
      addCel(towerSwayGroup, new THREE.BoxGeometry(wTop + 0.6, 0.75, wTop + 0.6), jadeTrimMat, {
        pos: [0, yBot + tierH, 0],
      });
      addCel(towerSwayGroup, new THREE.BoxGeometry(wTop + 0.9, 0.28, wTop + 0.9), goldBandMat, {
        pos: [0, yBot + tierH + 0.42, 0],
        edges: false,
      });
    }

    // Heavy Steel Cross-Bracing Overlay (scales in during T.ruler!)
    const crossBraceGroup = new THREE.Group();
    towerSwayGroup.add(crossBraceGroup);
    const braceMat = makeToon(0x475569, { emissive: 0xff3b3b, emissiveIntensity: 0.0 });
    for (let bi = 0; bi < 5; bi++) {
      const y0 = 10.5 + bi * 7.0;
      const y1 = y0 + 6.8;
      const hw = 7.4;
      const zFront = 7.45;
      // Front X-braces
      const addBrace = function (ax, ay, az, bx, by, bz) {
        const a = new THREE.Vector3(ax, ay, az);
        const b = new THREE.Vector3(bx, by, bz);
        const dir = new THREE.Vector3().subVectors(b, a);
        const len = dir.length();
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.68, len, 0.68), braceMat);
        m.position.copy(a).add(b).multiplyScalar(0.5);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        crossBraceGroup.add(m);
      };
      addBrace(-hw, y0, zFront, hw, y1, zFront);
      addBrace(hw, y0, zFront, -hw, y1, zFront);
      addBrace(-hw, y0, -zFront, hw, y1, -zFront);
      addBrace(hw, y0, -zFront, -hw, y1, -zFront);
    }
    crossBraceGroup.visible = false;

    // ------------------------------------------------------------------------
    // C. Upper Damper Chamber (Floors 87–92, y = 52.0..63.2) — Grounded Interior!
    // ------------------------------------------------------------------------
    const chamberGroup = new THREE.Group();
    chamberGroup.position.set(0, 52.0, 0);
    towerSwayGroup.add(chamberGroup);

    const chW = 14.2;
    const chH = 11.2;
    const chD = 14.2;

    // Grounded Floor with Hazard Border + Ceiling Truss Deck
    addCel(chamberGroup, new THREE.BoxGeometry(chW, 0.7, chD), makeToon(0xffffff, { map: C.createHazardFloorTex() }), {
      pos: [0, 0.35, 0],
    });
    addCel(chamberGroup, new THREE.BoxGeometry(chW + 0.6, 0.85, chD + 0.6), steelDarkMat, {
      pos: [0, chH, 0],
      hull: 0.08,
    });
    // Textured Industrial Rear Wall (NEVER flat empty void!)
    addCel(
      chamberGroup,
      new THREE.BoxGeometry(chW, chH, 0.7),
      makeToon(0xffffff, { map: C.createIndustrialWallTex() }),
      { pos: [0, chH * 0.5, -chD * 0.5 + 0.35] }
    );
    // Permanent Rear Corner Steel Columns & Observation Gallery Railing
    [-chW * 0.46, chW * 0.46].forEach(function (cx) {
      addCel(chamberGroup, new THREE.BoxGeometry(0.95, chH, 0.95), steelDarkMat, {
        pos: [cx, chH * 0.5, -chD * 0.45],
        hull: 0.05,
      });
    });
    // Observation gallery walkway rail on rear-right
    addCel(chamberGroup, new THREE.BoxGeometry(5.5, 0.16, 0.16), goldBandMat, { pos: [3.6, 1.85, -4.6] });
    for (let ri = 0; ri < 5; ri++) {
      addCel(chamberGroup, new THREE.BoxGeometry(0.14, 1.3, 0.14), steelLightMat, {
        pos: [1.1 + ri * 1.25, 1.2, -4.6],
        edges: false,
      });
    }

    // Capped Local Warm Chamber Lamp (<= 0.65 per spec — zero whiteout!)
    const chamberLight = new THREE.PointLight(0xfff1d0, 0.58, 22);
    chamberLight.position.set(0, 9.2, 2.5);
    chamberGroup.add(chamberLight);

    // Cutaway Fade Outer Side & Front Glass Frame (fades cleanly to opacity=0 when camera approaches!)
    const cutawayCoverGroup = new THREE.Group();
    chamberGroup.add(cutawayCoverGroup);
    const frontLeftPane = new THREE.Mesh(new THREE.BoxGeometry(3.2, chH - 0.8, 0.3), cutawayGlassMat);
    frontLeftPane.position.set(-5.5, chH * 0.5, chD * 0.5);
    const frontRightPane = new THREE.Mesh(new THREE.BoxGeometry(3.2, chH - 0.8, 0.3), cutawayGlassMat);
    frontRightPane.position.set(5.5, chH * 0.5, chD * 0.5);
    const leftSidePane = new THREE.Mesh(new THREE.BoxGeometry(0.3, chH - 0.8, chD), cutawayGlassMat);
    leftSidePane.position.set(-chW * 0.5, chH * 0.5, 0);
    const rightSidePane = new THREE.Mesh(new THREE.BoxGeometry(0.3, chH - 0.8, chD), cutawayGlassMat);
    rightSidePane.position.set(chW * 0.5, chH * 0.5, 0);
    const frontTopLintel = new THREE.Mesh(new THREE.BoxGeometry(chW + 0.6, 0.9, 0.7), cutawayTrimMat);
    frontTopLintel.position.set(0, chH - 0.3, chD * 0.5);
    cutawayCoverGroup.add(frontLeftPane, frontRightPane, leftSidePane, rightSidePane, frontTopLintel);

    // ------------------------------------------------------------------------
    // D. THE HERO 730-TON GOLD SPHERE (Tuned Mass Damper Pendulum)
    // ------------------------------------------------------------------------
    const pendulumPivot = new THREE.Group();
    pendulumPivot.position.set(0, chH - 0.45, 0); // Ceiling suspension point (y=62.75 world)
    chamberGroup.add(pendulumPivot);

    const sphereDrop = 6.2; // Sphere center at local y = 4.55 (world y = 56.55)
    const sphereR = 3.15;

    const sphereGroup = new THREE.Group();
    sphereGroup.position.set(0, -sphereDrop, 0);
    pendulumPivot.add(sphereGroup);

    // Gleaming Layered Gold Steel Sphere (Taipei 101 iconic stacked-plate look!)
    const goldSphereTex = C.makeCanvasTex(512, 256, function (ctx, w, h) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0.0, "#FFE266");
      g.addColorStop(0.5, "#FFC01E");
      g.addColorStop(1.0, "#D98A00");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Horizontal stacked steel plate seams
      ctx.strokeStyle = "rgba(20, 27, 45, 0.55)";
      ctx.lineWidth = 4;
      for (let y = 16; y < h; y += 18) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      // Subtle vertical weld ribs
      ctx.strokeStyle = "rgba(20, 27, 45, 0.25)";
      ctx.lineWidth = 3;
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    });
    const goldSphereMat = makeToon(0xffffff, {
      map: goldSphereTex,
      emissive: 0xffae00,
      emissiveIntensity: 0.16,
    });
    addCel(sphereGroup, new THREE.SphereGeometry(sphereR, 26, 20), goldSphereMat, {
      hull: 0.11,
      edges: false,
    });
    // Heavy Equatorial Steel Cradle Ring & Upper Yoke Ring
    addCel(sphereGroup, new THREE.TorusGeometry(sphereR + 0.08, 0.24, 10, 28), steelDarkMat, {
      rot: [Math.PI / 2, 0, 0],
      hull: 0.04,
      edges: false,
    });
    addCel(sphereGroup, new THREE.CylinderGeometry(1.45, 1.8, 0.65, 16), steelDarkMat, {
      pos: [0, sphereR - 0.1, 0],
      hull: 0.04,
    });

    // 8 Thick Steel Suspension Cables (4 pairs from ceiling frame to sphere cradle)
    const cableMat = makeToon(0x1e293b);
    const cableAnchors = [
      [-1.1, 0.9], [-0.9, 1.1],
      [1.1, 0.9], [0.9, 1.1],
      [-1.1, -0.9], [-0.9, -1.1],
      [1.1, -0.9], [0.9, -1.1],
    ];
    cableAnchors.forEach(function (ca) {
      const topPt = new THREE.Vector3(ca[0] * 1.45, 0, ca[1] * 1.45);
      const botPt = new THREE.Vector3(ca[0] * 1.15, -sphereDrop + sphereR * 0.72, ca[1] * 1.15);
      const dir = new THREE.Vector3().subVectors(botPt, topPt);
      const len = dir.length();
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, len, 6), cableMat);
      cyl.position.copy(topPt).add(botPt).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      pendulumPivot.add(cyl);
    });

    // 8 Radial Hydraulic Viscous Damper Pistons (dynamically connect floor anchors to swinging sphere!)
    const pistons = [];
    const pistonOuterMat = makeToon(0x2ea8ff);
    const pistonRodMat = makeToon(0xe2e8f0);
    for (let pi = 0; pi < 8; pi++) {
      const ang = (pi / 8) * Math.PI * 2 + Math.PI / 8;
      const floorAnchor = new THREE.Vector3(Math.cos(ang) * 5.2, 0.95, Math.sin(ang) * 5.2);
      // Floor anchor clevis block
      addCel(chamberGroup, new THREE.BoxGeometry(0.75, 0.65, 0.75), steelDarkMat, {
        pos: [floorAnchor.x, 0.85, floorAnchor.z],
      });
      const outerCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.0, 8), pistonOuterMat);
      const innerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.0, 8), pistonRodMat);
      chamberGroup.add(outerCyl, innerRod);
      pistons.push({
        anchor: floorAnchor,
        sphereOff: new THREE.Vector3(Math.cos(ang) * 2.1, -1.9, Math.sin(ang) * 2.1),
        outer: outerCyl,
        rod: innerRod,
      });
    }

    // ------------------------------------------------------------------------
    // E. Active Control System: Accelerometer Sensors, Servos, Power Bus & 3D Console
    // ------------------------------------------------------------------------
    // 4 Glowing Cyan Accelerometer / Laser Sensor Nodes on Chamber Columns
    const sensorNodes = [];
    const sensorMat = makeToon(0x2ea8ff, { emissive: 0x2ea8ff, emissiveIntensity: 0.2 });
    [
      [-6.3, 8.8, -5.8],
      [6.3, 8.8, -5.8],
      [-6.3, 2.8, -5.8],
      [6.3, 2.8, -5.8],
    ].forEach(function (sp) {
      const sg = new THREE.Group();
      sg.position.set(sp[0], sp[1], sp[2]);
      addCel(sg, new THREE.BoxGeometry(0.65, 0.65, 0.65), steelDarkMat, { hull: 0.03 });
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), sensorMat);
      led.position.set(0, 0, 0.35);
      sg.add(led);
      chamberGroup.add(sg);
      sensorNodes.push(led);
    });

    // Active Electric Servo Actuators (left & right of sphere with glowing yellow power bus!)
    const actuatorGlowMat = makeToon(0xffc42e, { emissive: 0xffc42e, emissiveIntensity: 0.2 });
    const servoLeft = new THREE.Group();
    servoLeft.position.set(-4.6, 4.55, 0);
    chamberGroup.add(servoLeft);
    addCel(servoLeft, new THREE.CylinderGeometry(0.55, 0.55, 2.2, 12), steelDarkMat, {
      rot: [0, 0, Math.PI / 2],
      hull: 0.04,
    });
    const servoRodL = addCel(servoLeft, new THREE.CylinderGeometry(0.24, 0.24, 2.4, 10), actuatorGlowMat, {
      pos: [1.4, 0, 0],
      rot: [0, 0, Math.PI / 2],
      edges: false,
    });

    const servoRight = new THREE.Group();
    servoRight.position.set(4.6, 4.55, 0);
    chamberGroup.add(servoRight);
    addCel(servoRight, new THREE.CylinderGeometry(0.55, 0.55, 2.2, 12), steelDarkMat, {
      rot: [0, 0, Math.PI / 2],
      hull: 0.04,
    });
    const servoRodR = addCel(servoRight, new THREE.CylinderGeometry(0.24, 0.24, 2.4, 10), actuatorGlowMat, {
      pos: [-1.4, 0, 0],
      rot: [0, 0, Math.PI / 2],
      edges: false,
    });

    // Glowing Power Bus Cable from Control Console to Servos + Racing Power Orbs
    const powerBusCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-5.6, 2.6, -1.2),
      new THREE.Vector3(-5.6, 4.55, -1.2),
      new THREE.Vector3(-4.8, 4.55, 0.0),
    ]);
    addCel(chamberGroup, new THREE.TubeGeometry(powerBusCurve, 16, 0.14, 6, false), makeToon(0x1e293b), {
      edges: false,
    });
    const powerOrbs = [];
    const orbGeo = new THREE.SphereGeometry(0.22, 8, 8);
    const orbMat = new THREE.MeshBasicMaterial({ color: 0xffd43b });
    for (let oi = 0; oi < 5; oi++) {
      const om = new THREE.Mesh(orbGeo, orbMat);
      chamberGroup.add(om);
      powerOrbs.push({ mesh: om, off: oi / 5 });
    }

    // Active Plasma Spark Burst on Servo Drive during Quake/Active Surge
    const servoArc = C.buildPlasmaArc({ coreR: 0.35, boltCount: 6, boltLen: 1.4, sparkCount: 10 });
    servoArc.group.position.set(-3.2, 4.55, 0.6);
    chamberGroup.add(servoArc.group);

    // Live 3D Active Control Console on Front-Left Chamber Platform (100% clear of servo & sphere!)
    const consoleGroup = new THREE.Group();
    consoleGroup.position.set(-5.4, 3.4, 2.2);
    consoleGroup.rotation.y = 0.16;
    chamberGroup.add(consoleGroup);
    addCel(consoleGroup, new THREE.BoxGeometry(3.5, 4.8, 1.1), steelDarkMat, { pos: [0, 0, 0], hull: 0.05 });
    addCel(consoleGroup, new THREE.BoxGeometry(1.4, 1.4, 0.9), makeToon(0x334155), { pos: [0, -2.7, 0] });

    const controlScreen = C.buildDynamicScreenTexture(512, 640);
    const consoleFace = new THREE.Mesh(
      new THREE.PlaneGeometry(3.15, 4.35),
      new THREE.MeshBasicMaterial({ map: controlScreen.texture })
    );
    consoleFace.position.set(0, 0.05, 0.57);
    consoleGroup.add(consoleFace);

    // Cute Cel-Shaded Thermostat Dial Icon Prop mounted cleanly ABOVE Console (scaled cleanly with breathing room!)
    const thermostatGroup = new THREE.Group();
    thermostatGroup.position.set(-5.4, 6.75, 2.35);
    thermostatGroup.rotation.y = 0.16;
    chamberGroup.add(thermostatGroup);
    addCel(thermostatGroup, new THREE.CylinderGeometry(0.92, 0.92, 0.32, 24), makeToon(0xf1f5f9), {
      rot: [Math.PI / 2, 0, 0],
      hull: 0.04,
    });
    const thermoScreen = C.buildDynamicScreenTexture(256, 256);
    const thermoFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.76, 24),
      new THREE.MeshBasicMaterial({ map: thermoScreen.texture })
    );
    thermoFace.position.set(0, 0, 0.18);
    thermostatGroup.add(thermoFace);
    thermostatGroup.scale.setScalar(0.001);

    // 3D Opposing Force Arrows (Red Wind Push Right vs Cyan/Gold Sphere Counter-Force Left)
    function makeForceArrow(colorHex) {
      const g = new THREE.Group();
      const mat = makeToon(colorHex, { emissive: colorHex, emissiveIntensity: 0.35 });
      addCel(g, new THREE.CylinderGeometry(0.28, 0.28, 2.2, 10), mat, {
        pos: [-1.1, 0, 0],
        rot: [0, 0, Math.PI / 2],
        hull: 0.04,
      });
      addCel(g, new THREE.ConeGeometry(0.68, 1.35, 10), mat, {
        pos: [0.55, 0, 0],
        rot: [0, 0, -Math.PI / 2],
        hull: 0.04,
      });
      return g;
    }
    const windForceArrow = makeForceArrow(0xff4b4b);
    windForceArrow.position.set(-4.2, 8.8, 3.2);
    chamberGroup.add(windForceArrow);

    const sphereForceArrow = makeForceArrow(0x2ea8ff);
    sphereForceArrow.position.set(3.2, 4.55, 3.8);
    chamberGroup.add(sphereForceArrow);

    // ------------------------------------------------------------------------
    // F. Top-Floor 100th-Floor Penthouse / Observation Lounge (y = 63.2..70.2)
    // ------------------------------------------------------------------------
    const penthouseGroup = new THREE.Group();
    penthouseGroup.position.set(0, 63.2, 0);
    towerSwayGroup.add(penthouseGroup);

    // Grounded warm wood floor + ceiling + rear panoramic glass mullions
    addCel(penthouseGroup, new THREE.BoxGeometry(13.2, 0.5, 13.2), makeToon(0xffffff, { map: C.createWoodFloorTex() }), {
      pos: [0, 0.25, 0],
    });
    addCel(penthouseGroup, new THREE.BoxGeometry(13.8, 0.65, 13.8), jadeTrimMat, { pos: [0, 6.8, 0], hull: 0.08 });
    // Rear mullions framing the stormy sky
    [-5.8, -2.0, 2.0, 5.8].forEach(function (mx) {
      addCel(penthouseGroup, new THREE.BoxGeometry(0.38, 6.6, 0.38), steelDarkMat, { pos: [mx, 3.4, -6.3] });
    });
    addCel(penthouseGroup, new THREE.BoxGeometry(12.6, 0.32, 0.32), steelDarkMat, { pos: [0, 2.0, -6.3] });
    addCel(penthouseGroup, new THREE.BoxGeometry(12.6, 0.32, 0.32), steelDarkMat, { pos: [0, 5.0, -6.3] });

    // Front glass wall in cutawayFadeMats so camera enters smoothly
    const pentFrontGlass = new THREE.Mesh(new THREE.BoxGeometry(13.0, 6.2, 0.24), cutawayGlassMat);
    pentFrontGlass.position.set(0, 3.4, 6.4);
    penthouseGroup.add(pentFrontGlass);

    // Lounge Table & Sloshing Coffee Cup (shows seasick tilt!)
    addCel(penthouseGroup, new THREE.BoxGeometry(3.8, 0.28, 2.2), makeToon(0x8c5228), { pos: [-0.8, 1.85, -1.2], hull: 0.04 });
    [[-2.4, -2.0], [0.8, -2.0], [-2.4, -0.4], [0.8, -0.4]].forEach(function (lp) {
      addCel(penthouseGroup, new THREE.CylinderGeometry(0.12, 0.12, 1.6, 6), makeToon(0x543018), {
        pos: [lp[0], 1.0, lp[1]],
        edges: false,
      });
    });
    const mugGroup = new THREE.Group();
    mugGroup.position.set(-0.8, 2.45, -1.2);
    penthouseGroup.add(mugGroup);
    addCel(mugGroup, new THREE.CylinderGeometry(0.46, 0.4, 0.92, 14), makeToon(0xf8fafc), { hull: 0.03 });
    addCel(mugGroup, new THREE.TorusGeometry(0.24, 0.08, 6, 12, Math.PI), makeToon(0xf8fafc), {
      pos: [0.46, 0, 0],
      rot: [0, 0, -Math.PI / 2],
      edges: false,
    });
    const coffeeSurf = new THREE.Mesh(
      new THREE.CylinderGeometry(0.41, 0.41, 0.12, 14),
      makeToon(0x4a2511)
    );
    coffeeSurf.position.set(0, 0.34, 0);
    mugGroup.add(coffeeSurf);

    // Lived-in Penthouse Props: Cozy Rug, Modern Armchair, Potted Plant & Tilting Wall Art!
    addCel(penthouseGroup, new THREE.BoxGeometry(6.8, 0.08, 4.2), makeToon(0xe6d6ad), { pos: [0.4, 0.54, -1.2] });
    // Modern cel-shaded emerald armchair on right
    const chairMat = makeToon(0x1f826d);
    addCel(penthouseGroup, new THREE.BoxGeometry(1.8, 0.9, 1.8), chairMat, { pos: [2.7, 1.0, -1.2], hull: 0.04 });
    addCel(penthouseGroup, new THREE.BoxGeometry(0.45, 1.8, 1.8), chairMat, { pos: [3.4, 1.75, -1.2], hull: 0.04 });
    addCel(penthouseGroup, new THREE.BoxGeometry(1.5, 0.55, 0.45), makeToon(0xeb6a38), { pos: [2.7, 1.65, -1.2], hull: 0.03 });
    // Terracotta potted plant on left
    addCel(penthouseGroup, new THREE.CylinderGeometry(0.55, 0.4, 1.05, 10), makeToon(0xc96528), { pos: [-3.5, 1.05, -1.9], hull: 0.04 });
    addCel(penthouseGroup, new THREE.SphereGeometry(0.9, 10, 8), makeToon(0x2fb344), { pos: [-3.5, 2.25, -1.9], hull: 0.05, edges: false });
    addCel(penthouseGroup, new THREE.SphereGeometry(0.62, 8, 7), makeToon(0x21894e), { pos: [-2.9, 2.0, -1.7], hull: 0.04, edges: false });
    // Tilting framed painting on rear-left wall post
    const wallArtPivot = new THREE.Group();
    wallArtPivot.position.set(-3.8, 4.1, -5.95);
    penthouseGroup.add(wallArtPivot);
    addCel(wallArtPivot, new THREE.BoxGeometry(2.1, 1.5, 0.16), steelDarkMat, { pos: [0, -0.4, 0] });
    addCel(wallArtPivot, new THREE.BoxGeometry(1.75, 1.15, 0.2), goldBandMat, { pos: [0, -0.4, 0.02], edges: false });

    // Swinging Hanging Pendant Lamp
    const lampPivot = new THREE.Group();
    lampPivot.position.set(1.2, 6.45, -1.2);
    penthouseGroup.add(lampPivot);
    addCel(lampPivot, new THREE.CylinderGeometry(0.06, 0.06, 2.2, 6), steelDarkMat, { pos: [0, -1.1, 0], edges: false });
    addCel(lampPivot, new THREE.ConeGeometry(0.75, 0.65, 14), goldBandMat, { pos: [0, -2.35, 0], hull: 0.04 });
    addCel(
      lampPivot,
      new THREE.SphereGeometry(0.32, 10, 8),
      makeToon(0xfff099, { emissive: 0xffd43b, emissiveIntensity: 0.9 }),
      { pos: [0, -2.65, 0], edges: false }
    );

    const pentLight = new THREE.PointLight(0xffe7b3, 0.5, 16);
    pentLight.position.set(0, 4.8, 0.5);
    penthouseGroup.add(pentLight);

    // Pagoda Crown & Spire (y = 70.0..84.0)
    addCel(towerSwayGroup, new THREE.BoxGeometry(9.2, 4.2, 9.2), jadeTrimMat, { pos: [0, 72.2, 0], hull: 0.1 });
    addCel(towerSwayGroup, new THREE.BoxGeometry(5.2, 3.2, 5.2), goldBandMat, { pos: [0, 75.8, 0], hull: 0.08 });
    addCel(towerSwayGroup, new THREE.CylinderGeometry(0.18, 0.72, 8.5, 8), steelLightMat, { pos: [0, 81.2, 0] });
    const spireBeaconMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b });
    addCel(towerSwayGroup, new THREE.SphereGeometry(0.45, 8, 8), spireBeaconMat, { pos: [0, 85.6, 0], edges: false });

    // Register hero tower core obstacle (note: cutaway zone y=52..70 fades for interior entry, so register lower solid shaft!)
    obstacles.addBox("hero_tower_lower", 0, 26, 0, 15.8, 51.0, 15.8);
    obstacles.addBox("hero_tower_rear_wall", 0, 61, -7.2, 14.5, 19.0, 1.8);
    obstacles.addBox("hero_tower_crown", 0, 77, 0, 9.5, 15.0, 9.5);

    // ------------------------------------------------------------------------
    // G. 3D Scale Comparison Markers (visible ONLY during T.taipeiPayoff!)
    // ------------------------------------------------------------------------
    const scaleMarkersGroup = new THREE.Group();
    towerSwayGroup.add(scaleMarkersGroup);
    const caliperMat = makeToon(0xffc42e, { emissive: 0xffc42e, emissiveIntensity: 0.35 });
    // 5.5m Width Caliper Bar cleanly BELOW Damper Chamber (zero overlap with top HUD pills!)
    addCel(scaleMarkersGroup, new THREE.BoxGeometry(6.8, 0.35, 0.35), caliperMat, { pos: [0, 50.4, 8.4] });
    addCel(scaleMarkersGroup, new THREE.BoxGeometry(0.35, 1.4, 0.35), caliperMat, { pos: [-3.4, 51.0, 8.4] });
    addCel(scaleMarkersGroup, new THREE.BoxGeometry(0.35, 1.4, 0.35), caliperMat, { pos: [3.4, 51.0, 8.4] });
    const plaque55 = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 1.8),
      new THREE.MeshBasicMaterial({ map: C.createFittedPlaqueTex("5.5 METERS WIDE", "#141B2D", "#FFD43B") })
    );
    plaque55.position.set(0, 48.6, 8.5);
    scaleMarkersGroup.add(plaque55);

    // 101 Floors Vertical Scale Bar cleanly INSIDE phone-safe frame (never clipped on right edge!)
    addCel(scaleMarkersGroup, new THREE.BoxGeometry(0.42, 68.0, 0.42), makeToon(0x2ea8ff), { pos: [8.8, 35.0, 4.6] });
    const plaque101 = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 1.6),
      new THREE.MeshBasicMaterial({ map: C.createFittedPlaqueTex("101 FLOORS", "#141B2D", "#2EA8FF") })
    );
    plaque101.position.set(5.2, 37.5, 8.6);
    scaleMarkersGroup.add(plaque101);
    scaleMarkersGroup.visible = false;

    // ------------------------------------------------------------------------
    // H. Foreground 3D Flexing Ruler-on-Desk Visual Metaphor (for T.ruler ONLY!)
    //    Separated cleanly from tower wall & retracts after t=16.5s!
    // ------------------------------------------------------------------------
    const rulerZone = new THREE.Group();
    rulerZone.position.set(-22.0, 16.5, 22.8);
    rulerZone.rotation.y = 0.12;
    scene.add(rulerZone);

    // Grounded wooden architectural drafting desk + legs on terrace
    addCel(rulerZone, new THREE.BoxGeometry(9.5, 0.65, 5.2), makeToon(0x9a5d30), { pos: [-3.2, 1.6, 0], hull: 0.05 });
    [[-7.4, -2.1], [1.0, -2.1], [-7.4, 2.1], [1.0, 2.1]].forEach(function (lp) {
      addCel(rulerZone, new THREE.BoxGeometry(0.45, 3.2, 0.45), makeToon(0x5c361a), { pos: [lp[0], 0.0, lp[1]] });
    });
    // Terrace concrete deck beneath desk (zero floating void!)
    addCel(rulerZone, new THREE.BoxGeometry(14.0, 1.0, 9.0), makeToon(0x8b9eb5), { pos: [-2.0, -2.0, 0] });
    addCel(rulerZone, new THREE.BoxGeometry(13.5, 16.0, 8.5), makeToon(0x52657d), { pos: [-2.0, -10.5, 0] });
    obstacles.addBox("ruler_terrace", -18.5, 8.0, 21.5, 14.5, 17.5, 9.5);

    // Clamp holding the ruler on the desk edge
    addCel(rulerZone, new THREE.BoxGeometry(1.6, 0.85, 2.2), steelDarkMat, { pos: [0.4, 2.25, 0], hull: 0.04 });

    // Multi-segment flexing cel-shaded yellow ruler jutting out from desk!
    const rulerSegs = [];
    const rulerMat = makeToon(0xffc42e);
    const rulerTickMat = makeToon(0x141b2d);
    let prevParent = rulerZone;
    for (let rs = 0; rs < 6; rs++) {
      const piv = new THREE.Group();
      if (rs === 0) piv.position.set(1.0, 2.02, 0);
      else piv.position.set(1.05, 0, 0);
      prevParent.add(piv);
      addCel(piv, new THREE.BoxGeometry(1.08, 0.16, 1.35), rulerMat, { pos: [0.54, 0, 0], hull: 0.025 });
      addCel(piv, new THREE.BoxGeometry(0.12, 0.18, 0.42), rulerTickMat, { pos: [0.54, 0.02, 0.46], edges: false });
      rulerSegs.push(piv);
      prevParent = piv;
    }

    // ------------------------------------------------------------------------
    // I. Twin Companion Tower Cutaway Bay at (52, 0, -6) — Slosh + Eddy Damper
    // ------------------------------------------------------------------------
    const twinTower = new THREE.Group();
    twinTower.position.set(52.0, 0, -6.0);
    scene.add(twinTower);

    // Lower solid skyscraper shaft (y=0..48)
    addCel(twinTower, new THREE.BoxGeometry(22.0, 48.0, 15.0), towerGlassMat, { pos: [0, 24.0, 0], hull: 0.14 });
    // Upper Cutaway Engineering Bay (y=48..59)
    addCel(twinTower, new THREE.BoxGeometry(23.0, 0.8, 16.0), makeToon(0xffffff, { map: C.createHazardFloorTex() }), {
      pos: [0, 48.4, 0],
    });
    addCel(twinTower, new THREE.BoxGeometry(23.0, 0.8, 16.0), steelDarkMat, { pos: [0, 59.2, 0], hull: 0.08 });
    addCel(twinTower, new THREE.BoxGeometry(22.6, 10.6, 0.8), makeToon(0xffffff, { map: C.createIndustrialWallTex() }), {
      pos: [0, 53.8, -7.2],
    });
    obstacles.addBox("twin_tower_shaft", 52, 24, -6, 22.5, 48.0, 15.5);
    obstacles.addBox("twin_tower_rear", 52, 54, -13.2, 23.0, 12.0, 2.0);

    // (a) Left Side: Sloshing Liquid Damper Tank (local x = -5.5, y = 52.0)
    const tankGroup = new THREE.Group();
    tankGroup.position.set(-5.5, 51.8, 0.4);
    twinTower.add(tankGroup);

    const tankGlassMat = new THREE.MeshToonMaterial({
      color: 0xdbf4ff,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      gradientMap: studio.gradMap,
    });
    addCel(tankGroup, new THREE.BoxGeometry(8.4, 4.4, 4.4), tankGlassMat, { pos: [0, 0, 0], edges: 25 });
    // Steel tank frame rails
    addCel(tankGroup, new THREE.BoxGeometry(8.8, 0.45, 4.8), steelDarkMat, { pos: [0, -2.35, 0], hull: 0.04 });
    // Smooth Continuous 32-Segment Animated Turquoise Water Wave Mesh (ZERO blocky bars!)
    const waterSegs = 32;
    const waterGeo = new THREE.BoxGeometry(8.0, 2.5, 4.0, waterSegs, 1, 1);
    const waterBaseY = new Float32Array(waterGeo.attributes.position.count);
    for (let wi = 0; wi < waterGeo.attributes.position.count; wi++) {
      waterBaseY[wi] = waterGeo.attributes.position.getY(wi);
    }
    const liqMat = makeToon(0x1fb6e8, { emissive: 0x0b6fa4, emissiveIntensity: 0.3 });
    const waterMesh = new THREE.Mesh(waterGeo, liqMat);
    waterMesh.position.set(0, -0.75, 0);
    tankGroup.add(waterMesh);

    // Crisp Animated White Foam Crest Ribbon riding the smooth water wave!
    const foamGeo = new THREE.BoxGeometry(8.02, 0.24, 4.06, waterSegs, 1, 1);
    const foamBaseY = new Float32Array(foamGeo.attributes.position.count);
    for (let fi = 0; fi < foamGeo.attributes.position.count; fi++) {
      foamBaseY[fi] = foamGeo.attributes.position.getY(fi);
    }
    const foamMesh = new THREE.Mesh(foamGeo, makeToon(0xe6faff));
    foamMesh.position.set(0, 0.52, 0);
    tankGroup.add(foamMesh);

    const tankPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(7.0, 1.75),
      new THREE.MeshBasicMaterial({ map: C.createFittedPlaqueTex("LIQUID SLOSH TANK", "#141B2D", "#2EA8FF") })
    );
    tankPlaque.position.set(0, 4.2, 0.2);
    tankGroup.add(tankPlaque);

    // (b) Right Side: Magnetic Eddy-Current Damper (local x = +5.5, y = 52.0)
    const eddyGroup = new THREE.Group();
    eddyGroup.position.set(5.5, 51.8, 0.4);
    twinTower.add(eddyGroup);

    // Red N & Blue S Permanent Magnet Blocks
    const nTex = C.createPoleLetterTex("N", "#E63946", 0.5, 0);
    const sTex = C.createPoleLetterTex("S", "#2589F5", 0.5, 0);
    addCel(eddyGroup, new THREE.BoxGeometry(2.4, 3.2, 3.0), makeToon(0xffffff, { map: nTex }), {
      pos: [-2.8, 0, 0],
      hull: 0.05,
    });
    addCel(eddyGroup, new THREE.BoxGeometry(2.4, 3.2, 3.0), makeToon(0xffffff, { map: sTex }), {
      pos: [2.8, 0, 0],
      hull: 0.05,
    });
    // Heavy Steel C-Yoke tying magnets together
    addCel(eddyGroup, new THREE.BoxGeometry(8.2, 0.65, 2.6), steelDarkMat, { pos: [0, -2.0, 0], hull: 0.04 });

    // Oscillating Copper Conductor Plate passing between N and S!
    const copperPlateGroup = new THREE.Group();
    eddyGroup.add(copperPlateGroup);
    const copperMat = makeToon(0xe67e22, { emissive: 0xff4500, emissiveIntensity: 0.18 });
    addCel(copperPlateGroup, new THREE.BoxGeometry(0.48, 3.8, 3.6), copperMat, { pos: [0, 0.4, 0], hull: 0.04 });
    // Swirling Cyan Eddy-Current Rings on copper plate face
    const eddyRings = [];
    const eddyRingMat = new THREE.MeshBasicMaterial({ color: 0x38e0ff });
    for (let ei = 0; ei < 3; ei++) {
      const er = new THREE.Mesh(new THREE.TorusGeometry(0.55 + ei * 0.28, 0.08, 8, 20), eddyRingMat);
      er.rotation.y = Math.PI / 2;
      er.position.set(0.32, 0.3 + (ei - 1) * 0.65, 0);
      copperPlateGroup.add(er);
      eddyRings.push(er);
    }
    // Rising Orange-Red Thermal Heat Rings (motion -> electricity -> heat!)
    const heatRings = [];
    for (let hi = 0; hi < 4; hi++) {
      const hMat = new THREE.MeshBasicMaterial({
        color: hi % 2 === 0 ? 0xff5a1f : 0xffc42e,
        transparent: true,
        opacity: 0.6,
      });
      const hr = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.09, 8, 20), hMat);
      hr.rotation.x = Math.PI / 2;
      eddyGroup.add(hr);
      heatRings.push({ mesh: hr, mat: hMat, phase: hi * 0.25 });
    }
    const eddyPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 1.65),
      new THREE.MeshBasicMaterial({ map: C.createFittedPlaqueTex("EDDY-CURRENT DAMPER", "#141B2D", "#FFC42E") })
    );
    eddyPlaque.position.set(0, 4.65, 0.2);
    eddyGroup.add(eddyPlaque);

    // ------------------------------------------------------------------------
    // J. Typhoon Wind Ribbons & Diagonal Rain Streaks (100% Deterministic!)
    // ------------------------------------------------------------------------
    const stormGroup = new THREE.Group();
    scene.add(stormGroup);

    const windRibbons = [];
    const windMat = new THREE.MeshBasicMaterial({
      color: 0xe6f7ff,
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
    });
    for (let wi = 0; wi < 16; wi++) {
      const pts = [];
      for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        pts.push(new THREE.Vector3(u * 14.0 - 7.0, Math.sin(u * Math.PI * 2 + wi) * 0.85, Math.cos(u * Math.PI) * 0.6));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.14, 5, false), windMat);
      stormGroup.add(rib);
      windRibbons.push({
        mesh: rib,
        y0: 14.0 + C.hash01(wi * 13 + 1) * 58.0,
        z0: -14.0 + C.hash01(wi * 19 + 5) * 32.0,
        off: C.hash01(wi * 29 + 7),
        spd: 0.36 + C.hash01(wi * 37) * 0.25,
      });
    }

    const rainStreaks = [];
    const rainMat = new THREE.MeshBasicMaterial({ color: 0xd9f2ff, transparent: true, opacity: 0.65 });
    const rainGeo = new THREE.BoxGeometry(0.14, 4.2, 0.14);
    for (let ri = 0; ri < 72; ri++) {
      const rm = new THREE.Mesh(rainGeo, rainMat);
      rm.rotation.z = -0.36;
      stormGroup.add(rm);
      rainStreaks.push({
        mesh: rm,
        x0: -52 + C.hash01(ri * 11 + 2) * 124,
        z0: -22 + C.hash01(ri * 17 + 3) * 58,
        off: C.hash01(ri * 23 + 9),
      });
    }

    // Dynamic Storm Sky Color References
    const skyClearCol = new THREE.Color(0x52b2f8);
    const skyStormCol = new THREE.Color(0x4b6880);
    const fogClearCol = new THREE.Color(0x9bd7ff);
    const fogStormCol = new THREE.Color(0x638099);
    const skyTintClear = new THREE.Color(0xffffff);
    const skyTintStorm = new THREE.Color(0x6c879e);
    const curSkyCol = new THREE.Color();
    const curFogCol = new THREE.Color();
    const skyDomeMesh = sky.group.children[0];

    // ------------------------------------------------------------------------
    // K. Camera Spline & Dynamic 3D Screen Drawing
    // ------------------------------------------------------------------------
    const camSpline = C.createCameraSpline(CAM_KEYS, {
      longFlightDist: 26,
      driftAmpX: 0.24,
      driftAmpY: 0.16,
    });

    function drawControlConsole(st) {
      const key =
        Math.round(st.t * 15) +
        "|" +
        st.modeLabel +
        "|" +
        st.loopStage +
        "|" +
        st.swayReductionPct;
      controlScreen.draw(key, function (ctx, w, h) {
        ctx.fillStyle = "#111A2C";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#2EA8FF";
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);

        // Header Bar
        ctx.fillStyle = st.activeMode ? "#22C55E" : st.passiveFault ? "#FF4B4B" : "#FFC42E";
        ctx.fillRect(18, 16, w - 36, 54);
        ctx.fillStyle = st.passiveFault ? "#FFFFFF" : "#141B2D";
        ctx.font = "900 30px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(st.activeMode ? "SENSORS: 1,000+ Hz" : st.modeLabel, w / 2, 44, w - 54);

        // Top Half: Needle-Clear Cel Dial (Sway Damping %)
        C.drawCelDial(ctx, w / 2, 224, 134, st.swayReductionPct, {
          min: 0,
          max: 50,
          ticks: [0, 15, 30, 40, 50],
          bands: [
            [0, 15, "#FF4B4B"],
            [15, 30, "#FFC42E"],
            [30, 50, "#22C55E"],
          ],
          valueText: st.swayReductionPct + "% LESS",
          statusText: st.modeLabel,
          statusColor: st.modeColor,
        });

        // Middle: Dual-Trace Oscilloscope (Red Building Sway vs Cyan Counter-Force 180° out of phase)
        const sx = 24;
        const sy = 398;
        const sw = w - 48;
        const sh = 122;
        ctx.fillStyle = "#09101D";
        ctx.fillRect(sx, sy, sw, sh);
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 4;
        ctx.strokeRect(sx, sy, sw, sh);

        ctx.strokeStyle = "rgba(255,255,255,0.18)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx + 8, sy + sh / 2);
        ctx.lineTo(sx + sw - 8, sy + sh / 2);
        ctx.stroke();

        // Red Wave (Building Sway)
        ctx.strokeStyle = "#FF4B4B";
        ctx.lineWidth = 6;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const u = i / 48;
          const px = sx + 10 + u * (sw - 20);
          const py = sy + sh / 2 - Math.sin(u * Math.PI * 4 + st.towerPhase) * 40;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Cyan/Gold Wave (Actuator Counter-Force, 180° opposite!)
        ctx.strokeStyle = st.activeMode ? "#2EA8FF" : "#FFC42E";
        ctx.lineWidth = 6;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const u = i / 48;
          const px = sx + 10 + u * (sw - 20);
          const py = sy + sh / 2 - Math.sin(u * Math.PI * 4 + st.towerPhase + st.sphereLag) * 40;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Bottom: FEEDBACK CONTROL LOOP (MEASURE -> COMPARE -> CORRECT)
        const stages = ["MEASURE", "COMPARE", "CORRECT"];
        const boxW = 144;
        for (let si = 0; si < 3; si++) {
          const bx = 24 + si * 160;
          const by = 542;
          const activeStage = st.activeMode && st.loopStage === si;
          ctx.fillStyle = activeStage ? "#FFC42E" : "#1E293B";
          ctx.fillRect(bx, by, boxW, 66);
          ctx.strokeStyle = activeStage ? "#FFFFFF" : "#475569";
          ctx.lineWidth = 4;
          ctx.strokeRect(bx, by, boxW, 66);
          ctx.fillStyle = activeStage ? "#141B2D" : "#E2E8F0";
          ctx.font = "900 24px 'Segoe UI', Arial, sans-serif";
          ctx.fillText(stages[si], bx + boxW / 2, by + 35, boxW - 14);
        }
      });
    }

    function drawThermostatIcon(st) {
      const key = "th|" + Math.round(st.t * 8);
      thermoScreen.draw(key, function (ctx, w, h) {
        const cx = w / 2;
        const cy = h / 2;
        ctx.fillStyle = "#141B2D";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#2EA8FF";
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, 98, Math.PI * 0.75, Math.PI * 2.25);
        ctx.stroke();
        ctx.fillStyle = "#FFD43B";
        ctx.font = "900 48px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("72°F", cx, cy - 12);
        ctx.fillStyle = "#2EA8FF";
        ctx.font = "900 20px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("FEEDBACK", cx, cy + 34, 148);
      });
    }

    // ------------------------------------------------------------------------
    // L. Frame-Deterministic Update Loop: world.update(t)
    // ------------------------------------------------------------------------
    const tmpA = new THREE.Vector3();
    const tmpB = new THREE.Vector3();
    const tmpDir = new THREE.Vector3();
    const upVec = new THREE.Vector3(0, 1, 0);

    function update(t) {
      const st = getState(t);

      // 1. Camera Spline + Subtle Seismic Shake during Quake
      const shake = st.quakeEnv * 0.42;
      camSpline.evalCamera(camera, t, shake);

      // 2. Environment & Dramatic Typhoon Storm Sky Updates
      sky.update(t);
      const sf = st.stormFactor;
      curSkyCol.copy(skyClearCol).lerp(skyStormCol, sf);
      curFogCol.copy(fogClearCol).lerp(fogStormCol, sf);
      renderer.setClearColor(curSkyCol, 1);
      scene.fog.color.copy(curFogCol);
      if (skyDomeMesh && skyDomeMesh.material) {
        skyDomeMesh.material.color.copy(skyTintClear).lerp(skyTintStorm, sf);
      }
      sky.sunDisc.visible = sf < 0.45;
      studio.lights.sun.intensity = C.lerp(0.58, 0.42, sf);
      studio.lights.hemi.intensity = C.lerp(0.40, 0.36, sf);
      rainMat.opacity = C.lerp(0.12, 0.72, sf);
      windMat.opacity = C.lerp(0.28, 0.68, sf);

      terrain.update(t);
      road.update(t);
      cityLeft.update(t, { windowGlow: 0.88 });
      cityRight.update(t, { windowGlow: 0.88 });

      // 3. Tower Sway & Seismic Base Jolt
      towerSwayGroup.position.x = st.quakeBaseX;
      towerSwayGroup.rotation.z = -st.towerSway;

      // 4. Cutaway Fade Group (smoothly vanishes before camera enters Damper Chamber or Penthouse!)
      const camDistChamber = Math.hypot(camera.position.x, camera.position.y - 59.0, camera.position.z);
      const cutOp = C.smoothstep((camDistChamber - 26.0) / 10.0);
      for (let i = 0; i < cutawayFadeMats.length; i++) {
        cutawayFadeMats[i].opacity = cutOp;
      }
      cutawayCoverGroup.visible = cutOp > 0.03;
      pentFrontGlass.visible = cutOp > 0.03;

      // 5. Heavy Steel Cross-Bracing & Foundation Stress Glow (T.ruler)
      crossBraceGroup.visible = st.braceAmt > 0.02;
      if (crossBraceGroup.visible) {
        const bSc = 0.25 + 0.75 * C.easeOutBack(st.braceAmt);
        crossBraceGroup.scale.set(1, 1, bSc);
        braceMat.emissiveIntensity = st.braceAmt * (0.35 + 0.25 * Math.sin(t * 10));
      }
      stressGlowMat.opacity = st.braceAmt * (0.45 + 0.3 * Math.sin(t * 12));

      // 6. 730-Ton Gold Sphere Pendulum & Dynamic Hydraulic Pistons
      pendulumPivot.rotation.z = st.sphereAngle;
      // Sphere center in chamber local coordinates
      const spX = Math.sin(st.sphereAngle) * sphereDrop;
      const spY = chH - 0.45 - Math.cos(st.sphereAngle) * sphereDrop;
      for (let i = 0; i < pistons.length; i++) {
        const p = pistons[i];
        tmpA.copy(p.anchor);
        tmpB.set(spX + p.sphereOff.x, spY + p.sphereOff.y, p.sphereOff.z);
        tmpDir.subVectors(tmpB, tmpA);
        const dist = tmpDir.length();
        const dirNorm = tmpDir.clone().normalize();

        p.outer.position.copy(tmpA).addScaledVector(dirNorm, dist * 0.28);
        p.outer.scale.set(1, dist * 0.56, 1);
        p.outer.quaternion.setFromUnitVectors(upVec, dirNorm);

        p.rod.position.copy(tmpA).addScaledVector(dirNorm, dist * 0.65);
        p.rod.scale.set(1, dist * 0.72, 1);
        p.rod.quaternion.setFromUnitVectors(upVec, dirNorm);
      }

      // 7. Active Sensors, Electric Servos, Power Bus & Force Arrows
      const sensorPulse = st.activeMode ? 0.85 + 0.5 * Math.sin(t * 16) : st.passiveFault ? 0.9 : 0.15;
      sensorMat.color.setHex(st.passiveFault ? 0xff4b4b : 0x2ea8ff);
      sensorMat.emissive.setHex(st.passiveFault ? 0xff4b4b : 0x2ea8ff);
      sensorMat.emissiveIntensity = sensorPulse;

      actuatorGlowMat.emissiveIntensity = st.activeMode ? 0.65 + 0.35 * Math.sin(t * 12) : 0.1;
      servoRodL.position.x = 1.4 + Math.max(0, spX * 0.35);
      servoRodR.position.x = -1.4 + Math.min(0, spX * 0.35);

      for (let i = 0; i < powerOrbs.length; i++) {
        const po = powerOrbs[i];
        po.mesh.visible = st.activeMode;
        if (st.activeMode) {
          const u = (t * 1.15 + po.off) % 1;
          powerBusCurve.getPoint(u, po.mesh.position);
        }
      }
      servoArc.update(t, st.isQuake || (st.activeMode && t >= T.controlLoop && t < T.controlLoop + 4.0), T.controlLoop);

      // Force arrows
      const fPop = C.clamp01(st.forceArrowsPop);
      windForceArrow.visible = fPop > 0.02;
      sphereForceArrow.visible = fPop > 0.02;
      if (fPop > 0.02) {
        const aSc = C.easeOutBack(fPop);
        windForceArrow.scale.setScalar(aSc);
        windForceArrow.rotation.y = st.windDir > 0 ? 0 : Math.PI;
        sphereForceArrow.scale.setScalar(aSc);
        sphereForceArrow.rotation.y = st.sphereAngle >= 0 ? 0 : Math.PI;
      }

      // Thermostat Icon Pop
      if (st.thermostatPop > 0.02) {
        thermostatGroup.visible = true;
        thermostatGroup.scale.setScalar(C.easeOutBack(st.thermostatPop));
        drawThermostatIcon(st);
      } else {
        thermostatGroup.visible = false;
      }

      // 8. Penthouse Sloshing Coffee Cup, Tilting Wall Art & Swinging Pendant Lamp
      coffeeSurf.rotation.z = st.towerSway * 7.2;
      wallArtPivot.rotation.z = Math.sin(st.towerPhase - 0.35) * st.swayAmp * 3.8;
      lampPivot.rotation.z = Math.sin(st.towerPhase - 0.6) * st.swayAmp * 9.5;

      // 9. Flexing 3D Ruler-on-Desk (visible ONLY during T.ruler 9.0..16.5s — cleanly retracted before Taipei/Quake!)
      const rulerVis = t >= 9.0 && t <= 16.5;
      rulerZone.visible = rulerVis;
      if (rulerVis) {
        const rRetract = 1.0 - C.smoothstep((t - 15.8) / 0.65);
        rulerZone.scale.setScalar(Math.max(0.001, rRetract));
        const rulerFlex = Math.sin(t * 6.2) * 0.14;
        for (let rs = 0; rs < rulerSegs.length; rs++) {
          rulerSegs[rs].rotation.z = rulerFlex * (1.0 + rs * 0.15);
        }
      }

      // 10. Twin Tower Companion Dampers (Smooth Continuous Sloshing Wave Mesh & Eddy-Current Damper)
      const wPos = waterGeo.attributes.position;
      for (let wi = 0; wi < wPos.count; wi++) {
        if (waterBaseY[wi] > 0) {
          const wx = wPos.getX(wi);
          const u = wx / 4.0; // -1..+1
          const dy = Math.sin(t * 3.6 + u * 1.8) * 0.68 + Math.cos(t * 7.0 - u * 2.6) * 0.18;
          wPos.setY(wi, waterBaseY[wi] + dy);
        }
      }
      wPos.needsUpdate = true;
      waterGeo.computeVertexNormals();

      const fPos = foamGeo.attributes.position;
      for (let fi = 0; fi < fPos.count; fi++) {
        const fx = fPos.getX(fi);
        const u = fx / 4.0;
        const dy = Math.sin(t * 3.6 + u * 1.8) * 0.68 + Math.cos(t * 7.0 - u * 2.6) * 0.18;
        fPos.setY(fi, foamBaseY[fi] + dy);
      }
      fPos.needsUpdate = true;
      copperPlateGroup.position.y = Math.sin(t * 3.6) * 0.85;
      copperMat.emissiveIntensity = 0.25 + 0.45 * Math.abs(Math.cos(t * 3.6));
      for (let ei = 0; ei < eddyRings.length; ei++) {
        eddyRings[ei].rotation.x = t * (5.0 + ei * 1.8) * (ei % 2 === 0 ? 1 : -1);
      }
      for (let hi = 0; hi < heatRings.length; hi++) {
        const hr = heatRings[hi];
        const u = (t * 0.55 + hr.phase) % 1;
        hr.mesh.position.set(0, 1.3 + u * 2.0, 0);
        hr.mesh.scale.setScalar(0.55 + u * 0.95);
        hr.mat.opacity = Math.sin(u * Math.PI) * 0.72;
      }

      // 11. Scale Comparison Markers (T.taipeiPayoff)
      scaleMarkersGroup.visible = st.scaleMarkersPop > 0.02;
      if (scaleMarkersGroup.visible) {
        scaleMarkersGroup.scale.setScalar(C.easeOutBack(st.scaleMarkersPop));
      }

      // 12. Seismic P/S-Wave Expanding Ground Rings (T.quakeRehook)
      for (let qi = 0; qi < quakeRings.length; qi++) {
        const qr = quakeRings[qi];
        if (st.quakeEnv > 0.01) {
          qr.mesh.visible = true;
          const u = (t * 0.75 + qr.phase) % 1;
          qr.mesh.scale.setScalar(8.0 + u * 34.0);
          qr.mat.opacity = Math.sin(u * Math.PI) * 0.85 * st.quakeEnv;
        } else {
          qr.mesh.visible = false;
        }
      }

      // 13. Typhoon Wind Ribbons & Diagonal Rain
      for (let wi = 0; wi < windRibbons.length; wi++) {
        const wr = windRibbons[wi];
        const u = (t * wr.spd * st.windSpeed + wr.off) % 1;
        const wx = st.windDir > 0 ? C.lerp(-45, 45, u) : C.lerp(45, -45, u);
        wr.mesh.position.set(wx, wr.y0 + Math.sin(t * 2.5 + wi) * 1.2, wr.z0);
        wr.mesh.rotation.y = st.windDir > 0 ? 0 : Math.PI;
      }
      for (let ri = 0; ri < rainStreaks.length; ri++) {
        const rs = rainStreaks[ri];
        const u = (t * 1.35 + rs.off) % 1;
        const ry = C.lerp(88, 2, u);
        const rx = rs.x0 + u * 18.0 * st.windDir;
        rs.mesh.position.set(rx, ry, rs.z0);
        rs.mesh.rotation.z = -0.32 * st.windDir;
      }

      // 14. Update Live 3D Control Console Screen
      drawControlConsole(st);

      // 15. Render Frame
      renderer.render(scene, camera);
    }

    // ------------------------------------------------------------------------
    // M. Synchronized 2D HUD Updater (driven by same getState(t)!)
    // ------------------------------------------------------------------------
    function updateHUD(t, helpers) {
      const st = getState(t);
      const setDisplay = helpers.setDisplay;
      const el = helpers.el;
      const topClear = helpers.topClear;

      const hudRow = el("hud-main");
      const p1 = el("hud-pill-primary");
      const p2 = el("hud-pill-secondary");

      let showHud = false;
      let t1 = "";
      let c1 = "gold";
      let t2 = "";
      let c2 = "cyan";

      if (t >= T.ruler && t < T.passive) {
        showHud = true;
        t1 = "101 FLOORS";
        c1 = "cyan";
        if (st.braceAmt > 0.25) {
          t2 = "HEAVIER = WORSE";
          c2 = "red";
        }
      } else if (t >= T.passive + 4.5 && t < T.activeRehook) {
        showHud = true;
        t1 = "730 TONS";
        c1 = "gold";
        t2 = "40% LESS SWAY";
        c2 = "green";
      } else if (t >= T.activeRehook && t < T.actuators) {
        showHud = true;
        if (st.passiveFault) {
          t1 = "PASSIVE LAG!";
          c1 = "red";
        } else {
          t1 = "ACTIVE MODE";
          c1 = "green";
          t2 = "1,000+ Hz";
          c2 = "cyan";
        }
      } else if (t >= T.actuators && t < 48.95) {
        showHud = true;
        t1 = "FEEDBACK LOOP";
        c1 = "gold";
        t2 = "180° COUNTER-FORCE";
        c2 = "cyan";
      } else if (t >= 49.40 && t < 55.40) {
        showHud = true;
        t1 = "SLOSH & EDDY DAMPING";
        c1 = "cyan";
      } else if (t >= T.taipeiPayoff && t < T.quakeRehook) {
        showHud = true;
        t1 = "730 TONS · 5.5 M";
        c1 = "gold";
        t2 = "40% LESS SWAY";
        c2 = "green";
      } else if (t >= T.quakeRehook && t < T.engage) {
        showHud = true;
        t1 = "SEISMIC SHOCK!";
        c1 = "red";
        t2 = "ACTIVE COUNTER";
        c2 = "gold";
      } else if (t >= 74.60 && t < T.finaleLoop - 0.2) {
        showHud = true;
        t1 = "SEND TO A FRIEND!";
        c1 = "gold";
      }

      if (showHud && topClear) {
        hudRow.style.display = "flex";
        p1.textContent = t1;
        p1.className = "hud-pill " + c1;
        if (t2) {
          p2.style.display = "inline-flex";
          p2.textContent = t2;
          p2.className = "hud-pill " + c2;
        } else {
          p2.style.display = "none";
        }
      } else {
        hudRow.style.display = "none";
      }

      // ~80% Engagement Card (T.engage -> dismisses cleanly at 74.5s for the Share beat!)
      const engCard = el("engage-card");
      const showEngage = t >= T.engage + 0.3 && t < 74.55;
      setDisplay("engage-card", showEngage, "block");
      if (showEngage) {
        const eu = Math.min(
          C.clamp01((t - (T.engage + 0.3)) / 0.25),
          C.clamp01((74.55 - t) / 0.25)
        );
        engCard.style.opacity = eu.toFixed(3);
      }
    }

    return {
      T: T,
      getState: getState,
      update: update,
      updateHUD: updateHUD,
      project: studio.project,
      projectToScreen: studio.projectToScreen,
      obstacles: obstacles,
      getSphereWorldPos: function () {
        sphereGroup.updateWorldMatrix(true, false);
        const v = new THREE.Vector3();
        sphereGroup.getWorldPosition(v);
        return v;
      },
    };
  }

  global.initWorld3D = initWorld3D;
  global.WORLD_T = T;
  global.WORLD_CAM_KEYS = CAM_KEYS;
})(typeof window !== "undefined" ? window : globalThis);
