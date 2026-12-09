/* Two pictures of the same ground, and a handle between them.
 *
 * This replaced a pair of map layers, and it is better for the reason the
 * simplest thing usually is. A tile layer cannot promise it holds imagery
 * newer than the war for a given village; the reader had to find a zoom where
 * a destroyed house was larger than a pixel; and when one layer had no tile at
 * that zoom the two dates quietly stopped showing the same ground. Two flat
 * pictures, cut to one frame by `tools/publish/build_compare_images.py`, have
 * none of those problems: both are the same place at the same pixels, and the
 * only question left is where to put the handle.
 *
 * The dates are labelled by what they actually are. The later picture carries
 * the day it was taken, because an aerial sheet records that. The earlier one
 * carries the day its archive release was published, which is on or after the
 * day the picture was taken, so it is labelled as a release and not as a
 * capture.
 */

import { dateLabel } from './data.js';
import { el } from './ui.js';

/**
 * Build a swipe.
 *
 * `pair` is a village's `compare` entry: two image paths, two labels, and the
 * ground the frame covers.
 */
export function swipe(host, pair, { base, startAt = 0.5, marked = true, river = false } = {}) {
  const frame = el('div', { class: 'swipe' });
  // A pair may name its pictures' shape ([width, height]), so a tall picture is
  // shown whole rather than cut to the square frame.
  if (Array.isArray(pair.aspect) && pair.aspect[0] > 0 && pair.aspect[1] > 0) {
    frame.classList.add('swipe-shaped');
    frame.style.aspectRatio = `${pair.aspect[0]} / ${pair.aspect[1]}`;
    frame.style.setProperty('--ar', String(pair.aspect[0] / pair.aspect[1]));
  }

  const picture = (src, label, extra = '') => el('img', {
    class: `swipe-img${extra}`,
    src: new URL(src, base).href,
    alt: `${pair.town || 'The village'}, ${label}`,
    draggable: 'false',
  });
  const beforeImg = picture(pair.before, pair.before_label);
  const afterWrap = el('div', { class: 'swipe-after' });
  const afterImg = picture(pair.after, pair.after_label);
  afterWrap.append(afterImg);

  // A pair may also carry the same two pictures with outlines drawn on them;
  // they lie over the plain ones and a button shows or hides them.
  const hasMarks = Boolean(pair.before_marked && pair.after_marked);
  const marks = hasMarks
    ? [picture(pair.before_marked, `${pair.before_label}, outlined`, ' swipe-marked'),
      picture(pair.after_marked, `${pair.after_label}, outlined`, ' swipe-marked')]
    : [];
  if (hasMarks) afterWrap.append(marks[1]);
  const showMarks = (on) => {
    for (const img of marks) img.hidden = !on;
  };
  showMarks(marked);

  // A pair on the Litani carries the river as a picture of its own (`river`, a
  // transparent PNG of the same frame), laid over both sides and hidden until
  // the reader asks for it: drawn into the pictures, the blue line hid the
  // changes along the banks.
  const hasRiver = Boolean(pair.river);
  const riverImg = hasRiver
    ? el('img', { class: 'swipe-img swipe-river', src: new URL(pair.river, base).href, alt: '', draggable: 'false' })
    : null;
  const showRiver = (on) => {
    if (riverImg) riverImg.hidden = !on;
  };
  showRiver(river);

  const handle = el('div', {
    class: 'swipe-handle',
    role: 'slider',
    tabindex: '0',
    'aria-label': 'Reveal the later picture',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
  }, [el('span', { class: 'grip' })]);

  // A side is a day (captured, or an archive's release), or a period a change
  // map covers: then the pair names it itself (before_text, after_text).
  const kindWord = (kind, fallback) => (kind === 'period' ? 'change over the period' : kind === 'release' ? 'archive release' : kind === 'captured' ? 'captured' : fallback);
  // The dates sit in a bar above the picture, never on it: on the picture they hid
  // the changes it shows wherever those lay under a corner (the user, 2026-12-09).
  // The bar takes the picture's width, so each date stands over its own side.
  const labels = el('div', { class: `swipe-labels${frame.classList.contains('swipe-shaped') ? ' swipe-labels-shaped' : ''}` }, [
    el('span', { class: 'before' }, [
      el('b', { text: pair.before_text || dateLabel(pair.before_label) }),
      el('i', { text: kindWord(pair.before_kind, 'captured') }),
    ]),
    el('span', { class: 'after' }, [
      el('b', { text: pair.after_text || dateLabel(pair.after_label) }),
      el('i', { text: kindWord(pair.after_kind, 'archive release') }),
    ]),
  ]);
  if (frame.classList.contains('swipe-shaped')) labels.style.setProperty('--ar', frame.style.getPropertyValue('--ar'));

  const loading = el('div', { class: 'swipe-loading', text: 'Loading the pictures…' });

  frame.append(beforeImg, ...(hasMarks ? [marks[0]] : []), afterWrap, ...(riverImg ? [riverImg] : []), handle, loading);
  host.replaceChildren(labels, frame);

  let loaded = 0;
  const done = () => {
    loaded += 1;
    if (loaded >= 2) loading.remove();
  };
  for (const img of [beforeImg, afterImg]) {
    if (img.complete) done();
    else {
      img.addEventListener('load', done);
      img.addEventListener('error', () => {
        loading.textContent = 'One of the pictures did not load.';
      });
    }
  }

  /* ---------------------------------------------------------------- split */

  let split = startAt;
  const apply = () => {
    // Clip the upper picture rather than resizing anything: the two stay
    // registered whatever the frame's width, and the browser does it on the
    // compositor so a drag stays smooth.
    afterWrap.style.clipPath = `inset(0 0 0 ${split * 100}%)`;
    handle.style.left = `${split * 100}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(split * 100)));
  };

  const set = (value) => {
    split = Math.min(1, Math.max(0, value));
    apply();
  };

  const fromEvent = (e) => {
    const box = frame.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - box.left;
    set(x / box.width);
  };

  let dragging = false;
  const start = (e) => {
    dragging = true;
    frame.classList.add('dragging');
    stopSweep();
    fromEvent(e);
    e.preventDefault();
  };
  const move = (e) => {
    if (!dragging) return;
    fromEvent(e);
    e.preventDefault();
  };
  const end = () => {
    dragging = false;
    frame.classList.remove('dragging');
  };

  frame.addEventListener('pointerdown', start);
  window.addEventListener('pointermove', move, { passive: false });
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);

  // The handle also takes the keyboard, so the comparison is usable without a
  // pointer at all.
  handle.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 0.1 : 0.02;
    if (e.key === 'ArrowLeft') set(split - step);
    else if (e.key === 'ArrowRight') set(split + step);
    else if (e.key === 'Home') set(0);
    else if (e.key === 'End') set(1);
    else return;
    stopSweep();
    e.preventDefault();
  });

  /* ---------------------------------------------------------------- sweep */

  let raf = null;
  let t0 = 0;

  function sweep(ms = 3600) {
    stopSweep();
    t0 = performance.now();
    const tick = (t) => {
      const phase = ((t - t0) % ms) / ms;
      set(phase < 0.5 ? phase * 2 : 2 - phase * 2);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  function stopSweep() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  }

  apply();

  return {
    frame,
    set,
    sweep,
    hasMarks,
    showMarks,
    hasRiver,
    showRiver,
    stop() {
      stopSweep();
      set(0.5);
    },
    get sweeping() {
      return raf != null;
    },
  };
}

/**
 * The button that shows or hides the Litani River over a picture (a pair or a
 * time-lapse). It starts as `on` says, off unless a link asks for the river
 * (`river=1`), and calls `change(on)` each time it is pressed.
 */
export function riverButton(change, on = false) {
  const word = () => `${on ? 'Hide' : 'Show'} the Litani River`;
  const button = el('button', { type: 'button', class: 'btn river-toggle', 'aria-pressed': String(on), text: word() });
  button.addEventListener('click', () => {
    on = !on;
    button.setAttribute('aria-pressed', String(on));
    button.textContent = word();
    change(on);
  });
  return button;
}
