// Stamps that move, wires that carry a signal, a bird that carries the letter, and a letter you can mail.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var kit = window.STAMPS, base = document.querySelector('script[src*="live.js"]');
  base = base ? base.src.replace(/\/[^/]*$/, '') : '/assets/stamps';
  var all = function (q, el) { return [].slice.call((el || document).querySelectorAll(q)); };

  var now = new Date(), today = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  all('[data-day]').forEach(function (t) { // the postmark: the day, with the year under it
    var x = t.getAttribute('x');
    t.innerHTML = '<tspan x="' + x + '" dy="-11">' + today + '</tspan><tspan x="' + x + '" dy="25">' + now.getFullYear() + '</tspan>';
  });

  // ---- Stamps play once when they scroll into view, and again whenever you touch them.
  if (kit) document.body.insertAdjacentHTML('beforeend', kit.defs);
  function play(stamp) {
    if (calm || !kit || stamp.querySelector('.move')) return;
    var name = stamp.dataset.live, box = document.createElement('span');
    var show = function () {
      box.className = 'move m-' + name;
      box.setAttribute('aria-hidden', 'true');
      box.innerHTML = '<svg viewBox="0 0 520 640">' + kit.art[name].replace('BASE', base) + '</svg>';
      stamp.appendChild(box);
      setTimeout(function () { box.remove(); }, 2500);
    };
    if (name !== 'rob') return show();
    var cut = new Image(); cut.src = base + '/rob-cutout.webp';
    cut.decode().then(show, function () {});
  }
  var watch = !calm && kit && new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      watch.unobserve(e.target);
      setTimeout(play, 250, e.target);
    });
  }, { threshold: .7 });
  all('.stamp[data-live]').forEach(function (s, i) {
    s.addEventListener('pointerenter', function () { play(s); });
    s.addEventListener('click', function () { play(s); });
    if (!watch) return;
    if (s.closest('.strip')) setTimeout(play, 1500 + i * 420, s); // the name introduces itself, letter by letter
    else if (s.dataset.live !== 'rob') watch.observe(s);
  });

  // ---- The carrier hops to the nearest perch as you scroll.
  var perches = all('.perch'), carrier = null;
  if (kit && perches.length) carrier = (function () {
    var air = document.createElement('div'), el = document.createElement('div'), body = document.createElement('div');
    el.className = 'carrier'; el.dataset.pose = 'perch'; el.appendChild(body); body.innerHTML = kit.carrier;
    air.className = 'air'; air.appendChild(el); document.body.appendChild(air); // it can leave the page without widening it
    var at = null, x = 0, y = 0, face = 1, flying = 0, gone = false;
    var spot = function (p) { var r = p.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY }; };
    var put = function (tilt) {
      el.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
      body.style.transform = 'scaleX(' + face + ') rotate(' + (tilt || 0).toFixed(1) + 'deg)';
    };
    var wear = function (p) { el.dataset.on = p.closest('.tomato') ? 'tomato' : ''; }; // a red letter would vanish on red
    var land = function (p) {
      var s = spot(p); at = p; x = s.x; y = s.y; face = +p.dataset.dir || 1;
      el.dataset.pose = 'perch'; el.toggleAttribute('data-empty', p.hasAttribute('data-drop')); wear(p); put();
    };
    var fly = function (end, done, flat) {
      var id = ++flying, t0 = performance.now(), x0 = x, y0 = y, top = scrollY - 120, low = scrollY + innerHeight + 120;
      if (y0 < top || y0 > low) { y0 = Math.max(top, Math.min(low, y0)); }
      var e0 = end(), far = Math.hypot(e0.x - x0, e0.y - y0), ms = Math.max(750, Math.min(1700, far * 1.5));
      var lift = flat ? 0 : Math.min(170, 60 + far * .16), beat = ['up', 'mid', 'down', 'mid'];
      (function step(now) {
        if (id !== flying) return;
        var t = Math.min(1, Math.max(0, (now - t0) / ms)), k = t < .5 ? 2 * t * t : 1 - Math.pow(2 - 2 * t, 2) / 2, e = end();
        var nx = x0 + (e.x - x0) * k, ny = y0 + (e.y - y0) * k - Math.sin(k * Math.PI) * lift;
        if (Math.abs(e.x - x0) > 30) face = e.x > x0 ? 1 : -1;
        var tilt = Math.max(-24, Math.min(24, (ny - y) * 3)); x = nx; y = ny;
        el.dataset.pose = beat[Math.floor(Math.max(0, now - t0) / 80) % 4]; put(tilt);
        if (t < 1) requestAnimationFrame(step); else done();
      })(t0);
    };
    var go = function (p) { at = p; el.removeAttribute('data-empty'); fly(function () { return spot(p); }, function () { land(p); }); };
    var choose = function () {
      if (gone) return;
      var h = innerHeight, of = function (p) { return p.getBoundingClientRect().top; };
      if (at && of(at) > h * .14 && of(at) < h * .86) return;
      var best = null;
      perches.forEach(function (p) { var t = of(p); if (t > h * .14 && t < h * .8 && (!best || Math.abs(t - h * .5) < Math.abs(of(best) - h * .5))) best = p; });
      if (best && best !== at) go(best);
    };
    if (calm) land(perches[0]);
    else {
      var first = perches[0], s = spot(first);
      x = s.x - 420; y = s.y - 260; el.style.opacity = 0; put();
      setTimeout(function () { el.style.opacity = ''; if (scrollY < innerHeight * .4) go(first); else choose(); }, 1100);
      var due = 0;
      addEventListener('scroll', function () { if (!due) due = setTimeout(function () { due = 0; choose(); }, 140); }, { passive: true });
    }
    addEventListener('resize', function () { if (at && el.dataset.pose === 'perch') land(at); });
    addEventListener('load', function () { if (at && el.dataset.pose === 'perch') land(at); });
    return {
      sync: function (p) { if (at === p && el.dataset.pose === 'perch') { var q = spot(p); x = q.x; y = q.y; put(); } },
      leave: function () { // takes the letter and goes
        if (calm) return;
        gone = true; el.removeAttribute('data-empty');
        var ex = { x: document.documentElement.clientWidth + 160, y: scrollY + innerHeight * .1 };
        fly(function () { return ex; }, function () {
          el.style.opacity = 0;
          setTimeout(function () { gone = false; at = null; x = -120; el.style.opacity = ''; choose(); }, 3500);
        }, true);
      }
    };
  })();

  // ---- Seven wires. They swing where the pointer is, and settle when nobody is there.
  var wires = document.getElementById('wires');
  if (wires) {
    var svg = wires.querySelector('svg'), lines = all('path', svg), W = 1440, H = 200;
    var pos = W * .7, aim = pos, gain = 1, want = 1, phase = 0, last = 0, seen = false, raf = 0, rest = 0;
    var wave = function (px, i) {
      var near = Math.exp(-Math.pow((px - pos) / 210, 2));
      return 22 + i * (H - 44) / (lines.length - 1) + Math.sin(px / 46 + phase + i * .12) * (6 + 20 * near * gain);
    };
    var sitters = all('.perch', wires).map(function (p) { return { el: p, x: +p.dataset.x }; });
    if (kit) [['pink', .1, 0], ['gold', .17, 108]].forEach(function (b) {
      var s = document.createElement('span'); s.dataset.pose = 'perch'; s.innerHTML = kit[b[0]];
      wires.appendChild(s); sitters.push({ el: s, x: b[1], min: b[2] });
    });
    // The headline is one more wire: each letter gets wider and narrower with the wave.
    var h2 = document.querySelector('.signal h2'), letters = [];
    if (!calm) [].slice.call(h2.childNodes).forEach(function (n) {
      if (n.nodeType !== 3) return;
      var f = document.createDocumentFragment();
      n.textContent.split('').forEach(function (c) {
        if (c === ' ') return f.appendChild(document.createTextNode(c));
        var s = document.createElement('span'); s.textContent = c; s.setAttribute('aria-hidden', 'true'); letters.push(s); f.appendChild(s);
      });
      h2.replaceChild(f, n);
    });
    var draw = function () {
      lines.forEach(function (p, i) {
        var d = '';
        for (var x = -20; x <= W + 20; x += 12) d += (d ? 'L' : 'M') + x + ' ' + wave(x, i).toFixed(1);
        p.setAttribute('d', d);
      });
      var w = wires.clientWidth, h = wires.clientHeight;
      sitters.forEach(function (s) {
        var fx = Math.max(s.x, (s.min || 0) / w);
        s.el.style.translate = (fx * w).toFixed(1) + 'px ' + ((wave(fx * W, 0) / H) * h - 3).toFixed(1) + 'px';
        if (carrier) carrier.sync(s.el);
      });
      letters.forEach(function (s, i) { s.style.fontStretch = (106 + Math.sin(i * .62 + phase * 1.6) * 19 * Math.min(1, .35 + gain * .5)).toFixed(1) + '%'; });
    };
    var tick = function (t) {
      var dt = Math.min(50, t - last); last = t; rest = Math.max(0, rest - dt);
      phase -= dt * .0018 * Math.min(1, rest / 900); pos += (aim - pos) * .08; gain += (want - gain) * .06;
      draw(); raf = seen && rest ? requestAnimationFrame(tick) : 0;
    };
    var stir = function (ms) { rest = Math.max(rest, ms); if (!raf && seen && !calm) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    draw();
    if (!calm) {
      var zone = wires.parentNode;
      zone.addEventListener('pointermove', function (e) { var r = svg.getBoundingClientRect(); aim = (e.clientX - r.left) / r.width * W; want = 1.5; stir(2600); });
      zone.addEventListener('pointerleave', function () { want = 1; stir(1600); });
      addEventListener('scroll', function () { stir(1800); }, { passive: true });
      new IntersectionObserver(function (es) { seen = es[0].isIntersecting; stir(4000); }).observe(zone);
    }
  }

  // ---- The tall I grows down past each line it starts.
  var iam = document.getElementById('iam');
  if (iam && !calm) {
    iam.classList.add('wait');
    var grow = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      grow.disconnect(); iam.classList.remove('wait'); iam.classList.add('grow');
    }, { threshold: .45 });
    grow.observe(iam);
  }

  // ---- Copy buttons
  all('[data-copy]').forEach(function (b) {
    var src = document.getElementById(b.dataset.copy), note = b.parentNode.querySelector('.note');
    b.addEventListener('click', function () {
      var pick = function () {
        var r = document.createRange(), s = getSelection();
        r.selectNodeContents(src); s.removeAllRanges(); s.addRange(r);
        note.textContent = 'Selected. Press Cmd+C or Ctrl+C to copy.';
      };
      if (navigator.clipboard) navigator.clipboard.writeText(src.textContent.trim()).then(function () { note.textContent = 'Copied.'; }, pick);
      else pick();
    });
  });

  // ---- The letter opens in the visitor's own mail app. Nothing is sent from this page.
  var form = document.getElementById('letter');
  if (!form) return;
  var msg = form.querySelector('textarea'), said = document.getElementById('note');
  all('input[name=stamp]', form).forEach(function (r) {
    r.addEventListener('change', function () { document.getElementById('stuck').src = r.nextElementSibling.src; form.classList.remove('mailed'); });
  });
  var intro = document.getElementById('intro');
  intro.addEventListener('click', function () { // an introduction, written and ready to send, with Rob copied in
    var body = 'Hi,\n\nI\u2019d like you to meet Rob Iula. I\u2019ve copied Rob here so the two of you can talk.\n\n' + document.getElementById('bio').textContent.trim() + '\n\nhttps://robiu.la';
    intro.parentNode.querySelector('.note').textContent = 'Opening your email app. Just add their address.';
    location.href = 'mailto:?cc=' + form.dataset.to + '&subject=' + encodeURIComponent('Meet Rob Iula') + '&body=' + encodeURIComponent(body);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.classList.remove('mailed'); void form.offsetWidth; form.classList.add('mailed');
    said.textContent = 'Opening your email app. If nothing happens, copy the address instead.';
    if (carrier) setTimeout(carrier.leave, calm ? 0 : 350);
    setTimeout(function () {
      location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent('Let\u2019s talk shop') + (msg.value.trim() ? '&body=' + encodeURIComponent(msg.value.trim()) : '');
    }, calm ? 0 : 1100);
  });
})();
