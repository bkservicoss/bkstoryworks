# BK Storyworks — site publicado (repositório gerado)

Este repositório (`bkservicoss/bkstoryworks`) serve pelo GitHub Pages a landing page da BK Storyworks (raiz) e a Mesa de Escrita (`/mesa/`). Endereço: `https://bkstoryworks.com.br/` (domínio próprio, DNS no Registro.br; o endereço antigo `bkservicoss.github.io/bkstoryworks-site` redireciona para ele).

Projeto da BK Serviços & Sistemas.

## Não edite aqui
- **Todo o conteúdo é copiado automaticamente** da pasta `site/` do repositório privado `bkservicoss/bkstoryworks-app` pelo workflow `.github/workflows/site.yml`. A cada publicação, tudo que estiver aqui é apagado e recopiado.
- Para mudar qualquer coisa (textos, pacotes, estilo, Mesa de Escrita), altere `site/` no `bkstoryworks` e faça push na `main`. As instruções completas do projeto estão no `CLAUDE.md` de lá.

## Como o dono trabalha
- Não instala nada no computador: tudo pelo navegador e pela nuvem (GitHub Actions, GitHub Pages, Supabase).
- Fala português do Brasil e prefere passo a passo curto, com o caminho exato dos menus.

## Mapa
- `index.html`, `landing.css`, `landing.js` landing page (lê a versão publicada no Construtor de Sites; pedido de orçamento pela Edge Function `orcamento`). `pacotes-padrao.js` pacotes padrão sem preços. `sanitizar.js` limpeza do HTML do Construtor.
- `img/` brasão, símbolo e favicon.
- `mesa/` Mesa de Escrita (área da equipe), com o Construtor de Sites no Designer e o GrapesJS em `mesa/vendor/`.
- `.nojekyll` faz o Pages servir os arquivos como estão.

## Configuração do Pages
- *Settings → Pages → Deploy from a branch → main / (root)*.

## Segurança
- Este repositório é **público**. Aqui só pode existir a chave **pública** do Supabase (em `mesa/config.js`). Nunca colocar tokens, chaves de IA, chaves de e-mail ou a chave secreta do Supabase.
- O workflow de origem barra a publicação se encontrar algo parecido com uma chave secreta.
- Se o dono colar um token no chat: não usar, não repetir, orientar a gerar outro e salvá-lo nos Secrets do `bkstoryworks`.

## Repositórios novos
- Sempre que o dono criar um repositório novo, perguntar se ele quer criar o `CLAUDE.md`.

## Prévia do WhatsApp
- `.github/` (só aqui, não vem do `bkstoryworks-app`): rotina **Prévia do WhatsApp** (`workflows/divulgacao.yml` + `divulgacao.py`), que a cada 30 min grava no `index.html` a prévia editada na Área da Equipe da BK (*Comunicação → Link de divulgação*). A publicação não apaga essa pasta nem o `CNAME`.
