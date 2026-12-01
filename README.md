<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="img/brasao.svg">
    <img src="img/brasao-bronze.svg" alt="BK Storyworks" width="300">
  </picture>
</p>

<h1 align="center">BK Storyworks · Site</h1>

<p align="center">
  <strong>Toda lenda começa com alguém que a escreve.</strong><br>
  Landing page com pacotes e pedido de orçamento, e a Mesa de Escrita da equipe. HTML, CSS e JavaScript puro, servido pelo GitHub Pages.
</p>

<p align="center">
  <a href="https://bkservicoss.github.io/bkstoryworks-site/"><img alt="Site" src="https://img.shields.io/badge/site-no%20ar-D99000"></a>
  <img alt="Plataforma" src="https://img.shields.io/badge/plataforma-GitHub%20Pages-20170F">
  <img alt="Tecnologia" src="https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-sem%20compilar-954D05">
  <img alt="Banco" src="https://img.shields.io/badge/banco-Supabase-954D05">
  <img alt="Repositório" src="https://img.shields.io/badge/reposit%C3%B3rio-gerado%20automaticamente-20170F">
</p>

---

> **Não edite este repositório.** Todo o conteúdo é copiado da pasta `site/` do repositório privado **bkservicoss/bkstoryworks** a cada publicação, e o que estiver aqui é apagado e recopiado. Para mudar o site, altere `site/` lá e faça push na `main`.

## Sumário

1. [Endereços](#endereços)
2. [O que tem no site](#o-que-tem-no-site)
3. [Construtor de Sites](#construtor-de-sites)
4. [Pedido de orçamento](#pedido-de-orçamento)
5. [Como é publicado](#como-é-publicado)
6. [Estrutura do repositório](#estrutura-do-repositório)
7. [Segurança](#segurança)
8. [Pendências](#pendências)

## Endereços

| Página | Endereço | Para quem |
|---|---|---|
| Landing page | [bkservicoss.github.io/bkstoryworks-site](https://bkservicoss.github.io/bkstoryworks-site/) | Clientes e visitantes |
| Mesa de Escrita | [bkservicoss.github.io/bkstoryworks-site/mesa](https://bkservicoss.github.io/bkstoryworks-site/mesa/) | Equipe da BK Storyworks (login e senha) |

## O que tem no site

### Landing page

Estrutura editorial com tema medieval, nas cores Ouro & Ébano.

| Seção | Conteúdo |
|---|---|
| I · O Chamado | Manchete, apresentação, botões de orçamento e pacotes, brasão com brasas animadas |
| Faixas corridas | Cenários atendidos e tipos de texto |
| II · O Ofício | Os quatro passos da encomenda e o selo da casa |
| III · O Códex | Pacotes em abas (planos de lore, lores avulsas, servidor ou cidade, roteiros audiovisuais), **sem preços** |
| Números | 2009, 17 anos de escrita, 6+ cenários, prazo a partir de 2 dias |
| IV · A Crônica | A história: nasceu dentro da BK Serviços em 2009 e ganhou casa própria em 2026 |
| V · O Pedido | Formulário de orçamento |

### Mesa de Escrita

| Área | O que faz | Quem acessa |
|---|---|---|
| Salão | Escudos com os caminhos liberados para cada nível | Todos |
| Redator | Rascunhos com IA por cliente, tipo de texto, palavras e pseudônimo | Administrador, Escritor, Treinador |
| Referências | Pseudônimos treinados com PDFs (só técnica, nada copiado) e ficha de RPG | Administrador, Treinador |
| Financeiro | Painel, vendas, caixa diário, despesas, DRE e Excel | Administrador, Financeiro |
| Administrativo | Orçamentos, usuários, clientes, permissões, IA e domínio do site (com autenticador) | Administrador |
| Designer | Botões e textos do app, e o **Construtor de Sites** (visual, HTML, pacotes e versões) | Administrador |

## Construtor de Sites

O conteúdo da landing pode ser mudado pela Mesa de Escrita (*Designer → Construtor de Sites*), sem novo deploy. A página busca a versão publicada no Supabase; se não houver nenhuma, mostra o HTML deste repositório.

## Pedido de orçamento

| Etapa | O que acontece |
|---|---|
| 1. Envio | O formulário manda o pedido para a Edge Function `orcamento` no Supabase |
| 2. Registro | O pedido fica guardado e aparece em *Mesa de Escrita → Administrativo → Orçamentos* |
| 3. Aviso | Um e-mail vai para o endereço configurado no Administrativo, com o cliente como "responder para" |

O formulário tem campo-isca contra robôs e limite de envios por origem e por dia.

## Como é publicado

| Item | Valor |
|---|---|
| Origem | `site/` em `bkservicoss/bkstoryworks` (privado) |
| Workflow | `.github/workflows/site.yml`, em push na `main` que toque `site/**` ou manualmente |
| Credencial | Secret `APP_TOKEN` no `bkstoryworks` (token fine-grained, *Contents: Read and write* só neste repositório) |
| Pages | *Settings → Pages → Deploy from a branch → main / (root)* |
| Arquivo `.nojekyll` | Faz o Pages servir os arquivos como estão |
| Arquivo `CNAME` | Criado pelo GitHub quando o domínio próprio é configurado na Mesa; a publicação não o apaga |

Para atualizar o site: altere `site/` no `bkstoryworks` → commit na `main` → o workflow publica sozinho em cerca de 1 minuto.

## Estrutura do repositório

```
bkstoryworks-site/
├── index.html          Landing page
├── landing.css         Tema medieval da landing
├── landing.js          Versão publicada do Construtor, pacotes, efeitos e pedido de orçamento
├── pacotes-padrao.js   Pacotes padrão (sem preços)
├── sanitizar.js        Limpeza de segurança do HTML do Construtor
├── img/                Brasão (dourado e bronze), símbolo e favicon
├── mesa/               Mesa de Escrita (área da equipe)
│   ├── index.html      Estrutura
│   ├── estilo.css      Tema medieval
│   ├── app.js          Rotas e moldura
│   ├── nucleo.js       Supabase, sessão, níveis e utilidades
│   ├── icones.js       Escudos e emblemas
│   ├── config.js       Endereço e chave pública do Supabase
│   ├── img/            Brasão, símbolo e favicon
│   ├── vendor/         GrapesJS (editor visual do Construtor)
│   └── telas/          login, salao, redator, referencias, financeiro, administrativo, designer, construtor
├── CLAUDE.md           Instruções para o Claude (repositório gerado)
├── README.md           Este arquivo
└── .nojekyll           Publicação sem Jekyll
```

## Segurança

| Regra | Como é garantida |
|---|---|
| Só a chave **pública** do Supabase fica aqui | O workflow barra a publicação se achar algo parecido com chave secreta |
| Chaves de IA e de e-mail nunca chegam ao navegador | Ficam no banco e só as Edge Functions as leem |
| Cada nível só vê o que pode | Regras de acesso no banco (RLS) e nas funções, não só na tela |
| Dados de clientes | Ficam no Supabase, nunca neste repositório |

## Pendências

- [ ] Configurar o envio de e-mail (Brevo) em *Administrativo → Orçamentos*
- [ ] Criar o primeiro administrador da Mesa de Escrita
- [ ] Salvar a chave do Gemini em *Administrativo → Inteligência Artificial*
- [ ] Domínio próprio: DNS no registrador e troca em *Mesa → Administrativo → Domínio do site*

---

<p align="center"><sub>Projeto privado · BK Serviços, Produção &amp; Comunicação</sub></p>
