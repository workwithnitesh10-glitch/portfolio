/* The film: up to nine pinned scenes. A scene appears only when its painted picture exists in assets/scenes:
     NN.jpg (or .png / .webp)  the 16:9 scene, with no text in it
     NN-fg.png                 optional: the characters on a transparent background, for extra depth
     04-b.jpg                  optional: the "after" picture for the raw-to-edited wipe in scene 4
   Without pictures the page is a plain portfolio: an opening screen over a moving wall of the team's own videos, the content sections, and a closing contact screen.
   The "board" lines below are the storyboard notes for whoever paints each scene; they are not shown on the page. */
(function () {
  const SCENES = [
    { n: '01', film: 1, title: 'The million view dream', tag: 'h1', head: 'Content people watch.', sub: 'Creative storytelling for brands that want more.', cam: 'push', fx: 'play', sky: ['#0E1B3A', '#1D2B52', '#0B1022'],
      board: ['Low wide shot, slow push-in on the client.', 'Client stares at his phone, then catches falling play icons. The skeleton walks in and hands him a bucket.', 'Hillside village at night, warm lantern light, big sky.', 'Left third, large, over the darker side of the picture.', 'Glowing play icons rain down. A "1,000,000 views" bubble pops in.', 'Icons fall past the lens and wipe into scene 2.'] },
    { n: '02', film: 1, title: 'The quality problem', head: 'But is it any good?', cam: 'pull', fx: 'spark', sky: ['#1B2430', '#2B3340', '#10151C'],
      board: ['Close on the phone, then pull back to a medium shot.', 'Client watches his own video. The smile drops into disappointment.', 'Same hillside, the lantern glow fading. A single headlight far away.', 'Right third, medium size.', 'The video on the phone is soft and blocky. The headlight grows.', 'The headlight flares to white and becomes scene 3.'] },
    { n: '03', film: 1, title: 'The editor delivery', head: 'Good edits hold people.', cam: 'track', fx: 'speed', sky: ['#274A3A', '#3F6B4A', '#122018'],
      lines: [['Client', 'I needed an editor, not a stuntman!', .42], ['Mascot', 'Fast delivery, bro!', .66]],
      board: ['Side tracking shot at wheel height, then a hard stop.', 'Skeleton rides the motorcycle, editor behind him. Brakes. The editor flies off and lands in the grass, hugging his laptop.', 'Country road through tall grass, late afternoon.', 'Bottom left, appears after the landing.', 'Spinning wheels, speed lines, dust, a soft bounce on landing.', 'The laptop lid opens towards the camera and fills the frame.'] },
    { n: '04', film: 1, title: 'The editing magic', head: 'From raw to remarkable.', cam: 'push', fx: 'clips', wipe: true, sky: ['#3A2A16', '#5B4020', '#17100A'],
      board: ['Over the editor\'s shoulder, pushing in to the screen.', 'Editor types fast, tongue out. Skeleton and client watch from behind.', 'Small warm studio, plants, evening window light.', 'Left third, large.', 'Raw footage wipes into the graded edit. Clips, timeline, subtitles and sound waves float out of the screen.', 'One floating clip flies to the lens and turns into a sheet of paper.'] },
    { n: '05', film: 1, title: 'The creative strategy', head: 'Every great video starts with an idea.', cam: 'tilt', fx: 'paper', sky: ['#1E3550', '#3B6A8A', '#0E1722'],
      board: ['Wide shot, craning up with the flying papers.', 'Client throws hundreds of ideas in the air. Skeleton leaps and catches them.', 'Open meadow under big clouds, wind in the grass.', 'Right third, large.', 'Papers swirl, then snap into a neat content calendar grid.', 'A calendar page flips over the lens into scene 6.'] },
    { n: '06', film: 1, title: 'The consistency challenge', head: 'Consistency is a superpower.', cam: 'track', fx: 'pages', sky: ['#2A2440', '#4A3A66', '#120F1E'],
      board: ['Side tracking shot, level with the treadmill.', 'Skeleton runs on a treadmill. Client points at his watch. The team sits down at desks behind and starts producing.', 'Studio floor at dusk, monitors glowing.', 'Left third, large.', 'Calendar pages fly past, one per day. Finished videos stack up.', 'A phone notification pings and the camera dives into the phone.'] },
    { n: '07', film: 2, title: 'Happy client', head: 'Let the results speak.', cam: 'pull', fx: 'likes', sky: ['#3B2A10', '#7A5A1E', '#171005'],
      board: ['Medium shot on the client, pulling back to include the skeleton.', 'Client checks his phone, eyes wide, then jumps. High five with the skeleton.', 'Hilltop in golden morning light.', 'Left third, large.', 'Hearts, comments and play icons rise from the phone.', 'The skeleton opens a door. Light spills over the frame.'] },
    { n: '08', film: 3, title: 'The cinema room', head: 'Work that speaks for itself.', cam: 'push', fx: 'spark', sky: ['#1A1030', '#34205A', '#0C0718'],
      board: ['Wide interior, slow push down the aisle.', 'Skeleton holds the door like an usher. Client and editor walk in, looking up.', 'Small magical cinema room, floating screens, dust in the projector beam.', 'Centre, large, under the screens.', 'Screens drift and light up one by one.', 'The screen light warms into a sunset.'] },
    { n: '09', film: 4, id: 'contact', title: 'The sunset', head: 'Your story deserves to be seen.', cta: true, cam: 'push', fx: 'spark', sky: ['#5A2A1A', '#C2662E', '#1A0C08'],
      lines: [['Client', 'Now everything is perfect!', .3], ['Mascot', 'But your competitor is also making content!', .5], ['Client', 'WHAT?!', .7]],
      board: ['Wide shot from behind, slow push towards the sun.', 'Client and skeleton sit side by side on the grass. The skeleton turns and looks straight at the viewer.', 'Hill above a town at sunset.', 'Left, large, with the contact details under it.', 'Clouds drift. Light flickers on the grass.', 'End of film.'] }
  ];
  const SIDE = { '02': 'r', '05': 'r', '08': 'c' }, ROWS = ['Camera', 'Characters', 'Place', 'Headline', 'Motion', 'Next'];
  const GLYPH = { play: 'M8 5.5v13l11-6.5z', paper: 'M6 3h9l4 4v14H6z', pages: 'M5 5h14v15H5zM5 9h14M9 3v4M15 3v4', clips: 'M3 6h18v12H3zM10 9.5v5l4.5-2.5z', likes: 'M12 20c-4.2-3-7.5-5.8-7.5-9.3A4 4 0 0 1 12 8.5a4 4 0 0 1 7.5 2.2c0 3.5-3.3 6.3-7.5 9.3z' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (v, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v)), seg = (p, a, b) => clamp((p - a) / (b - a)), ease = t => t * t * (3 - 2 * t);
  let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const D = window.SF || { contact: {} };

  function fx(kind) { if (kind === 'speed') return Array.from({ length: 12 }, () => '<i class="streak" style="top:' + (8 + rnd() * 84).toFixed(1) + '%;width:' + (12 + rnd() * 26).toFixed(0) + '%;animation-delay:-' + (rnd() * 1.4).toFixed(2) + 's;animation-duration:' + (.5 + rnd() * .7).toFixed(2) + 's"></i>').join('');
    if (kind === 'spark') return Array.from({ length: 22 }, () => '<i class="spark" style="left:' + (rnd() * 100).toFixed(1) + '%;top:' + (rnd() * 100).toFixed(1) + '%;animation-delay:-' + (rnd() * 6).toFixed(2) + 's;animation-duration:' + (4 + rnd() * 5).toFixed(1) + 's"></i>').join('');
    const up = kind === 'likes' || kind === 'clips'; return Array.from({ length: 16 }, (_, i) => '<i class="bit ' + kind + ' ' + (up ? 'up' : 'down') + (i % 3 === 0 ? ' lime' : '') + '" style="left:' + (4 + rnd() * 92).toFixed(1) + '%;--s:' + (22 + rnd() * 30).toFixed(0) + 'px;--r:' + ((rnd() - .5) * 50).toFixed(0) + 'deg;animation-delay:-' + (rnd() * 7).toFixed(2) + 's;animation-duration:' + (5 + rnd() * 5).toFixed(1) + 's"><svg viewBox="0 0 24 24"><path d="' + GLYPH[kind] + '"/></svg></i>').join(''); }
  function html(s) { const H = s.tag || 'h2', words = s.head.split(' ').map((w, i) => '<span class="w" style="--i:' + i + '"><span>' + esc(w) + '</span></span>').join(' ');
    return '<section class="scene noimg ' + (s.n === '01' || s.n === '09' ? 'keep ' : '') + (SIDE[s.n] || 'l') + '" id="' + (s.id || 'scene-' + s.n) + '" data-n="' + s.n + '" data-cam="' + s.cam + '" style="--a:' + s.sky[0] + ';--b:' + s.sky[1] + ';--c:' + s.sky[2] + '"><div class="frame">' +
      '<div class="plate"><div class="sky"></div>' + (s.n === '01' ? '<div class="wall" aria-hidden="true"></div>' : '') + '<img class="bg" alt="" hidden><img class="after" alt="" hidden><img class="fg" alt="" hidden></div><div class="fx" aria-hidden="true">' + fx(s.fx) + '</div><div class="scrim"></div>' +
      (s.wipe ? '<div class="wipe-tag" aria-hidden="true"><span>Raw</span><span>Edited</span></div>' : '') +
      '<div class="copy"><p class="eyebrow"><i></i>Scene ' + s.n + ' · ' + esc(s.title) + '</p><' + H + ' class="head">' + words + '</' + H + '>' + (s.sub ? '<p class="sub">' + esc(s.sub) + '</p>' : '') +
      (s.cta ? '<p class="sub">Let\'s create together.</p><div class="reach"><a id="mail" href="mailto:' + esc(D.contact.email) + '">' + esc(D.contact.email) + '</a><a id="phone" href="tel:' + esc(D.contact.tel) + '">' + esc(D.contact.phone) + '</a></div>' : '') +
      (s.n === '01' ? '<a class="cue" href="#services"><span aria-hidden="true">↓</span> Scroll to explore</a>' : '') + '</div>' +
      (s.lines ? '<div class="lines">' + s.lines.map(l => '<p class="line" data-at="' + l[2] + '"><b>' + esc(l[0]) + '</b>' + esc(l[1]) + '</p>').join('') + '</div>' : '') +
      '</div></section>'; }
  /* opening screen without a picture: a slow wall of the team's own video thumbnails */
  function wall() { const V = (window.SF_VIDEOS || []).filter(v => v.img), host = document.querySelector('.wall'); if (!host || !V.length) return;
    host.innerHTML = [0, 1, 2].map(r => { const row = V.filter((v, i) => i % 3 === r), one = row.map(v => '<img src="' + v.img + '" alt="" width="360" height="640">').join(''); return '<div class="wrow" style="animation-duration:' + (70 + r * 18) + 's' + (r === 1 ? ';animation-direction:reverse' : '') + '">' + one + one + '</div>'; }).join(''); }
  for (let f = 1; f <= 4; f++) { const host = document.getElementById('film' + f); if (host) host.outerHTML = SCENES.filter(s => s.film === f).map(html).join(''); }

  /* pictures: use whichever file exists */
  const scenes = Array.from(document.querySelectorAll('.scene')).map(el => ({ el, frame: el.querySelector('.frame'), plate: el.querySelector('.plate'), bg: el.querySelector('.bg'), fg: el.querySelector('.fg'), after: el.querySelector('.after'), lines: Array.from(el.querySelectorAll('.line')), cam: el.dataset.cam, n: el.dataset.n, on: false }));
  function tryLoad(img, urls, done) { if (!urls.length) return; const t = new Image(); t.onload = () => { img.src = urls[0]; img.hidden = false; if (done) done(); }; t.onerror = () => tryLoad(img, urls.slice(1), done); t.src = urls[0]; }
  wall();
  scenes.forEach(s => { const base = 'assets/scenes/' + s.n; tryLoad(s.bg, [base + '.jpg', base + '.png', base + '.webp'], () => s.el.classList.remove('noimg')); tryLoad(s.fg, [base + '-fg.png', base + '-fg.webp']); if (s.el.querySelector('.wipe-tag')) tryLoad(s.after, [base + '-b.jpg', base + '-b.png', base + '-b.webp'], () => s.el.classList.add('haswipe')); });

  /* scroll: how far through each scene we are drives its camera, headline and dialogue */
  const CAM = { push: p => [1.06 + .16 * p, 0, 0], pull: p => [1.22 - .16 * p, 0, 0], track: p => [1.14, 4 - 8 * p, 0], tilt: p => [1.14, 0, 4 - 8 * p] };
  let raf = 0;
  function frame() { raf = 0; const vh = innerHeight;
    scenes.forEach(s => { const r = s.el.getBoundingClientRect(), live = r.bottom > 0 && r.top < vh; if (live !== s.on) { s.on = live; s.el.classList.toggle('live', live); } if (!live) return;
      const still = reduce || s.el.classList.contains('noimg'), p = still ? 0 : clamp(-r.top / Math.max(1, r.height - vh)), enter = clamp(1 - r.top / vh), c = still ? [1.06, 0, 0] : CAM[s.cam](ease(p));
      s.plate.style.transform = 'scale(' + (c[0] + (still ? 0 : (1 - enter) * .1)).toFixed(4) + ') translate3d(' + c[1].toFixed(2) + '%,' + c[2].toFixed(2) + '%,0)'; if (!s.fg.hidden) s.fg.style.transform = 'scale(1.06) translate3d(' + (c[1] * .9).toFixed(2) + '%,' + (c[2] * .9).toFixed(2) + '%,0)';
      s.el.classList.toggle('in', enter > .55 || p > 0); s.el.style.setProperty('--wipe', (seg(p, .28, .72) * 100).toFixed(1) + '%'); s.el.style.setProperty('--p', p.toFixed(3));
      s.lines.forEach((l, i) => { const at = +l.dataset.at, end = s.lines[i + 1] ? +s.lines[i + 1].dataset.at : 1.2; l.classList.toggle('on', reduce ? true : p >= at && p < end); }); }); }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); kick();

  /* services: the team's own list */
  const SVC = [['Video editing', 'Pacing, cuts, sound and colour that keep people watching.'], ['Content strategy', 'Ideas turned into a calendar the audience actually wants.'], ['YouTube management', 'Channel set-up, planning, analytics and growth.'], ['Social media management', 'Planning, posting and community, every week.'], ['Graphic design', 'Thumbnails, social creatives and brand visuals.']];
  const grid = document.getElementById('svcGrid'); if (grid) grid.innerHTML = SVC.map((v, i) => '<li class="card"><small>0' + (i + 1) + '</small><b>' + v[0] + '</b><span>' + v[1] + '</span></li>').join('');
})();
