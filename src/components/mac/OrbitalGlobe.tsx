import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { disks, type DiskItem } from '../../data/disks';
import type { Category } from '../../types/project';

interface Props {
  activeDomain: Category | 'all';
  onHoverDisk: (disk: DiskItem | null) => void;
  onSelectDisk: (disk: DiskItem) => void;
}

interface TileEntry {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  disk: DiskItem;
  worldPos: THREE.Vector3;
  baseScale: number;
}

function createCurvedPatchGeometry(
  radius: number,
  angW: number,
  angH: number,
  segX = 10,
  segY = 7,
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY;
    const theta = (v - 0.5) * angH;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX;
      const phi = (u - 0.5) * angW;
      const x = radius * cosT * Math.sin(phi);
      const y = radius * sinT;
      const z = radius * cosT * Math.cos(phi);
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * (segX + 1) + ix;
      const b = a + 1;
      const c = a + (segX + 1);
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function createWireframeCore(radius: number): THREE.LineSegments {
  const points: number[] = [];
  const meridians = 16;
  const parallels = 10;
  const segs = 48;

  for (let m = 0; m < meridians; m++) {
    const lon = (m / meridians) * Math.PI * 2;
    for (let s = 0; s < segs; s++) {
      const t1 = (s / segs) * Math.PI - Math.PI / 2;
      const t2 = ((s + 1) / segs) * Math.PI - Math.PI / 2;
      points.push(
        radius * Math.cos(t1) * Math.sin(lon),
        radius * Math.sin(t1),
        radius * Math.cos(t1) * Math.cos(lon),
        radius * Math.cos(t2) * Math.sin(lon),
        radius * Math.sin(t2),
        radius * Math.cos(t2) * Math.cos(lon),
      );
    }
  }

  for (let p = 1; p < parallels; p++) {
    const lat = (p / parallels) * Math.PI - Math.PI / 2;
    const r = radius * Math.cos(lat);
    const y = radius * Math.sin(lat);
    for (let s = 0; s < segs; s++) {
      const a1 = (s / segs) * Math.PI * 2;
      const a2 = ((s + 1) / segs) * Math.PI * 2;
      points.push(
        r * Math.sin(a1),
        y,
        r * Math.cos(a1),
        r * Math.sin(a2),
        y,
        r * Math.cos(a2),
      );
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  const mat = new THREE.LineBasicMaterial({
    color: 0xf4efe4,
    transparent: true,
    opacity: 0.22,
  });
  return new THREE.LineSegments(geo, mat);
}

function createEquatorRing(radius: number): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#f4efe4';
  ctx.shadowColor = 'rgba(245, 207, 118, 0.75)';
  ctx.shadowBlur = 18;
  ctx.font = '600 84px "Instrument Serif", Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';

  const band = 'MOUNT VOLUME  •  16 DISKS  •  MACINTOSH ARCHIVE  •  ';
  ctx.fillText(band + band, canvas.width / 2, canvas.height / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;

  const geo = new THREE.CylinderGeometry(radius, radius, 0.42, 72, 1, true);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.88,
  });

  return new THREE.Mesh(geo, mat);
}

function createLabeledTileTexture(
  imageUrl: string,
  diskNo: string,
  title: string,
  accentHex: string,
): THREE.CanvasTexture {
  const w = 512;
  const h = 320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const drawPlaceholder = () => {
    ctx.fillStyle = '#0c121e';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(16, 16, w - 32, h - 76);
  };

  const drawOverlay = () => {
    const grad = ctx.createLinearGradient(0, h - 98, 0, h);
    grad.addColorStop(0, 'rgba(6, 9, 15, 0)');
    grad.addColorStop(0.45, 'rgba(6, 9, 15, 0.78)');
    grad.addColorStop(1, 'rgba(6, 9, 15, 0.96)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, h - 98, w, 98);

    // Subtle crisp border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, w - 3, h - 3);

    // Disk badge & Project Name
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillStyle = accentHex;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(diskNo, 18, h - 46);

    ctx.font = '700 24px "Archivo", sans-serif';
    ctx.fillStyle = '#f4f6fa';
    const maxTitle = title.length > 20 ? `${title.slice(0, 19)}…` : title;
    ctx.fillText(maxTitle, 18, h - 20);
  };

  drawPlaceholder();
  drawOverlay();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (w - dw) / 2;
    const dy = 0; // object-top framing
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, dx, dy, dw, dh);
    drawOverlay();
    tex.needsUpdate = true;
  };
  img.src = imageUrl;

  return tex;
}

function createStarfield(): THREE.Points {
  const count = 240;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 6 + Math.random() * 14;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0x9ecbff,
    size: 0.045,
    transparent: true,
    opacity: 0.55,
  });
  return new THREE.Points(geo, mat);
}

