/* michixsa top page (loaded by src/pages/index.astro)
 *
 * 1. The grass beside the road sways when you travel past it (scrolling)
 *    or brush it with a pointer.
 * 2. A button that copies the mail address.
 *
 * Plain JavaScript, no dependencies. The page is complete without this file:
 * the grass simply stands still.
 */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Copy the mail address
     ------------------------------------------------------------------------ */

  const copyButton = document.querySelector('[data-copy]');
  const copyStatus = document.querySelector('.copy-status');

  if (copyButton && copyStatus && navigator.clipboard && navigator.clipboard.writeText) {
    copyButton.hidden = false;
    copyButton.addEventListener('click', () => {
      navigator.clipboard.writeText(copyButton.dataset.copy).then(
        () => { copyStatus.textContent = 'アドレスをコピーしました。'; },
        () => { copyStatus.textContent = 'コピーできませんでした。アドレスを選んでコピーしてください。'; }
      );
    });
  }

  /* ------------------------------------------------------------------------
     Grass
     Each tuft is the logo symbol: two blades standing on a ground line.
     A blade is a spring. Wind pushes it sideways, and it swings back to rest.
     Leaning is drawn as a horizontal shear about the ground line, so the base
     of a blade never leaves the ground and the resting shape is untouched.
     ------------------------------------------------------------------------ */

  const GROUND_Y = 222;        // ground line of the symbol, in its own coordinates
  const MAX_LEAN = 0.3;        // largest lean, as a tangent (about 17 degrees)
  const SCROLL_FOR_FULL_WIND = 2600; // px per second
  const SCROLL_LEAN = 0.24;    // lean under full wind
  const BRUSH_STRENGTH = 1.1;  // how hard a passing pointer pushes
  const WELCOME_PUSH = 1.5;    // the single breeze when the page opens

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const elements = document.querySelectorAll('.grass');
  const tufts = [];
  const tuftByElement = new Map();

  let observer = null;
  let running = false;
  let frameTime = 0;           // time of the previous frame, 0 right after waking
  let awakeUntil = 0;          // keep the loop alive a moment after the last input
  let lastScroll = window.scrollY;
  let wind = 0;
  let lastPointer = null;
  let welcomed = false;
  let pendingPushes = 0;
  let resizeTimer = 0;

  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  // a repeatable "random" number between 0 and 1 for tuft number i
  const noise = (i, salt) => {
    const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };

  elements.forEach((element, i) => {
    const blades = element.querySelectorAll('use');
    if (blades.length !== 2) return;
    const tuft = {
      element,
      blades: [blades[1], blades[0]],  // front blade, back blade
      lean: [0, 0],                    // positive leans to the right
      speed: [0, 0],
      stiffness: [0, 0],               // set from the size once it is known
      damping: 0.12 + noise(i, 1) * 0.06,
      gain: 0.75 + noise(i, 2) * 0.5,  // how much wind this tuft catches
      delay: 0.05 + noise(i, 3) * 0.13, // how late the wind reaches it, in seconds
      felt: 0,                         // the wind this tuft feels right now
      visible: false,
      x: 0,
      y: 0,
      reach: 0,
    };
    tufts.push(tuft);
    tuftByElement.set(element, tuft);
  });

  function place(tuft, rect) {
    tuft.x = rect.left + rect.width / 2 + window.scrollX;
    tuft.y = rect.top + rect.height * 0.45 + window.scrollY;
    tuft.reach = 44 + rect.width * 0.9;
    // big tufts swing slowly, small ones quickly
    const hertz = 1.1 + 2.2 * Math.exp(-rect.width / 110);
    tuft.stiffness[0] = hertz * 2 * Math.PI;
    tuft.stiffness[1] = tuft.stiffness[0] * 0.84;
  }

  function draw(tuft) {
    for (let b = 0; b < 2; b++) {
      const shear = -tuft.lean[b];
      tuft.blades[b].setAttribute(
        'transform',
        `matrix(1 0 ${shear.toFixed(4)} 1 ${(-GROUND_Y * shear).toFixed(2)} 0)`
      );
    }
  }

  function stand(tuft) {
    tuft.lean[0] = tuft.lean[1] = 0;
    tuft.speed[0] = tuft.speed[1] = 0;
    tuft.felt = 0;
    tuft.blades[0].removeAttribute('transform');
    tuft.blades[1].removeAttribute('transform');
  }

  function push(tuft, amount) {
    tuft.speed[0] = clamp(tuft.speed[0] + amount, -6, 6);
    tuft.speed[1] = clamp(tuft.speed[1] + amount * 0.8, -6, 6);
  }

  function wake() {
    awakeUntil = performance.now() + 200;
    if (running) return;
    running = true;
    frameTime = 0;
    requestAnimationFrame(frame);
  }

  function frame(now) {
    const wasAwake = frameTime > 0;
    const dt = wasAwake ? clamp((now - frameTime) / 1000, 0.001, 1 / 30) : 1 / 60;
    frameTime = now;

    // scrolling is the wind: the faster the page moves, the harder it blows
    const scroll = window.scrollY;
    const moved = scroll - lastScroll;
    // a jump while the grass was at rest (a restored scroll position, for
    // example) is not travel along the road, so it makes no wind
    const scrollSpeed = (!wasAwake && Math.abs(moved) > 240) ? 0 : moved / dt;
    const target = Math.sign(scrollSpeed) *
      Math.min(1, Math.abs(scrollSpeed) / SCROLL_FOR_FULL_WIND) ** 0.55;
    lastScroll = scroll;
    wind += (target - wind) * Math.min(1, dt * 14);
    let energy = Math.abs(wind);

    for (const tuft of tufts) {
      if (!tuft.visible) continue;
      tuft.felt += (wind - tuft.felt) * Math.min(1, dt / tuft.delay);
      const rest = tuft.felt * SCROLL_LEAN * tuft.gain;
      for (let b = 0; b < 2; b++) {
        const k = tuft.stiffness[b];
        const pull = -k * k * (tuft.lean[b] - rest) - 2 * tuft.damping * k * tuft.speed[b];
        tuft.speed[b] += pull * dt;
        tuft.lean[b] = clamp(tuft.lean[b] + tuft.speed[b] * dt, -MAX_LEAN, MAX_LEAN);
        energy += Math.abs(tuft.lean[b]) + Math.abs(tuft.speed[b]) * 0.05;
      }
      draw(tuft);
    }

    if (energy > 0.003 || pendingPushes > 0 || now < awakeUntil) {
      requestAnimationFrame(frame);
    } else {
      running = false;
      wind = 0;
      tufts.forEach((tuft) => { if (tuft.visible) stand(tuft); });
    }
  }

  // a pointer passing through: the grass is carried along and parts a little
  function brush(x, y, speedX, speed, dt) {
    let touched = false;
    for (const tuft of tufts) {
      if (!tuft.visible) continue;
      const dx = tuft.x - x;
      const distance = Math.hypot(dx, tuft.y - y);
      if (distance > tuft.reach) continue;
      const nearness = (1 - distance / tuft.reach) ** 2;
      const carried = (speedX * 0.8 + Math.sign(dx) * speed * 0.35) / 1000;
      push(tuft, clamp(carried, -2.5, 2.5) * nearness * dt * 60 * BRUSH_STRENGTH);
      touched = true;
    }
    if (touched) wake();
  }

  function onPointerMove(event) {
    if (event.pointerType === 'touch') return;
    const previous = lastPointer;
    lastPointer = { x: event.pageX, y: event.pageY, time: event.timeStamp };
    if (!previous) return;
    const dt = (lastPointer.time - previous.time) / 1000;
    if (dt <= 0 || dt > 0.1) return;
    const speedX = (lastPointer.x - previous.x) / dt;
    const speedY = (lastPointer.y - previous.y) / dt;
    brush(lastPointer.x, lastPointer.y, speedX, Math.hypot(speedX, speedY), dt);
  }

  // a tap or click right next to a tuft nudges it away from the finger
  function onPointerDown(event) {
    let touched = false;
    for (const tuft of tufts) {
      if (!tuft.visible) continue;
      const dx = tuft.x - event.pageX;
      const distance = Math.hypot(dx, tuft.y - event.pageY);
      if (distance > tuft.reach) continue;
      push(tuft, (dx < 0 ? -1 : 1) * (1 - distance / tuft.reach) * 2.2);
      touched = true;
    }
    if (touched) wake();
  }

  // one breeze from the left when the page opens, and never again
  function welcome() {
    welcomed = true;
    for (const tuft of tufts) {
      if (!tuft.visible) continue;
      pendingPushes++;
      window.setTimeout(() => {
        if (pendingPushes > 0) pendingPushes--;
        if (!observer || !tuft.visible) return;
        push(tuft, WELCOME_PUSH * tuft.gain);
        wake();
      }, 350 + (tuft.x / window.innerWidth) * 500);
    }
    if (pendingPushes > 0) wake();
  }

  // opening or closing "more" under a place stirs the grass that marks it
  function onToggle(event) {
    // the panel moved everything below it, so measure the grass again
    for (const tuft of tufts) {
      if (tuft.visible) place(tuft, tuft.element.getBoundingClientRect());
    }
    const spot = event.target.closest && event.target.closest('.place');
    if (!spot) return;
    spot.querySelectorAll('.grass').forEach((element, i) => {
      const tuft = tuftByElement.get(element);
      if (tuft && tuft.visible) push(tuft, (i % 2 ? -1.6 : 1.6) * tuft.gain);
    });
    wake();
  }

  function onResize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      for (const tuft of tufts) {
        if (tuft.visible) place(tuft, tuft.element.getBoundingClientRect());
      }
    }, 200);
  }

  function start() {
    if (observer || !tufts.length || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const tuft = tuftByElement.get(entry.target);
        if (!tuft) continue;
        tuft.visible = entry.isIntersecting;
        if (tuft.visible) place(tuft, entry.boundingClientRect);
        else stand(tuft);
      }
      if (!welcomed) welcome();
    }, { rootMargin: '120px 0px' });
    tufts.forEach((tuft) => observer.observe(tuft.element));
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('toggle', onToggle, true); // "toggle" does not bubble
  }

  function stop() {
    if (!observer) return;
    observer.disconnect();
    observer = null;
    window.removeEventListener('scroll', wake);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('toggle', onToggle, true);
    pendingPushes = 0;
    tufts.forEach((tuft) => { tuft.visible = false; stand(tuft); });
  }

  // People who ask for less motion get the grass standing still.
  const applyMotionPreference = () => (motionQuery.matches ? stop() : start());
  applyMotionPreference();
  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', applyMotionPreference);
  }
})();
