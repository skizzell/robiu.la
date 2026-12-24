// The robiu.la stamp set. Each stamp is drawn here as SVG on a 520 x 640 field,
// then design/build.js prints it to assets/stamps/*.webp with paper, perforations and grain.
const C = { ink: '#1b1a2e', marigold: '#f7b52b', tomato: '#e8432d', cobalt: '#2148c0', leaf: '#0d6b4b', pink: '#f6a9b9', sky: '#8fcdea', white: '#fffdf8' };
const T = "font-family='Truculenta' style='font-stretch:125%'";
const text = (s, x, y, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${T} ${extra}>${s}</text>`;
const envelope = (w, h, fill, line, k = 7) => `<path d="M${-w / 2} ${-h / 2}H${w / 2}V${h / 2}H${-w / 2}Z" fill="${fill}"/><path d="M${-w / 2} ${-h / 2}L0 ${h * .12}L${w / 2} ${-h / 2}" fill="none" stroke="${line}" stroke-width="${k}"/>`;
const range = n => [...Array(n).keys()];

const rob = `
  <rect width="520" height="640" fill="${C.pink}"/>
  <g class="rays" stroke="${C.tomato}" stroke-width="5">${range(48).map(i => { const a = i * Math.PI / 24; return `<path d="M${300 + 232 * Math.cos(a)} ${262 + 232 * Math.sin(a)}L${300 + 700 * Math.cos(a)} ${262 + 700 * Math.sin(a)}"/>`; }).join('')}</g>
  <circle cx="300" cy="262" r="212" fill="${C.marigold}"/>
  <image href="rob-cutout.png" x="-4" y="16" width="528" height="660"/>
  <path d="M0 0H176Q176 132 0 150Z" fill="${C.pink}"/>
  ${text('15+', 20, 80, 84, C.ink)}${text('years', 24, 112, 32, C.ink)}`;

const bird = (body, wing, stripe) => `
  <path d="M-150 34C-110 6-66-14-14-20C22-44 62-46 84-22L122-8L86 4C74 52 16 84-54 70C-86 64-112 56-150 78L-134 52Z" fill="${body}"/>
  <g class="wing"><path d="M-54 6C-70-66-40-140 34-190C62-122 58-50 22 12C-2 30-38 28-54 6Z" fill="${wing}"/>
  <g fill="none" stroke="${stripe}" stroke-width="9" stroke-linecap="round"><path d="M-30 4C-38-48-18-104 24-150"/><path d="M-6 8C-8-36 6-80 34-116"/><path d="M14 2C18-22 24-46 36-74"/></g></g>
  <circle cx="72" cy="-14" r="7" fill="${C.ink}"/><circle cx="74" cy="-16" r="2.4" fill="${C.white}"/>
  <path d="M98-14L124-7L96 0Z" fill="${C.marigold}"/>`;
const pigeons = `
  <rect width="520" height="640" fill="${C.sky}"/>
  <g fill="${C.white}"><path d="M-20 560C30 500 90 520 110 540C150 480 240 490 262 540C310 510 370 530 380 566C430 540 490 550 540 590V660H-20Z"/><path d="M330 98C350 66 396 70 406 92C436 78 470 92 474 118H318C314 108 320 100 330 98Z"/></g>
  <path d="M-20 610C60 570 140 590 180 610C240 580 330 590 360 616C420 596 480 610 540 630V660H-20Z" fill="${C.pink}"/>
  <g class="b3"><g transform="translate(412 200) scale(.5) rotate(-8)">${bird(C.pink, C.tomato, C.pink)}</g></g>
  <g class="b2"><g transform="translate(150 500) scale(.62) rotate(-8)">${bird(C.marigold, C.cobalt, C.sky)}</g></g>
  <g class="b1"><g transform="translate(268 352) scale(1.12) rotate(-8)">${bird(C.white, C.ink, C.white)}
    <g transform="translate(150 24) rotate(16)"><path d="M-48-26H48V34H-48Z" fill="${C.tomato}"/><path d="M-48-26L0 12L48-26" fill="none" stroke="${C.white}" stroke-width="6"/></g>
    <path d="M118-7Q132-4 138 0" stroke="${C.ink}" stroke-width="4" fill="none"/></g></g>
  ${text('No. 3', 22, 96, 92, C.ink)}
  ${text('Instant Channel', 24, 616, 46, C.ink)}`;

// The carrier that brings the letter down the page. site.js switches between its poses.
const carrier = (body, wing, stripe, letter) => `<svg viewBox="-170 -205 370 345" aria-hidden="true" focusable="false">
  <g class="legs" fill="none" stroke="${C.tomato}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M-30 60V122M-48 122H-10"/><path d="M4 56V122M-14 122H26"/></g>
  <path d="M-150 34C-110 6-66-14-14-20C22-44 62-46 84-22L122-8L86 4C74 52 16 84-54 70C-86 64-112 56-150 78L-134 52Z" fill="${body}"/>
  <g class="up"><path d="M-54 6C-70-66-40-140 34-190C62-122 58-50 22 12C-2 30-38 28-54 6Z" fill="${wing}"/><g fill="none" stroke="${stripe}" stroke-width="9" stroke-linecap="round"><path d="M-30 4C-38-48-18-104 24-150"/><path d="M-6 8C-8-36 6-80 34-116"/><path d="M14 2C18-22 24-46 36-74"/></g></g>
  <g class="mid"><path d="M28-6C-10-44-84-66-152-52C-118-8-70 24-14 28C14 28 34 14 28-6Z" fill="${wing}"/><g fill="none" stroke="${stripe}" stroke-width="8" stroke-linecap="round"><path d="M4-10C-36-34-76-42-116-40"/><path d="M0 8C-30-6-56-14-84-16"/></g></g>
  <g class="down"><path d="M26-8C44 40 34 92-22 134C-66 98-74 42-50 0C-28-22 12-24 26-8Z" fill="${wing}"/><g fill="none" stroke="${stripe}" stroke-width="9" stroke-linecap="round"><path d="M-32 14C-46 48-40 80-22 102"/><path d="M-6 12C-10 38-8 58 0 78"/></g></g>
  <g class="fold"><path d="M40-4C6-34-60-26-138 42C-96 62-34 66 8 46C34 34 48 14 40-4Z" fill="${wing}"/><g fill="none" stroke="${stripe}" stroke-width="8" stroke-linecap="round"><path d="M12-2C-22-10-60 4-94 34"/><path d="M18 18C-6 14-34 22-54 38"/></g></g>
  <circle cx="72" cy="-14" r="7" fill="${C.ink}"/><circle cx="74" cy="-16" r="2.4" fill="${C.white}"/><path d="M98-14L124-7L96 0Z" fill="${C.marigold}"/>
  ${letter ? `<g class="post"><path d="M114-6Q126 0 134 8" stroke="${C.ink}" stroke-width="4" fill="none"/><g transform="translate(146 32) rotate(16)">${envelope(88, 58, C.tomato, C.white, 6)}</g></g>` : ''}</svg>`;

const rocket = `
  <rect width="520" height="640" fill="${C.tomato}"/>
  <g class="stars" fill="${C.marigold}">${[[60, 250, 9], [430, 90, 12], [470, 300, 7], [110, 400, 7], [404, 420, 9], [150, 170, 6], [350, 40, 6], [488, 190, 6]].map(([x, y, r]) => `<path d="M${x} ${y - r * 2.4}L${x + r * .6} ${y - r * .6}L${x + r * 2.4} ${y}L${x + r * .6} ${y + r * .6}L${x} ${y + r * 2.4}L${x - r * .6} ${y + r * .6}L${x - r * 2.4} ${y}L${x - r * .6} ${y - r * .6}Z"/>`).join('')}</g>
  <g class="lift"><g transform="translate(284 0)">
    <g class="flame"><path d="M-52 430C-70 480-40 510 0 566C40 510 70 480 52 430Z" fill="${C.marigold}"/>
    <path d="M-28 430C-38 462-18 486 0 524C18 486 38 462 28 430Z" fill="${C.white}"/></g>
    <path d="M-70 300C-132 342-146 402-138 470C-112 430-88 420-58 416ZM70 300C132 342 146 402 138 470C112 430 88 420 58 416Z" fill="${C.ink}"/>
    <path d="M0 62C-84 146-98 292-58 424H58C98 292 84 146 0 62Z" fill="${C.white}"/>
    <path d="M0 62C84 146 98 292 58 424H16C52 292 44 150 0 62Z" fill="url(#hatch)"/>
    <path d="M0 62C-32 94-54 134-67 178H67C54 134 32 94 0 62Z" fill="${C.cobalt}"/>
    <circle cy="252" r="40" fill="${C.ink}"/><circle cy="252" r="27" fill="${C.sky}"/><path d="M-19 244A27 27 0 0 1 4 226" stroke="${C.white}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-74 340H74L70 370H-70Z" fill="${C.pink}"/>
    <path d="M-58 424H58L48 446H-48Z" fill="${C.ink}"/><path d="M-9 330H9V476L0 496L-9 476Z" fill="${C.ink}"/>
  </g></g>
  <g class="puff" fill="${C.pink}"><circle cx="40" cy="640" r="96"/><circle cx="160" cy="664" r="92"/><circle cx="286" cy="676" r="82"/><circle cx="400" cy="660" r="90"/><circle cx="500" cy="640" r="84"/></g>
  ${text('Founder', 22, 70, 58, C.white)}
  ${text('Rocket Media', 24, 616, 46, C.ink)}`;

// Insellerate: a mortgage CRM. Leads come in as cards, and the needle climbs.
const lead = (fill, inner = '') => `<path d="M-150-84H150V84H-150Z" fill="${fill}"/>${inner}`;
const arc = (cx, cy, r, a, b) => { const p = t => `${(cx - r * Math.cos(t * Math.PI)).toFixed(1)} ${(cy - r * Math.sin(t * Math.PI)).toFixed(1)}`; return `M${p(a)}A${r} ${r} 0 0 1 ${p(b)}`; };
const gauge = `
  <rect width="520" height="640" fill="${C.marigold}"/>
  <path d="M34 322A226 226 0 0 1 486 322Z" fill="${C.ink}"/>
  <g class="zones" fill="none" stroke-width="40">${[[C.white, .03, .2], [C.white, .22, .39], [C.sky, .41, .58], [C.pink, .6, .77], [C.tomato, .79, .97]].map(([c, a, b]) => `<path stroke="${c}" d="${arc(260, 322, 184, a, b)}"/>`).join('')}</g>
  <g stroke="${C.marigold}" stroke-width="7">${range(11).map(i => { const t = Math.PI * (i + .5) / 11, k = i % 2 ? 126 : 118; return `<path d="M${260 - 142 * Math.cos(t)} ${322 - 142 * Math.sin(t)}L${260 - k * Math.cos(t)} ${322 - k * Math.sin(t)}"/>`; }).join('')}</g>
  <g class="needle"><path d="M247 316L396 172L274 334Z" fill="${C.white}"/></g>
  <circle cx="260" cy="322" r="34" fill="${C.tomato}"/><circle cx="260" cy="322" r="12" fill="${C.white}"/>
  <g class="cards"><g transform="translate(300 446) rotate(7)">${lead(C.pink)}</g><g transform="translate(228 450) rotate(-6)">${lead(C.sky)}</g>
  <g transform="translate(262 462)">${lead(C.white, `<path d="M-150-84H150V84H-150Z" fill="none" stroke="${C.ink}" stroke-width="7"/>
    <path d="M-88-52L-32-4H-44V46H-132V-4H-144Z" transform="translate(6 0)" fill="${C.cobalt}"/><path d="M-94 46V14H-70V46Z" fill="${C.white}"/>
    <path d="M-6-40H112M-6-8H74" stroke="${C.ink}" stroke-width="13"/><path class="tick" d="M52 38L74 58L118 14" fill="none" stroke="${C.leaf}" stroke-width="17"/>`)}</g></g>
  <path d="M0 562H520V640H0Z" fill="${C.leaf}"/>
  ${text('Insellerate', 24, 617, 46, C.white)}`;

const win = (x, y, w = 44, h = 58) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.marigold}"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${C.ink}" stroke-width="5"/>`;
const bubble = (x, y, w, h, fill, inner = '', flip = 1) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="${h * .42}" fill="${fill}"/><path d="M${flip > 0 ? w * .22 : w * .6} ${h - 4}L${flip > 0 ? w * .18 : w * .84} ${h + 26}L${flip > 0 ? w * .46 : w * .82} ${h - 6}Z" fill="${fill}"/>${inner}</g>`;
const dots = (w, h, c) => [.3, .5, .7].map(k => `<circle cx="${w * k}" cy="${h / 2}" r="${h * .09}" fill="${c}"/>`).join('');
// Cindie's own logo, unaltered (white version). It is a speech bubble, so it comes out of the chimney with the others.
const cindieLogo = `<path d="M59 0C67.8366 0 75 7.16344 75 16V59C75 67.8366 67.8366 75 59 75H29.4209L16.7471 83.0488C15.4155 83.8945 13.6748 82.9377 13.6748 81.3604V74.8301C5.9404 73.7039 0 67.0467 0 59V16C0 7.16344 7.16344 0 16 0H59Z" fill="#fff"/><path d="M55.4102 14.2393C55.2073 14.7801 54.7801 15.2073 54.2393 15.4102L50 17L54.2393 18.5898C54.7801 18.7927 55.2073 19.2199 55.4102 19.7607L57 24L58.5898 19.7607C58.7927 19.2199 59.2199 18.7927 59.7607 18.5898L64 17L59.7607 15.4102C59.2199 15.2073 58.7927 14.7801 58.5898 14.2393L57 10L55.4102 14.2393Z" fill="#2563FF"/><path d="M36.3477 57.6348C32.776 57.6348 29.6784 56.873 27.0547 55.3496C24.4479 53.8262 22.4336 51.651 21.0117 48.8242C19.6068 45.9805 18.9043 42.5951 18.9043 38.668V38.6426C18.9043 34.6986 19.6152 31.3216 21.0371 28.5117C22.459 25.6849 24.4733 23.5182 27.0801 22.0117C29.6868 20.4883 32.776 19.7266 36.3477 19.7266C39.3099 19.7266 41.9505 20.3021 44.2695 21.4531C46.5885 22.6042 48.4505 24.1868 49.8555 26.2012C51.2604 28.1986 52.0814 30.5007 52.3184 33.1074L52.3438 33.3359H44.8789L44.7773 32.9043C44.4896 31.5501 43.9733 30.3737 43.2285 29.375C42.4837 28.3763 41.5273 27.6061 40.3594 27.0645C39.2083 26.5059 37.8711 26.2266 36.3477 26.2266C34.3841 26.2266 32.6829 26.7259 31.2441 27.7246C29.8053 28.7233 28.6882 30.1536 27.8926 32.0156C27.1139 33.8607 26.7246 36.0612 26.7246 38.6172V38.6426C26.7246 41.2155 27.1139 43.4414 27.8926 45.3203C28.6882 47.1823 29.8053 48.6211 31.2441 49.6367C32.6999 50.6354 34.401 51.1348 36.3477 51.1348C37.8203 51.1348 39.1322 50.8639 40.2832 50.3223C41.4512 49.7806 42.4245 49.002 43.2031 47.9863C43.9818 46.9538 44.5319 45.7096 44.8535 44.2539L44.9043 44H52.3691L52.3438 44.2793C52.1068 46.8691 51.2773 49.1712 49.8555 51.1855C48.4505 53.1999 46.5885 54.7826 44.2695 55.9336C41.9505 57.0677 39.3099 57.6348 36.3477 57.6348Z" fill="#0B1020"/>`;
const cindie = `
  <rect width="520" height="640" fill="${C.cobalt}"/>
  <g fill="${C.white}">${[[40, 210, 4], [90, 300, 3], [30, 370, 3], [272, 60, 4], [300, 130, 3], [484, 360, 3], [180, 250, 3], [440, 300, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <path d="M-10 520C120 430 380 430 530 510V660H-10Z" fill="${C.leaf}"/>
  <path d="M330 300H378V400H330Z" fill="${C.tomato}"/><path d="M322 290H386V310H322Z" fill="${C.ink}"/>
  <path d="M118 380H402V560H118Z" fill="${C.white}"/><path d="M300 380H402V560H300Z" fill="url(#hatch)"/>
  <path d="M260 262L436 402H84Z" fill="${C.pink}"/><path d="M260 262L436 402H300Z" fill="${C.tomato}"/>
  <g class="lit">${win(146, 428)}</g><g class="lit">${win(330, 428)}</g>
  <path d="M224 560V470A36 36 0 0 1 296 470V560Z" fill="${C.ink}"/><circle cx="282" cy="512" r="5" fill="${C.marigold}"/>
  <path d="M212 560H308L330 660H190Z" fill="${C.marigold}"/>
  <g class="say">${bubble(196, 178, 92, 58, C.pink, dots(92, 58, C.ink), -1)}</g>
  <g class="say">${bubble(52, 132, 124, 70, C.marigold, dots(124, 70, C.ink), -1)}</g>
  <g class="say"><g transform="translate(306 52) scale(2.52)">${cindieLogo}</g></g>
  ${text('Now', 20, 92, 100, C.white)}`;

const terminal = `
  <rect width="520" height="640" fill="${C.leaf}"/>
  <path d="M400 330C500 330 500 210 440 190S360 100 440 70S560 60 560 60" stroke="${C.marigold}" stroke-width="16" fill="none"/>
  <path d="M0 500H520V660H0Z" fill="${C.pink}"/>
  <path d="M70 130H400C414 130 422 138 422 152V420C422 434 414 442 400 442H70C56 442 48 434 48 420V152C48 138 56 130 70 130Z" fill="${C.white}"/>
  <path d="M400 130C414 130 422 138 422 152V420C422 434 414 442 400 442H376V130Z" fill="url(#hatch)"/>
  <rect x="82" y="164" width="276" height="222" rx="26" fill="${C.ink}"/>
  <g class="at">${text('@', 118, 336, 206, C.marigold)}</g>
  <circle cx="98" cy="414" r="9" fill="${C.tomato}"/><path d="M280 414H352" stroke="${C.ink}" stroke-width="8"/>
  <path d="M180 442H290L306 484H164Z" fill="${C.ink}"/>
  <path d="M64 484H412L452 556H24Z" fill="${C.white}"/>
  <g class="keys" stroke="${C.ink}" stroke-width="13" stroke-dasharray="21 8"><path d="M80 502H400"/><path d="M68 521H414"/></g><path d="M130 541H330" stroke="${C.ink}" stroke-width="13"/>
  ${text('Before that', 24, 617, 46, C.ink)}`;

const orange = `
  <rect width="520" height="640" fill="${C.leaf}"/>
  <g class="leaf1"><path d="M250 150C270 60 380 20 486 40C470 130 370 190 250 150Z" fill="${C.sky}"/><path d="M250 150C320 120 400 80 486 40" stroke="${C.leaf}" stroke-width="7" fill="none"/></g>
  <g class="leaf2"><path d="M240 160C200 80 110 70 44 100C80 170 160 200 240 160Z" fill="${C.pink}"/><path d="M240 160C180 130 110 110 44 100" stroke="${C.leaf}" stroke-width="7" fill="none"/></g>
  <circle cx="260" cy="348" r="206" fill="${C.tomato}"/><circle cx="260" cy="348" r="186" fill="${C.white}"/>
  <g class="wheel"><g fill="${C.marigold}">${range(10).map(i => `<path transform="translate(260 348) rotate(${i * 36})" d="M0-22C-8-60-44-130-42-150C-36-176 36-176 42-150C44-130 8-60 0-22Z"/>`).join('')}</g>
  <g fill="${C.tomato}">${range(10).map(i => `<path transform="translate(260 348) rotate(${i * 36})" d="M-16-120C-18-140-6-150 0-150C-4-138-8-128-8-112Z"/>`).join('')}</g></g>
  ${text('Orange County', 24, 616, 46, C.white)}`;

// Four stamps that spell the name. They sit side by side as one strip, so the I can only be an I.

// I is a steel beam going up: a crane sets the last piece.
const plate = (x, y, w, h, bolts) => `<path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="${C.marigold}"/><path d="M${x + w * .72} ${y}H${x + w}V${y + h}H${x + w * .72}Z" fill="url(#hatch)" opacity=".6"/><g fill="${C.ink}">${bolts.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7"/>`).join('')}</g>`;
const lattice = (x, y, w, h, n) => { const v = h > w, step = (v ? h : w) / n; return `<path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="none" stroke="${C.tomato}" stroke-width="10"/><path fill="none" stroke="${C.tomato}" stroke-width="7" d="${range(n).map(i => v ? `M${x} ${y + i * step}L${x + w} ${y + (i + 1) * step}M${x + w} ${y + i * step}H${x}` : `M${x + i * step} ${y + h}L${x + (i + .5) * step} ${y}L${x + (i + 1) * step} ${y + h}`).join('')}"/>`; };
const beam = `
  <rect width="520" height="640" fill="${C.cobalt}"/>
  <path d="M0 470H64V400H112V560H0ZM404 560V452H440V560Z" fill="${C.sky}" opacity=".38"/>
  ${lattice(444, 48, 40, 520, 9)}
  <g class="web">${plate(200, 256, 120, 184, [])}<path d="M260 276V424" stroke="${C.tomato}" stroke-width="9"/></g>
  ${plate(108, 436, 304, 104, [[136, 464], [136, 512], [384, 464], [384, 512], [222, 464], [298, 464]])}
  <g class="hoist"><path d="M260-420V112" stroke="${C.white}" stroke-width="8"/><path d="M260 100L160 160M260 100L360 160" stroke="${C.white}" stroke-width="8"/><path d="M240 84H280V116H240Z" fill="${C.tomato}"/>
    ${plate(108, 156, 304, 104, [[136, 184], [136, 232], [384, 184], [384, 232], [222, 232], [298, 232]])}</g>
  <path d="M0 0H520V46H0Z" fill="${C.cobalt}"/>${lattice(-20, 6, 560, 40, 9)}<path d="M228 30H292V62H228Z" fill="${C.white}"/>
  <path d="M0 540H520V640H0Z" fill="${C.sky}"/>
  ${text('Builder', 24, 612, 46, C.ink)}`;

const magnet = `
  <rect width="520" height="640" fill="${C.pink}"/>
  <path d="M0 556H520V640H0Z" fill="${C.cobalt}"/>
  <g stroke="${C.tomato}" stroke-width="9" stroke-linecap="round" fill="none" class="pull"><path d="M112 206V172M160 200V148M208 206V176"/><path d="M312 206V176M360 200V148M408 206V172"/></g>
  <path d="M86 232H222V398C222 446 298 446 298 398V232H434V398C434 612 86 612 86 398Z" fill="${C.tomato}"/>
  <path d="M382 232H434V398C434 520 334 566 240 556C330 550 382 492 382 398Z" fill="url(#hatch)"/>
  <path d="M86 232H222V304H86ZM298 232H434V304H298Z" fill="${C.white}"/><path d="M382 232H434V304H382Z" fill="url(#hatch)"/>
  <path d="M112 330V398C112 440 124 470 144 492" fill="none" stroke="${C.pink}" stroke-width="14" stroke-linecap="round"/>
  <g class="mail"><g transform="translate(262 34) rotate(-4)">${envelope(100, 66, C.sky, C.ink, 6)}</g><g transform="translate(146 102) rotate(-12)">${envelope(124, 82, C.white, C.cobalt)}</g><g transform="translate(378 100) rotate(9)">${envelope(134, 88, C.marigold, C.ink)}</g></g>
  ${text('Growth', 24, 617, 46, C.white)}`;

const robot = `
  <rect width="520" height="640" fill="${C.leaf}"/>
  <circle cx="396" cy="170" r="150" fill="${C.pink}"/>
  <path d="M0 540H520V640H0Z" fill="${C.marigold}"/>
  <path d="M160 74V40" stroke="${C.ink}" stroke-width="10"/><circle class="lamp" cx="160" cy="32" r="16" fill="${C.tomato}"/>
  <g class="nod"><path d="M92 74H232V212H92Z" fill="${C.sky}"/><path d="M92 74H132V212H92Z" fill="url(#hatch)"/>
    <path d="M150 104H232V160H150Z" fill="${C.ink}"/><circle cx="196" cy="132" r="15" fill="${C.marigold}"/><path d="M176 186H232" stroke="${C.ink}" stroke-width="9"/><path d="M70 122H92V166H70Z" fill="${C.tomato}"/></g>
  <path d="M130 212H196V232H130Z" fill="${C.ink}"/>
  <path d="M84 232H240V554H84Z" fill="${C.sky}"/><path d="M84 232H124V554H84Z" fill="url(#hatch)"/>
  <path d="M84 428H396V554H84Z" fill="${C.sky}"/><path d="M84 520H396V554H84Z" fill="url(#hatch)"/>
  <path d="M396 384H470V554H396Z" fill="${C.tomato}"/><path d="M396 520H470V554H396Z" fill="url(#hatch)"/>
  <path d="M300 428V554M338 428V554" stroke="${C.ink}" stroke-width="7"/>
  <path d="M170 262H222V286H170Z" fill="${C.ink}"/><g fill="${C.white}"><circle cx="180" cy="274" r="5"/><circle cx="196" cy="274" r="5"/><circle cx="212" cy="274" r="5"/></g>
  <g class="arm"><path d="M158 330L262 372L322 300" fill="none" stroke="${C.ink}" stroke-width="30" stroke-linejoin="round"/><circle cx="158" cy="330" r="25" fill="${C.tomato}"/>
    <g transform="translate(362 262) rotate(14)">${envelope(132, 88, C.white, C.tomato)}</g></g>
  ${text('AI', 24, 617, 46, C.ink)}`;

// A is a campaign flow: a send at the top, then two branches that talk to each other.
const flow = `
  <rect width="520" height="640" fill="${C.ink}"/>
  <g fill="${C.sky}" opacity=".32">${range(9).map(y => range(8).map(x => `<circle cx="${36 + x * 64}" cy="${40 + y * 64}" r="3.6"/>`).join('')).join('')}</g>
  <path d="M260 118L104 498M260 118L416 498M158 372H362" fill="none" stroke="${C.marigold}" stroke-width="72"/>
  <g class="march" fill="none" stroke="${C.ink}" stroke-width="8" stroke-dasharray="16 14"><path d="M260 118L104 498"/><path d="M260 118L416 498"/><path d="M160 372H360"/></g>
  <g class="n1"><circle cx="260" cy="106" r="76" fill="${C.white}"/><g transform="translate(260 108)">${envelope(92, 62, C.tomato, C.white, 7)}</g></g>
  <g class="n2"><circle cx="100" cy="488" r="68" fill="${C.pink}"/><path d="M66 520V486H86V520ZM92 520V464H112V520ZM118 520V438H138V520Z" transform="translate(-2 6)" fill="${C.ink}"/></g>
  <g class="n3"><circle cx="420" cy="488" r="68" fill="${C.sky}"/><path d="M384 458H456V508H424L404 528V508H384Z" fill="${C.ink}"/><path d="M400 476H440M400 491H426" stroke="${C.sky}" stroke-width="7"/></g>
  ${text('Marketing tech', 24, 617, 46, C.white)}`;

// Landscape picture for the Instant Channel article: a mailbox with a full inbox.
const letter = (x, y, r, fill, line) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-95-62H95V62H-95Z" fill="${fill}"/><path d="M-95-62L0 14L95-62" fill="none" stroke="${line}" stroke-width="8"/></g>`;
const mailbox = `
  <rect width="1200" height="760" fill="${C.sky}"/>
  <circle cx="980" cy="170" r="104" fill="${C.marigold}"/>
  <path d="M0 590C220 500 480 560 700 590S1080 540 1200 580V760H0Z" fill="${C.leaf}"/>
  <path d="M560 520H640V760H560Z" fill="${C.ink}"/><path d="M604 520H640V760H604Z" fill="${C.tomato}"/>
  <path d="M420 560V360C420 270 480 220 560 220H850C930 220 980 280 980 360V560Z" fill="${C.cobalt}"/>
  <path d="M700 220H850C930 220 980 280 980 360V560H930V360C930 280 880 240 800 240Z" fill="url(#hatch)"/>
  <path d="M420 560V360C420 180 700 180 700 360V560Z" fill="${C.ink}"/>
  ${letter(470, 300, -24, C.white, C.tomato)}${letter(400, 400, -8, C.pink, C.ink)}${letter(520, 430, 10, C.white, C.cobalt)}${letter(380, 500, 6, C.marigold, C.ink)}${letter(500, 516, -6, C.white, C.tomato)}
  <path d="M420 560H700L650 610H360Z" fill="${C.pink}"/>
  <path d="M836 380V170H926V226H856V380Z" fill="${C.tomato}"/><circle cx="846" cy="384" r="16" fill="${C.white}"/>
  <g transform="translate(200 210) scale(.95) rotate(-6)">${bird(C.white, C.tomato, C.white)}</g>`;

module.exports = { C, mailbox, carrier, stamps: { rob, pigeons, rocket, gauge, cindie, terminal, orange, i: beam, u: magnet, l: robot, a: flow } };
