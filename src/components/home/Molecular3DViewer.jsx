import React, { useEffect, useRef, useState } from 'react';

// ── 3D Molecular Complex Geometry (Active Pocket + Ligand Core) ─────────────
// Coordinates in Ångström-like visual units centered at (0, 0, 0)
const ATOMS = [
  // Core 3D puckered hex-ring (emerald / sky / pearl matching GrowMax palette)
  { id: 0,  label: 'N1',  role: 'H-Bond Donor (Pocket Apex)',    x:   0,  y: -95, z: -28, r: 17, color: '#00A064', highlight: '#6EE7B7', shadow: '#02472E', ring: true },
  { id: 1,  label: 'C2',  role: 'Aromatic Carbon (Pharmacophore)', x: -82, y: -38, z:  46, r: 15, color: '#0EA5E9', highlight: '#BAE6FD', shadow: '#034366', ring: true },
  { id: 2,  label: 'C3',  role: 'Hydrophobic Core Vertex',       x:  84,  y: -46, z: -48, r: 15, color: '#10B981', highlight: '#A7F3D0', shadow: '#064E3B', ring: true },
  { id: 3,  label: 'O4',  role: 'Catalytic Acceptor (Thr315)',   x: -66,  y:  52, z: -44, r: 16, color: '#E2E8F0', highlight: '#FFFFFF', shadow: '#475569', coreColor: '#00A064' },
  { id: 4,  label: 'C5',  role: 'Allosteric Hinge Atom',         x:  88,  y:  44, z:  46, r: 14, color: '#00A064', highlight: '#6EE7B7', shadow: '#02472E', ring: true },
  { id: 5,  label: 'N6',  role: 'Salt-Bridge Anchor (Asp102)',   x:  -6,  y: 102, z:  28, r: 18, color: '#0EA5E9', highlight: '#BAE6FD', shadow: '#034366', ring: true },

  // 3D Coordinated Peripheral Groups / Residue Sidechains
  { id: 6,  label: 'S7',  role: 'Thiol Coordination (Cys219)',   x: -146, y: -12, z:  92, r: 11, color: '#10B981', highlight: '#A7F3D0', shadow: '#064E3B' },
  { id: 7,  label: 'O8',  role: 'Solvent-Exposed Hydroxyl',      x:  142, y: -18, z: -96, r: 11, color: '#F8FAFC', highlight: '#FFFFFF', shadow: '#64748B', coreColor: '#0EA5E9' },
  { id: 8,  label: 'F9',  role: 'Halogen-Bond Substituent',      x: -124, y:  98, z: -84, r: 11, color: '#0EA5E9', highlight: '#BAE6FD', shadow: '#075985' },
  { id: 9,  label: 'C10', role: 'Lipophilic Sub-Pocket Methyl',  x:  148, y:  88, z:  86, r: 11, color: '#00A064', highlight: '#6EE7B7', shadow: '#02472E' },

  // Deep / Front 3D Spatial Nodes for Full 360° Volume
  { id: 10, label: 'N11', role: 'Upper Gatekeeper (Glu286)',     x:   28, y: -142, z:  64, r: 11, color: '#38BDF8', highlight: '#E0F2FE', shadow: '#0369A1' },
  { id: 11, label: 'C12', role: 'Deep Pocket Aromatic Anchor',   x:  -38, y:  -12, z: -112, r: 12, color: '#34D399', highlight: '#D1FAE5', shadow: '#065F46' },
  { id: 12, label: 'W13', role: 'Bridging Water (HOH402)',       x:   22, y:   12, z:  114, r: 12, color: '#F1F5F9', highlight: '#FFFFFF', shadow: '#475569', coreColor: '#0EA5E9' },
];

