export const FIXED_STEP = 1 / 60;
export const MAX_FRAME_DELTA = 0.1;
export const MAX_STEPS_PER_FRAME = 5;

function randomGenerator(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function createParticleState(count = 480, seed = 20261219) {
  if (!Number.isInteger(count) || count < 1) throw new RangeError('count must be a positive integer');
  const random = randomGenerator(seed);
  const x = new Float32Array(count);
  const y = new Float32Array(count);
  const vx = new Float32Array(count);
  const vy = new Float32Array(count);
  const radius = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const angle = random() * Math.PI * 2;
    const r = 0.15 + Math.sqrt(random()) * 2.4;
    const speed = 0.08 + random() * 0.22;
    x[i] = Math.cos(angle) * r;
    y[i] = Math.sin(angle) * r;
    vx[i] = -Math.sin(angle) * speed;
    vy[i] = Math.cos(angle) * speed;
    radius[i] = r;
  }
  return { count, x, y, vx, vy, radius, accumulator: 0, simulatedSeconds: 0, droppedSeconds: 0 };
}

export function stepParticles(state, dt = FIXED_STEP) {
  for (let i = 0; i < state.count; i++) {
    const pull = -0.012 / Math.max(0.25, state.radius[i]);
    state.vx[i] += state.x[i] * pull * dt;
    state.vy[i] += state.y[i] * pull * dt;
    state.x[i] += state.vx[i] * dt;
    state.y[i] += state.vy[i] * dt;
    const distance = Math.hypot(state.x[i], state.y[i]);
    if (distance > 3.2 || distance < 0.08) {
      const scale = distance > 0 ? state.radius[i] / distance : 1;
      state.x[i] *= scale;
      state.y[i] *= scale;
      state.vx[i] *= -0.96;
      state.vy[i] *= -0.96;
    }
  }
  state.simulatedSeconds += dt;
}

export function advanceFrame(state, frameDelta) {
  if (!Number.isFinite(frameDelta) || frameDelta < 0) throw new RangeError('frameDelta must be a finite non-negative number');
  const accepted = Math.min(frameDelta, MAX_FRAME_DELTA);
  state.droppedSeconds += frameDelta - accepted;
  state.accumulator += accepted;
  let steps = 0;
  while (state.accumulator + 1e-10 >= FIXED_STEP && steps < MAX_STEPS_PER_FRAME) {
    stepParticles(state);
    state.accumulator -= FIXED_STEP;
    steps++;
  }
  if (steps === MAX_STEPS_PER_FRAME && state.accumulator >= FIXED_STEP) {
    const retained = state.accumulator % FIXED_STEP;
    state.droppedSeconds += state.accumulator - retained;
    state.accumulator = retained;
  }
  return steps;
}
