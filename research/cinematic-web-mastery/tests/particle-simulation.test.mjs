import test from 'node:test';
import assert from 'node:assert/strict';
import { createParticleState, advanceFrame, FIXED_STEP, MAX_FRAME_DELTA, MAX_STEPS_PER_FRAME } from '../prototypes/p04-fixed-step-particles/simulation.mjs';

function runAtRate(rate, seconds = 2) {
  const state = createParticleState(120, 77);
  const frames = Math.round(rate * seconds);
  for (let i = 0; i < frames; i++) advanceFrame(state, 1 / rate);
  return state;
}

test('same seeded initial state is reproducible', () => {
  const a = createParticleState(64, 1234);
  const b = createParticleState(64, 1234);
  assert.deepEqual(a.x, b.x);
  assert.deepEqual(a.y, b.y);
  assert.deepEqual(a.vx, b.vx);
});

test('fixed-step simulation is refresh-rate independent at 60 and 120 Hz', () => {
  const at60 = runAtRate(60);
  const at120 = runAtRate(120);
  assert.equal(at60.simulatedSeconds, at120.simulatedSeconds);
  for (let i = 0; i < at60.count; i++) {
    assert.ok(Math.abs(at60.x[i] - at120.x[i]) < 1e-6, 'x diverged at particle ' + i);
    assert.ok(Math.abs(at60.y[i] - at120.y[i]) < 1e-6, 'y diverged at particle ' + i);
  }
});

test('large frame delta is clamped and work per frame is bounded', () => {
  const state = createParticleState(16, 9);
  const steps = advanceFrame(state, 2);
  assert.equal(steps, MAX_STEPS_PER_FRAME);
  assert.ok(state.simulatedSeconds <= MAX_STEPS_PER_FRAME * FIXED_STEP + 1e-10);
  assert.ok(state.droppedSeconds >= 2 - MAX_FRAME_DELTA);
  assert.ok(state.droppedSeconds <= 2);
});

test('invalid deltas and particle counts are rejected', () => {
  assert.throws(() => createParticleState(0), RangeError);
  assert.throws(() => createParticleState(1.5), RangeError);
  assert.throws(() => advanceFrame(createParticleState(2), -0.1), RangeError);
  assert.throws(() => advanceFrame(createParticleState(2), Number.NaN), RangeError);
});

test('repeated seeded runs remain deterministic', () => {
  const first = runAtRate(120, 3);
  const second = runAtRate(120, 3);
  assert.deepEqual(first.x, second.x);
  assert.deepEqual(first.y, second.y);
});