const BONDS = [
  // Core ring covalent bonds
  { a: 0, b: 1, type: 'covalent', color: '#00A064' },
  { a: 0, b: 2, type: 'covalent', color: '#0EA5E9' },
  { a: 1, b: 3, type: 'covalent', color: '#10B981' },
  { a: 2, b: 4, type: 'covalent', color: '#00A064' },
  { a: 3, b: 5, type: 'covalent', color: '#00A064' },
  { a: 4, b: 5, type: 'covalent', color: '#10B981' },

  // Cross-pocket H-bonds & non-covalent interactions (dashed)
  { a: 1, b: 2, type: 'hbond', color: '#10B981', dist: '2.4 Å' },
  { a: 3, b: 4, type: 'hbond', color: '#38BDF8', dist: '2.2 Å' },
  { a: 0, b: 11, type: 'hbond', color: '#34D399', dist: '2.7 Å' },
  { a: 12, b: 1, type: 'hbond', color: '#38BDF8', dist: '2.1 Å' },
  { a: 12, b: 4, type: 'hbond', color: '#34D399', dist: '2.3 Å' },

  // Peripheral covalent substituents
  { a: 1, b: 6, type: 'covalent', color: '#0EA5E9' },
  { a: 2, b: 7, type: 'covalent', color: '#00A064' },
  { a: 3, b: 8, type: 'covalent', color: '#00A064' },
  { a: 4, b: 9, type: 'covalent', color: '#0EA5E9' },
  { a: 0, b: 10, type: 'covalent', color: '#38BDF8' },
  { a: 3, b: 11, type: 'covalent', color: '#10B981' },
  { a: 2, b: 11, type: 'covalent', color: '#0EA5E9' },
  { a: 5, b: 12, type: 'hbond', color: '#38BDF8', dist: '2.5 Å' },
];

