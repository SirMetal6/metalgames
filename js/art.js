// Illustrazioni e icone disegnate a mano in SVG. Contenuto fisso, mai dati dell'utente.
const horn = 'M62 66C46 38 10 46 13 78c2 24 32 27 34 8 1-12-14-14-16-4';

export const ART = {
  sheep: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <g fill="#f6e9df"><circle cx="80" cy="42" r="26"/><circle cx="52" cy="54" r="22"/><circle cx="108" cy="54" r="22"/><circle cx="42" cy="86" r="24"/><circle cx="118" cy="86" r="24"/><circle cx="50" cy="118" r="24"/><circle cx="110" cy="118" r="24"/><circle cx="80" cy="128" r="26"/><circle cx="80" cy="84" r="42"/></g>
    <g class="a-nod"><path d="M50 74c0-20 60-20 60 0 0 30-10 56-30 56S50 104 50 74z" fill="#1a1214"/>
    <g fill="none" stroke-linecap="round"><g stroke="#1a1214" stroke-width="17"><path d="${horn}"/><path d="${horn}" transform="matrix(-1 0 0 1 160 0)"/></g>
    <g stroke="#c9a88f" stroke-width="10"><path d="${horn}"/><path d="${horn}" transform="matrix(-1 0 0 1 160 0)"/></g></g>
    <g class="a-blink"><g fill="#f6e9df"><circle cx="68" cy="86" r="6.5"/><circle cx="92" cy="86" r="6.5"/></g>
    <g fill="#1a1214"><circle cx="69.500" cy="87" r="3"/><circle cx="90.500" cy="87" r="3"/></g></g>
    <path d="M73 110q7 7 14 0" fill="none" stroke="#f6e9df" stroke-width="4" stroke-linecap="round"/></g>
  </svg>`,
  rank: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <path d="M10 104h46v56H10z" fill="#8d0f1f"/><path d="M104 118h46v42h-46z" fill="#5e0a15"/><path d="M54 80h52v80H54z" fill="#e3182d"/>
    <path d="M76 100l10-6v36" fill="none" stroke="#f6e9df" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="80" cy="55" r="22" fill="var(--head)"/><circle cx="33" cy="84" r="18" fill="var(--head)"/><circle cx="127" cy="98" r="18" fill="var(--head)"/>
    <path class="a-hop" d="M58 34l4-24 11 12 7-16 7 16 11-12 4 24z" fill="#e3182d"/>
    <g fill="var(--face)"><circle cx="73" cy="53" r="3.500"/><circle cx="87" cy="53" r="3.500"/><circle cx="27" cy="82" r="3"/><circle cx="39" cy="82" r="3"/><circle cx="121" cy="96" r="3"/><circle cx="133" cy="96" r="3"/></g>
    <g fill="none" stroke="var(--face)" stroke-width="3.500" stroke-linecap="round"><path d="M72 62q8 8 16 0"/><path d="M28 91h10"/><path d="M121 106q6-5 12 0"/></g>
  </svg>`,
  impostor: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <path d="M20 160c0-34 26-46 60-46s60 12 60 46z" fill="#e3182d"/><path d="M66 114h28l-14 26z" fill="#f6e9df"/>
    <g class="a-tilt"><path d="M46 62h68v26c0 24-16 40-34 40S46 112 46 88z" fill="#f6e9df"/>
    <path d="M40 72q40-10 80 0l-4 18q-6 8-18 7-12-2-18-11-6 9-18 11-12 1-18-7z" fill="#1a1214"/>
    <g class="a-look" fill="#f6e9df"><circle cx="62" cy="83" r="5"/><circle cx="98" cy="83" r="5"/></g>
    <path d="M70 112q12 5 20-4" fill="none" stroke="#1a1214" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 58l6-36q24 12 48 0l6 36z" fill="#e3182d"/><path d="M49 46h62l2 13H47z" fill="#1a1214"/><path d="M22 58q58 16 116 0 4 10-10 14-48 10-96 0-14-4-10-14z" fill="#e3182d"/></g>
  </svg>`,
  bomb: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <path d="M100 48q4-24 26-20" fill="none" stroke="#c9a88f" stroke-width="7" stroke-linecap="round"/>
    <path class="a-spark" d="M130 6l5 13 14-3-9 11 9 11-14-2-5 13-5-13-14 2 9-11-9-11 14 3z" fill="#ffb03a"/>
    <path d="M82 44l30 14-9 18-30-14z" fill="#c9a88f"/><circle cx="74" cy="100" r="52" fill="var(--bomb, #0c0809)"/>
    <path d="M38 92q6-26 30-30" fill="none" stroke="#f6e9df" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    <g fill="#f6e9df"><circle cx="58" cy="102" r="7"/><circle cx="92" cy="102" r="7"/></g><path d="M48 89l16 6M102 89l-16 6M62 126q13-10 26 0" fill="none" stroke="#f6e9df" stroke-width="5" stroke-linecap="round"/>
  </svg>`,
  taboo: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <path d="M34 22h92q22 0 22 22v50q0 22-22 22H84l-34 30v-30H34q-22 0-22-22V44q0-22 22-22z" fill="#f6e9df"/>
    <g stroke="#1a1214" stroke-width="9" stroke-linecap="round"><path d="M38 48h54M108 48h14M38 92h26M80 92h42"/></g>
    <path class="a-strike" d="M30 70h100" stroke="#e3182d" stroke-width="17" stroke-linecap="round"/>
  </svg>`,
  never: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <ellipse class="a-hop" cx="80" cy="20" rx="32" ry="9" fill="none" stroke="#ffb03a" stroke-width="7"/>
    <path d="M40 66Q22 52 26 26q22 6 34 26zM120 66q18-14 14-40-22 6-34 26z" fill="#e3182d"/>
    <circle cx="80" cy="96" r="50" fill="#f6e9df"/>
    <g class="a-look" fill="#1a1214"><circle cx="62" cy="90" r="6"/><circle cx="98" cy="90" r="6"/></g>
    <path d="M50 76l18 5M110 76l-18 5" stroke="#1a1214" stroke-width="5" stroke-linecap="round"/><path d="M54 110q26 28 52 0z" fill="#1a1214"/><path d="M64 111l5 9 5-9zM86 111l5 9 5-9z" fill="#f6e9df"/>
  </svg>`,
  prefer: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <path d="M73 18h14v142H73z" fill="#c9a88f"/>
    <path class="a-tilt" d="M50 26h88v38H50L30 45z" fill="#e3182d"/><path class="a-tilt late" d="M110 78H22v38h88l20-19z" fill="var(--sign, #1a1214)"/>
    <path d="M62 45h50M42 97h50" stroke="#f6e9df" stroke-width="7" stroke-linecap="round"/>
  </svg>`,  songs: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <g stroke="#e3182d" stroke-width="9" stroke-linecap="round"><path class="a-bar" d="M14 70v28"/><path class="a-bar" d="M32 50v66"/><path class="a-bar" d="M50 66v32"/><path class="a-bar" d="M116 92v36"/><path class="a-bar" d="M134 74v66"/><path class="a-bar" d="M152 96v24"/></g>
    <g class="a-swing"><g transform="rotate(32 80 80)"><path d="M66 70h28l-6 78q-8 8-16 0z" fill="#f6e9df"/><path d="M69 100h22" stroke="#e3182d" stroke-width="6"/><circle cx="80" cy="38" r="31" fill="#c9a88f"/><path d="M54 21l52 34M50 40l38 28M72 8l38 26M106 21L54 55M110 40L72 68M88 8L50 34" stroke="#3a2024" stroke-width="3.500"/><path d="M50 60h60v13H50z" fill="#e3182d"/></g></g>
  </svg>`,
};

