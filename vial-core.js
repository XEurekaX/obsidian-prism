(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.__agVialCore = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const WAVE_NODES = 24;
  const TUBE_X = 34;
  const TUBE_OUT_R = 21.6;
  const TUBE_IN_R = 19.6;
  const LIP_Y = 18.5;
  const TOP_IN = 20.5;
  const RC_TOP_IN = 12.5;
  const HEM_Y = 175.0;
  const FLOOR_IN = 195.0;
  const RC_OUT = 14.5;
  const RC_IN = 12.5;
  const FIXED_DT = 1 / 120;
  const MAX_FRAME_DT = 0.05;
  const MAX_SUBSTEPS = 8;
  const GRAVITY = 460.0;
  const SETTLE_MIN_AGE_SEC = 1.1;

  const clampFillVal = (v) => Math.max(0.06, Math.min(0.95, Number.isFinite(+v) ? +v : 0.46));
  const clamp01 = (v) => Math.max(0, Math.min(1, Number.isFinite(+v) ? +v : 0));

  /**
   * 保留原有物理状态模拟器接口（兼容外部调用与单测），平铺渲染器仅复用平滑液位收敛与休眠节流。
   */
  function createWaterVialPhysics(initialOptions = {}) {
    const waveH = new Float32Array(WAVE_NODES);
    const waveV = new Float32Array(WAVE_NODES);

    let fill = clampFillVal(initialOptions.fill ?? 0.46);
    let targetFill = fill;
    let streaming = initialOptions.streaming !== false;

    let tiltAngle = 0;
    let tiltVel = 0;
    let wetLeft = 0;
    let wetRight = 0;

    let pendantProgress = 0;
    let dropCooldown = 0;
    let streamClock = 0;
    let dustCooldown = 0.42;
    let accumulator = 0;
    let tiltAcc = 0;
    const fallingDrops = [];
    const bubbles = [];
    const dropPool = [];
    const bubblePool = [];

    const getSurfaceYNormalized = () => 1 - fill;

    const getSurfacePixelY = () => {
      const top = LIP_Y + 8;
      const bot = HEM_Y + 14;
      return bot - fill * (bot - top);
    };

    const sampleWaveAt = (normX) => {
      const t = Math.max(0, Math.min(1, (normX + 1) * 0.5)) * (WAVE_NODES - 1);
      const i0 = Math.min(WAVE_NODES - 2, Math.floor(t));
      const f = t - i0;
      return waveH[i0] * (1 - f) + waveH[i0 + 1] * f;
    };

    const localSurfaceY = (xPx) => getSurfacePixelY() + Math.tan(tiltAngle) * xPx + sampleWaveAt(xPx / TUBE_IN_R);

    const boreHalfWidthAt = (yPx) => {
      if (yPx <= TOP_IN || yPx >= FLOOR_IN) return 0;
      const cyTop = TOP_IN + RC_TOP_IN;
      if (yPx < cyTop) {
        const dt = cyTop - yPx;
        return TUBE_IN_R - RC_TOP_IN + Math.sqrt(Math.max(0, RC_TOP_IN * RC_TOP_IN - dt * dt));
      }
      const cyBot = FLOOR_IN - RC_IN;
      const db = yPx - cyBot;
      if (db <= 0) return TUBE_IN_R;
      return db >= RC_IN ? TUBE_IN_R - RC_IN : TUBE_IN_R - RC_IN + Math.sqrt(Math.max(0, RC_IN * RC_IN - db * db));
    };

    const spawnSplashBubbles = (normX, count, gentle = false) => {
      const surfY = getSurfacePixelY();
      for (let i = 0; i < count; i++) {
        if (bubbles.length >= 10) bubblePool.push(bubbles.shift());
        const b = bubblePool.pop() || {};
        const jitterX = (Math.random() - 0.5) * 8.0;
        b.y = gentle
          ? Math.min(HEM_Y + 10, Math.max(surfY + 14, FLOOR_IN - 12 - Math.random() * 18))
          : Math.min(HEM_Y + 11, surfY + 5 + Math.random() * 14);
        b.r = gentle ? 0.95 + Math.random() * 0.65 : 1.3 + Math.random() * 1.45;
        const maxX = Math.max(2, boreHalfWidthAt(b.y) - b.r - 1.2);
        b.x = Math.max(-maxX, Math.min(maxX, normX * (TUBE_IN_R - 4) + jitterX));
        b.vx = (Math.random() - 0.5) * (gentle ? 3.5 : 9.0);
        b.vy = gentle ? -(14 + Math.random() * 9) : -(22 + Math.random() * 24);
        b.phase = Math.random() * Math.PI * 2;
        b.aspect = 1.0;
        b.alpha = gentle ? 0.72 : 0.92;
        b.gentle = gentle;
        bubbles.push(b);
      }
    };

    const injectWaveRange = (centerNorm, widthNodes, ampVel) => {
      const idxF = Math.max(0, Math.min(WAVE_NODES - 1, ((centerNorm + 1) * 0.5) * (WAVE_NODES - 1)));
      for (let i = 0; i < WAVE_NODES; i++) {
        const d = Math.abs(i - idxF);
        if (d <= widthNodes) {
          const w = 0.5 * (1 + Math.cos((d / Math.max(1, widthNodes)) * Math.PI));
          waveV[i] = Math.max(-65, Math.min(65, waveV[i] + ampVel * w));
        }
      }
    };

    const injectSlosh = (impulse = 1.6) => {
      const s = Math.max(-3.8, Math.min(3.8, Number(impulse) || 0));
      tiltVel += s * 1.85;
      for (let i = 0; i < WAVE_NODES; i++) {
        const norm = (i / (WAVE_NODES - 1)) * 2 - 1;
        waveV[i] += norm * s * 18.0 + Math.sin(norm * 4.2) * Math.abs(s) * 4.2;
      }
      if (Math.abs(s) > 0.85) {
        spawnSplashBubbles(s > 0 ? 0.25 : -0.25, 2, false);
      }
    };

    const injectTilt = (angleOrImpulse = 0.18) => {
      const s = Math.max(-1.6, Math.min(1.6, Number(angleOrImpulse) || 0));
      tiltAngle = Math.max(-0.48, Math.min(0.48, tiltAngle + s * 0.45));
      tiltVel += s * 2.2;
      for (let i = 0; i < WAVE_NODES; i++) {
        const norm = (i / (WAVE_NODES - 1)) * 2 - 1;
        waveV[i] += norm * s * 12.0;
      }
    };

    const injectFingerPoke = (normX = 0, normY = 0.5, vx = 0, vy = 0) => {
      const nx = Math.max(-1, Math.min(1, normX));
      const surfNorm = getSurfaceYNormalized();
      const nearSurface = Math.abs(normY - surfNorm) < 0.22;
      const pushX = Math.max(-2.6, Math.min(2.6, vx * 0.14));
      if (nearSurface) {
        injectWaveRange(nx, 4.5, -24 + vy * 1.4);
        tiltVel += pushX * 0.62;
        if (nx < -0.35) wetLeft = Math.min(0.42, wetLeft + 0.16);
        if (nx > 0.35) wetRight = Math.min(0.42, wetRight + 0.16);
        spawnSplashBubbles(nx * 0.7, 2, false);
      } else {
        injectWaveRange(nx, 3.2, -11.5);
        tiltVel += (pushX !== 0 ? pushX : nx * 0.4) * 0.44;
      }
    };

    const spawnDropletNow = () => {
      if (fallingDrops.length >= 4) return;
      pendantProgress = 0;
      dropCooldown = 0.72;
      const d = dropPool.pop() || {};
      d.x = (Math.random() - 0.5) * 1.8;
      d.y = LIP_Y + 5.0;
      d.vx = 0;
      d.vy = 38.0;
      d.r = 2.55;
      fallingDrops.push(d);
    };

    const computeEnergy = () => {
      let energy = 0;
      for (let i = 0; i < WAVE_NODES; i++) energy += Math.abs(waveH[i]) + Math.abs(waveV[i]) * 0.05;
      return energy;
    };

    const subStep = (dt) => {
      const diffFill = targetFill - fill;
      if (Math.abs(diffFill) < 0.00018) {
        fill = targetFill;
      } else {
        fill += diffFill * Math.min(1, dt * 6.0);
      }

      const omegaT = 7.2;
      const zetaT = 0.40;
      let streamTorque = 0;
      if (streaming) {
        streamClock += dt;
        streamTorque = Math.sin(streamClock * 1.55) * 0.22 + Math.sin(streamClock * 2.7 + 1.1) * 0.09;
      }
      const accT = -2 * zetaT * omegaT * tiltVel - omegaT * omegaT * tiltAngle + streamTorque;
      tiltAcc = accT;
      tiltVel += accT * dt;
      tiltAngle = Math.max(-0.48, Math.min(0.48, tiltAngle + tiltVel * dt));
      if (!streaming && Math.abs(tiltAngle) < 0.00035 && Math.abs(tiltVel) < 0.0012) {
        tiltAngle = 0;
        tiltVel = 0;
        tiltAcc = 0;
      }
      const sinT = Math.sin(tiltAngle);
      const cosT = Math.cos(tiltAngle);

      if (tiltAngle < -0.11) wetLeft = Math.max(wetLeft, Math.min(0.42, (-tiltAngle - 0.08) * 1.15));
      if (tiltAngle > 0.11) wetRight = Math.max(wetRight, Math.min(0.42, (tiltAngle - 0.08) * 1.15));

      const c2 = 380.0;
      const damp = 2.65;
      const restore = 26.0;
      const tiltPump = -tiltAcc * 0.30;
      for (let i = 0; i < WAVE_NODES; i++) {
        const hL = i > 0 ? waveH[i - 1] : waveH[0];
        const hR = i < WAVE_NODES - 1 ? waveH[i + 1] : waveH[WAVE_NODES - 1];
        const lap = hL + hR - 2 * waveH[i];
        const norm = (i / (WAVE_NODES - 1)) * 2 - 1;
        const acc = c2 * lap - damp * waveV[i] - restore * waveH[i] + tiltPump * norm;
        waveV[i] += acc * dt;
      }
      let sumH = 0;
      for (let i = 0; i < WAVE_NODES; i++) {
        waveH[i] = Math.max(-10, Math.min(10, waveH[i] + waveV[i] * dt));
        sumH += waveH[i];
      }
      const meanFix = (sumH / WAVE_NODES) * 0.025;
      let restEnergy = 0;
      for (let i = 0; i < WAVE_NODES; i++) {
        waveH[i] -= meanFix;
        restEnergy += Math.abs(waveH[i]) + Math.abs(waveV[i]) * 0.05;
      }
      if (!streaming && tiltAngle === 0 && tiltVel === 0 && restEnergy < 0.05) {
        waveH.fill(0);
        waveV.fill(0);
      }

      const runL = -waveH[0] - 1.2;
      const runR = -waveH[WAVE_NODES - 1] - 1.2;
      if (runL > 0) wetLeft = Math.max(wetLeft, Math.min(0.42, runL * 0.035));
      if (runR > 0) wetRight = Math.max(wetRight, Math.min(0.42, runR * 0.035));
      wetLeft = Math.max(0, wetLeft - dt * 0.14);
      wetRight = Math.max(0, wetRight - dt * 0.14);

      pendantProgress = Math.max(0, pendantProgress - dt * 2.0);
      if (dropCooldown > 0) dropCooldown = Math.max(0, dropCooldown - dt);
      if (streaming && fill > 0.14 && fallingDrops.length === 0) {
        dustCooldown -= dt;
        if (dustCooldown <= 0 && bubbles.length < 4) {
          dustCooldown = 0.62 + Math.random() * 0.45;
          spawnSplashBubbles((Math.random() - 0.5) * 1.1, 1, true);
        }
      }

      for (let i = fallingDrops.length - 1; i >= 0; i--) {
        const d = fallingDrops[i];
        d.vx += -GRAVITY * sinT * dt;
        d.vy += GRAVITY * cosT * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        const limD = Math.max(0, boreHalfWidthAt(d.y) - d.r - 0.6);
        if (d.x < -limD) {
          d.x = -limD;
          d.vx = Math.abs(d.vx) * 0.12;
          wetLeft = Math.max(wetLeft, 0.12);
        } else if (d.x > limD) {
          d.x = limD;
          d.vx = -Math.abs(d.vx) * 0.12;
          wetRight = Math.max(wetRight, 0.12);
        }
        if (d.y >= localSurfaceY(d.x) - 1.5) {
          const normDropX = d.x / TUBE_IN_R;
          injectWaveRange(normDropX, 4.2, -32.0);
          spawnSplashBubbles(normDropX, 3, false);
          dropPool.push(d);
          fallingDrops.splice(i, 1);
        }
      }

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.phase += dt * (b.gentle ? 3.8 : 5.8 + 2.0 / b.r);
        const rise = b.gentle ? 16 + b.r * 5 : 25 + b.r * 8;
        const relax = Math.min(1, dt * 3.0);
        b.vx += (sinT * rise - b.vx) * relax;
        b.vy += (-cosT * rise - b.vy) * relax;
        const wob = Math.sin(b.phase) * (b.gentle ? 3.2 : 5.6 + b.r * 2.2);
        b.x += (b.vx + cosT * wob) * dt;
        b.y += (b.vy + sinT * wob) * dt;
        b.aspect = 1 + (b.gentle ? 0.10 : 0.18) * Math.sin(b.phase * 2 + 0.6);
        const limB = Math.max(0, boreHalfWidthAt(b.y) - b.r - 1.0);
        b.x = Math.max(-limB, Math.min(limB, b.x));
        b.y = Math.min(HEM_Y + 11, b.y);
        if (b.y <= localSurfaceY(b.x) + 2.5) {
          injectWaveRange(b.x / TUBE_IN_R, 2.0, b.gentle ? -0.6 : -4.4);
          bubblePool.push(b);
          bubbles.splice(i, 1);
        }
      }
    };

    const step = (dtRaw) => {
      const dt = Math.max(0.001, Math.min(MAX_FRAME_DT, Number(dtRaw || 0.016)));
      accumulator += dt;
      let n = 0;
      while (accumulator >= FIXED_DT && n < MAX_SUBSTEPS) {
        subStep(FIXED_DT);
        accumulator -= FIXED_DT;
        n++;
      }
      if (n >= MAX_SUBSTEPS) accumulator = 0;
    };

    const isSettled = () => {
      if (streaming) return false;
      if (fallingDrops.length > 0 || bubbles.length > 0) return false;
      if (Math.abs(targetFill - fill) >= 0.001) return false;
      if (Math.abs(tiltAngle) >= 0.005 || Math.abs(tiltVel) >= 0.015) return false;
      if (computeEnergy() >= 0.24) return false;
      if (wetLeft >= 0.06 || wetRight >= 0.06) return false;
      return true;
    };

    const readSnapshotInto = (out) => {
      out.fill = fill;
      out.targetFill = targetFill;
      out.fillError = Math.abs(targetFill - fill);
      out.tiltAngle = tiltAngle;
      out.tiltVel = tiltVel;
      out.waveEnergy = computeEnergy();
      out.pendantSize = pendantProgress;
      out.fallingCount = fallingDrops.length;
      out.bubbleCount = bubbles.length;
      out.wetLeft = wetLeft;
      out.wetRight = wetRight;
      out.streaming = streaming;
      return out;
    };

    const getSnapshot = () => {
      const snap = readSnapshotInto({});
      snap.waveEnergy = Number(snap.waveEnergy.toFixed(3));
      return snap;
    };

    return {
      waveH,
      fallingDrops,
      bubbles,
      readSnapshotInto,
      setTargetFill(next) {
        targetFill = clampFillVal(next ?? 0.46);
      },
      snapFillNow(next) {
        targetFill = clampFillVal(next ?? targetFill);
        fill = targetFill;
      },
      setStreaming(on) {
        streaming = Boolean(on);
      },
      injectSlosh,
      injectTilt,
      injectFingerPoke,
      spawnDropletNow,
      getSurfacePixelY,
      isSettled,
      step,
      getSnapshot,
    };
  }

  function traceRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.arcTo(x + w, y, x + w, y + rad, rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
    ctx.lineTo(x + rad, y + h);
    ctx.arcTo(x, y + h, x, y + h - rad, rad);
    ctx.lineTo(x, y + rad);
    ctx.arcTo(x, y, x + rad, y, rad);
    ctx.closePath();
  }

  function formatTickTokens(v) {
    if (v >= 1e6) {
      const m = v / 1e6;
      return `${Number.isInteger(m) ? m : m.toFixed(1).replace(/\.0$/, '')}M`;
    }
    if (v >= 1e3) {
      const k = Math.round(v / 100) / 10;
      return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
    }
    return String(Math.round(v));
  }

  // Codex-inspired modern flat segment palettes (System / Messages / Tool Output)
  function getFlatPalette(isDark, tone, critical) {
    if (critical) {
      return isDark ? ['#b45309', '#f59e0b', '#fcd34d'] : ['#92400e', '#d97706', '#f59e0b'];
    }
    if (tone === 'cobalt') {
      return isDark ? ['#1d4ed8', '#3b82f6', '#93c5fd'] : ['#1e40af', '#2563eb', '#60a5fa'];
    }
    if (tone === 'iris') {
      return isDark ? ['#6d28d9', '#8b5cf6', '#c4b5fd'] : ['#5b21b6', '#7c3aed', '#a78bfa'];
    }
    if (tone === 'amber') {
      return isDark ? ['#92400e', '#d97706', '#fbbf24'] : ['#92400e', '#d97706', '#f59e0b'];
    }
    // Default / follow / mono: crisp Codex monochrome neutral zinc
    return isDark ? ['#52525b', '#a1a1aa', '#e4e4e7'] : ['#a1a1aa', '#52525b', '#18181b'];
  }

  /**
   * 挂载现代扁平风格（Codex-style）垂直分段上下文刻度条渲染器到指定 <canvas>
   * （纯 2D 矢量绘制，零 WebGL2、零玻璃拟物、零液面波浪与光泽高光）
   */
  function mountPhysicalWaterVial(canvas, options = {}) {
    const cssW = 96;
    const cssH = 220;
    const reduceMotion = Boolean(options.reduceMotion);
    const ctx2d = canvas.getContext('2d');
    let manualFill = clamp01(options.fill ?? 0.46);
    let useManualFill = false;
    let manualDark = options.isDark !== undefined ? Boolean(options.isDark) : true;
    let manualStreaming = options.streaming !== undefined ? Boolean(options.streaming) : false;

    const phys = createWaterVialPhysics({
      fill: clampFillVal(manualFill),
      streaming: manualStreaming,
    });

    const userGetState = typeof options.getState === 'function' ? options.getState : null;
    const readExternalState = () =>
      userGetState
        ? userGetState()
        : {
            isDark: manualDark,
            camp: 'gemini',
            critical: manualFill >= 0.85,
            fill: manualFill,
            maxTokens: Number(options.maxTokens) > 0 ? Number(options.maxTokens) : 512000,
            hoveredSlice: -1,
            streaming: manualStreaming,
          };

    let lastExtFill = clamp01(readExternalState().fill ?? manualFill);
    let displayFill = lastExtFill;

    const resolveEffectiveState = () => {
      const raw = readExternalState() || {};
      const extFill = clamp01(raw.fill ?? manualFill);
      if (Math.abs(extFill - lastExtFill) > 1e-6) {
        lastExtFill = extFill;
        useManualFill = false;
      }
      const effFill = useManualFill ? manualFill : extFill;
      const docEl = typeof document !== 'undefined' ? document.documentElement : null;
      const rawTone = raw.accentTone || docEl?.getAttribute?.('data-ag-cs-accent') || 'follow';
      const rawPal = raw.palette || docEl?.getAttribute?.('data-ag-cs-palette') || 'obsidian';
      const effTone =
        rawTone === 'iris' || rawTone === 'amber' || rawTone === 'cobalt' || rawTone === 'mono'
          ? rawTone
          : 'mono';
      return {
        isDark: raw.isDark !== undefined ? Boolean(raw.isDark) : manualDark,
        lightPreset: raw.lightPreset || 'crystal',
        palette: rawPal,
        accentTone: effTone,
        camp: raw.camp === 'claude' ? 'claude' : 'gemini',
        critical: raw.critical !== undefined ? Boolean(raw.critical) : effFill >= 0.85,
        fill: effFill,
        maxTokens: Number(raw.maxTokens) > 0 ? Number(raw.maxTokens) : 512000,
        hoveredSlice: typeof raw.hoveredSlice === 'number' ? raw.hoveredSlice : -1,
        streaming: raw.streaming !== undefined ? Boolean(raw.streaming) : manualStreaming,
        ratios: Array.isArray(raw.ratios) ? raw.ratios : [0.08, 0.27, 0.12],
      };
    };

    let settleClock = 0;
    let dirtyRender = false;
    let renderedSig = '';
    const snapBuf = {};

    const buildVisualSig = (st) =>
      `${st.isDark ? 1 : 0}|${st.lightPreset}|${st.palette}|${st.critical ? 1 : 0}|${st.hoveredSlice}|${st.maxTokens}|${st.fill.toFixed(4)}|${st.accentTone}|${(st.ratios || []).map((n) => Number(n || 0).toFixed(3)).join(',')}`;

    const notifyWake = () => {
      dirtyRender = true;
      if (typeof options.onWake === 'function') {
        try {
          options.onWake();
        } catch {}
      }
    };

    // 扁平几何常量（96×220 画布：左侧 26px 宽扁平刻度柱 + 右侧 44..94px 精密标尺）
    const BAR_X = 12;
    const BAR_W = 26;
    const BAR_TOP = 14;
    const BAR_H = 192;
    const BAR_R = 6;
    const IN_PAD = 3;
    const IN_X = BAR_X + IN_PAD;
    const IN_Y = BAR_TOP + IN_PAD;
    const IN_W = BAR_W - IN_PAD * 2;
    const IN_H = BAR_H - IN_PAD * 2;
    const IN_BOT = IN_Y + IN_H;
    const IN_R = 3.5;

    const drawFlatMeter = (ctx, st, curFill) => {
      const isDark = Boolean(st.isDark);
      const isWarm = st.palette === 'warm';
      const isAlabaster = !isDark && st.lightPreset === 'alabaster';
      const colors = getFlatPalette(isDark, st.accentTone, st.critical);

      ctx.save();

      // 1. 扁平哑光轨道背景 + 1px 细描边（零内阴影、零玻璃高光）
      traceRoundedRect(ctx, BAR_X, BAR_TOP, BAR_W, BAR_H, BAR_R);
      ctx.fillStyle = isDark
        ? isWarm
          ? 'rgba(245, 239, 230, 0.06)'
          : 'rgba(255, 255, 255, 0.055)'
        : isAlabaster
          ? 'rgba(42, 32, 20, 0.065)'
          : 'rgba(15, 23, 42, 0.055)';
      ctx.fill();

      traceRoundedRect(ctx, BAR_X + 0.5, BAR_TOP + 0.5, BAR_W - 1, BAR_H - 1, BAR_R - 0.5);
      ctx.strokeStyle = isDark
        ? isWarm
          ? 'rgba(245, 239, 230, 0.10)'
          : 'rgba(255, 255, 255, 0.09)'
        : isAlabaster
          ? 'rgba(42, 32, 20, 0.12)'
          : 'rgba(15, 23, 42, 0.10)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 2. 分层实色填充柱（自底向上：系统与规则 / 对话消息 / 工具输出）
      const clampedFill = clamp01(curFill);
      const totalPx = Math.round(clampedFill * IN_H);
      let hoverMidY = null;
      let topActiveCol = colors[2];

      if (totalPx > 0) {
        const rawR = Array.isArray(st.ratios) ? st.ratios : [0, 1, 0];
        const rVals = [Math.max(0, Number(rawR[0]) || 0), Math.max(0, Number(rawR[1]) || 0), Math.max(0, Number(rawR[2]) || 0)];
        const rSum = rVals[0] + rVals[1] + rVals[2];
        const shares = rSum > 1e-5 ? [rVals[0] / rSum, rVals[1] / rSum, rVals[2] / rSum] : [0, 1, 0];

        const activeIndices = [];
        for (let i = 0; i < 3; i++) {
          if (shares[i] > 0.004) activeIndices.push(i);
        }
        if (activeIndices.length === 0) activeIndices.push(1);

        const segGap = activeIndices.length > 1 && totalPx >= 8 ? 2 : 0;
        const usablePx = Math.max(1, totalPx - segGap * (activeIndices.length - 1));

        ctx.save();
        traceRoundedRect(ctx, IN_X, IN_Y, IN_W, IN_H, IN_R);
        if (typeof ctx.clip === 'function') ctx.clip();

        let cursorBottom = IN_BOT;
        let remainingPx = usablePx;
        for (let idx = 0; idx < activeIndices.length; idx++) {
          const sliceIdx = activeIndices[idx];
          const isLast = idx === activeIndices.length - 1;
          const segH = isLast
            ? Math.max(1, remainingPx)
            : Math.max(1, Math.min(remainingPx - (activeIndices.length - 1 - idx), Math.round(usablePx * shares[sliceIdx])));
          remainingPx -= segH;
          const segTop = cursorBottom - segH;
          topActiveCol = colors[sliceIdx];

          const isHovering = st.hoveredSlice >= 0 && st.hoveredSlice <= 2;
          const dimmed = isHovering && st.hoveredSlice !== sliceIdx;
          const prevAlpha = ctx.globalAlpha;
          if (dimmed) ctx.globalAlpha = 0.25;
          ctx.fillStyle = colors[sliceIdx];
          if (activeIndices.length === 1) {
            traceRoundedRect(ctx, IN_X, segTop, IN_W, segH, Math.min(2.5, segH * 0.5));
            ctx.fill();
          } else {
            ctx.fillRect(IN_X, segTop, IN_W, segH);
          }
          if (dimmed) ctx.globalAlpha = prevAlpha === undefined ? 1 : prevAlpha;

          if (isHovering && st.hoveredSlice === sliceIdx) {
            hoverMidY = segTop + segH * 0.5;
          }
          cursorBottom = segTop - segGap;
        }
        ctx.restore();
      }

      // 3. 85% /compact 阈值细线（清晰、不刺眼）
      const y85 = Math.round(IN_BOT - 0.85 * IN_H) + 0.5;
      ctx.fillStyle = st.critical
        ? isDark
          ? 'rgba(245, 158, 11, 0.85)'
          : 'rgba(217, 119, 6, 0.85)'
        : isDark
          ? 'rgba(245, 158, 11, 0.36)'
          : 'rgba(217, 119, 6, 0.40)';
      ctx.fillRect(IN_X, y85, IN_W, 1);

      // 4. 右侧精细定位指示（悬停切片指示块 / 当前液位 hairline）
      if (hoverMidY !== null) {
        ctx.fillStyle = colors[st.hoveredSlice] || topActiveCol;
        ctx.fillRect(BAR_X + BAR_W + 2, Math.round(hoverMidY - 4), 2, 8);
      } else if (totalPx > 0) {
        const levelY = Math.max(IN_Y, Math.min(IN_BOT - 1, IN_BOT - totalPx));
        ctx.fillStyle = topActiveCol;
        ctx.fillRect(BAR_X + BAR_W + 2, Math.round(levelY), 2.5, 1.5);
      }

      ctx.restore();
    };

    const drawScaleMarks = (ctx, st, curFill) => {
      const isDark = Boolean(st.isDark);
      const maxTok = Number(st.maxTokens) > 0 ? Number(st.maxTokens) : 512000;
      const tickX = BAR_X + BAR_W + 6;
      const colors = getFlatPalette(isDark, st.accentTone, st.critical);

      ctx.save();
      ctx.font = '500 9px "JetBrains Mono", "Google Sans Mono", ui-monospace, SFMono-Regular, monospace';
      ctx.textBaseline = 'middle';

      for (const subFrac of [0.125, 0.375, 0.625, 0.875]) {
        const sy = Math.round(IN_BOT - subFrac * IN_H);
        ctx.fillStyle = isDark ? 'rgba(161, 161, 170, 0.16)' : 'rgba(63, 63, 70, 0.18)';
        ctx.fillRect(tickX, sy, 2, 1);
      }

      const majorSpecs = [
        { frac: 0.25, label: formatTickTokens(maxTok * 0.25), activeCol: colors[0] },
        { frac: 0.5, label: formatTickTokens(maxTok * 0.5), activeCol: colors[1] },
        { frac: 0.75, label: formatTickTokens(maxTok * 0.75), activeCol: colors[2] },
      ];
      for (const item of majorSpecs) {
        const ty = Math.round(IN_BOT - item.frac * IN_H);
        const reached = curFill >= item.frac - 0.012;
        ctx.fillStyle = reached
          ? st.critical
            ? isDark ? '#f59e0b' : '#d97706'
            : item.activeCol
          : isDark
            ? 'rgba(161, 161, 170, 0.30)'
            : 'rgba(63, 63, 70, 0.30)';
        ctx.fillRect(tickX, ty, 3.5, 1);

        ctx.fillStyle = reached
          ? isDark
            ? 'rgba(244, 244, 245, 0.90)'
            : 'rgba(24, 24, 27, 0.90)'
          : isDark
            ? 'rgba(161, 161, 170, 0.52)'
            : 'rgba(30, 41, 59, 0.62)';
        ctx.fillText(item.label, tickX + 6, ty + 0.5);
      }
      ctx.restore();
    };

    const stepInternal = (dtSec, isInitBoot) => {
      if (!ctx2d) return;
      const dt = Math.max(0.001, Math.min(MAX_FRAME_DT, Number(dtSec || 0.016)));
      const st = resolveEffectiveState();
      phys.setStreaming(Boolean(st.streaming));
      if (reduceMotion) {
        phys.snapFillNow(clampFillVal(st.fill));
        displayFill = st.fill;
      } else {
        phys.setTargetFill(clampFillVal(st.fill));
        if (isInitBoot) {
          displayFill = st.fill;
        } else {
          settleClock += dt;
          phys.step(dt);
          const diff = st.fill - displayFill;
          if (Math.abs(diff) < 0.0005) displayFill = st.fill;
          else displayFill += diff * Math.min(1, dt * 10.0);
        }
      }

      const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2d.clearRect(0, 0, cssW, cssH);

      drawFlatMeter(ctx2d, st, displayFill);
      drawScaleMarks(ctx2d, st, displayFill);

      renderedSig = buildVisualSig(st);
      dirtyRender = false;
    };

    const step = (dtSec) => stepInternal(dtSec, false);

    const isSettled = () => {
      if (dirtyRender) return false;
      const st = resolveEffectiveState();
      if (buildVisualSig(st) !== renderedSig) return false;
      if (reduceMotion) return true;
      if (st.streaming) return false;
      if (settleClock < SETTLE_MIN_AGE_SEC) return false;
      if (Math.abs(st.fill - displayFill) >= 0.001) return false;
      const snap = phys.readSnapshotInto(snapBuf);
      if (Math.abs(clampFillVal(st.fill) - snap.fill) >= 0.001) return false;
      return phys.isSettled();
    };

    stepInternal(0.016, true);

    return {
      step,
      isSettled,
      setLevel(nextFill) {
        manualFill = clamp01(nextFill);
        useManualFill = true;
        phys.setTargetFill(clampFillVal(manualFill));
        notifyWake();
      },
      agitate(strength = 1.6) {
        phys.injectSlosh(strength);
        notifyWake();
      },
      impulse(strength = 1.6) {
        phys.injectSlosh(strength);
        notifyWake();
      },
      tilt(angleOrImpulse = 0.18) {
        phys.injectTilt(angleOrImpulse);
        notifyWake();
      },
      setTheme(isDark) {
        manualDark = Boolean(isDark);
        notifyWake();
      },
      wake() {
        notifyWake();
      },
      spawnDroplet() {
        phys.spawnDropletNow();
        notifyWake();
      },
      getDebugState() {
        return {
          rendererMode: '2d',
          flatMode: true,
          displayFill: Number(displayFill.toFixed(4)),
          settled: isSettled(),
          settleClock: Number(settleClock.toFixed(3)),
          ...phys.getSnapshot(),
        };
      },
      dispose() {},
    };
  }

  return {
    WAVE_NODES,
    RC_OUT,
    RC_IN,
    SETTLE_MIN_AGE_SEC,
    createWaterVialPhysics,
    mountPhysicalWaterVial,
  };
});
