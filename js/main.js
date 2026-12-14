/* ============================================
   Kalpit Baduwal — story interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav state + reading progress ---------- */
  const nav = document.getElementById('nav');
  const hero = document.querySelector('.hero');
  const bar = document.getElementById('progressBar');

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-solid', y > hero.offsetHeight - 80);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Active chapter in nav ---------- */
  const links = document.querySelectorAll('.nav__link');
  const chapterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('#home, #ride, #ku, #toolkit, #webgis, #next').forEach((s) => chapterObserver.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- Chapter II: the bus ride ---------- */
  initRide(reduceMotion);
});

function initRide(reduceMotion) {
  const ride = document.getElementById('ride');
  const track = document.getElementById('rideTrack');
  const scene = document.getElementById('rideScene');
  const road = document.getElementById('road');
  const roadDone = document.getElementById('roadDone');
  const bus = document.getElementById('bus');
  const wheels = bus ? bus.querySelectorAll('.bus__wheel') : [];
  const himal = document.getElementById('rideHimal');
  const stopsLayer = document.getElementById('rideStops');
  const kmLabel = document.getElementById('rideKm');
  const stopEls = Array.from(document.querySelectorAll('#stopList .stop'));
  if (!ride || !road || !bus || !stopEls.length) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const L = road.getTotalLength();
  const START = 0.03;
  const END = 0.95;

  const stops = stopEls.map((el) => {
    const nameEl = el.querySelector('.stop__name');
    const deva = nameEl.querySelector('.deva').textContent.trim();
    const english = nameEl.textContent.replace(deva, '').trim().split(',')[0];
    return { el, at: parseFloat(el.dataset.at), km: parseFloat(el.dataset.km), deva, english };
  });

  // Draw stop markers along the road
  stops.forEach((s, i) => {
    const p = road.getPointAtLength(s.at * L);
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'ride-stop');
    const anchor = i === 0 ? 'start' : i === stops.length - 1 ? 'end' : 'middle';
    const dx = i === 0 ? -12 : i === stops.length - 1 ? 12 : 0;
    g.innerHTML =
      `<line x1="${p.x}" y1="${p.y - 12}" x2="${p.x}" y2="${p.y - 64}"/>` +
      `<circle cx="${p.x}" cy="${p.y}" r="9"/>` +
      `<text class="ride-stop__deva" x="${p.x + dx}" y="${p.y - 96}" text-anchor="${anchor}">${s.deva}</text>` +
      `<text x="${p.x + dx}" y="${p.y - 72}" text-anchor="${anchor}">${s.english.toUpperCase()}</text>`;
    stopsLayer.appendChild(g);
    s.marker = g;
  });

  roadDone.style.strokeDasharray = `${L} ${L}`;

  const kmAt = (t) => {
    if (t <= stops[0].at) return stops[0].km;
    for (let i = 1; i < stops.length; i++) {
      if (t <= stops[i].at) {
        const a = stops[i - 1], b = stops[i];
        return a.km + ((t - a.at) / (b.at - a.at)) * (b.km - a.km);
      }
    }
    return stops[stops.length - 1].km;
  };

  let lastActive = -1;

  function render(progress) {
    const t = START + progress * (END - START);
    const len = t * L;
    const p = road.getPointAtLength(len);
    const ahead = road.getPointAtLength(Math.min(len + 6, L));
    const angle = Math.atan2(ahead.y - p.y, ahead.x - p.x) * 180 / Math.PI;
    const bob = reduceMotion ? 0 : Math.sin(len / 9) * 1.2;

    bus.setAttribute('transform', `translate(${p.x} ${p.y - 10 + bob}) rotate(${angle})`);
    const spin = (len / 10) * (180 / Math.PI);
    wheels.forEach((w, i) => w.setAttribute('transform', `translate(${i === 0 ? 30 : 104} 56) rotate(${spin})`));

    roadDone.style.strokeDashoffset = `${L - len}`;

    // Himalaya rises as Dhulikhel approaches
    const h = Math.min(Math.max((t - 0.5) / 0.42, 0), 1);
    himal.setAttribute('transform', `translate(0 ${(1 - h) * 170})`);

    // Current stop
    let active = 0;
    stops.forEach((s, i) => {
      const passed = t >= s.at - 0.015;
      s.marker.classList.toggle('is-passed', passed);
      if (passed) active = i;
    });
    if (active !== lastActive) {
      stops.forEach((s, i) => s.el.classList.toggle('is-active', i === active));
      lastActive = active;
    }
    kmLabel.textContent = `≈ ${kmAt(t).toFixed(1)} km`;

    // Camera follows the bus on narrow screens
    const vw = window.innerWidth;
    if (vw < 900) {
      const stage = scene.getBoundingClientRect();
      const aspect = stage.width / Math.max(stage.height, 1);
      const vbW = Math.min(1600, Math.max(620, 600 * aspect));
      const x = Math.min(Math.max(p.x - vbW * 0.5, 0), 1600 - vbW);
      scene.setAttribute('viewBox', `${x.toFixed(1)} 0 ${vbW.toFixed(1)} 600`);
    } else if (scene.getAttribute('viewBox') !== '0 0 1600 600') {
      scene.setAttribute('viewBox', '0 0 1600 600');
    }
  }

  if (reduceMotion) {
    ride.classList.add('is-static');
    render(1);
    stops.forEach((s) => s.el.classList.add('is-active'));
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = track.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const progress = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
    render(progress);
  };
  const request = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}