export default function OrbitalGlobe({
  activeDomain,
  onHoverDisk,
  onSelectDisk,
}: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeDomainRef = useRef(activeDomain);
  const onHoverRef = useRef(onHoverDisk);
  const onSelectRef = useRef(onSelectDisk);
  const focusAngleRef = useRef<number | null>(null);

  useEffect(() => {
    activeDomainRef.current = activeDomain;
    onHoverRef.current = onHoverDisk;
    onSelectRef.current = onSelectDisk;
  }, [activeDomain, onHoverDisk, onSelectDisk]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 680;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070a10, 0.042);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, width < 640 ? 10.6 : 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const stars = createStarfield();
    scene.add(stars);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.z = 0.12;
    scene.add(rootGroup);

    const core = createWireframeCore(1.92);
    const equator = createEquatorRing(2.04);
    rootGroup.add(core);
    rootGroup.add(equator);

    const textureCache = new Map<string, THREE.Texture>();
    const tileEntries: TileEntry[] = [];
    const totalTiles = 28;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const sphereRadius = 3.25;

    for (let i = 0; i < totalTiles; i++) {
      const disk = disks[i % disks.length];
      const t = i / (totalTiles - 1);
      const y = 0.82 - t * 1.64;
      const lat = Math.asin(y);
      const lon = i * goldenAngle;

      let tex = textureCache.get(disk.image);
      if (!tex) {
        tex = createLabeledTileTexture(
          disk.image,
          disk.diskNo,
          disk.project.name,
          disk.domain.shellColor,
        );
        textureCache.set(disk.image, tex);
      }

      const geo = createCurvedPatchGeometry(sphereRadius, 0.42, 0.27, 10, 7);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geo, mat);
      const holder = new THREE.Group();
      holder.rotation.order = 'YXZ';
      holder.rotation.y = lon;
      holder.rotation.x = -lat;
      holder.add(mesh);
      rootGroup.add(holder);

      tileEntries.push({
        mesh,
        disk,
        worldPos: new THREE.Vector3(),
        baseScale: 1,
      });
    }

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let velY = 0.0022;
    let velX = 0;
    let hoveredMesh: THREE.Mesh | null = null;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      velY = dx * 0.0055;
      velX = dy * 0.004;
      rootGroup.rotation.y += velY;
      rootGroup.rotation.x = Math.max(
        -0.65,
        Math.min(0.65, rootGroup.rotation.x + velX),
      );
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      if (!moved && hoveredMesh) {
        const hitEntry = tileEntries.find((t) => t.mesh === hoveredMesh);
        if (hitEntry) {
          onSelectRef.current(hitEntry.disk);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      velY += e.deltaY * 0.00018;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 680;
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 10.6 : 8.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let raf = 0;
    const tileCenterLocal = new THREE.Vector3(0, 0, sphereRadius);

    let lastFilter = activeDomainRef.current;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      stars.rotation.y += 0.00035;

      if (activeDomainRef.current !== lastFilter) {
        lastFilter = activeDomainRef.current;
        if (lastFilter !== 'all') {
          const match = tileEntries.find((e) => e.disk.domain.key === lastFilter);
          if (match && match.mesh.parent) {
            focusAngleRef.current = -match.mesh.parent.rotation.y;
          }
        } else {
          focusAngleRef.current = null;
        }
      }

      if (!dragging) {
        if (focusAngleRef.current !== null) {
          const diff = focusAngleRef.current - rootGroup.rotation.y;
          rootGroup.rotation.y += diff * 0.08;
          if (Math.abs(diff) < 0.02) focusAngleRef.current = null;
        } else {
          const targetIdle = hoveredMesh ? 0.0004 : 0.002;
          velY += (targetIdle - velY) * 0.04;
          velX *= 0.9;
          rootGroup.rotation.y += velY;
          rootGroup.rotation.x = Math.max(
            -0.65,
            Math.min(0.65, rootGroup.rotation.x + velX),
          );
        }
      }

      equator.rotation.y -= 0.0012;

      raycaster.setFromCamera(pointerNdc, camera);
      const intersects = raycaster.intersectObjects(
        tileEntries.map((t) => t.mesh),
        false,
      );

      let nextHover: THREE.Mesh | null = null;
      for (const hit of intersects) {
        const entry = tileEntries.find((t) => t.mesh === hit.object);
        if (entry && entry.mesh.material.opacity > 0.32) {
          nextHover = entry.mesh;
          break;
        }
      }

      if (nextHover !== hoveredMesh) {
        hoveredMesh = nextHover;
        const entry = tileEntries.find((t) => t.mesh === hoveredMesh) ?? null;
        onHoverRef.current(entry ? entry.disk : null);
        dom.style.cursor = hoveredMesh ? 'pointer' : dragging ? 'grabbing' : 'grab';
      }

      const domainFilter = activeDomainRef.current;
      for (const entry of tileEntries) {
        entry.worldPos.copy(tileCenterLocal);
        entry.mesh.parent?.localToWorld(entry.worldPos);

        const depthNorm = THREE.MathUtils.clamp(
          (entry.worldPos.z + sphereRadius * 0.65) / (sphereRadius * 1.5),
          0.08,
          1,
        );
        const matches =
          domainFilter === 'all' || entry.disk.domain.key === domainFilter;
        const targetOpacity = matches ? depthNorm : depthNorm * 0.14;
        entry.mesh.material.opacity +=
          (targetOpacity - entry.mesh.material.opacity) * 0.14;

        const targetScale =
          entry.mesh === hoveredMesh ? 1.16 : matches ? 1.0 : 0.92;
        entry.baseScale += (targetScale - entry.baseScale) * 0.16;
        entry.mesh.scale.setScalar(entry.baseScale);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      tileEntries.forEach((e) => {
        e.mesh.geometry.dispose();
        e.mesh.material.dispose();
      });
      textureCache.forEach((t) => t.dispose());
      stars.geometry.dispose();
      (stars.material as THREE.Material).dispose();
      core.geometry.dispose();
      (core.material as THREE.Material).dispose();
      equator.geometry.dispose();
      (equator.material as THREE.Material).dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full touch-none" />;
}
