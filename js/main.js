/**
 * Capital Connect — Pre-Launch Website Interactions & Visualizations
 * Lightweight, dependency-free ES6 module
 */
(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. STICKY HEADER SCROLL TREATMENT
     ======================================================================== */
  const header = document.getElementById('siteHeader');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ========================================================================
     2. GENTLE SCROLL REVEAL
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
      );
      revealElements.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ========================================================================
     3. HERO ECOSYSTEM VISUAL — INTERACTION & SUBTLE ORBITAL SPARKS
     ======================================================================== */
  const ecosystemSvg = document.getElementById('ecosystemSvg');
  if (ecosystemSvg) {
    const nodes = ecosystemSvg.querySelectorAll('.eco-node');
    const links = ecosystemSvg.querySelectorAll('.eco-link, .eco-link-pulse');

    const setActiveNode = (nodeKey) => {
      if (!nodeKey) {
        ecosystemSvg.classList.remove('has-active');
        nodes.forEach((n) => n.classList.remove('is-active'));
        links.forEach((l) => l.classList.remove('is-active'));
        return;
      }

      ecosystemSvg.classList.add('has-active');
      nodes.forEach((n) => n.classList.toggle('is-active', n.dataset.node === nodeKey));
      links.forEach((l) => l.classList.toggle('is-active', l.dataset.node === nodeKey));
    };

    nodes.forEach((node) => {
      const key = node.dataset.node;
      node.addEventListener('mouseenter', () => setActiveNode(key));
      node.addEventListener('mouseleave', () => setActiveNode(null));
      node.addEventListener('focus', () => setActiveNode(key));
      node.addEventListener('blur', () => setActiveNode(null));
    });

    // Dedicated Mobile Ecosystem View — dynamic logo connections + tap-to-explore
    const ecoMobile = document.getElementById('ecoMobile');
    const ecoMobileDetail = document.getElementById('ecoMobileDetail');
    const ecoMobileCore = document.getElementById('ecoMobileCore');
    const ecoMobileLines = document.getElementById('ecoMobileLines');
    const ecoMobileLinesGroup = document.getElementById('ecoMobileLinesGroup');
    if (ecoMobile && ecoMobileDetail) {
      const mobileChips = Array.from(ecoMobile.querySelectorAll('.eco-mobile__chip'));
      const DEFAULT_MOBILE_HINT =
        'Tap any participant above to see how Capital Connect connects them.';
      const MOBILE_ROLE_DETAILS = {
        businesses: {
          title: 'Businesses',
          text: 'Discover aligned financing options and assess funding readiness.',
        },
        banks: {
          title: 'Banks',
          text: 'Connect with finance-ready businesses and structured credit opportunities.',
        },
        entrepreneurs: {
          title: 'Entrepreneurs',
          text: 'Bridge early-stage ventures to investors, grants, and advisory support.',
        },
        investors: {
          title: 'Investors',
          text: 'Discover vetted growth opportunities across the ecosystem.',
        },
        grants: {
          title: 'Grant Providers',
          text: 'Match targeted development programs with eligible businesses.',
        },
        ifis: {
          title: 'IFIs & DFIs',
          text: 'Channel institutional capital and development programs where they have impact.',
        },
        support: {
          title: 'Business Support Providers',
          text: 'Help businesses strengthen readiness and unlock new capital.',
        },
      };

      let activeMobileKey = null;

      const syncMobileLineStates = () => {
        if (!ecoMobileLinesGroup) return;
        ecoMobile.classList.toggle('has-selection', Boolean(activeMobileKey));
        ecoMobileLinesGroup.querySelectorAll('[data-node]').forEach((el) => {
          el.classList.toggle('is-active', el.dataset.node === activeMobileKey);
        });
      };

      const renderMobileConnections = () => {
        if (!ecoMobileCore || !ecoMobileLines || !ecoMobileLinesGroup) return;
        const containerRect = ecoMobile.getBoundingClientRect();
        if (containerRect.width < 10 || containerRect.height < 10) return;

        ecoMobileLines.setAttribute(
          'viewBox',
          `0 0 ${containerRect.width.toFixed(1)} ${containerRect.height.toFixed(1)}`
        );

        const coreRect = ecoMobileCore.getBoundingClientRect();
        const hubX = coreRect.left - containerRect.left + coreRect.width / 2;
        const hubY = coreRect.top - containerRect.top + coreRect.height / 2;
        const hubR = coreRect.width / 2;

        const svgNS = 'http://www.w3.org/2000/svg';
        ecoMobileLinesGroup.innerHTML = '';

        mobileChips.forEach((chip, idx) => {
          const key = chip.dataset.node;
          const zone = chip.dataset.zone;
          if (!key) return;
          const r = chip.getBoundingClientRect();
          const cx = r.left - containerRect.left + r.width / 2;
          const cy = r.top - containerRect.top + r.height / 2;
          const isLeft = cx < hubX - 10;

          let d = '';
          if (zone === 'top-inner') {
            // Smooth curve from upper rim of center Logo up into bottom center of inner top chips
            const dir = isLeft ? -1 : 1;
            const startX = hubX + dir * hubR * 0.52;
            const startY = hubY - hubR * 0.84;
            const endX = cx;
            const endY = r.bottom - containerRect.top;
            const c1x = startX + dir * 18;
            const c1y = endY + 12;
            const c2x = endX;
            const c2y = endY + 14;
            d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
          } else if (zone === 'top-outer') {
            // Smooth curve from top rim of center Logo up through center gutter into inner edge of outer top chips
            const dir = isLeft ? -1 : 1;
            const startX = hubX + dir * hubR * 0.18;
            const startY = hubY - hubR * 0.98;
            const endX = isLeft ? r.right - containerRect.left : r.left - containerRect.left;
            const endY = cy;
            const c1x = hubX + dir * 4;
            const c1y = startY - 34;
            const c2x = hubX + dir * 4;
            const c2y = endY;
            d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
          } else if (zone === 'bottom-inner') {
            // Smooth curve from lower rim of center Logo down into top center of inner bottom chips
            const dir = isLeft ? -1 : 1;
            const startX = hubX + dir * hubR * 0.52;
            const startY = hubY + hubR * 0.84;
            const endX = cx;
            const endY = r.top - containerRect.top;
            const c1x = startX + dir * 18;
            const c1y = endY - 12;
            const c2x = endX;
            const c2y = endY - 14;
            d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
          } else if (zone === 'bottom-full') {
            // Straight central vertical spine from bottom of center Logo down to full-width bottom chip
            const startX = hubX;
            const startY = hubY + hubR;
            const endX = cx;
            const endY = r.top - containerRect.top;
            d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`;
          }

          if (!d) return;

          const basePath = document.createElementNS(svgNS, 'path');
          basePath.setAttribute('class', 'eco-mobile__path');
          basePath.setAttribute('data-node', key);
          basePath.setAttribute('d', d);
          ecoMobileLinesGroup.appendChild(basePath);

          if (!prefersReducedMotion) {
            const pulsePath = document.createElementNS(svgNS, 'path');
            pulsePath.setAttribute('class', 'eco-mobile__pulse');
            pulsePath.setAttribute('data-node', key);
            pulsePath.setAttribute('d', d);
            pulsePath.style.animationDelay = `${(-idx * 0.85).toFixed(2)}s`;
            ecoMobileLinesGroup.appendChild(pulsePath);
          }
        });

        syncMobileLineStates();
      };

      const updateMobileSelection = (key) => {
        activeMobileKey = activeMobileKey === key ? null : key;

        mobileChips.forEach((chip) => {
          const isMatch = chip.dataset.node === activeMobileKey;
          chip.classList.toggle('is-active', isMatch);
          chip.setAttribute('aria-pressed', String(isMatch));
        });

        ecoMobileDetail.classList.toggle('has-selection', Boolean(activeMobileKey));

        if (activeMobileKey && MOBILE_ROLE_DETAILS[activeMobileKey]) {
          const { title, text } = MOBILE_ROLE_DETAILS[activeMobileKey];
          ecoMobileDetail.innerHTML = `<span class="eco-mobile__detail-text"><strong>${title}:</strong> ${text}</span>`;
        } else {
          ecoMobileDetail.innerHTML = `<span class="eco-mobile__detail-text">${DEFAULT_MOBILE_HINT}</span>`;
        }

        syncMobileLineStates();
      };

      mobileChips.forEach((chip) => {
        chip.addEventListener('click', () => {
          updateMobileSelection(chip.dataset.node);
        });
      });

      renderMobileConnections();
      window.addEventListener('resize', renderMobileConnections, { passive: true });
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(renderMobileConnections);
        ro.observe(ecoMobile);
      }
    }

    // Subtle orbital sparks drifting calmly along concentric rings
    const sparksContainer = document.getElementById('orbitSparks');
    if (sparksContainer) {
      const sparks = Array.from(sparksContainer.querySelectorAll('circle'));
      const orbits = [
        { r: 152, speed: 0.00024, angle: 0.6 },
        { r: 224, speed: -0.00016, angle: 2.8 },
        { r: 88, speed: 0.00034, angle: 4.5 },
      ];

      const positionSparks = (timestamp) => {
        sparks.forEach((dot, i) => {
          const orbit = orbits[i];
          if (!orbit) return;
          const a = orbit.angle + timestamp * orbit.speed;
          const cx = 300 + Math.cos(a) * orbit.r;
          const cy = 300 + Math.sin(a) * orbit.r;
          dot.setAttribute('cx', cx.toFixed(2));
          dot.setAttribute('cy', cy.toFixed(2));
        });
      };

      positionSparks(0);

      if (!prefersReducedMotion) {
        let heroVisible = true;
        const heroSection = document.getElementById('hero');
        if (heroSection && 'IntersectionObserver' in window) {
          const heroObs = new IntersectionObserver(
            (entries) => {
              heroVisible = entries[0].isIntersecting;
            },
            { threshold: 0.05 }
          );
          heroObs.observe(heroSection);
        }

        const tickSparks = (ts) => {
          if (heroVisible) positionSparks(ts);
          window.requestAnimationFrame(tickSparks);
        };
        window.requestAnimationFrame(tickSparks);
      }
    }
  }

  /* ========================================================================
     4. HERO 3D ORTHOGRAPHIC GLOBE (INTEGRATED BEHIND ECOSYSTEM DIAGRAM)
     ======================================================================== */
  const heroGlobeCanvas = document.getElementById('heroGlobeCanvas');
  if (heroGlobeCanvas && heroGlobeCanvas.getContext) {
    const ctx = heroGlobeCanvas.getContext('2d');
    const logicalSize = 600;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroGlobeCanvas.width = logicalSize * dpr;
    heroGlobeCanvas.height = logicalSize * dpr;
    ctx.scale(dpr, dpr);

    const cx = 300;
    const cy = 300;
    const radius = 216;
    const tiltX = 0.34;

    // Evenly distributed Fibonacci sphere dot lattice
    const spherePoints = [];
    const numPoints = 460;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      spherePoints.push({
        x: Math.cos(theta) * rAtY,
        y,
        z: Math.sin(theta) * rAtY,
      });
    }

    const toUnit = (latDeg, lonDeg) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180;
      return {
        x: Math.cos(lat) * Math.sin(lon),
        y: -Math.sin(lat),
        z: Math.cos(lat) * Math.cos(lon),
      };
    };

    const hubs = [
      { pos: toUnit(41.7, 44.8), origin: true, color: '#1EC2A6' },
      { pos: toUnit(51.5, -0.1), color: '#C0C2F2' },
      { pos: toUnit(47.3, 8.5), color: '#8D92F0' },
      { pos: toUnit(40.7, -74.0), color: '#1EC2A6' },
      { pos: toUnit(25.2, 55.3), color: '#1EC2A6' },
      { pos: toUnit(1.3, 103.8), color: '#C0C2F2' },
      { pos: toUnit(35.6, 139.7), color: '#8D92F0' },
      { pos: toUnit(43.2, 76.9), color: '#1EC2A6' },
      { pos: toUnit(59.3, 18.0), color: '#C0C2F2' },
      { pos: toUnit(-23.5, -46.6), color: '#8D92F0' },
      { pos: toUnit(37.7, -122.4), color: '#C0C2F2' },
    ];

    const arcPairs = [
      [0, 1],
      [0, 2],
      [0, 4],
      [0, 7],
      [0, 8],
      [1, 3],
      [4, 5],
      [5, 6],
      [3, 9],
      [3, 10],
      [7, 5],
    ];

    const project = (pt, rotY) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = pt.x * cosY + pt.z * sinY;
      const z1 = -pt.x * sinY + pt.z * cosY;

      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      return {
        sx: cx + x1 * radius,
        sy: cy + y2 * radius,
        z: z2,
      };
    };

    const sampleArc = (a, b, t, lift) => {
      const x = a.x + (b.x - a.x) * t;
      const y = a.y + (b.y - a.y) * t;
      const z = a.z + (b.z - a.z) * t;
      const len = Math.hypot(x, y, z) || 1;
      const elevation = 1 + Math.sin(Math.PI * t) * lift;
      return {
        x: (x / len) * elevation,
        y: (y / len) * elevation,
        z: (z / len) * elevation,
      };
    };

    let rotationY = -0.78;
    let heroGlobeVisible = true;

    const heroSection = document.getElementById('hero');
    if (heroSection && 'IntersectionObserver' in window) {
      const heroGlobeObs = new IntersectionObserver(
        (entries) => {
          heroGlobeVisible = entries[0].isIntersecting;
        },
        { threshold: 0.02 }
      );
      heroGlobeObs.observe(heroSection);
    }

    const renderHeroGlobe = (time) => {
      ctx.clearRect(0, 0, logicalSize, logicalSize);

      // Soft atmospheric sphere glow (tuned for seamless light canvas)
      const rimGrad = ctx.createRadialGradient(cx, cy, radius * 0.42, cx, cy, radius * 1.12);
      rimGrad.addColorStop(0, 'rgba(192, 194, 242, 0.14)');
      rimGrad.addColorStop(0.68, 'rgba(16, 142, 121, 0.08)');
      rimGrad.addColorStop(0.9, 'rgba(192, 194, 242, 0.06)');
      rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
      ctx.fill();

      // Subtle hairline sphere boundary
      ctx.strokeStyle = 'rgba(0, 29, 61, 0.11)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // 1. Sphere dot lattice
      for (let i = 0; i < spherePoints.length; i++) {
        const p = project(spherePoints[i], rotationY);
        const depth = (p.z + 1) * 0.5;
        if (depth < 0.15) continue;
        const alpha = 0.06 + depth * depth * 0.34;
        const size = 0.9 + depth * 1.15;
        ctx.fillStyle = `rgba(0, 29, 61, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Great-circle connectivity arcs & photon pulses
      const steps = 28;
      arcPairs.forEach(([iA, iB], idx) => {
        const a = hubs[iA].pos;
        const b = hubs[iB].pos;
        const lift = 0.12 + (idx % 3) * 0.04;

        ctx.beginPath();
        let started = false;
        let visibleSegments = 0;

        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const pt = project(sampleArc(a, b, t, lift), rotationY);
          if (pt.z > -0.15) {
            if (!started) {
              ctx.moveTo(pt.sx, pt.sy);
              started = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
            visibleSegments++;
          } else {
            started = false;
          }
        }

        if (visibleSegments > 2) {
          const isOriginArc = iA === 0;
          ctx.strokeStyle = isOriginArc
            ? 'rgba(16, 142, 121, 0.42)'
            : 'rgba(85, 88, 212, 0.24)';
          ctx.lineWidth = isOriginArc ? 1.3 : 1;
          ctx.stroke();

          if (!prefersReducedMotion) {
            const pulseT = (time * 0.0002 + idx * 0.19) % 1;
            const pulsePt = project(sampleArc(a, b, pulseT, lift), rotationY);
            if (pulsePt.z > 0) {
              ctx.fillStyle = isOriginArc ? '#108E79' : '#6B6EE2';
              ctx.beginPath();
              ctx.arc(pulsePt.sx, pulsePt.sy, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      });

      // 3. Illuminated hub beacons
      hubs.forEach((hub) => {
        const p = project(hub.pos, rotationY);
        if (p.z < -0.06) return;
        const vis = Math.min(1, (p.z + 0.06) / 0.52);

        if (hub.origin) {
          const wave = prefersReducedMotion ? 0.45 : (time * 0.00065) % 1;
          const ringR = 5 + wave * 17;
          ctx.strokeStyle = `rgba(16, 142, 121, ${((1 - wave) * 0.65 * vis).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, ringR, 0, Math.PI * 2);
          ctx.stroke();

          const glow = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, 14);
          glow.addColorStop(0, `rgba(16, 142, 121, ${(0.75 * vis).toFixed(3)})`);
          glow.addColorStop(1, 'rgba(16, 142, 121, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 14, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#001D3D';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = hub.color === '#C0C2F2' ? '#6B6EE2' : '#108E79';
          ctx.globalAlpha = 0.72 * vis;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });
    };

    renderHeroGlobe(0);

    if (!prefersReducedMotion) {
      let lastTime = 0;
      const animateHeroGlobe = (ts) => {
        if (heroGlobeVisible) {
          const dt = lastTime ? Math.min(ts - lastTime, 50) : 16;
          rotationY += dt * 0.0001;
          renderHeroGlobe(ts);
        }
        lastTime = ts;
        window.requestAnimationFrame(animateHeroGlobe);
      };
      window.requestAnimationFrame(animateHeroGlobe);
    }
  }

  /* ========================================================================
     5. GLOBAL VISION — EXPANSIVE PLANETARY HORIZON & RADIATING ARCS
     ======================================================================== */
  const horizonCanvas = document.getElementById('globeCanvas');
  if (horizonCanvas && horizonCanvas.getContext) {
    const ctx = horizonCanvas.getContext('2d');
    const W = 1280;
    const H = 560;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    horizonCanvas.width = W * dpr;
    horizonCanvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Wide sweeping orbital horizon curvature below the center
    const hCx = W / 2;
    const hCy = 1095;
    const hR = 715;

    // Precompute dotted planetary horizon grid points along upper curvature
    const horizonDots = [];
    const latRings = [0, 32, 66, 102, 140, 182];
    latRings.forEach((inset, ringIdx) => {
      const r = hR - inset;
      const count = 46 - ringIdx * 4;
      for (let i = 0; i <= count; i++) {
        const frac = i / count;
        const angle = -Math.PI * 0.82 + frac * Math.PI * 0.64; // Wide top arc
        horizonDots.push({
          angle,
          r,
          ringIdx,
          phase: (i * 0.7 + ringIdx * 1.3) % (Math.PI * 2),
        });
      }
    });

    // Sweeping global connectivity arcs radiating outward from the luminous origin crest
    const originAngle = -Math.PI / 2;
    const originX = hCx + Math.cos(originAngle) * hR;
    const originY = hCy + Math.sin(originAngle) * hR;

    const targetAngles = [-2.22, -2.02, -1.84, -1.30, -1.12, -0.92];
    const horizonArcs = targetAngles.map((ang, idx) => {
      const tx = hCx + Math.cos(ang) * hR;
      const ty = hCy + Math.sin(ang) * hR;
      const midX = (originX + tx) * 0.5;
      const span = Math.abs(tx - originX);
      const ctrlY = Math.min(originY, ty) - (78 + span * 0.28);
      return {
        x0: originX,
        y0: originY,
        cx: midX,
        cy: ctrlY,
        x1: tx,
        y1: ty,
        teal: idx % 2 === 0,
        speed: 0.00018 + (idx % 3) * 0.00004,
        offset: idx * 0.17,
      };
    });

    const evalQuad = (arc, t) => {
      const mt = 1 - t;
      return {
        x: mt * mt * arc.x0 + 2 * mt * t * arc.cx + t * t * arc.x1,
        y: mt * mt * arc.y0 + 2 * mt * t * arc.cy + t * t * arc.y1,
      };
    };

    let horizonVisible = true;
    const globalSection = document.getElementById('global');
    if (globalSection && 'IntersectionObserver' in window) {
      const hObs = new IntersectionObserver(
        (entries) => {
          horizonVisible = entries[0].isIntersecting;
        },
        { threshold: 0.02 }
      );
      hObs.observe(globalSection);
    }

    const renderHorizon = (time) => {
      ctx.clearRect(0, 0, W, H);

      // Atmospheric horizon aura
      const aura = ctx.createRadialGradient(hCx, hCy, hR - 80, hCx, hCy, hR + 125);
      aura.addColorStop(0, 'rgba(10, 43, 82, 0.38)');
      aura.addColorStop(0.55, 'rgba(192, 194, 242, 0.14)');
      aura.addColorStop(0.72, 'rgba(30, 194, 166, 0.18)');
      aura.addColorStop(1, 'rgba(0, 29, 61, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(hCx, hCy, hR + 125, Math.PI, Math.PI * 2);
      ctx.fill();

      // Primary glowing horizon rim curve
      const rimStroke = ctx.createLinearGradient(hCx - 540, originY, hCx + 540, originY);
      rimStroke.addColorStop(0, 'rgba(192, 194, 242, 0)');
      rimStroke.addColorStop(0.25, 'rgba(192, 194, 242, 0.42)');
      rimStroke.addColorStop(0.5, 'rgba(30, 194, 166, 0.68)');
      rimStroke.addColorStop(0.75, 'rgba(192, 194, 242, 0.42)');
      rimStroke.addColorStop(1, 'rgba(192, 194, 242, 0)');
      ctx.strokeStyle = rimStroke;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(hCx, hCy, hR, -Math.PI * 0.85, -Math.PI * 0.15);
      ctx.stroke();

      // Subtle planetary lattice dots gently drifting across the curvature
      const drift = prefersReducedMotion ? 0 : Math.sin(time * 0.00015) * 0.035;
      horizonDots.forEach((d) => {
        const a = d.angle + drift;
        const x = hCx + Math.cos(a) * d.r;
        const y = hCy + Math.sin(a) * d.r;
        if (y > H + 10) return;
        const distFromCenter = Math.abs(x - hCx) / (W * 0.5);
        const fade = Math.max(0, 1 - distFromCenter * 1.05) * (1 - d.ringIdx * 0.13);
        const shimmer = prefersReducedMotion ? 0.85 : 0.75 + 0.25 * Math.sin(time * 0.0012 + d.phase);
        const alpha = Math.max(0.03, fade * 0.38 * shimmer);
        ctx.fillStyle = `rgba(170, 185, 206, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, d.ringIdx === 0 ? 1.5 : 1.15, 0, Math.PI * 2);
        ctx.fill();
      });

      // Sweeping connectivity arcs & traveling signals
      horizonArcs.forEach((arc) => {
        ctx.strokeStyle = arc.teal
          ? 'rgba(54, 216, 186, 0.28)'
          : 'rgba(167, 156, 255, 0.24)';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(arc.x0, arc.y0);
        ctx.quadraticCurveTo(arc.cx, arc.cy, arc.x1, arc.y1);
        ctx.stroke();

        // Destination beacon dot on horizon
        ctx.fillStyle = arc.teal ? 'rgba(54, 216, 186, 0.7)' : 'rgba(167, 156, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(arc.x1, arc.y1, 2.3, 0, Math.PI * 2);
        ctx.fill();

        // Traveling signal spark
        if (!prefersReducedMotion) {
          const t = (time * arc.speed + arc.offset) % 1;
          const pt = evalQuad(arc, t);
          const edgeAlpha = Math.sin(Math.PI * t);
          ctx.fillStyle = arc.teal
            ? `rgba(54, 216, 186, ${(0.95 * edgeAlpha).toFixed(3)})`
            : `rgba(167, 156, 255, ${(0.95 * edgeAlpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Central luminous origin pulse on the planetary crest
      const pulse = prefersReducedMotion ? 0.4 : (time * 0.00055) % 1;
      ctx.strokeStyle = `rgba(54, 216, 186, ${((1 - pulse) * 0.65).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(originX, originY, 6 + pulse * 24, 0, Math.PI * 2);
      ctx.stroke();

      const originGlow = ctx.createRadialGradient(originX, originY, 0, originX, originY, 18);
      originGlow.addColorStop(0, 'rgba(54, 216, 186, 0.92)');
      originGlow.addColorStop(1, 'rgba(54, 216, 186, 0)');
      ctx.fillStyle = originGlow;
      ctx.beginPath();
      ctx.arc(originX, originY, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F5F7FC';
      ctx.beginPath();
      ctx.arc(originX, originY, 3.6, 0, Math.PI * 2);
      ctx.fill();
    };

    renderHorizon(0);

    if (!prefersReducedMotion) {
      const animateHorizon = (ts) => {
        if (horizonVisible) renderHorizon(ts);
        window.requestAnimationFrame(animateHorizon);
      };
      window.requestAnimationFrame(animateHorizon);
    }
  }

  /* ========================================================================
     5. ONE-CLICK COPY EMAIL ADDRESS
     ======================================================================== */
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyBtnLabel = document.getElementById('copyBtnLabel');
  const copyStatus = document.getElementById('copyStatus');

  if (copyBtn && copyBtnLabel) {
    let resetTimer = null;

    const copyTextFallback = (text) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    };

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'capitalconnect.ge@gmail.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          copyTextFallback(email);
        }
      } catch {
        copyTextFallback(email);
      }

      copyBtn.classList.add('is-copied');
      copyBtnLabel.textContent = 'Copied';
      if (copyStatus) {
        copyStatus.textContent = `${email} copied to clipboard.`;
      }

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyBtnLabel.textContent = 'Copy';
      }, 2400);
    });
  }

  /* ========================================================================
     6. FOOTER NEWSLETTER SUBSCRIBE FORM
     ======================================================================== */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterStatus = document.getElementById('newsletterStatus');

  if (newsletterForm && newsletterEmail && newsletterStatus) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email || !emailPattern.test(email)) {
        newsletterStatus.classList.add('is-error');
        newsletterStatus.textContent = 'Please enter a valid email address.';
        newsletterEmail.focus();
        return;
      }

      newsletterStatus.classList.remove('is-error');
      newsletterStatus.textContent = `Thanks! ${email} is noted for launch updates.`;
      newsletterEmail.value = '';
    });
  }

  /* ========================================================================
     7. ACCESSIBLE PRIVACY NOTICE MODAL
     ======================================================================== */
  const privacyModal = document.getElementById('privacyModal');
  const openPrivacyBtn = document.getElementById('openPrivacyBtn');
  const closePrivacyBtn = document.getElementById('closePrivacyBtn');

  if (privacyModal && openPrivacyBtn && closePrivacyBtn) {
    const openModal = () => {
      privacyModal.classList.add('is-open');
      privacyModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closePrivacyBtn.focus();
    };

    const closeModal = () => {
      privacyModal.classList.remove('is-open');
      privacyModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      openPrivacyBtn.focus();
    };

    openPrivacyBtn.addEventListener('click', openModal);
    closePrivacyBtn.addEventListener('click', closeModal);

    privacyModal.addEventListener('click', (event) => {
      if (event.target === privacyModal) closeModal();
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && privacyModal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }
})();
