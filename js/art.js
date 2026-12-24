// Illustrazioni e icone disegnate a mano in SVG. Contenuto fisso, mai dati dell'utente.
const horn = 'M62 66C46 38 10 46 13 78c2 24 32 27 34 8 1-12-14-14-16-4';

export const ART = {
  sheep: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <g fill="#f6e9df"><circle cx="80" cy="42" r="26"/><circle cx="52" cy="54" r="22"/><circle cx="108" cy="54" r="22"/><circle cx="42" cy="86" r="24"/><circle cx="118" cy="86" r="24"/><circle cx="50" cy="118" r="24"/><circle cx="110" cy="118" r="24"/><circle cx="80" cy="128" r="26"/><circle cx="80" cy="84" r="42"/></g>
    <path d="M50 74c0-20 60-20 60 0 0 30-10 56-30 56S50 104 50 74z" fill="#1a1214"/>
    <g fill="none" stroke-linecap="round"><g stroke="#1a1214" stroke-width="17"><path d="${horn}"/><path d="${horn}" transform="matrix(-1 0 0 1 160 0)"/></g>
    <g stroke="#c9a88f" stroke-width="10"><path d="${horn}"/><path d="${horn}" transform="matrix(-1 0 0 1 160 0)"/></g></g>
    <g fill="#f6e9df"><circle cx="68" cy="86" r="6.5"/><circle cx="92" cy="86" r="6.5"/></g>
    <g fill="#1a1214"><circle cx="69.500" cy="87" r="3"/><circle cx="90.500" cy="87" r="3"/></g>
    <path d="M73 110q7 7 14 0" fill="none" stroke="#f6e9df" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  rank: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <path d="M10 104h46v56H10z" fill="#8d0f1f"/><path d="M104 118h46v42h-46z" fill="#5e0a15"/><path d="M54 80h52v80H54z" fill="#e3182d"/>
    <path d="M76 100l10-6v36" fill="none" stroke="#f6e9df" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="80" cy="55" r="22" fill="var(--head)"/><circle cx="33" cy="84" r="18" fill="var(--head)"/><circle cx="127" cy="98" r="18" fill="var(--head)"/>
    <path d="M58 34l4-24 11 12 7-16 7 16 11-12 4 24z" fill="#e3182d"/>
    <g fill="var(--face)"><circle cx="73" cy="53" r="3.500"/><circle cx="87" cy="53" r="3.500"/><circle cx="27" cy="82" r="3"/><circle cx="39" cy="82" r="3"/><circle cx="121" cy="96" r="3"/><circle cx="133" cy="96" r="3"/></g>
    <g fill="none" stroke="var(--face)" stroke-width="3.500" stroke-linecap="round"><path d="M72 62q8 8 16 0"/><path d="M28 91h10"/><path d="M121 106q6-5 12 0"/></g>
  </svg>`,
  songs: `<svg viewBox="0 0 160 160" aria-hidden="true">
    <g stroke="#e3182d" stroke-width="9" stroke-linecap="round"><path d="M14 70v28M32 50v66M50 66v32M116 92v36M134 74v66M152 96v24"/></g>
    <g transform="rotate(32 80 80)"><path d="M66 70h28l-6 78q-8 8-16 0z" fill="#f6e9df"/><path d="M69 100h22" stroke="#e3182d" stroke-width="6"/><circle cx="80" cy="38" r="31" fill="#c9a88f"/><path d="M54 21l52 34M50 40l38 28M72 8l38 26M106 21L54 55M110 40L72 68M88 8L50 34" stroke="#3a2024" stroke-width="3.500"/><path d="M50 60h60v13H50z" fill="#e3182d"/></g>
  </svg>`,
};

const icon = body => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
export const ICON = {
  back: icon('<path d="M15 5l-7 7 7 7"/>'),
  close: icon('<path d="M6 6l12 12M18 6L6 18"/>'),
  check: icon('<path d="M5 13l4.500 4.500L19 7"/>'),
  logo: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 60C22 60 4 28 4 17 4 7 18 4 32 4s28 3 28 13c0 11-18 43-28 43z" fill="#e3182d"/><path d="M19 38V17l13 14 13-14v21" fill="none" stroke="#f6e9df" stroke-width="6.500" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
};
