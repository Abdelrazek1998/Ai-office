export const FINISHES = Object.freeze({
  graphite: Object.freeze({ label: 'جرافيت', color: 0x303a40, price: 0 }),
  brass: Object.freeze({ label: 'نحاس معتّق', color: 0xa77b45, price: 180 }),
  ivory: Object.freeze({ label: 'عاجي خزفي', color: 0xd8d0bd, price: 120 })
});

export const LIGHTS = Object.freeze({
  warm: Object.freeze({ label: 'دافئ', color: 0xffb36b, kelvin: 2700, price: 0 }),
  neutral: Object.freeze({ label: 'متوازن', color: 0xffe1b5, kelvin: 3500, price: 40 }),
  cool: Object.freeze({ label: 'بارد', color: 0xc7e2ff, kelvin: 5000, price: 40 })
});

export const BASE_PRICE = 890;

export function createInitialState() {
  return Object.freeze({ finish: 'graphite', light: 'warm' });
}

export function selectFinish(state, finish) {
  if (!Object.hasOwn(FINISHES, finish)) return state;
  return Object.freeze({ ...state, finish });
}

export function selectLight(state, light) {
  if (!Object.hasOwn(LIGHTS, light)) return state;
  return Object.freeze({ ...state, light });
}

export function getPrice(state) {
  return BASE_PRICE + FINISHES[state.finish].price + LIGHTS[state.light].price;
}

export function describeSelection(state) {
  return Object.freeze({
    finish: FINISHES[state.finish].label,
    light: LIGHTS[state.light].label,
    price: getPrice(state)
  });
}
