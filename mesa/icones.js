// Escudos heráldicos com emblemas, usados nos botões do salão e no Designer.
export const ICONES = {
  escudo: '<path d="M14 18 H26 M20 13 V30" stroke-width="1.6"/>',
  pena: '<path d="M27 12 C21 15 16 22 14 31 L13 35 L16 32 C19 27 24 20 28 13 Z" stroke-linejoin="round"/><path d="M13 35 L11 38"/>',
  livro: '<path d="M11 15 Q16 13 20 16 Q24 13 29 15 V31 Q24 29 20 32 Q16 29 11 31 Z M20 16 V32" stroke-linejoin="round"/>',
  moeda: '<circle cx="20" cy="23" r="8"/><circle cx="20" cy="23" r="5" stroke-width="1"/><path d="M20 20 V26"/>',
  chave: '<circle cx="15" cy="18" r="4.5"/><path d="M18 21 L28 31 M24 27 L27 24 M26 29 L28.5 26.5" stroke-linecap="round"/>',
  pincel: '<path d="M27 12 L18 24" stroke-width="2.4" stroke-linecap="round"/><path d="M18 24 Q13 25 13 31 Q18 32 20 27 Z" stroke-linejoin="round"/>',
  espada: '<path d="M20 11 V30 M15 26 H25 M20 30 V34" stroke-linecap="round"/><path d="M18 13 L20 10 L22 13"/>',
  coroa: '<path d="M12 29 L13 17 L17 22 L20 15 L23 22 L27 17 L28 29 Z" stroke-linejoin="round"/>',
  mapa: '<path d="M11 15 L17 13 L23 15 L29 13 V31 L23 33 L17 31 L11 33 Z M17 13 V31 M23 15 V33" stroke-linejoin="round"/>',
  pergaminho: '<path d="M13 14 H26 Q29 14 29 17 V30 Q29 33 26 33 H14 Q11 33 11 30 V17" stroke-linejoin="round"/><path d="M15 20 H25 M15 24 H25 M15 28 H22"/>',
  torre: '<path d="M14 33 V17 H26 V33 Z M14 17 V13 H17 V15 H19 V13 H21 V15 H23 V13 H26 V17 M18 33 V27 H22 V33" stroke-linejoin="round"/>',
  calice: '<path d="M14 13 H26 Q26 23 20 24 Q14 23 14 13 Z M20 24 V31 M15 32 H25" stroke-linejoin="round"/>',
  estrela: '<path d="M20 12 L22.5 21 L31 23 L22.5 25 L20 34 L17.5 25 L9 23 L17.5 21 Z" stroke-linejoin="round"/>',
  olho: '<path d="M10 23 Q20 13 30 23 Q20 33 10 23 Z"/><circle cx="20" cy="23" r="3.5"/>',
  lua: '<path d="M24 13 A10 10 0 1 0 24 33 A8 8 0 1 1 24 13 Z" stroke-linejoin="round"/>',
  corvo: '<path d="M12 20 Q20 12 28 20 Q24 22 22 27 L20 33 L18 27 Q16 22 12 20 Z" stroke-linejoin="round"/>',
};

export const CORES = ['#7A1F1F', '#23415E', '#2F5134', '#5E4317', '#4B2D5E', '#3A3A3A', '#8A5A00', '#1F4E4E'];

export function escudo(icone = 'escudo', cor = '#7A1F1F', largura = 104) {
  const emblema = ICONES[icone] || ICONES.escudo;
  const altura = Math.round(largura * 47 / 40);
  return `<svg width="${largura}" height="${altura}" viewBox="0 0 40 47" aria-hidden="true">` +
    `<path d="M3 7 Q20 1 37 7 V22 Q37 37 20 45 Q3 37 3 22 Z" fill="${/^#[0-9a-f]{6}$/i.test(cor) ? cor : '#7A1F1F'}" stroke="#D99000" stroke-width="1.6"/>` +
    `<g fill="none" stroke="#F5B82E" stroke-width="1.4">${emblema}</g></svg>`;
}
