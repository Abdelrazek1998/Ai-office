import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_PRICE, createInitialState, selectFinish, selectLight,
  getPrice, describeSelection
} from '../prototypes/p08-product-configurator/configurator-state.mjs';

test('initial configuration is deterministic and uses the base options', () => {
  const state = createInitialState();
  assert.deepEqual(state, { finish: 'graphite', light: 'warm' });
  assert.equal(getPrice(state), BASE_PRICE);
});

test('finish selection changes only the finish and applies its price delta', () => {
  const initial = createInitialState();
  const next = selectFinish(initial, 'brass');
  assert.equal(next.finish, 'brass');
  assert.equal(next.light, 'warm');
  assert.equal(getPrice(next), BASE_PRICE + 180);
  assert.equal(initial.finish, 'graphite');
});

test('light selection changes only the light and applies its price delta', () => {
  const initial = createInitialState();
  const next = selectLight(initial, 'cool');
  assert.equal(next.finish, 'graphite');
  assert.equal(next.light, 'cool');
  assert.equal(getPrice(next), BASE_PRICE + 40);
});

test('combined choices calculate the complete price', () => {
  const state = selectLight(selectFinish(createInitialState(), 'ivory'), 'neutral');
  assert.equal(getPrice(state), BASE_PRICE + 120 + 40);
  assert.deepEqual(describeSelection(state), { finish: 'عاجي خزفي', light: 'متوازن', price: 1050 });
});

test('unknown choices are rejected without mutating or replacing state', () => {
  const state = createInitialState();
  assert.equal(selectFinish(state, 'chrome'), state);
  assert.equal(selectLight(state, 'ultraviolet'), state);
});

test('states are immutable snapshots', () => {
  const state = createInitialState();
  const next = selectFinish(state, 'brass');
  assert.equal(Object.isFrozen(state), true);
  assert.equal(Object.isFrozen(next), true);
  assert.throws(() => { next.finish = 'ivory'; }, TypeError);
});
