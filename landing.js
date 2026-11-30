// Landing page da BK Storyworks: pacotes (sem preços), efeitos de rolagem e pedido de orçamento.
import { SUPABASE_URL, SUPABASE_CHAVE_PUBLICA } from './mesa/config.js';

document.documentElement.classList.add('js');

// Pacotes oficiais (nomes da Tabela de Preços). Sem valores: tudo sob orçamento.
export const PACOTES = [
  { id: 'planos', nome: 'Planos de lore', itens: [
    { nome: 'Plano Essencial', tag: 'Para começar', det: ['até 2 páginas', 'até 2 dias', '1 revisão'], desc: 'Uma lore curta e certeira: origem, personalidade e motivação do seu personagem, pronta para a whitelist.' },
    { nome: 'Plano Elaborado', tag: 'História completa', det: ['até 6 páginas', 'até 3 dias', '2 revisões'], desc: 'A vida inteira do personagem: infância, acontecimentos marcantes, linha do tempo, motivações e ganchos para suas cenas.' },
    { nome: 'Plano Família', tag: 'Para linhagens', destaque: true, det: ['até 12 páginas', 'até 5 dias'], desc: 'Origem da linhagem, guia de construção de personagem, árvore genealógica, pilares de identidade, significado do brasão e ganchos para novos membros.' },
    { nome: 'Plano Família Premium', tag: 'Linhagem + 3 lores', det: ['até 12 páginas + 3 lores', 'até 7 dias'], desc: 'Tudo do Plano Família, mais a lore elaborada de três personagens principais da casa.' },
  ] },
  { id: 'avulsas', nome: 'Lores avulsas', itens: [
    { nome: 'Lore para whitelist', tag: 'Aprovação', det: ['1 página', 'até 2 dias'], desc: 'Objetiva e dentro das regras: origem, personalidade e motivação para passar na whitelist.' },
    { nome: 'Lore curta de personagem', tag: 'Personagem', det: ['1–2 páginas', 'até 2 dias'], desc: 'A história de origem do seu personagem, com personalidade e motivação principal bem definidas.' },
    { nome: 'Lore elaborada de personagem', tag: 'Personagem', det: ['4–6 páginas', 'até 3 dias'], desc: 'História completa: infância, acontecimentos marcantes, linha do tempo, motivações e ganchos para suas cenas.' },
    { nome: 'Lore de dupla ou personagens ligados', tag: 'Dupla', det: ['10–16 páginas', 'prazo a combinar'], desc: 'Histórias entrelaçadas de dois personagens, com passado em comum e cronologia integrada.' },
    { nome: 'Guia de construção de personagem', tag: 'Para grupos', det: ['3–6 páginas', 'prazo a combinar'], desc: 'A base para todo o grupo criar seus personagens: origem, valores e caminhos de entrada para novos membros.' },
    { nome: 'Lore de organização ou facção', tag: 'Facção', det: ['8–15 páginas', 'prazo a combinar'], desc: 'História, hierarquia, código de conduta e objetivos da sua organização, gangue ou ordem.' },
  ] },
  { id: 'servidor', nome: 'Servidor ou cidade', itens: [
    { nome: 'Servidor ou cidade · Pequeno', tag: 'Em início', det: ['prazo a combinar'], desc: 'Para servidores começando ou com poucos grupos: história geral, contexto da cidade e principais facções.' },
    { nome: 'Servidor ou cidade · Médio', tag: 'Em crescimento', destaque: true, det: ['prazo a combinar'], desc: 'História do servidor, regiões, facções principais e linha do tempo de eventos.' },
    { nome: 'Servidor ou cidade · Grande', tag: 'Mundo inteiro', det: ['prazo a combinar'], desc: 'Ambientação completa: história detalhada, regiões, todas as facções, personagens-chave e eventos.' },
  ] },
  { id: 'roteiros', nome: 'Roteiros audiovisuais', itens: [
    { nome: 'Roteiro de vídeo curto', tag: 'Redes sociais', det: ['Reels, Shorts e TikTok'], desc: 'Gancho nos primeiros segundos, ritmo de rede social e chamada para ação no fim.' },
    { nome: 'Roteiro de vídeo médio', tag: 'YouTube', destaque: true, det: ['8 a 15 minutos'], desc: 'Estrutura de retenção para vídeos de canal: abertura, blocos, viradas e encerramento que segura o público.' },
    { nome: 'Roteiro de vídeo longo', tag: 'Documentário e série', det: ['acima de 15 minutos'], desc: 'Narrativa de fôlego para documentários, séries, cinemáticas de servidor e episódios.' },
    { nome: 'Roteiro para empresas', tag: 'Institucional', det: ['institucional, publicitário e treinamento'], desc: 'A experiência da BK desde 2009: vídeos que explicam, vendem e emocionam com a voz da sua marca.' },
  ] },
];

