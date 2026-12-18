/* Line icons for projects, pillars and toolkit (24×24, drawn with currentColor),
   and the blueprint pictures for empty case-study slots. Original drawings, no logos. */
window.ICONS = {
  /* pillars */
  fintech: '<rect x="2.5" y="6" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/><circle cx="17" cy="15" r="1.4"/>',
  ai: '<rect x="6" y="6" width="12" height="12" rx="2.5"/><path d="M9.5 10.5h.01M14.5 10.5h.01M9.5 14c1.5 1 3.5 1 5 0M12 2.5V6M12 18v3.5M2.5 12H6M18 12h3.5"/>',
  analytics: '<path d="M3 20.5h18M6 17v-5M10.5 17V8M15 17v-7M19.5 17V5"/>',

  /* projects */
  law: '<path d="M12 3v18M5 7h14M7.5 7l-3 7a3 3 0 0 0 6 0l-3-7M16.5 7l-3 7a3 3 0 0 0 6 0l-3-7M8 21h8"/>',
  payslip: '<path d="M6 2.5h9l3 3v16l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8 20 3M16.5 6.5l2.5 2.5M14 9l2 2"/>',
  agent: '<path d="M4 5.5h16v10H11l-4.5 3.5v-3.5H4z"/><path d="M12 8.3l2.7 1v2c0 1.5-1.2 2.6-2.7 3-1.5-.4-2.7-1.5-2.7-3v-2z"/>',
  thermo: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a3.8 3.8 0 1 1-4 0z"/><path d="M12 9v7.2"/><path d="M17.5 6h3M17.5 9.5h2M17.5 13h3"/>',
  campus: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.5 1.6 3.5 2.4 5.5 2.4s4-.8 5.5-2.4V11M21.5 9v6"/>',
  bag: '<path d="M5 8h14l-1 12.5H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M9 16.5l2-2 1.5 1.5L15.5 13"/>',
  cart: '<path d="M2.5 4h3l2.3 11h10.4l2.3-8H7"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/><path d="M11 10.5h5"/>',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>',
  inbox: '<path d="M3 13.5 5.5 5h13l2.5 8.5V19H3z"/><path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"/><path d="M12 7.5v3.5"/>',

  /* toolkit */
  ear: '<circle cx="9" cy="9" r="5.5"/><path d="m13 13 7.5 7.5M7 9a2 2 0 0 1 4 0"/>',
  schema: '<rect x="3" y="3.5" width="7" height="5" rx="1"/><rect x="14" y="3.5" width="7" height="5" rx="1"/><rect x="8.5" y="15.5" width="7" height="5" rx="1"/><path d="M6.5 8.5v3.5h11V8.5M12 12v3.5"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/>',
  handshake: '<path d="M2.5 9.5 6 6l3.5 1.5L12 6.5l3 .5 3-1 3.5 3.5"/><path d="M2.5 9.5 7 15l2 1.8a1.5 1.5 0 0 0 2-.1l1-.9 1.3 1a1.5 1.5 0 0 0 2-.2L21.5 9.5"/><path d="M12 6.5 9 10a1.6 1.6 0 0 0 2.4 2.1L14 9.5l3.5 3.5"/>'
};

window.icon = function (name, cls) {
  var p = window.ICONS[name] || window.ICONS.star;
  return '<svg class="' + (cls || 'ico') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
};

/* Blueprint skeletons for empty slots, one per pillar (viewBox 320×170). */
window.BLUEPRINTS = {
  analytics:
    '<rect x="10" y="10" width="300" height="150" rx="8" class="bp-frame"/>' +
    '<rect x="24" y="24" width="80" height="34" rx="4" class="bp-box"/><rect x="120" y="24" width="80" height="34" rx="4" class="bp-box"/><rect x="216" y="24" width="80" height="34" rx="4" class="bp-box"/>' +
    '<path d="M32 36h30M32 47h48M128 36h30M128 47h40M224 36h30M224 47h52" class="bp-line"/>' +
    '<rect x="24" y="70" width="176" height="78" rx="4" class="bp-box"/>' +
    '<path d="M36 132 66 112 92 120 122 96 150 104 186 82" class="bp-trace"/>' +
    '<path d="M36 140h152" class="bp-line"/>' +
    '<rect x="216" y="70" width="80" height="78" rx="4" class="bp-box"/>' +
    '<path d="M230 140v-26M248 140v-46M266 140v-34M284 140v-56" class="bp-bar"/>',
  fintech:
    '<rect x="10" y="10" width="300" height="150" rx="8" class="bp-frame"/>' +
    '<rect x="24" y="66" width="64" height="38" rx="6" class="bp-box"/><rect x="128" y="66" width="64" height="38" rx="6" class="bp-box"/><rect x="232" y="66" width="64" height="38" rx="6" class="bp-box"/>' +
    '<path d="M88 85h40M192 85h40" class="bp-trace"/><path d="m122 81 6 4-6 4M226 81 232 85l-6 4" class="bp-trace"/>' +
    '<path d="M36 80h40M36 90h26M140 80h40M140 90h30M244 80h40M244 90h22" class="bp-line"/>' +
    '<path d="M160 104v24M160 128h-60M160 128h60" class="bp-line"/><rect x="72" y="128" width="56" height="20" rx="4" class="bp-box"/><rect x="192" y="128" width="56" height="20" rx="4" class="bp-box"/>' +
    '<rect x="128" y="24" width="64" height="22" rx="11" class="bp-box"/><path d="M160 46v20" class="bp-line"/>',
  ai:
    '<rect x="10" y="10" width="300" height="150" rx="8" class="bp-frame"/>' +
    '<circle cx="48" cy="85" r="16" class="bp-box"/><circle cx="160" cy="85" r="20" class="bp-box"/><circle cx="272" cy="55" r="14" class="bp-box"/><circle cx="272" cy="118" r="14" class="bp-box"/>' +
    '<path d="M64 85h76M178 76l80-17M178 94l80 20" class="bp-trace"/>' +
    '<rect x="94" y="70" width="18" height="30" rx="3" class="bp-gate"/><path d="m98 85 3 3 6-7" class="bp-line"/>' +
    '<rect x="212" y="58" width="16" height="22" rx="3" class="bp-gate"/><rect x="212" y="92" width="16" height="22" rx="3" class="bp-gate"/>' +
    '<path d="M150 85h20M160 75v20" class="bp-line"/>'
};