export default function Molecular3DViewer() {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    rotX: 0.25,
    rotY: -0.35,
    velX: 0,
    velY: 0.0045,
    zoom: 1,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    pointerX: -999,
    pointerY: -999,
    autoSpin: true,
    viewMode: 'ball-stick',
    hoveredAtomId: null,
    projectedAtoms: [],
  });

  const [hoveredAtom, setHoveredAtom] = useState(null);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  // Main 60fps 3D projection & Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.max(260, Math.min(parent.clientWidth || 420, 460));
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const project = (x, y, z, rotX, rotY, cx, cy, zoom) => {
      // Rotate around Y axis
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      // Rotate around X axis
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 460;
      const scale = (fov / (fov + z2)) * zoom * (cx / 210);
      return {
        sx: cx + x1 * scale,
        sy: cy + y2 * scale,
        sz: z2,
        scale,
      };
    };

    const drawFrame = () => {
      time += 0.025;
      const s = stateRef.current;
      const width = canvas.clientWidth || 420;
      const height = canvas.clientHeight || 420;
      const cx = width / 2;
      const cy = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Update rotation physics
      if (!s.isDragging) {
        s.rotX += s.velX;
        s.rotY += s.velY;
        s.velX *= 0.94;
        if (s.autoSpin) {
          // Ease angular velocity smoothly back toward gentle idle orbit
          s.velY = s.velY * 0.94 + 0.0055 * 0.06;
        } else {
          s.velY *= 0.94;
        }
      }

      // Subtle breathing vertical float
      const floatY = Math.sin(time * 0.9) * 4;

      // Draw subtle 3D pocket reference grid ellipse in background
      ctx.save();
      ctx.translate(cx, cy + floatY);
      ctx.beginPath();
      const ringRadius = width * 0.37 * s.zoom;
      ctx.ellipse(0, 0, ringRadius, ringRadius * (0.28 + Math.abs(Math.sin(s.rotX)) * 0.45), s.rotY * 0.2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 160, 100, 0.16)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Project all atoms
      const projected = ATOMS.map((atom) => {
        const p = project(atom.x, atom.y, atom.z, s.rotX, s.rotY, cx, cy + floatY, s.zoom);
        return { ...atom, ...p };
      });
      s.projectedAtoms = projected;

      // Hit-test hovered atom (front-most atom under pointer)
      let hitAtom = null;
      if (!s.isDragging && s.pointerX >= 0) {
        const sortedFrontFirst = [...projected].sort((a, b) => a.sz - b.sz);
        for (const a of sortedFrontFirst) {
          const mult = s.viewMode === 'spacefill' ? 1.9 : s.viewMode === 'wireframe' ? 0.85 : 1.15;
          const hitR = Math.max(a.r * a.scale * mult + 6, 14);
          const dx = s.pointerX - a.sx;
          const dy = s.pointerY - a.sy;
          if (dx * dx + dy * dy <= hitR * hitR) {
            hitAtom = a;
            break;
          }
        }
      }

      if ((hitAtom?.id ?? null) !== s.hoveredAtomId) {
        s.hoveredAtomId = hitAtom?.id ?? null;
        setHoveredAtom(hitAtom ? { id: hitAtom.id, label: hitAtom.label, role: hitAtom.role, z: Math.round(hitAtom.sz) } : null);
      }

      // Build combined Z-sorted draw list (bonds + atoms) for true 3D occlusion
      const drawItems = [];

      BONDS.forEach((bond) => {
        const a = projected[bond.a];
        const b = projected[bond.b];
        const midZ = (a.sz + b.sz) / 2;
        drawItems.push({ kind: 'bond', z: midZ, bond, a, b });
      });

      projected.forEach((atom) => {
        drawItems.push({ kind: 'atom', z: atom.sz, atom });
      });

      // Painter's algorithm: draw farthest (largest Z) first
      drawItems.sort((u, v) => v.z - u.z);

      for (const item of drawItems) {
        if (item.kind === 'bond') {
          if (s.viewMode === 'spacefill') continue; // Spacefill hides internal sticks
          const { bond, a, b } = item;
          const isHighlighted =
            s.hoveredAtomId !== null && (bond.a === s.hoveredAtomId || bond.b === s.hoveredAtomId);

          // Depth fog alpha (closer = brighter)
          const depthAlpha = Math.max(0.28, Math.min(1, 0.85 - item.z / 320));

          ctx.save();
          if (bond.type === 'hbond') {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = isHighlighted ? '#6EE7B7' : bond.color;
            ctx.globalAlpha = isHighlighted ? 0.95 : depthAlpha * 0.55;
            ctx.lineWidth = (isHighlighted ? 2.4 : 1.5) * ((a.scale + b.scale) / 2);
            ctx.setLineDash([5, 5]);
            ctx.lineDashOffset = -time * 14;
            ctx.stroke();
            ctx.setLineDash([]);
          } else {
            // 3D cylindrical shaded bond
            const dx = b.sx - a.sx;
            const dy = b.sy - a.sy;
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len;
            const ny = dx / len;
            const avgScale = (a.scale + b.scale) / 2;
            const baseWidth = s.viewMode === 'wireframe' ? 2.2 : 4.8;
            const halfW = (baseWidth * avgScale) / 2;

            ctx.globalAlpha = isHighlighted ? 1 : depthAlpha * 0.92;
            const grad = ctx.createLinearGradient(
              (a.sx + b.sx) / 2 + nx * halfW,
              (a.sy + b.sy) / 2 + ny * halfW,
              (a.sx + b.sx) / 2 - nx * halfW,
              (a.sy + b.sy) / 2 - ny * halfW
            );
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(0.35, isHighlighted ? '#34D399' : bond.color);
            grad.addColorStop(1, '#042F2E');

            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = grad;
            ctx.lineWidth = isHighlighted ? baseWidth * avgScale * 1.25 : baseWidth * avgScale;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.restore();
        } else {
          const { atom } = item;
          const isHovered = atom.id === s.hoveredAtomId;
          const modeMultiplier =
            s.viewMode === 'spacefill' ? 2.0 : s.viewMode === 'wireframe' ? 0.55 : 1.0;
          const radius = atom.r * atom.scale * modeMultiplier * (isHovered ? 1.18 : 1);
          const depthAlpha = Math.max(0.45, Math.min(1, 0.95 - atom.sz / 380));

          ctx.save();
          ctx.globalAlpha = depthAlpha;

          // Bioluminescent outer aura
          if (s.viewMode !== 'wireframe' || isHovered) {
            ctx.shadowColor = atom.color;
            ctx.shadowBlur = isHovered ? 24 : 14 * atom.scale;
          }

          // 3D Phong-like radial sphere shading (light from upper-left)
          const hlX = atom.sx - radius * 0.34;
          const hlY = atom.sy - radius * 0.34;
          const sphereGrad = ctx.createRadialGradient(
            hlX,
            hlY,
            radius * 0.08,
            atom.sx,
            atom.sy,
            radius
          );
          sphereGrad.addColorStop(0, '#FFFFFF');
          sphereGrad.addColorStop(0.28, atom.highlight);
          sphereGrad.addColorStop(0.68, atom.color);
          sphereGrad.addColorStop(1, atom.shadow);

          ctx.beginPath();
          ctx.arc(atom.sx, atom.sy, radius, 0, Math.PI * 2);
          ctx.fillStyle = sphereGrad;
          ctx.fill();

          // Subtle specular core dot (preserves signature biopharma nucleus look)
          if (s.viewMode === 'ball-stick' && (atom.ring || atom.coreColor)) {
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.arc(atom.sx, atom.sy, radius * 0.36, 0, Math.PI * 2);
            ctx.fillStyle = atom.coreColor || 'rgba(255, 255, 255, 0.85)';
            ctx.fill();
          }

          // Hover selection reticle
          if (isHovered) {
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.arc(atom.sx, atom.sy, radius + 5, 0, Math.PI * 2);
            ctx.strokeStyle = '#6EE7B7';
            ctx.lineWidth = 1.6;
            ctx.setLineDash([4, 3]);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // ── Pointer / Touch Drag Handlers ───────────────────────────────────────────
  const onPointerDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    stateRef.current.isDragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.pointerX = e.clientX - rect.left;
    stateRef.current.pointerY = e.clientY - rect.top;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingUI(true);
  };

  const onPointerMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    stateRef.current.pointerX = e.clientX - rect.left;
    stateRef.current.pointerY = e.clientY - rect.top;

    if (!stateRef.current.isDragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;

    stateRef.current.velY = dx * 0.008;
    stateRef.current.velX = dy * 0.008;
    stateRef.current.rotY += dx * 0.008;
    stateRef.current.rotX += dy * 0.008;
  };

  const onPointerUp = (e) => {
    stateRef.current.isDragging = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDraggingUI(false);
  };

  const onPointerLeave = () => {
    stateRef.current.pointerX = -999;
    stateRef.current.pointerY = -999;
    if (!stateRef.current.isDragging) {
      setHoveredAtom(null);
    }
  };

  return (
    <div className="relative w-full max-w-[460px] mx-auto flex flex-col items-center select-none">
      {/* Bioluminescent Backlight Glow */}
      <div className="absolute inset-4 bg-gradient-to-tr from-pharma/25 via-sky-500/20 to-teal-400/15 rounded-full blur-[80px] pointer-events-none" />

      {/* Interactive 3D Viewport */}
      <div className="relative w-full flex items-center justify-center">
        {/* Live Atom Inspection Tooltip */}
        {hoveredAtom && (
          <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-20 px-3.5 py-1.5 rounded-full bg-[#041428]/90 border border-emerald-400/40 backdrop-blur-md shadow-xl flex items-center gap-2 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-extrabold text-emerald-300">{hoveredAtom.label}</span>
            <span className="text-[11px] text-gray-200 font-medium">{hoveredAtom.role}</span>
          </div>
        )}

        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={onPointerLeave}
          style={{ touchAction: 'none' }}
          className={`relative z-10 rounded-3xl ${
            isDraggingUI ? 'cursor-grabbing' : hoveredAtom ? 'cursor-pointer' : 'cursor-grab'
          }`}
          aria-label="Interactive 3D molecular ligand-receptor complex. Drag to rotate in 360 degrees."
        />
      </div>
    </div>
  );
}
