// Salão principal: botões (caminhos) definidos no Designer, filtrados pelo nível do usuário.
import { esc, texto, caminhosVisiveis, ACESSO } from '../nucleo.js';
import { escudo } from '../icones.js';

export function cartao(c, comoLink = true) {
  const externo = !ACESSO[c.destino];
  const href = externo ? (/^https:\/\//i.test(c.destino) ? c.destino : '#/salao') : `#/${c.destino}`;
  const corpo = `${escudo(c.icone, c.cor)}<h2>${esc(String(c.titulo).toUpperCase())}</h2><p>${esc(c.descricao || '')}</p>`;
  if (!comoLink) return `<div class="escudo-card">${corpo}</div>`;
  return `<a class="escudo-card" href="${esc(href)}" ${externo ? 'target="_blank" rel="noopener"' : ''}>${corpo}</a>`;
}

export function mostrar(alvo) {
  const caminhos = caminhosVisiveis();
  alvo.innerHTML = `
    <div style="text-align:center;display:flex;flex-direction:column;gap:8px;padding-top:12px">
      <h1 style="font-size:34px;color:#F5B82E">${esc(texto('salao_titulo', 'O SALÃO DA BK STORYWORKS'))}</h1>
      <p class="garamond" style="margin:0;font-style:italic;font-size:20px;color:#CDBB98">${esc(texto('salao_subtitulo', 'Escolha seu caminho, escriba.'))}</p>
    </div>
    ${caminhos.length ? `<div class="escudos">${caminhos.map((c) => cartao(c)).join('')}</div>`
      : '<div class="perg"><div class="vazio">Nenhum caminho liberado para o seu nível. Fale com a administração.</div></div>'}`;
}