const icon = body => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
export const ICON = {
  back: icon('<path d="M15 5l-7 7 7 7"/>'),
  close: icon('<path d="M6 6l12 12M18 6L6 18"/>'),
  check: icon('<path d="M5 13l4.500 4.500L19 7"/>'),
  logo: `<svg viewBox="44 30 424 466" aria-hidden="true"><defs><linearGradient id="logo-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3b4b"/><stop offset=".5" stop-color="#d9152a"/><stop offset="1" stop-color="#7d0a18"/></linearGradient></defs><path fill="url(#logo-red)" d="M256 490C184 490 58 312 58 200 58 112 146 92 256 92s198 20 198 108c0 112-126 290-198 290z"/><path fill="none" stroke="#ff8a94" stroke-opacity=".55" stroke-width="7" d="M256 462C200 462 86 304 86 204c0-66 72-84 170-84s170 18 170 84c0 100-114 258-170 258z"/><g><path fill="#fff6ee" d="M256 372l-54-104v96l-32 40-34-48V206C130 138 98 82 52 38c78 18 134 62 158 122l46 92 46-92C326 100 382 56 460 38c-46 44-78 100-84 168v150l-34 48-32-40v-96z"/><path fill="#d3b19b" d="M256 372l-54-104v96l-32 40V220C160 140 118 78 52 38c78 18 134 62 158 122l46 92zM460 38c-46 44-78 100-84 168v150l-34 48V220C352 140 394 78 460 38z"/></g></svg>`,
};
