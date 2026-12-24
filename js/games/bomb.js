import { ART } from '../art.js';
import { pick } from '../logic.js';
import { load, save, isStrings } from '../store.js';
import { h, screen, button, iconButton, intro, chip } from '../ui.js';
import { TOPICS } from '../data/bomb.js';

const SHORTEST = 15000, LONGEST = 50000;

/** Ticchettio e botto, generati al momento: nessun file audio. */
function speaker() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return { tick() {}, boom() {}, close() {} };
  const ctx = new Ctx();
  ctx.resume?.().catch(() => {});
  const tone = (from, to, time, volume, type) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime;
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + time);
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + time);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + time);
  };
  return {
    tick: () => tone(1100, 700, 0.05, 0.25, 'square'),
    boom: () => { tone(160, 28, 1.1, 0.9, 'sawtooth'); tone(90, 20, 1.4, 0.9, 'square'); },
    close: () => setTimeout(() => ctx.close().catch(() => {}), 1600),
  };
}

export default function mount(root, home) {
  let topic = null, ticker, sound;
  const stop = () => { clearTimeout(ticker); ticker = undefined; sound?.close(); sound = undefined; };

  function nextTopic() {
    const r = pick(TOPICS, load('bomb-seen', [], isStrings), topic);
    save('bomb-seen', r.seen);
    topic = r.item;
  }

  function setup() {
    stop();
    const sounds = h('div', { class: 'chips' });
    const drawSounds = () => {
      const on = load('bomb-sound', true);
      sounds.replaceChildren(...[['Acceso', true], ['Spento', false]].map(([label, v]) => chip(label, on === v, () => { save('bomb-sound', v); drawSounds(); })));
    };
    drawSounds();
    screen(root, {
      bar: iconButton('back', 'Torna ai giochi', home),
      body: [
        intro(ART.bomb, 'La bomba', [
          'Chi ha il telefono dice una cosa che c\'entra con il tema e lo passa subito.',
          'Non si ripete e non si passa senza rispondere. Il gruppo fa da arbitro.',
          'La bomba esplode quando vuole lei: chi la tiene in mano perde.',
        ]),
        h('h2', {}, 'Suono'), sounds,
      ],
      actions: button('Accendi la miccia', light),
    });
  }

  function light() {
    stop();
    nextTopic();
    if (load('bomb-sound', true)) sound = speaker();
    const title = h('h1', { class: 'question center', 'aria-live': 'polite' }, topic);
    const bomb = h('div', { class: 'stage bomb', svg: ART.bomb });
    screen(root, {
      bar: [iconButton('close', 'Spegni la bomba', setup), h('span', { class: 'bar-title' }, 'Rispondi e passa')],
      body: [title, bomb],
      actions: button('Cambia tema', () => { nextTopic(); title.textContent = topic; }, 'ghost'),
    });
    const begun = Date.now(), length = SHORTEST + Math.random() * (LONGEST - SHORTEST);
    // Il ritmo sale col tempo passato, non con quello che manca: così non si può prevedere il botto.
    const tick = () => {
      const passed = Date.now() - begun;
      if (passed >= length) return explode();
      const pace = Math.max(260, 1000 - passed * 0.018);
      sound?.tick();
      bomb.style.setProperty('--pace', `${Math.round(pace)}ms`);
      ticker = setTimeout(tick, Math.min(pace, length - passed));
    };
    tick();
  }

  function explode() {
    sound?.boom();
    stop();
    navigator.vibrate?.([400, 80, 500]);
    screen(root, {
      tone: 'red', still: true,
      bar: iconButton('close', 'Torna alle regole', setup),
      body: [h('div', { class: 'flash', 'aria-hidden': 'true' }), h('div', { class: 'prompt boom', role: 'alert' },
        h('p', { class: 'prompt-text' }, 'Bum!'), h('p', { class: 'prompt-note' }, `Chi ha il telefono in mano perde. Il tema era: ${topic}.`))],
      actions: button('Un\'altra bomba', light, 'light'),
    });
  }

  setup();
  return stop;
}
