/**
 * Zero-allocation, critically damped motion physics & scroll choreography engine.
 * Pure ES module with zero external dependencies — operates on plain { x, y, z }
 * objects so it integrates directly with THREE.Vector3 and runs cleanly in Node.
 */

const MAX_DT = 0.05;
const TWO_PI = Math.PI * 2;
const CROSS_LINE_PEAK_LIFT = 3.8;
const CROSS_LINE_MIN_OMEGA_SCALE = 0.68;
const CROSS_LINE_OMEGA_SPAN = 0.32;

/**
 * Wraps an angle in radians into [-PI, PI).
 * @param {number} rad
 * @returns {number}
 */
function wrapAnglePi(rad) {
  let a = (rad + Math.PI) % TWO_PI;
  if (a < 0) a += TWO_PI;
  return a - Math.PI;
}

/**
 * Ultra-silky quintic ease-in-out curve clamped to [0, 1].
 * @param {number} t
 * @returns {number}
 */
export function easeInOutQuint(t) {
  if (!(t > 0)) return 0;
  if (t >= 1) return 1;
  if (t < 0.5) {
    const t2 = t * t;
    return 16 * t2 * t2 * t;
  }
  const u = -2 * t + 2;
  const u2 = u * u;
  return 1 - (u2 * u2 * u) / 2;
}

/**
 * Exact analytical critically damped spring (zeta = 1.0) for a scalar state.
 * Mutates `state.value` and `state.velocity` in-place and returns `state.value`.
 * @param {{ value: number, velocity: number }} state
 * @param {number} target
 * @param {number} omega Angular frequency (stiffness; higher settles faster)
 * @param {number} dt Timestep in seconds (clamped to <= 0.05s)
 * @returns {number}
 */
export function stepSpringScalar(state, target, omega, dt) {
  if (!(dt > 0) || !(omega > 0)) return state.value;
  const clampedDt = dt > MAX_DT ? MAX_DT : dt;
  const exp = Math.exp(-omega * clampedDt);
  const diff = state.value - target;
  const temp = (state.velocity + omega * diff) * clampedDt;
  state.value = target + (diff + temp) * exp;
  state.velocity = (state.velocity - temp * omega) * exp;
  return state.value;
}

/**
 * Critically damped angular spring that always follows the shortest [-PI, PI] arc
 * so crossing the -PI/+PI seam never spins the long way around.
 * Mutates `state.value` and `state.velocity` in-place and returns `state.value`.
 * @param {{ value: number, velocity: number }} state
 * @param {number} targetRad
 * @param {number} omega
 * @param {number} dt
 * @returns {number}
 */
export function stepSpringAngle(state, targetRad, omega, dt) {
  if (!(dt > 0) || !(omega > 0)) return state.value;
  const shortestTarget = state.value + wrapAnglePi(targetRad - state.value);
  stepSpringScalar(state, shortestTarget, omega, dt);
  state.value = wrapAnglePi(state.value);
  return state.value;
}

/**
 * Zero-allocation critically damped spring across { x, y, z } components.
 * Works directly with THREE.Vector3 via duck typing.
 * Mutates `pos` and `vel` in-place and returns `pos`.
 * @param {{ x: number, y: number, z: number }} pos
 * @param {{ x: number, y: number, z: number }} vel
 * @param {{ x: number, y: number, z: number }} target
 * @param {number} omega
 * @param {number} dt
 * @returns {{ x: number, y: number, z: number }}
 */
export function stepSpringVec3(pos, vel, target, omega, dt) {
  if (!(dt > 0) || !(omega > 0)) return pos;
  const clampedDt = dt > MAX_DT ? MAX_DT : dt;
  const exp = Math.exp(-omega * clampedDt);

  const dx = pos.x - target.x;
  const tx = (vel.x + omega * dx) * clampedDt;
  pos.x = target.x + (dx + tx) * exp;
  vel.x = (vel.x - tx * omega) * exp;

  const dy = pos.y - target.y;
  const ty = (vel.y + omega * dy) * clampedDt;
  pos.y = target.y + (dy + ty) * exp;
  vel.y = (vel.y - ty * omega) * exp;

  const dz = pos.z - target.z;
  const tz = (vel.z + omega * dz) * clampedDt;
  pos.z = target.z + (dz + tz) * exp;
  vel.z = (vel.z - tz * omega) * exp;

  return pos;
}

