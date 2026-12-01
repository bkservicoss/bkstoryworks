// Login e primeiro acesso (instalação do administrador).
import { sb, esc, texto, chamar, loginParaEmail, aviso, aoEnviar } from '../nucleo.js';

export function mostrar(raiz, modo, aoEntrar) {
  const instalar = modo === 'instalar';
  raiz.innerHTML = `
  <div class="login">
    <main>
      <img src="img/brasao.png" alt="BK Storyworks" style="width:240px;height:auto">
      <div style="text-align:center;display:flex;flex-direction:column;gap:6px">
        <h1 style="font-size:22px;letter-spacing:.12em">${instalar ? 'PRIMEIRO ACESSO' : esc(texto('login_titulo', 'A MESA DE ESCRITA'))}</h1>
        <p class="garamond" style="margin:0;font-style:italic;color:#5C4A33">${instalar ? 'Crie o usuário administrador com o código de instalação.' : esc(texto('login_subtitulo', 'Identifique-se para entrar no salão.'))}</p>
      </div>
      <div style="width:100%;height:1px;background:linear-gradient(90deg,transparent,#8C6A2F,transparent)"></div>
      <form id="f" autocomplete="on">
        ${instalar ? `
        <label class="campo">CÓDIGO DE INSTALAÇÃO<input name="codigo" required autocomplete="off"></label>
        <label class="campo">SEU NOME<input name="nome" required maxlength="80"></label>` : ''}
        <label class="campo">USUÁRIO<input name="login" required autocomplete="username" placeholder="seu.usuario"></label>
        <label class="campo">SENHA<input name="senha" type="password" required autocomplete="${instalar ? 'new-password' : 'current-password'}" minlength="${instalar ? 8 : 1}"></label>
        <button class="btn principal" type="submit">${instalar ? 'CRIAR ADMINISTRADOR' : 'ENTRAR'}</button>
        <p class="aviso" style="text-align:center">${instalar ? '<a href="#/login" style="color:#6B4E1F">Voltar ao login</a>' : esc(texto('login_rodape', 'Acesso liberado pela administração da BK Storyworks.'))}</p>
        <p class="aviso" style="text-align:center;margin-top:-6px"><a href="../" style="color:#6B4E1F">← Voltar ao site da BK Storyworks</a></p>
      </form>
    </main>
    <footer class="sub" style="display:flex;gap:18px;flex-wrap:wrap;justify-content:center">
      <span>${esc(texto('rodape', 'BK Storyworks · uma divisão BK Serviços & Sistemas'))}</span>
      <a href="https://bkservicoss.github.io/equipe/" style="color:#BFAE8E">Acesso liberado pela Área da Equipe da BK</a>
    </footer>
  </div>`;

  aoEnviar(raiz.querySelector('#f'), async (dados) => {
    const login = String(dados.get('login') || '').trim().toLowerCase();
    const senha = String(dados.get('senha') || '');
    try {
      if (instalar) {
        await chamar('admin', { acao: 'primeiro_admin', codigo: dados.get('codigo').trim(), nome: dados.get('nome'), login, senha });
        aviso('Administrador criado. Entrando…');
      }
      const { error } = await sb.auth.signInWithPassword({ email: loginParaEmail(login), password: senha });
      if (error) throw new Error(/invalid/i.test(error.message) ? 'Usuário ou senha incorretos.' : error.message);
      await aoEntrar();
    } catch (e) {
      aviso(e.message, true);
    }
  });
  raiz.querySelector('input').focus();
}