export const ADICIONAIS = ['Brasão ilustrado com significados', 'Personagem adicional na família', 'Entrega expressa (24h, sujeita à agenda)', 'Revisão extra'];

const $ = (s, el = document) => el.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const doisDigitos = (n) => String(n).padStart(2, '0');
const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- pacotes ----------
let abaAtual = 'planos';
function desenharAbas() {
  $('#abas').innerHTML = PACOTES.map((c) => `<button role="tab" id="aba-${c.id}" aria-selected="${c.id === abaAtual}" aria-controls="cartas" data-aba="${c.id}">${esc(c.nome)}</button>`).join('');
  const cat = PACOTES.find((c) => c.id === abaAtual);
  $('#cartas').setAttribute('aria-labelledby', `aba-${cat.id}`);
  $('#contador').textContent = `${doisDigitos(cat.itens.length)} pacotes · ${cat.nome}`;
  $('#cartas').innerHTML = cat.itens.map((p, i) => `
    <article class="carta${p.destaque ? ' destaque' : ''}" style="animation-delay:${i * 70}ms">
      <span class="tag">${esc(p.tag)}</span>
      <h3>${esc(p.nome)}</h3>
      <div class="detalhes">${p.det.map((d) => `<span>✦ ${esc(d)}</span>`).join('')}</div>
      <p>${esc(p.desc)}</p>
      <button class="btn ouro pedir" data-servico="${esc(p.nome)}">Solicitar orçamento</button>
    </article>`).join('');
}
$('#abas').addEventListener('click', (e) => {
  const b = e.target.closest('[data-aba]');
  if (!b) return;
  abaAtual = b.dataset.aba;
  desenharAbas();
  $(`#aba-${abaAtual}`).focus();
});
$('#abas').addEventListener('keydown', (e) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const i = PACOTES.findIndex((c) => c.id === abaAtual);
  abaAtual = PACOTES[(i + (e.key === 'ArrowRight' ? 1 : -1) + PACOTES.length) % PACOTES.length].id;
  desenharAbas();
  $(`#aba-${abaAtual}`).focus();
});
$('#cartas').addEventListener('click', (e) => {
  const b = e.target.closest('[data-servico]');
  if (!b) return;
  $('#sel-servico').value = b.dataset.servico;
  $('#orcamento').scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' });
  setTimeout(() => $('[name="descricao"]').focus({ preventScroll: true }), reduzido ? 0 : 700);
});
desenharAbas();
$('#lista-adicionais').innerHTML = ADICIONAIS.map((a) => `<span>${esc(a)}</span>`).join('');

// opções do formulário
$('#sel-servico').insertAdjacentHTML('beforeend',
  PACOTES.map((c) => `<optgroup label="${esc(c.nome)}">${c.itens.map((p) => `<option>${esc(p.nome)}</option>`).join('')}</optgroup>`).join('') +
  '<option>Ainda não sei: quero ajuda para escolher</option>');
$('#chk-adicionais').innerHTML = ADICIONAIS.map((a) => `<label><input type="checkbox" name="adicionais" value="${esc(a)}"> ${esc(a)}</label>`).join('');

// ---------- cabeçalho: progresso, capítulo e menu ----------
const progresso = $('#progresso');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progresso.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
}, { passive: true });