/**
 * Custom rAF quintic ease-in-out scroll tween controller replacing choppy native
 * smooth scrolling. Calls `window.scrollTo({ top, behavior: 'instant' })` with
 * fallback to `behavior: 'auto'`.
 *
 * NOTE for `script.js` / CSS: avoid leaving `html { scroll-behavior: smooth }`
 * active if any browser falls back to `behavior: 'auto'`, otherwise native CSS
 * smooth scrolling will fight per-frame rAF updates.
 *
 * @param {{ onComplete?: () => void, onCancel?: () => void }} [callbacks]
 */
export function createScrollTweenController({ onComplete, onCancel } = {}) {
  let rafId = 0;
  let active = false;
  let startY = 0;
  let endY = 0;
  let startTime = 0;
  let duration = 740;
  let supportsInstant = true;

  const nowMs = () =>
    typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();

  const scrollToImmediate = (y) => {
    if (typeof window === 'undefined' || typeof window.scrollTo !== 'function') return;
    if (supportsInstant) {
      try {
        window.scrollTo({ top: y, behavior: 'instant' });
        return;
      } catch {
        supportsInstant = false;
      }
    }
    window.scrollTo({ top: y, behavior: 'auto' });
  };

  const stopFrame = () => {
    if (rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
    }
    rafId = 0;
    active = false;
  };

  const tick = (now) => {
    if (!active) return;
    const elapsed = Math.max(0, now - startTime);
    const t = duration > 0 ? elapsed / duration : 1;
    if (t >= 1) {
      stopFrame();
      scrollToImmediate(endY);
      if (typeof onComplete === 'function') onComplete();
      return;
    }
    const eased = easeInOutQuint(t);
    scrollToImmediate(startY + (endY - startY) * eased);
    rafId = requestAnimationFrame(tick);
  };

  return {
    /**
     * Begins scrolling to `targetY`. Supersedes any in-flight tween cleanly
     * without invoking `onCancel`.
     * @param {number} targetY
     * @param {{ durationMs?: number, instant?: boolean }} [options]
     */
    start(targetY, { durationMs = 740, instant = false } = {}) {
      if (!Number.isFinite(targetY)) return;
      stopFrame();

      const destY = Math.max(0, targetY);
      const currentY =
        typeof window !== 'undefined' && Number.isFinite(window.scrollY) ? window.scrollY : 0;

      if (
        instant ||
        !(durationMs > 0) ||
        Math.abs(destY - currentY) < 0.5 ||
        typeof requestAnimationFrame !== 'function'
      ) {
        scrollToImmediate(destY);
        if (typeof onComplete === 'function') onComplete();
        return;
      }

      startY = currentY;
      endY = destY;
      duration = durationMs;
      startTime = nowMs();
      active = true;
      rafId = requestAnimationFrame(tick);
    },

    /** Cancels an active tween and invokes `onCancel` if one was running. */
    cancel() {
      if (!active) return;
      stopFrame();
      if (typeof onCancel === 'function') onCancel();
    },

    /** @returns {boolean} True while a scroll tween is actively animating. */
    isActive() {
      return active;
    },
  };
}

/**
 * Drone-style arc state manager for smooth cross-line camera transitions.
 * `step(dt)` reuses an internal result object to avoid per-frame allocations.
 */
export function createCrossLineArc() {
  let active = false;
  let progress = 0;
  let duration = 1.15;
  const result = { active: false, liftY: 0, omegaScale: 1 };

  const syncResult = () => {
    if (!active) {
      result.active = false;
      result.liftY = 0;
      result.omegaScale = 1;
      return result;
    }
    const eased = easeInOutQuint(progress);
    result.active = true;
    result.liftY = Math.sin(Math.PI * eased) * CROSS_LINE_PEAK_LIFT;
    result.omegaScale = CROSS_LINE_MIN_OMEGA_SCALE + CROSS_LINE_OMEGA_SPAN * eased;
    return result;
  };

  return {
    /**
     * Triggers a fresh cross-line arc.
     * @param {number} [durationSec=1.15]
     */
    trigger(durationSec = 1.15) {
      progress = 0;
      active = true;
      duration = durationSec > 0 ? durationSec : 1.15;
    },

    /**
     * Advances the arc by `dt` seconds (clamped to <= 0.05s).
     * Returns a reused `{ active, liftY, omegaScale }` snapshot.
     * @param {number} dt
     */
    step(dt) {
      if (!active) return syncResult();
      if (dt > 0) {
        const clampedDt = dt > MAX_DT ? MAX_DT : dt;
        progress += clampedDt / duration;
        if (progress >= 1) {
          progress = 1;
          active = false;
        }
      }
      return syncResult();
    },
  };
}
