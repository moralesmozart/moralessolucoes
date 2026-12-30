/* The three illustrations. Each part has a tied place (--x --y --r) and an untied place (--X --Y). */
{
  const mv = (x, y, r, X, Y, d, body) => `<g class="mv" style="--x:${x}px;--y:${y}px;--r:${r}deg;--X:${X}px;--Y:${Y}px;--d:${d}s">${body}</g>`;
  const ink = '#21101a';

  /* Hotel room */
  const remote = c => `<rect x="-13" y="-40" width="26" height="80" rx="9" fill="${c}"/><circle cy="-25" r="6" fill="#f24e30"/>` + [-7, 6, 19].map(y => `<circle cx="-5" cy="${y}" r="3" fill="#fff" opacity=".7"/><circle cx="5" cy="${y}" r="3" fill="#fff" opacity=".7"/>`).join('');
  const hotel = `
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3a7a"/><stop offset=".55" stop-color="#e5757a"/><stop offset="1" stop-color="#ffc38a"/></linearGradient><clipPath id="tv"><rect x="190" y="62" width="356" height="204" rx="6"/></clipPath></defs>
  <path fill="#5a2a5e" d="M0 0h720v460H0z"/><path fill="#6d3569" d="M0 0h96v352H0zM624 0h96v352h-96z"/><path fill="#3f1b4a" d="M0 352h720v108H0z"/>
  <path fill="#ffb07a" opacity=".22" d="M610 176 520 352h200V176z"/>
  <rect x="180" y="58" width="386" height="226" rx="12" fill="#241030" opacity=".45"/>
  <rect x="172" y="46" width="392" height="236" rx="12" fill="#1b0b24"/>
  <g clip-path="url(#tv)">
    <path fill="#30203c" d="M180 50h380v230H180z"/>
    <g class="out"><path fill="#40304e" d="M190 86h356v13H190zM190 128h356v7H190zM190 204h356v18H190z"/><text x="368" y="172" font-size="25" fill="#cbb9d6" text-anchor="middle">Sem sinal</text></g>
    <g class="in" style="--d:.25s"><path fill="url(#sky)" d="M180 50h380v230H180z"/>
      <g class="mv" style="--x:470px;--y:250px;--X:506px;--Y:150px;--d:.3s"><circle r="25" fill="#fff3df"/></g>
      <path fill="#8f4a72" d="M336 206c26-4 34-26 58-28 16-1 22 10 34 8 14-4 14-58 40-60 28-2 26 62 40 70 12 4 24 2 44 8v30H336z"/><path fill="#4d2a62" d="M180 198h380v90H180z"/>
      <path fill="#ffc38a" opacity=".65" d="M440 206h62v4h-62zM452 218h40v4h-40zM462 230h20v3h-20z"/>
      <text x="210" y="106" font-size="17" fill="#fff">Boas-vindas,</text><text x="209" y="144" font-size="39" fill="#fff">Sofia</text>
      <rect x="210" y="212" width="60" height="38" rx="7" fill="#fff3e6"/><rect x="280" y="212" width="60" height="38" rx="7" fill="#fff" opacity=".3"/><rect x="350" y="212" width="60" height="38" rx="7" fill="#fff" opacity=".3"/>
      <path fill="${ink}" d="m235 223 14 8-14 8z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M300 230q10-9 20 0M305 236q5-4 10 0M372 222v18M368 222v6h8v-6M388 240v-18q-5 4-5 10h5"/>
    </g>
  </g>
  <rect x="148" y="322" width="440" height="20" rx="4" fill="#d9654a"/><path fill="#b84c3c" d="M168 342h400v44H168z"/><path fill="#8f3634" d="M168 342h400v9H168zM364 351h6v35h-6z"/><circle cx="350" cy="368" r="4" fill="#ffd9bf"/><circle cx="384" cy="368" r="4" fill="#ffd9bf"/>
  <path fill="#147a50" d="M96 322c-34-20-44-66-24-104 22 24 32 62 24 104z"/><path fill="#2fa874" d="M96 322c-8-52 6-98 42-118 10 44-6 92-42 118z"/><path fill="#5fcf9b" d="M94 322c-40 2-70-18-78-50 36-4 66 14 78 50z"/><path fill="#f24e30" d="M62 318h66l-9 72H71z"/><path fill="#d9543a" d="M100 318h28l-9 72h-19z"/>
  <path stroke="#1b0b24" stroke-width="7" d="M642 180v204"/><path fill="#ffe1d2" d="M610 106h64l22 78H588z"/><path fill="#ffc7a5" d="M652 106h22l22 78h-32z"/><ellipse cx="642" cy="388" rx="34" ry="8" fill="#1b0b24"/>
  <ellipse cx="366" cy="432" rx="262" ry="20" fill="#7a3a6c"/>
  ${mv(270, 300, -64, 316, 315, 0, `<g transform="rotate(90) scale(.55)">${remote('#1b0b24')}</g>`)}
  <g class="out">${mv(392, 308, 40, 392, 330, 0, `<g transform="scale(.75)">${remote('#fff2e0').replace(/#fff"/g, '#21101a"')}</g>`)}${mv(468, 300, -30, 440, 320, 0, `<g transform="scale(.7)">${remote('#5fcf9b').replace(/#fff"/g, '#21101a"')}</g>`)}
  <path fill="none" stroke="#1b0b24" stroke-width="5" stroke-linecap="round" d="M440 282c10 30-54 24-40 60s72-6 60-30-70 14-34 44 74-14 96 20"/></g>`;

  /* Restaurant */
  const ticket = (n, w) => `<path fill="${ink}" opacity=".16" d="M-32 8h76v96h-76z"/><path fill="#fffaf5" d="M-38 0h76v92l-9.5 7-9.5-7-9.500 7-9.500-7-9.500 7-9.500-7-9.500 7-9.500-7z"/><path fill="#f24e30" d="M-38 0h76v11h-76z"/><text y="42" font-size="27" text-anchor="middle" fill="${ink}">${n}</text><path stroke="${ink}" stroke-width="4" stroke-linecap="round" opacity=".35" d="M-25 57h${w}M-25 70h${50 - w / 3}"/>`;
  const tick = d => `<g class="in" style="--d:${d}s"><circle cx="30" cy="88" r="15" fill="#2fa874"/><path fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" d="m23 88 5 6 10-11"/></g>`;
  const burger = `<path fill="#e79a45" d="M-46-46c0-34 92-34 92 0z"/><path fill="#f6b764" d="M-46-46c0-34 70-34 74 0z"/><path fill="#fff3df" d="M-24-60l8-3 1 3-8 3zM-4-66h8v3h-8zM12-58l8 2-1 3-8-2z"/><path fill="#2fa874" d="M-50-46h100c4 12-10 12-14 5-5 9-15 9-20 0-5 9-15 9-20 0-5 9-15 9-20 0-6 8-28 8-26-5z"/><path fill="#ffd34f" d="M-44-37h88l-20 9-14-5-16 9-14-8z"/><rect x="-46" y="-30" width="92" height="15" rx="7" fill="#7b3428"/><path fill="#e79a45" d="M-46-15h92v3c0 9-6 12-14 12h-64c-8 0-14-3-14-12z"/>`;
  const fries = `<path fill="#ffd34f" d="M-26-34l-6-36 11-2 5 34zM-13-34l-2-46h11l1 46zM0-34l3-42 11 1-4 41zM12-34l8-34 10 3-7 33z"/><path fill="#f3b93a" d="M-20-34v-30h8v30zM4-34l6-38h7l-5 38z"/><path fill="#ff5a3c" d="M-32-42q32 16 64 0L25 0h-50z"/><path fill="#d9432f" d="M10-36q12-1 22-6L25 0H6z"/>`;
  const cup = `<path stroke="#fff" stroke-width="6" d="M6-62 16-96"/><path fill="#5fcf9b" d="M-23-62h46L17 0h-34z"/><path fill="#2fa874" d="M6-62h17L17 0H4z"/><rect x="-27" y="-69" width="54" height="10" rx="5" fill="#fff"/>`;
  const tray = (n, food) => `<ellipse cx="6" cy="10" rx="102" ry="9" fill="${ink}" opacity=".18"/><rect x="-100" y="-4" width="200" height="13" rx="6" fill="${ink}"/>${food}<g transform="translate(76 24)"><rect x="-24" y="-5" width="48" height="32" rx="8" fill="#5fcf9b"/><text y="18" font-size="21" text-anchor="middle" fill="${ink}">${n}</text></g>`;
  const T = [[41, 30], [42, 44], [43, 26], [44, 38], [45, 32]];
  const messy = [[196, 128, -24], [262, 214, 31], [350, 104, 12], [452, 206, -38], [532, 122, 22]];
  const food = `
  <path fill="#ffb98f" d="M0 0h720v460H0z"/>${Array.from({ length: 5 }, (_, r) => Array.from({ length: 13 }, (_, i) => `<rect x="${i * 60 - (r % 2) * 30 + 2}" y="${r * 60 + 2}" width="56" height="56" rx="4" fill="#ffc6a3"/>`).join('')).join('')}
  <path fill="${ink}" d="M90 20h540v282H90z"/><path fill="#7a2f3f" d="M106 36h508v266H106z"/><path fill="#93394a" d="M106 36h508v60H106z"/>
  <rect x="106" y="60" width="508" height="13" rx="3" fill="#e8d8de"/><rect x="106" y="69" width="508" height="4" fill="#a98f9c"/>
  ${T.map(([n, w], i) => mv(...messy[i], 172 + i * 94, 68, .08 * i, ticket(n, w) + (i < 3 ? tick(.8 + i * .22) : ''))).join('')}
  <path fill="#fff2e0" d="M0 300h720v26H0z"/><path fill="#f24e30" d="M0 326h720v134H0z"/><path fill="#cf3b20" d="M0 326h720v10H0z"/>
  <path fill="${ink}" d="M0 372h720v62H0z"/>${Array.from({ length: 15 }, (_, i) => `<path fill="${i % 2 ? '#ffc62e' : '#fff2e0'}" d="m${i * 48} 428 24-50 24 50z"/><path fill="#f24e30" d="m${i * 48 + 13} 428 11-23 11 23z"/>`).join('')}
  ${mv(-130, 296, 0, 134, 296, .7, tray(41, `<g transform="translate(-44 -4)">${burger}</g><g transform="translate(48 -4) scale(.95)">${fries}</g>`))}
  ${mv(-130, 296, 0, 362, 296, .45, tray(42, `<g transform="translate(-48 -4)">${fries}</g><g transform="translate(6 -4)">${cup}</g><g transform="translate(58 -4) scale(.8)">${cup}</g>`))}
  ${mv(-130, 296, 0, 590, 296, .2, tray(43, `<g transform="translate(-38 -4)">${burger}</g><g transform="translate(52 -4)">${cup}</g>`))}
  <g class="out"><g transform="translate(214 300) rotate(-9)">${burger}</g><g transform="translate(560 298) rotate(84)">${cup}</g><g transform="translate(410 300)">${fries}</g><path stroke="#f3b93a" stroke-width="9" stroke-linecap="round" d="m318 294 34 4M466 296l30-7M486 306l26 6"/></g>`;

  /* School */
  const kid = (skin, hair, top, bag, style, h) => `
    <ellipse cx="4" cy="2" rx="34" ry="7" fill="${ink}" opacity=".18"/>
    <path fill="${ink}" d="M-14-${h - 60}h12V-4h-14zM4-${h - 60}h12V-4H4z"/><path fill="#fff" d="M-19-7h20v8h-20zM3-7h19q4 0 4 8H3z"/>
    <rect x="-37" y="-${h - 6}" width="28" height="52" rx="12" fill="${bag}"/><rect x="-37" y="-${h - 32}" width="16" height="20" rx="6" fill="${ink}" opacity=".22"/>
    <path fill="${top}" d="M-19-${h - 8}q0-14 19-14t19 14v52h-38z"/><path fill="${ink}" opacity=".14" d="M-19-${h - 8}q0-14 10-14v66h-10z"/>
    <path stroke="${skin}" stroke-width="10" stroke-linecap="round" fill="none" d="M4-${h - 14}q2 22 16 26"/>
    <path fill="${skin}" d="M-7-${h + 10}H7v14H-7z"/><circle cy="-${h + 28}" r="24" fill="${skin}"/><circle cx="24" cy="-${h + 25}" r="4" fill="${skin}"/>
    <g fill="${hair}" transform="translate(0 -${h + 28})">${{
      afro: '<path d="M10-9C2-10-8-4-10 8c-4 6-12 8-17 2-13-6-12-19-6-25-2-14 13-23 24-20C2-43 22-37 23-24c6 6 0 15-13 15z"/>',
      puff: '<circle cx="-17" cy="-25" r="14"/><path d="M19-14C8-16-6-12-11 6c-6 6-13 2-14-6-1-15 11-27 25-27 10 0 17 5 19 13z"/>',
      cap: '<path d="M22-11C6-13-6-6-11 8c-12 4-15-6-14-12 2-14 12-22 25-22 12 0 20 6 22 15z"/>',
      tail: '<path d="M21-13C8-16-6-10-10 8c4 14 0 26-12 30-10-4-6-22-4-34-1-18 10-30 26-30 11 0 19 5 21 13z"/>'
    }[style]}</g><circle cx="13" cy="-${h + 28}" r="2.800" fill="${ink}"/><path fill="none" stroke="${ink}" stroke-width="2.500" stroke-linecap="round" d="M9-${h + 17}q5 4 9 0"/>`;
  const K = [
    ['#7a4a35', '#1b0b24', '#f24e30', '#2fa874', 'afro', 104, 366, 372, 9, 500],
    ['#e2a680', '#5b2f22', '#fff2e0', '#f24e30', 'tail', 92, 442, 424, -13, 412],
    ['#5c3427', '#1b0b24', '#ffd34f', '#6d3569', 'puff', 98, 262, 386, 14, 324],
    ['#c98a63', '#21101a', '#6d3569', '#ffd34f', 'cap', 112, 330, 428, -8, 236],
    ['#8a553c', '#1b0b24', '#5fcf9b', '#f24e30', 'puff', 88, 412, 380, 17, 148],
    ['#6b3d2c', '#1b0b24', '#f24e30', '#fff2e0', 'afro', 96, 232, 430, -15, 60]];
  const school = `
  <path fill="#ffd98a" d="M0 0h720v460H0z"/><circle cx="118" cy="82" r="38" fill="#fff2e0"/>
  <path fill="#2fa874" d="M0 250c60-40 110-22 150-46 50-30 110-22 150 8 60 42 160 20 270 40v110H0z"/><path fill="#147a50" d="M0 300c70-26 130 2 200-14s130-20 520 10v60H0z"/>
  <g transform="translate(196 330)"><path fill="#7b3b2c" d="M-30 16c10-22 8-60 2-92l-34-40 6-4 36 30-6-44h8l10 42 8-52h8l0 50 26-40 7 4-22 46 40-22 4 6-42 34c-6 30-6 62 8 82z"/><path fill="#5d2a20" d="M12 16c-8-30-6-70 2-96l6-3c-6 34-6 70 12 99z"/><g fill="#147a50"><ellipse cx="-60" cy="-122" rx="24" ry="12"/><ellipse cx="-24" cy="-140" rx="24" ry="13"/><ellipse cx="14" cy="-150" rx="28" ry="14"/><ellipse cx="50" cy="-132" rx="24" ry="12"/><ellipse cx="66" cy="-100" rx="20" ry="10"/></g></g>
  <path fill="#ffe1d2" d="M0 346h720v114H0z"/><path fill="#f6c6ae" d="M0 346h720v8H0z"/>
  <path fill="${ink}" opacity=".14" d="M548 390h172v22H532z"/>
  <path fill="#f24e30" d="M548 96h172v294H548z"/><path fill="#cf3b20" d="M548 96h14v294h-14z"/><path fill="${ink}" d="M536 78h184v22H536z"/>
  <text x="640" y="135" font-size="25" fill="#fff2e0" text-anchor="middle">Escola</text>
  <path fill="${ink}" d="M584 194h114v112H584z"/><path fill="#ffc6a3" d="M592 202h98v104h-98z"/>
  <path fill="#6d3569" d="M610 306q0-40 32-40t32 40z"/><circle cx="642" cy="244" r="21" fill="#7a4a35"/><path fill="#1b0b24" d="M621 246c-4-36 46-36 42 0-6-13-14-15-21-15s-15 2-21 15z"/><circle cx="635" cy="246" r="2.500" fill="${ink}"/><circle cx="649" cy="246" r="2.500" fill="${ink}"/><path fill="none" stroke="${ink}" stroke-width="2.500" stroke-linecap="round" d="M636 254q6 5 12 0"/>
  <path fill="#fff2e0" d="M574 304h146v16H574z"/>${[0, 1, 2, 3].map(i => `<path fill="${i % 2 ? '#fff2e0' : '#5fcf9b'}" d="M${572 + i * 37} 160h37v30q-18.500 14-37 0z"/>`).join('')}
  <g class="in" style="--d:.9s"><rect x="438" y="60" width="120" height="80" rx="8" fill="${ink}"/><text x="498" y="87" font-size="17" fill="#fff2e0" text-anchor="middle">Agora</text><text x="498" y="126" font-size="38" fill="#ffc62e" text-anchor="middle">15</text></g>
  ${[500, 412, 324, 236, 148, 60].map((x, i) => `<ellipse class="in" style="--d:${.3 + i * .08}s" cx="${x + 2}" cy="413" rx="39" ry="11" fill="none" stroke="#f24e30" stroke-width="4"/>`).join('')}
  ${K.map((k, i) => ({ k, i })).sort((a, b) => a.k[7] - b.k[7]).map(({ k, i }) => mv(k[6], k[7], k[8], k[9], 412, i * .1, kid(...k) + `<g class="in" style="--d:${.9 + i * .08}s" transform="translate(0 -${k[5] + 92})"><rect x="-21" y="-14" width="42" height="29" rx="9" fill="#fff"/><path fill="#fff" d="m-6 14 6 8 6-8z"/><text y="9" font-size="21" text-anchor="middle" fill="${ink}">${15 + i}</text></g>`)).join('')}`;

  const art = { hotel, food, school };
  for (const a of document.querySelectorAll('[data-scene]')) a.querySelector('svg').innerHTML = art[a.dataset.scene];

  /* The band between sections: a zigzag, as in Angola's samakaka cloth, that turns into the waves of Rio's promenade. */
  for (const b of document.querySelectorAll('.band')) {
    const paint = () => {
      const w = b.clientWidth, h = b.clientHeight, L = h * 1.9, tri = p => 1 - 4 * Math.abs(p - Math.floor(p) - .5);
      const line = (amp, y) => {
        let d = '';
        for (let x = -L; x <= w + L; x += L / 40) {
          const m = Math.max(0, Math.min(1, (x / w - .36) / .28)), p = x / L, s = Math.sin((p - .25) * 2 * Math.PI);
          d += `${d ? 'L' : 'M'}${(x + m * L * .035 * Math.sin(p * 4 * Math.PI)).toFixed(1)} ${(y - amp * (tri(p) * (1 - m) + s * m)).toFixed(1)}`;
        }
        return d + `V${h}H${-L}z`;
      };
      const dots = Array.from({ length: Math.ceil(w / L) }, (_, i) => (i + .5) * L).filter(x => x < w * .4).map(x => `<circle cx="${x + L / 2}" cy="${h * .2}" r="${h * .085}" fill="#ffc62e"/>`).join('');
      b.setAttribute('viewBox', `0 0 ${w} ${h}`);
      b.innerHTML = `<path fill="${ink}" d="M0 0h${w}v${h}H0z"/><path fill="#fff2e0" d="${line(h * .38, h * .52)}"/><path fill="#f24e30" d="${line(h * .3, h * .82)}"/>${dots}`;
    };
    new ResizeObserver(paint).observe(b);
  }
}
