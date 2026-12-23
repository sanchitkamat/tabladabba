// A "bol" is a spoken syllable. Each one maps to a stroke on the right drum (d), the left drum (b), or both.
export const BOLS = {
  na: { n: 'Na', deva: 'ना', d: 'na', say: '<b>“nah”</b>', how: 'Index finger snaps on the rim of the small dabba.' },
  ta: { n: 'Ta', deva: 'ता', d: 'na', say: '<b>“tah”</b>', how: 'Same stroke as Na.' },
  tin: { n: 'Tin', deva: 'तिं', d: 'tin', say: '<b>“tin”</b>', how: 'Index finger, softer, just inside the rim.' },
  tun: { n: 'Tun', deva: 'तू', d: 'tun', say: '<b>“toon”</b>', how: 'Index finger on the black circle, then straight off.' },
  te: { n: 'Te', deva: 'ते', d: 'te', say: '<b>“tay”</b>', how: 'Fingers land flat on the black circle and stay.' },
  ghe: { n: 'Ghe', deva: 'घे', b: 'ghe', say: '<b>“ghay”</b>, with a puff of air after the g', how: 'Arched fingertips bounce off, past the black circle.' },
  ka: { n: 'Ka', deva: 'क', b: 'ka', say: '<b>“kuh”</b>', how: 'Flat hand slaps the big dabba and stays.' },
  dha: { n: 'Dha', deva: 'धा', d: 'na', b: 'ghe', say: '<b>“dhah”</b>', how: 'Na and Ghe at the same moment.' },
  dhin: { n: 'Dhin', deva: 'धिं', d: 'tin', b: 'ghe', say: '<b>“dhin”</b>', how: 'Tin and Ghe at the same moment.' },
  clap: { n: 'Clap', deva: 'ताली', d: 'clap', say: '', how: '' },
};
const ALIAS = { ge: 'ghe', gi: 'ghe', ga: 'ghe', ghi: 'ghe', ki: 'ka', ke: 'ka', kat: 'ka', ti: 'te', tit: 'te', re: 'te', ra: 'te', ri: 'te', tu: 'tun', thun: 'tun', dhi: 'dhin', dhee: 'dhin', dhun: 'dhin', da: 'dha', din: 'dhin', x: 'clap' };
export const canon = s => BOLS[s] ? s : ALIAS[s] || null;
export const label = s => BOLS[s] ? BOLS[s].n : s === 'x' ? 'Clap' : s[0].toUpperCase() + s.slice(1);
export const strokes = s => { const b = BOLS[canon(s)]; return b ? [b.d, b.b].filter(Boolean) : []; };

// "dha tete - na" -> beats, each a list of syllables (null = rest). One word is one beat.
const SYL = [...Object.keys(BOLS), ...Object.keys(ALIAS)].filter(s => s !== 'clap').sort((a, b) => b.length - a.length);
export function parse(text) {
  const beats = [], bad = [];
  for (const w of text.toLowerCase().replace(/[|,।]/g, ' ').split(/\s+/).filter(Boolean)) {
    const out = []; let i = 0, ok = true;
    while (i < w.length) {
      if ('-.s_'.includes(w[i])) { out.push(null); i++; continue; }
      const m = SYL.find(s => w.startsWith(s, i)); if (!m) { ok = false; break; } out.push(m); i += m.length;
    }
    if (ok && out.length <= 4) beats.push(out); else bad.push(w);
  }
  return { beats, bad };
}

// marks: X = sam, numbers = claps, 0 = khaali (wave)
export const TAALS = {
  dadra: { name: 'Dadra', deva: 'दादरा', bols: 'dha dhin na dha tin na', vib: [3, 3], marks: ['X', '0'], note: 'Six beats that swing like a waltz. Bhajans, ghazals, lullabies.' },
  keherwa: { name: 'Keherwa', deva: 'कहरवा', bols: 'dha ge na ti na ka dhin na', vib: [4, 4], marks: ['X', '0'], note: 'Eight beats. Most Hindi film songs you can hum sit on this.' },
  rupak: { name: 'Rupak', deva: 'रूपक', bols: 'tin tin na dhin na dhin na', vib: [3, 2, 2], marks: ['0', '1', '2'], note: 'Seven beats, and it opens with a wave instead of a clap.' },
  jhaptal: { name: 'Jhaptal', deva: 'झपताल', bols: 'dhin na dhin dhin na tin na dhin dhin na', vib: [2, 3, 2, 3], marks: ['X', '2', '0', '3'], note: 'Ten beats that limp on purpose: two, three, two, three.' },
  ektaal: { name: 'Ektaal', deva: 'एकताल', bols: 'dhin dhin dhage terekite tun na kat ta dhage terekite dhin na', vib: [2, 2, 2, 2, 2, 2], marks: ['X', '0', '2', '0', '3', '4'], note: 'Twelve beats with quick fills on four and ten. Slow khayal singing leans on it.' },
  teental: { name: 'Teental', deva: 'तीनताल', bols: 'dha dhin dhin dha dha dhin dhin dha dha tin tin ta ta dhin dhin dha', vib: [4, 4, 4, 4], marks: ['X', '2', '0', '3'], note: 'Sixteen beats. The one every tabla player lives in.' },
};
