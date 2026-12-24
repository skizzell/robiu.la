// Prints the stamps, the moving copies of them, the share images and the icons.
// Needs Playwright and its Chromium. `node design/build.js` runs everything, or name one: rob, mailbox, live, share.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { C, mailbox, carrier, stamps } = require('./stamps.js');
const root = path.join(__dirname, '..');
const W = 600, H = 720, R = 10, STEP = 30; // paper size, perforation radius and pitch

function paper() { // stamp outline with a bite taken out at every perforation
  let d = `M0 0`;
  const edge = (len, dx, dy) => { const n = len / STEP; for (let i = 0; i < n; i++) { const a = STEP / 2 - R; d += `l${dx * a} ${dy * a}a${R} ${R} 0 0 0 ${dx * 2 * R} ${dy * 2 * R}l${dx * a} ${dy * a}`; } };
  edge(W, 1, 0); edge(H, 0, 1); edge(W, -1, 0); edge(H, 0, -1);
  return d + 'Z';
}
const svg = (art, grain = .3) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><clipPath id="p"><path d="${paper()}"/></clipPath><clipPath id="f"><rect width="520" height="640"/></clipPath>
<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="7" fill="${C.ink}" opacity=".55"/></pattern>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .96  0 0 0 -9 4.1"/></filter>
<filter id="tooth" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".03 .05" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .15  0 0 0 .5 -.2"/></filter></defs>
<g clip-path="url(#p)"><rect width="${W}" height="${H}" fill="${C.white}"/>
<g transform="translate(40 40)" clip-path="url(#f)">${art}<rect width="520" height="640" filter="url(#grain)" opacity="${grain}"/><rect width="520" height="640" filter="url(#tooth)" opacity=".35"/></g></g></svg>`;
const page = (body, css = '') => `<!doctype html><style>@font-face{font-family:Truculenta;src:url(../assets/fonts/truculenta.woff2);font-stretch:75% 125%}*{box-sizing:border-box}body{margin:0;background:transparent}svg{display:block}${css}</style>${body}`;

(async () => {
  const b = await chromium.launch();
  const tmp = path.join(__dirname, '.print.html');
  const shoot = async (html, w, h, out, opt = {}) => {
    fs.writeFileSync(tmp, html);
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: opt.scale || 1 });
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    const png = await p.screenshot({ omitBackground: true });
    if (out.endsWith('.webp')) { // let Chromium do the webp encoding
      const url = await p.evaluate(async s => { const i = new Image(); i.src = s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', .74); }, 'data:image/png;base64,' + png.toString('base64'));
      fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
    } else if (out.endsWith('.jpg')) await p.screenshot({ path: out, type: 'jpeg', quality: 88 });
    else fs.writeFileSync(out, png);
    await p.close();
  };
  const only = process.argv[2];
  for (const [name, art] of Object.entries(stamps)) if (!only || only === name)
    await shoot(page(svg(art, name === 'rob' ? .1 : .3)), W, H, path.join(root, 'assets/stamps', name + '.webp'), { scale: name === 'rob' ? 1.5 : name.length === 1 ? 1 : 1.2 });
  if (!only || only === 'mailbox')
    await shoot(page(svg(mailbox).replace(`width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"`, 'width="1200" height="760" viewBox="40 40 1200 760"').replace(/clip-path="[^"]+"/g, '').replace(/<rect width="520" height="640"/g, '<rect width="1200" height="760"')), 1200, 760, path.join(root, 'assets/img/writing/mailbox.webp'));
  if (!only || only === 'live') { // the same drawings as SVG, for site.js to lay over a stamp while it moves
    const defs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="7" fill="' + C.ink + '" opacity=".55"/></pattern></svg>';
    const flat = s => s.replace(/\s*\n\s*/g, '').replace(/(\.\d\d)\d+/g, '$1');
    const live = {};
    for (const [name, art] of Object.entries(stamps)) live[name] = flat(art).replace('href="rob-cutout.png"', 'href="BASE/rob-cutout.webp"');
    fs.writeFileSync(path.join(root, 'assets/stamps/live.js'), '// Printed by design/build.js from design/stamps.js. Edit the drawings there.\nwindow.STAMPS = ' + JSON.stringify({ defs, art: live, carrier: flat(carrier(C.white, C.ink, C.white, true)), pink: flat(carrier(C.pink, C.tomato, C.pink)), gold: flat(carrier(C.marigold, C.cobalt, C.sky)) }) + ';\n');
    await shoot(page(`<svg width="200" height="200"><filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -9 4.1"/><feComponentTransfer><feFuncA type="discrete" tableValues="0 .5 1"/></feComponentTransfer></filter><rect width="200" height="200" filter="url(#g)"/></svg>`), 200, 200, path.join(root, 'assets/stamps/grain.webp'));
    const cut = fs.readFileSync(path.join(__dirname, 'rob-cutout.png')).toString('base64');
    await shoot(page(`<img style="display:block;width:528px;height:660px" src="data:image/png;base64,${cut}">`), 528, 660, path.join(root, 'assets/stamps/rob-cutout.webp'), { scale: 1.3 });
  }
  if (!only || only === 'share') { // link previews, profile art and the home-screen icon
    const img = (n, st) => `<img src="../assets/stamps/${n}.webp" style="display:block;${st}">`;
    const bird = `<div data-pose="perch" style="position:absolute;left:1em;top:.012em;width:.3em;margin:-.265em 0 0 -.131em">${carrier(C.white, C.ink, C.white, true)}</div>`;
    const name = (h, perched) => `<div style="display:flex;gap:${h * .15}px;align-items:flex-start"><div style="position:relative;font-size:${h * 1.425}px;line-height:${h}px;font-stretch:100%;letter-spacing:0;margin-left:-.026em">Rob${perched ? bird : ''}</div><div style="display:flex;filter:drop-shadow(0 2px 2px #1b1a2e44)">${[...'iula'].map(l => img(l, `width:${h / 1.2}px`)).join('')}</div></div>`;
    const card = (w, h, bg, body) => page(`<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:${bg};color:${C.ink};font:900 80px/.9 Truculenta;font-stretch:125%;letter-spacing:-.016em">${body}</div>`, '.up,.mid,.down{display:none}.at{position:absolute}');
    const tag = 'Growth operator<br>for mortgage<br>and SaaS.', out = f => path.join(root, 'assets', f);
    await shoot(card(1200, 630, C.marigold, `<div class="at" style="left:56px;top:66px">${name(210, true)}</div><div class="at" style="left:56px;bottom:56px;font-size:88px">${tag}</div>${img('rob', 'position:absolute;width:330px;right:56px;top:290px;rotate:2.5deg;filter:drop-shadow(0 2px 3px #1b1a2e55)')}`), 1200, 630, out('img/og.jpg'));
    const posts = [
      ['proof-collective', C.marigold, 'proof-collective-dinner', 'My Journey with the PROOF Collective: Early NFT Adoption, Community Building, and Networking with Industry Leaders'],
      ['crm-strategy-instant-channel', C.sky, 'mailbox', 'How CRM Strategy and Innovative Thinking Transformed Our Email Marketing Success at Instant Channel'],
    ];
    for (const [file, bg, pic, title] of posts)
      await shoot(card(1200, 630, bg, `<div class="at" style="left:56px;top:56px;width:620px;font-size:70px;line-height:.94;font-stretch:100%;text-wrap:balance">${title}</div><div class="at" style="left:56px;bottom:52px">${name(84)}</div><div class="at" style="right:-58px;top:104px;width:540px;padding:13px;background:${C.white};rotate:2.5deg;filter:drop-shadow(0 3px 4px #1b1a2e55)"><img src="../assets/img/writing/${pic}.webp" style="display:block;width:100%;height:410px;object-fit:cover"></div>`), 1200, 630, out(`img/og-${file}.jpg`));
    const face = `<svg style="position:absolute;inset:0" viewBox="70 20 460 460" width="100%" height="100%">${stamps.rob.replace(/<path d="M0 0H176[\s\S]*$/, '')}</svg>`;
    await shoot(card(400, 400, C.pink, face), 400, 400, out('social/x-avatar.jpg'));
    await shoot(card(1500, 500, C.marigold, `<div class="at" style="left:150px;top:74px">${name(232, true)}</div><div class="at" style="left:480px;bottom:62px;font-size:56px;white-space:nowrap">Growth operator for mortgage and SaaS.</div>`), 1500, 500, out('social/x-banner.jpg'));
    await shoot(card(1584, 396, C.marigold, `<div class="at" style="left:560px;top:62px">${name(182, true)}</div><div class="at" style="left:560px;bottom:44px;font-size:58px">Growth operator for mortgage and SaaS.</div>`), 1584, 396, out('social/linkedin-banner.jpg'));
    await shoot(page(`<div style="display:flex">${[...'iula'].map(l => img(l, 'width:60px')).join('')}</div>`), 240, 72, path.join(root, 'assets/stamps/iula.webp'), { scale: 2 });
    const icon = fs.readFileSync(path.join(root, 'favicon.svg'), 'utf8');
    await shoot(page(`<div style="width:180px;height:180px;background:${C.marigold};display:grid;place-items:center"><div style="width:140px">${icon}</div></div>`), 180, 180, path.join(root, 'apple-touch-icon.png'));
    await shoot(page(`<div style="width:64px">${icon}</div>`), 64, 64, path.join(__dirname, 'icon-64.png'));
  }
  fs.unlinkSync(tmp);
  await b.close();
})();
