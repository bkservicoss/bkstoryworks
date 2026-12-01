// Roteador e moldura do app (cabeçalho, menu e rodapé).
import { sb, estado, pode, esc, carregarPerfil, carregarUI, texto, caminhosVisiveis, AREAS, NIVEIS, chamar, ACESSO } from './nucleo.js';
import * as login from './telas/login.js';
import * as salao from './telas/salao.js';
import * as redator from './telas/redator.js';
import * as referencias from './telas/referencias.js';
import * as financeiro from './telas/financeiro.js';
import * as administrativo from './telas/administrativo.js';
import * as designer from './telas/designer.js';

const TELAS = { salao, redator, referencias, financeiro, administrativo, designer };
const raiz = document.getElementById('raiz');

function moldura(rota) {
  const p = estado.perfil;
  const menu = caminhosVisiveis().filter((c) => ACESSO[c.destino])
    .map((c) => `<a href="#/${c.destino}" class="${c.destino === rota ? 'ativo' : ''}" ${c.destino === rota ? 'aria-current="page"' : ''}>${esc(c.titulo.toUpperCase())}</a>`).join('');
  raiz.innerHTML = `
  <div class="app">
    <header class="topo">
      <a href="#/salao" class="marca"><img src="img/simbolo.png" alt="">BK STORYWORKS</a>
      <nav class="nav" aria-label="Áreas">${menu}</nav>
      <div class="usuario"><span>${esc(p.nome)} · <strong>${esc(NIVEIS[p.nivel])}</strong></span><a href="#/sair">Sair</a></div>
    </header>
    <main class="conteudo" id="tela"></main>
    <footer class="rodape"><span>${esc(texto('rodape', 'BK Storyworks · uma divisão BK Serviços & Sistemas'))}</span><span>Mesa de Escrita</span></footer>
  </div>`;
  return document.getElementById('tela');
}

async function navegar() {
  const rota = (location.hash.replace(/^#\/?/, '') || 'salao').split('?')[0];
  if (rota === 'sair') {
    await sb.auth.signOut();
    estado.perfil = null;
    location.hash = '#/login';
    return;
  }
  if (!estado.perfil) await carregarPerfil();
  if (!estado.perfil) {
    await carregarUI();
    return login.mostrar(raiz, rota === 'instalar' ? 'instalar' : 'login', iniciarSessao);
  }
  if (!estado.caminhos.length) await carregarUI();
  const destino = TELAS[rota] ? rota : 'salao';
  if (destino !== 'salao' && !pode(destino)) {
    location.hash = '#/salao';
    return;
  }
  const alvo = moldura(destino);
  document.title = `BK Storyworks · ${destino === 'salao' ? 'Salão' : AREAS[destino]}`;
  try {
    await TELAS[destino].mostrar(alvo, { recarregarUI: async () => { await carregarUI(); navegar(); } });
  } catch (e) {
    console.error(e);
    alvo.innerHTML = `<div class="perg"><div class="vazio">Algo deu errado ao abrir esta área. Recarregue a página.</div></div>`;
  }
  alvo.focus?.();
}

async function iniciarSessao() {
  await carregarPerfil();
  if (!estado.perfil) {
    await sb.auth.signOut();
    throw new Error('Seu acesso não está liberado. Fale com a administração.');
  }
  chamar('admin', { acao: 'registrar_acesso' }).catch(() => {});
  await carregarUI();
  location.hash = '#/salao';
  navegar();
}

sb.auth.onAuthStateChange((evento) => {
  if (evento === 'SIGNED_OUT') { estado.perfil = null; estado.caminhos = []; }
});
window.addEventListener('hashchange', navegar);
navegar();