const links = [...document.querySelectorAll('.menu a')];
const obsCap = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    if (!e.isIntersecting) continue;
    $('#capitulo').textContent = e.target.dataset.capitulo;
    links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${e.target.id}`));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('[data-capitulo]').forEach((s) => obsCap.observe(s));

const hamb = $('.hamburguer'), movel = $('#menu-movel');
hamb.addEventListener('click', () => {
  const abrir = movel.hidden;
  movel.hidden = !abrir;
  hamb.setAttribute('aria-expanded', String(abrir));
  hamb.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
});
movel.addEventListener('click', (e) => { if (e.target.tagName === 'A') { movel.hidden = true; hamb.setAttribute('aria-expanded', 'false'); } });

// ---------- revelar, contadores e brasas ----------
function contar(el) {
  const alvo = Number(el.dataset.contar), mais = 'mais' in el.dataset, suf = el.dataset.sufixo || '';
  const fmt = (n) => (('semMilhar' in el.dataset) ? String(n) : n.toLocaleString('pt-BR')) + (mais ? '+' : '') + suf;
  if (reduzido) return (el.textContent = fmt(alvo));
  const ini = alvo > 1000 ? alvo - 40 : 0, t0 = performance.now(), dur = 1400;
  const passo = (t) => {
    const p = Math.min(1, (t - t0) / dur), v = Math.round(ini + (alvo - ini) * (1 - Math.pow(1 - p, 3)));
    el.textContent = fmt(v);
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}
const obsRev = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('visivel');
    e.target.querySelectorAll('[data-contar]').forEach(contar);
    obsRev.unobserve(e.target);
  }
}, { threshold: 0.18 });
document.querySelectorAll('.revelar').forEach((el) => obsRev.observe(el));

if (!reduzido) {
  const brasas = $('.brasas');
  for (let i = 0; i < 22; i++) {
    const b = document.createElement('i');
    b.style.left = `${Math.random() * 100}%`;
    b.style.animationDuration = `${9 + Math.random() * 10}s`;
    b.style.animationDelay = `${-Math.random() * 18}s`;
    b.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
    if (Math.random() > 0.6) { b.style.width = b.style.height = '2px'; }
    brasas.appendChild(b);
  }
}
$('#ano').textContent = new Date().getFullYear();

// ---------- pedido de orçamento ----------
const form = $('#form-orcamento');
const retorno = $('#retorno');
const descricao = form.elements.descricao;
descricao.addEventListener('input', () => ($('#conta').textContent = `${descricao.value.length} / 4000`));

function validar() {
  const erros = [];
  const marcar = (campo, ok, msg) => { campo.setAttribute('aria-invalid', String(!ok)); if (!ok) erros.push([campo, msg]); };
  marcar(form.elements.nome, form.elements.nome.value.trim().length >= 2, 'Informe seu nome.');
  marcar(form.elements.email, /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(form.elements.email.value.trim()), 'Informe um e-mail válido.');
  marcar(form.elements.servico, !!form.elements.servico.value, 'Escolha o serviço ou plano.');
  marcar(descricao, descricao.value.trim().length >= 30, 'Conte um pouco mais sobre o que você quer (pelo menos 30 caracteres).');
  if (!erros.length && !form.elements.aceite.checked) erros.push([form.elements.aceite, 'Marque a caixa de concordância para enviar.']);
  return erros;
}

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const erros = validar();
  if (erros.length) {
    retorno.className = 'retorno erro';
    retorno.textContent = erros[0][1];
    erros[0][0].focus();
    return;
  }
  const fd = new FormData(form);
  const corpo = { acao: 'enviar', ...Object.fromEntries(['nome', 'email', 'discord', 'whatsapp', 'servico', 'cenario', 'servidor', 'prazo', 'descricao', 'site'].map((k) => [k, String(fd.get(k) || '').trim()])), adicionais: fd.getAll('adicionais'), aceite: true };
  const botao = $('#enviar');
  botao.disabled = true;
  botao.textContent = 'Selando o pergaminho…';
  retorno.className = 'retorno';
  retorno.textContent = '';
  try {
    const r = await fetch(`${SUPABASE_URL}/functions/v1/orcamento`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: SUPABASE_CHAVE_PUBLICA },
      body: JSON.stringify(corpo),
    });
    const dados = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(dados.erro || 'Não foi possível enviar agora. Tente de novo em instantes.');
    form.innerHTML = `
      <div class="selado" tabindex="-1">
        <div class="lacre" aria-hidden="true"><img src="img/simbolo.svg" alt=""></div>
        <h3>Pergaminho selado!</h3>
        <p>Recebemos seu pedido nº <strong>${esc(dados.numero)}</strong>. Vamos responder no e-mail <strong>${esc(corpo.email)}</strong> com a proposta e o prazo.</p>
        <a href="#pacotes" class="btn linha" style="color:var(--bronze);border-color:var(--bronze)">Voltar aos pacotes</a>
      </div>`;
    $('.selado', form).focus();
  } catch (e) {
    retorno.className = 'retorno erro';
    retorno.textContent = e.message === 'Failed to fetch' ? 'Sem conexão com o servidor. Verifique a internet e tente de novo.' : e.message;
    botao.disabled = false;
    botao.textContent = 'Enviar pedido de orçamento';
  }
});
form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') e.target.setAttribute('aria-invalid', 'false'); });
