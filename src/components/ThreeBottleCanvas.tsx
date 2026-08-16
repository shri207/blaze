import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';

export interface ThreeBottleCanvasProps {
  interactive?: boolean;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  lightingPreset?: 'cinematic' | 'inferno' | 'obsidian' | 'ember';
  showParticles?: boolean;
  showControls?: boolean;
  liquidPulse?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  onLoaded?: () => void;
}

export const ThreeBottleCanvas: React.FC<ThreeBottleCanvasProps> = ({
  interactive = true,
  autoRotate = false,
  autoRotateSpeed = 1.0,
  lightingPreset = 'cinematic',
  showParticles = true,
  showControls = false,
  className = "",
  size = "hero"
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const bottleGroupRef = useRef<THREE.Group | null>(null);
  const liquidMeshRef = useRef<THREE.Mesh | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const rimLightRef = useRef<THREE.PointLight | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const fillLightRef = useRef<THREE.PointLight | null>(null);
  const bottomGlowRef = useRef<THREE.PointLight | null>(null);

  // Interactive State
  const [isRotating, setIsRotating] = useState(autoRotate);
  const [currentPreset, setCurrentPreset] = useState(lightingPreset);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [heatPulseActive, setHeatPulseActive] = useState(false);

  // Mouse / Pointer Interaction tracking
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });
  const mousePosition = useRef({ x: 0, y: 0 });
  const dragStart = useRef({ x: 0, y: 0 });
  const lastRotation = useRef({ x: 0, y: 0 });

  // Generate procedural high-res Matte Black BLAZE Label Texture
  const createLabelTexture = useCallback(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // 1. Matte Black textured background
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle grain / paper stippling
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 14;
      data[i] = Math.min(255, Math.max(0, 10 + noise));
      data[i + 1] = Math.min(255, Math.max(0, 10 + noise));
      data[i + 2] = Math.min(255, Math.max(0, 10 + noise));
    }
    ctx.putImageData(imgData, 0, 0);

    // Draw Front Label on the Center of cylindrical map (x: 512 to 1536)
    const centerX = canvas.width * 0.5;
    const centerY = canvas.height * 0.46;

    // --- Draw Exact BLAZE Flame Logo ---
    ctx.save();
    ctx.translate(centerX, centerY - 140);

    // Outer Flame Silhouette
    ctx.fillStyle = '#C41616';
    ctx.beginPath();
    // Flame shape path
    ctx.moveTo(0, -90);
    ctx.bezierCurveTo(30, -50, 70, -10, 65, 45);
    ctx.bezierCurveTo(60, 95, 20, 110, 0, 110);
    ctx.bezierCurveTo(-20, 110, -60, 95, -65, 45);
    ctx.bezierCurveTo(-70, -10, -30, -50, 0, -90);
    ctx.closePath();
    ctx.fill();

    // Side secondary tongues of flame
    ctx.beginPath();
    ctx.moveTo(35, -20);
    ctx.bezierCurveTo(80, 0, 85, 40, 55, 75);
    ctx.bezierCurveTo(45, 85, 30, 90, 20, 95);
    ctx.bezierCurveTo(45, 60, 40, 20, 35, -20);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-35, -20);
    ctx.bezierCurveTo(-80, 0, -85, 40, -55, 75);
    ctx.bezierCurveTo(-45, 85, -30, 90, -20, 95);
    ctx.bezierCurveTo(-45, 60, -40, 20, -35, -20);
    ctx.closePath();
    ctx.fill();

    // Inner Chili Pepper Cutout (Nested inside flame like the uploaded image)
    ctx.fillStyle = '#0a0a0a';
    ctx.beginPath();
    ctx.moveTo(0, 75);
    ctx.bezierCurveTo(16, 50, 20, 20, 10, -5);
    ctx.bezierCurveTo(4, -20, -12, -15, -16, 0);
    ctx.bezierCurveTo(-22, 22, -15, 55, 0, 75);
    ctx.closePath();
    ctx.fill();

    // Chili stem
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-4, -18);
    ctx.quadraticCurveTo(-15, -35, -6, -42);
    ctx.stroke();

    ctx.restore();

    // --- Draw "BLAZE" Title ---
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 160px "Impact", "Arial Black", sans-serif';
    ctx.fillStyle = '#C41616';
    ctx.letterSpacing = '8px';
    ctx.fillText('BLAZE', centerX, centerY + 80);
    ctx.restore();

    // --- Draw Subtitle "— CHILI OIL —" ---
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 36px "Courier New", monospace';
    ctx.fillStyle = '#C41616';
    ctx.letterSpacing = '14px';
    ctx.fillText('—  CHILI OIL  —', centerX, centerY + 180);
    ctx.restore();

    // --- Draw Volume "250 ML" ---
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 32px "Courier New", monospace';
    ctx.fillStyle = '#C41616';
    ctx.letterSpacing = '8px';
    ctx.fillText('250 ML', centerX, canvas.height - 120);
    ctx.restore();

    // --- Back Label Info (For 360° Inspection) ---
    const backCenterX = canvas.width * 0.05;
    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = '600 24px monospace';
    ctx.fillStyle = '#8E8A85';
    ctx.fillText('BATCH: #09-LTD', backCenterX, centerY - 100);
    ctx.fillText('ORIGIN: GUNTUR & SICHUAN', backCenterX, centerY - 60);
    ctx.fillText('ALL NATURAL • COLD INFUSED', backCenterX, centerY - 20);
    ctx.fillText('HEAT: 100,000+ SCOVILLE', backCenterX, centerY + 20);
    ctx.fillText('ZERO FILLERS • NO PRESERVATIVES', backCenterX, centerY + 60);
    ctx.fillText('MADE TO BLAZE', backCenterX, centerY + 100);
    ctx.restore();

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 16;
    return texture;
  }, []);

  // Initialize Three.js Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 600;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
    camera.position.set(0, 0, 11);
    camera.lookAt(0, 0, 0);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 3. Bottle Master Group
    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);
    bottleGroupRef.current = bottleGroup;
    bottleGroup.position.y = -0.2;

    // 4. Construct Bottle Geometry & Materials (Matching User Uploaded Photo)
    
    // --- Outer Glass Bottle Profile (Lathe Geometry for seamless optical curves) ---
    const glassPoints: THREE.Vector2[] = [];
    // Base punt indentation
    glassPoints.push(new THREE.Vector2(0.0, -2.9));
    glassPoints.push(new THREE.Vector2(0.4, -2.85));
    glassPoints.push(new THREE.Vector2(0.85, -2.8));
    glassPoints.push(new THREE.Vector2(0.92, -2.65)); // Bottom rounded heel
    glassPoints.push(new THREE.Vector2(0.92, 1.2));   // Main cylindrical body
    // Elegant curved shoulder
    glassPoints.push(new THREE.Vector2(0.90, 1.45));
    glassPoints.push(new THREE.Vector2(0.82, 1.75));
    glassPoints.push(new THREE.Vector2(0.68, 2.0));
    glassPoints.push(new THREE.Vector2(0.48, 2.25));
    glassPoints.push(new THREE.Vector2(0.42, 2.45));  // Neck start
    glassPoints.push(new THREE.Vector2(0.42, 3.4));   // Cylindrical neck
    glassPoints.push(new THREE.Vector2(0.46, 3.45));  // Glass finish ring
    glassPoints.push(new THREE.Vector2(0.46, 3.6));
    glassPoints.push(new THREE.Vector2(0.38, 3.62));  // Lip top
    glassPoints.push(new THREE.Vector2(0.32, 3.6));   // Inner lip

    const glassGeometry = new THREE.LatheGeometry(glassPoints, 64);
    glassGeometry.computeVertexNormals();

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xffffff),
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.52,
      thickness: 0.8,
      specularIntensity: 1.5,
      specularColor: new THREE.Color(0xffffff),
      attenuationColor: new THREE.Color(0x750808),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      side: THREE.FrontSide
    });

    const glassMesh = new THREE.Mesh(glassGeometry, glassMaterial);
    glassMesh.castShadow = true;
    glassMesh.receiveShadow = true;
    bottleGroup.add(glassMesh);

    // --- Inner Chili Oil Liquid Mesh ---
    const liquidPoints: THREE.Vector2[] = [];
    liquidPoints.push(new THREE.Vector2(0.0, -2.82));
    liquidPoints.push(new THREE.Vector2(0.82, -2.75));
    liquidPoints.push(new THREE.Vector2(0.88, -2.6));
    liquidPoints.push(new THREE.Vector2(0.88, 1.2));
    liquidPoints.push(new THREE.Vector2(0.86, 1.42));
    liquidPoints.push(new THREE.Vector2(0.78, 1.7));
    liquidPoints.push(new THREE.Vector2(0.64, 1.95));
    liquidPoints.push(new THREE.Vector2(0.44, 2.2));
    liquidPoints.push(new THREE.Vector2(0.38, 2.4));
    liquidPoints.push(new THREE.Vector2(0.38, 3.2)); // Liquid level in neck
    liquidPoints.push(new THREE.Vector2(0.0, 3.2));   // Meniscus center

    const liquidGeometry = new THREE.LatheGeometry(liquidPoints, 48);
    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x8a0b0b),
      emissive: new THREE.Color(0x380202),
      emissiveIntensity: 0.4,
      transmission: 0.75,
      transparent: true,
      opacity: 0.96,
      roughness: 0.12,
      ior: 1.45,
      attenuationColor: new THREE.Color(0x400202),
      attenuationDistance: 1.0
    });

    const liquidMesh = new THREE.Mesh(liquidGeometry, liquidMaterial);
    bottleGroup.add(liquidMesh);
    liquidMeshRef.current = liquidMesh;

    // --- 3D Floating Chili Flakes & Seed Particles Inside Liquid ---
    const flakeCount = 140;
    const flakeGeometry = new THREE.DodecahedronGeometry(0.04, 0);
    const flakeMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xb51212),
      roughness: 0.6,
      metalness: 0.1
    });

    const flakeInstanced = new THREE.InstancedMesh(flakeGeometry, flakeMaterial, flakeCount);
    const dummy = new THREE.Object3D();
    const flakeColors = [
      new THREE.Color(0x730808), // Dark toasted chili
      new THREE.Color(0xa31212), // Scarlet chili flake
      new THREE.Color(0xd62424), // Bright red chili
      new THREE.Color(0xe09b36), // Toasted golden seed
      new THREE.Color(0xc2781b)  // Browned seed
    ];

    for (let i = 0; i < flakeCount; i++) {
      // Concentrate more flakes at the bottom reservoir & shoulder
      const r = Math.random() * 0.72;
      const theta = Math.random() * Math.PI * 2;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      
      // Distribution: heavy at bottom (-2.7 to -1.0), sparse in middle, floating at top (1.0 to 2.2)
      let y: number;
      if (Math.random() < 0.65) {
        y = -2.7 + Math.random() * 1.5; // Dense bottom sediment
      } else {
        y = -1.2 + Math.random() * 3.4; // Suspended flakes
      }

      dummy.position.set(x, y, z);
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const scale = 0.5 + Math.random() * 1.3;
      dummy.scale.set(scale, scale * (0.3 + Math.random() * 0.7), scale);
      dummy.updateMatrix();

      flakeInstanced.setMatrixAt(i, dummy.matrix);
      flakeInstanced.setColorAt(i, flakeColors[Math.floor(Math.random() * flakeColors.length)]);
    }
    flakeInstanced.instanceMatrix.needsUpdate = true;
    if (flakeInstanced.instanceColor) flakeInstanced.instanceColor.needsUpdate = true;
    bottleGroup.add(flakeInstanced);

    // --- Matte Black BLAZE Cylinder Label ---
    const labelTexture = createLabelTexture();
    const labelHeight = 2.65;
    const labelRadius = 0.925;
    const labelGeometry = new THREE.CylinderGeometry(
      labelRadius,
      labelRadius,
      labelHeight,
      64,
      1,
      true
    );

    const labelMaterial = new THREE.MeshStandardMaterial({
      map: labelTexture,
      roughness: 0.88,
      metalness: 0.12,
      side: THREE.FrontSide
    });

    const labelMesh = new THREE.Mesh(labelGeometry, labelMaterial);
    labelMesh.position.y = -0.65;
    // Rotate so front of label faces camera
    labelMesh.rotation.y = Math.PI * 0.5;
    bottleGroup.add(labelMesh);

    // --- Black Ribbed Screw Cap ---
    const capHeight = 0.85;
    const capRadius = 0.47;
    const capGroup = new THREE.Group();

    // Cap Main Body
    const capBodyGeo = new THREE.CylinderGeometry(capRadius, capRadius, capHeight, 48);
    const capMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x121212),
      roughness: 0.55,
      metalness: 0.35
    });
    const capBodyMesh = new THREE.Mesh(capBodyGeo, capMaterial);
    capGroup.add(capBodyMesh);

    // Fine Vertical Knurling / Ribs on Cap
    const ribCount = 36;
    const ribGeo = new THREE.BoxGeometry(0.015, capHeight * 0.85, 0.02);
    const ribMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x1e1e1e),
      roughness: 0.4,
      metalness: 0.4
    });
    const ribsMesh = new THREE.InstancedMesh(ribGeo, ribMat, ribCount);
    for (let i = 0; i < ribCount; i++) {
      const angle = (i / ribCount) * Math.PI * 2;
      dummy.position.set(
        Math.cos(angle) * (capRadius + 0.005),
        0,
        Math.sin(angle) * (capRadius + 0.005)
      );
      dummy.rotation.set(0, -angle, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      ribsMesh.setMatrixAt(i, dummy.matrix);
    }
    ribsMesh.instanceMatrix.needsUpdate = true;
    capGroup.add(ribsMesh);

    // Cap Bottom Security Tamper Ring
    const tamperRingGeo = new THREE.CylinderGeometry(0.485, 0.485, 0.12, 48);
    const tamperRingMesh = new THREE.Mesh(tamperRingGeo, capMaterial);
    tamperRingMesh.position.y = -capHeight * 0.5 - 0.08;
    capGroup.add(tamperRingMesh);

    capGroup.position.y = 3.85;
    bottleGroup.add(capGroup);

    // 5. Studio Ground Shadow & Textured Floor Plane
    const floorGeo = new THREE.PlaneGeometry(16, 16);
    const floorMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x050505),
      roughness: 0.85,
      metalness: 0.2
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI * 0.5;
    floorMesh.position.y = -2.92;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // 6. Volumetric 3D Fiery Particle Embers Rising Around Bottle
    if (showParticles) {
      const emberCount = 75;
      const emberGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(emberCount * 3);
      const scales = new Float32Array(emberCount);

      for (let i = 0; i < emberCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 5;
        positions[i * 3 + 1] = -3 + Math.random() * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
        scales[i] = Math.random();
      }

      emberGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      emberGeo.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

      // Ember Texture
      const particleCanvas = document.createElement('canvas');
      particleCanvas.width = 64;
      particleCanvas.height = 64;
      const pCtx = particleCanvas.getContext('2d');
      if (pCtx) {
        const grad = pCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255, 120, 40, 1)');
        grad.addColorStop(0.3, 'rgba(220, 30, 30, 0.8)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        pCtx.fillStyle = grad;
        pCtx.fillRect(0, 0, 64, 64);
      }
      const emberTexture = new THREE.CanvasTexture(particleCanvas);

      const emberMat = new THREE.PointsMaterial({
        size: 0.18,
        map: emberTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        color: new THREE.Color(0xff4422)
      });

      const particles = new THREE.Points(emberGeo, emberMat);
      scene.add(particles);
      particlesRef.current = particles;
    }

    // 7. Precise Photographic 3-Point Lighting Setup (Matching User Image)
    
    // Key Specular Left Light (Creates sharp vertical glass reflection line)
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(-6, 4, 8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    // ICONIC RIGHT CRIMSON RIM LIGHT (The defining glow from the photo)
    const rimLight = new THREE.PointLight(0xff1818, 14, 18, 1.2);
    rimLight.position.set(4.5, 1.5, -2.5);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    // Fill Ambient Soft Ruby Glow
    const fillLight = new THREE.PointLight(0x6b0909, 3.5, 12);
    fillLight.position.set(-3, -1, 3);
    scene.add(fillLight);
    fillLightRef.current = fillLight;

    // Bottom Magma Oil Glow (Illuminates deep liquid & sediment from beneath)
    const bottomGlow = new THREE.PointLight(0xc41616, 6.0, 8);
    bottomGlow.position.set(0, -2.5, 1.2);
    scene.add(bottomGlow);
    bottomGlowRef.current = bottomGlow;

    // Top subtle cap highlight
    const topLight = new THREE.DirectionalLight(0xffffff, 1.2);
    topLight.position.set(0, 8, 2);
    scene.add(topLight);

    // 8. Animation & Render Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth Rotation Interpolation
      if (bottleGroupRef.current) {
        if (isRotating) {
          targetRotation.current.y += autoRotateSpeed * 0.015;
        }

        // Damping / Spring easing
        currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.08;
        currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.08;

        bottleGroupRef.current.rotation.x = currentRotation.current.x;
        bottleGroupRef.current.rotation.y = currentRotation.current.y;

        // Subtle gentle idle floating when not dragging
        if (!isDragging) {
          bottleGroupRef.current.position.y = -0.2 + Math.sin(elapsedTime * 1.5) * 0.06;
        }
      }

      // Animate 3D Embers rising upwards
      if (particlesRef.current) {
        const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 1; i < positions.length; i += 3) {
          positions[i] += delta * 0.8;
          if (positions[i] > 5) {
            positions[i] = -3;
          }
        }
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
        particlesRef.current.rotation.y = elapsedTime * 0.05;
      }

      // Liquid Heat Pulse Animation
      if (liquidMeshRef.current) {
        const pulse = Math.sin(elapsedTime * 3) * 0.15;
        if (heatPulseActive) {
          liquidMeshRef.current.scale.set(1 + pulse * 0.04, 1 + pulse * 0.02, 1 + pulse * 0.04);
          if (bottomGlowRef.current) {
            bottomGlowRef.current.intensity = 10 + Math.sin(elapsedTime * 10) * 4;
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      scene.clear();
    };
  }, [createLabelTexture, showParticles, autoRotateSpeed]);

  // Lighting Preset Effect
  useEffect(() => {
    if (!rimLightRef.current || !keyLightRef.current || !bottomGlowRef.current) return;

    if (currentPreset === 'cinematic') {
      // Photographic matching user image: Intense Red Rim + Cool Key
      rimLightRef.current.color.setHex(0xff1818);
      rimLightRef.current.intensity = 14;
      keyLightRef.current.intensity = 3.2;
      bottomGlowRef.current.intensity = 6.0;
    } else if (currentPreset === 'inferno') {
      // High-heat intense molten red
      rimLightRef.current.color.setHex(0xff3300);
      rimLightRef.current.intensity = 20;
      keyLightRef.current.intensity = 1.5;
      bottomGlowRef.current.intensity = 12.0;
    } else if (currentPreset === 'obsidian') {
      // Stealth dark luxury
      rimLightRef.current.color.setHex(0xc41616);
      rimLightRef.current.intensity = 6;
      keyLightRef.current.intensity = 4.0;
      bottomGlowRef.current.intensity = 2.0;
    } else if (currentPreset === 'ember') {
      // Warm amber & glowing embers
      rimLightRef.current.color.setHex(0xff5500);
      rimLightRef.current.intensity = 16;
      keyLightRef.current.intensity = 2.0;
      bottomGlowRef.current.intensity = 9.0;
    }
  }, [currentPreset]);

  // Pointer Interaction Handlers for 3D Dragging & Mouse Tracking
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!interactive) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    lastRotation.current = { ...targetRotation.current };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!mountRef.current) return;
    const rect = mountRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mousePosition.current = { x: normX, y: normY };

    if (isDragging) {
      const deltaX = (e.clientX - dragStart.current.x) * 0.008;
      const deltaY = (e.clientY - dragStart.current.y) * 0.006;
      targetRotation.current.y = lastRotation.current.y + deltaX;
      targetRotation.current.x = Math.max(-0.4, Math.min(0.4, lastRotation.current.x + deltaY));
    } else if (!isRotating) {
      // Parallax mouse tilt when hovering
      targetRotation.current.x = -normY * 0.22;
      targetRotation.current.y = normX * 0.35;
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const triggerHeatPulse = () => {
    setHeatPulseActive(true);
    setTimeout(() => setHeatPulseActive(false), 2000);
  };

  const reset3DView = () => {
    targetRotation.current = { x: 0, y: 0 };
    setIsRotating(false);
  };

  // Dimensions classes
  const containerClasses = {
    sm: "h-[340px] w-[200px]",
    md: "h-[460px] w-[260px]",
    lg: "h-[580px] w-[320px]",
    hero: "h-[540px] sm:h-[640px] lg:h-[720px] w-[280px] sm:w-[340px] lg:w-[400px]"
  }[size];

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsDragging(false);
        if (!isRotating) {
          targetRotation.current = { x: 0, y: 0 };
        }
      }}
    >
      {/* 3D WebGL Canvas Container */}
      <div
        ref={mountRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`${containerClasses} relative cursor-grab active:cursor-grabbing touch-none flex items-center justify-center`}
        data-cursor="bottle"
      >
        {/* Background Volumetric Heat Smoke Glow behind the 3D Canvas */}
        <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
          <div
            className="w-[120%] h-[120%] rounded-full blur-3xl transition-all duration-700 pointer-events-none"
            style={{
              background: heatPulseActive
                ? 'radial-gradient(ellipse at 50% 50%, rgba(255, 30, 30, 0.7) 0%, rgba(150, 10, 10, 0.4) 50%, transparent 80%)'
                : isHovered
                ? 'radial-gradient(ellipse at 50% 50%, rgba(196, 22, 22, 0.5) 0%, rgba(92, 8, 8, 0.25) 50%, transparent 75%)'
                : 'radial-gradient(ellipse at 50% 50%, rgba(196, 22, 22, 0.3) 0%, rgba(92, 8, 8, 0.15) 50%, transparent 75%)'
            }}
          />
        </div>
      </div>

      {/* Floating 3D Interactive Badge */}
      <div className="absolute bottom-2 inset-x-0 flex items-center justify-center pointer-events-none">
        <span className="text-[10px] font-mono tracking-[0.25em] text-[#8E8A85] uppercase bg-black/70 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm shadow-lg flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C41616] animate-ping" />
          <span>DRAG 3D • 360° VIEW</span>
        </span>
      </div>

      {/* Optional Interactive 3D Control Strip (When showControls=true) */}
      {showControls && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 z-20">
          <button
            onClick={() => setIsRotating(!isRotating)}
            className={`px-3 py-1.5 text-xs font-mono tracking-wider uppercase border rounded-sm transition-all ${
              isRotating
                ? 'bg-[#C41616] text-black border-[#C41616] font-bold'
                : 'bg-black/60 text-[#8E8A85] border-white/15 hover:text-white'
            }`}
          >
            {isRotating ? '⏸ STOP SPIN' : '🔄 360° SPIN'}
          </button>

          <button
            onClick={triggerHeatPulse}
            className="px-3 py-1.5 text-xs font-mono tracking-wider uppercase border border-[#C41616] bg-[#C41616]/20 hover:bg-[#C41616] text-[#F2EEE8] hover:text-black font-bold rounded-sm transition-all"
          >
            🔥 HEAT PULSE
          </button>

          <button
            onClick={reset3DView}
            className="px-3 py-1.5 text-xs font-mono tracking-wider uppercase border border-white/15 bg-black/60 text-[#8E8A85] hover:text-white rounded-sm transition-all"
          >
            RESET
          </button>

          {/* Lighting Mode Selector */}
          <div className="flex items-center space-x-1 border border-white/15 bg-black/80 px-2 py-1 rounded-sm text-[10px] font-mono">
            <span className="text-[#8E8A85] mr-1">LIGHT:</span>
            {(['cinematic', 'inferno', 'obsidian', 'ember'] as const).map((preset) => (
              <button
                key={preset}
                onClick={() => setCurrentPreset(preset)}
                className={`px-1.5 py-0.5 uppercase transition-colors ${
                  currentPreset === preset ? 'text-[#C41616] font-bold' : 'text-[#8E8A85] hover:text-white'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
