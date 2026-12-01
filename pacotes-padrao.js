// Serviços padrão da landing (sem valores: tudo sob orçamento).
// Ordem da marca: roteiros audiovisuais e textos primeiro (macro); Crônicas, a linha de lore, depois (micro).
// As Crônicas usam só os nomes oficiais da Tabela de Preços (planos Essencial, Elaborado, Família, Família Premium; servidor Pequeno, Médio, Grande).
// Usados quando nada foi publicado pelo Construtor de Sites (Mesa → Designer → Construtor de Sites → Pacotes).
export const PACOTES = [
  { id: 'roteiros', nome: 'Roteiros audiovisuais', itens: [
    { nome: 'Vídeo institucional', tag: 'Apresentação', det: ['1 a 5 minutos', 'cenas e locução'], desc: 'Para apresentar a entidade, a empresa ou um projeto: quem vocês são, o que fazem e por que isso importa.' },
    { nome: 'Vídeo de campanha e mobilização', tag: 'Campanhas', destaque: true, det: ['30 s a 3 min', 'versões para redes'], desc: 'Mensagem direta para informar, convocar e mobilizar: assembleias, atos, campanhas e conquistas.' },
    { nome: 'Vídeo curto para redes', tag: 'Redes sociais', det: ['Reels, Shorts e TikTok', 'até 90 s'], desc: 'Gancho nos primeiros segundos, ritmo de rede social e uma chamada clara no fim.' },
    { nome: 'Vídeo para YouTube', tag: 'Canal', det: ['8 a 15 minutos'], desc: 'Estrutura que segura o público: abertura forte, blocos bem amarrados, viradas e encerramento.' },
    { nome: 'Documentário e série', tag: 'Fôlego longo', det: ['acima de 15 minutos', 'episódios'], desc: 'Narrativa de fôlego para documentários, séries, memória histórica e cinemáticas de servidor.' },
  ] },
  { id: 'audio', nome: 'Áudio', itens: [
    { nome: 'Spot de rádio', tag: 'Rádio', det: ['15, 30 ou 60 s'], desc: 'A mensagem inteira em poucos segundos, escrita para o ouvido e pronta para a locução.' },
    { nome: 'Texto para carro de som', tag: 'Na rua', destaque: true, det: ['chamada e texto completo'], desc: 'Chamadas claras e fortes para convocar assembleias, atos e eventos, ou anunciar uma novidade no bairro.' },
    { nome: 'Podcast', tag: 'Podcast', det: ['pauta ou roteiro completo', 'episódio ou temporada'], desc: 'Pauta, perguntas e roteiro de episódio para conversas que informam sem cansar.' },
  ] },
  { id: 'textos', nome: 'Textos e comunicação', itens: [
    { nome: 'Discurso e fala pública', tag: 'Palco', destaque: true, det: ['da fala rápida ao discurso completo'], desc: 'Para assembleias, atos, posses, eventos e cerimônias: uma fala que se sustenta no palco e emociona sem perder o ponto.' },
    { nome: 'Pacote de textos para redes', tag: 'Redes sociais', det: ['posts e legendas', 'calendário do mês'], desc: 'Textos para o mês inteiro, com a voz da sua entidade ou marca e chamadas que geram resposta.' },
    { nome: 'Boletim e jornal informativo', tag: 'Informativo', det: ['impresso ou digital'], desc: 'Notícias, conquistas e chamadas em linguagem que o seu público lê até o fim.' },
    { nome: 'Release e nota oficial', tag: 'Imprensa', det: ['para imprensa e redes'], desc: 'Posicionamentos, anúncios e respostas públicas, com clareza e no tom certo para cada momento.' },
    { nome: 'Textos para site e apresentação', tag: 'Institucional', det: ['site, folder e apresentação'], desc: 'Quem somos, o que fazemos e por que confiar: textos institucionais que apresentam bem e vendem melhor.' },
  ] },
  { id: 'cronicas-planos', nome: 'Crônicas · Planos de lore', itens: [
    { nome: 'Plano Essencial', tag: 'Para começar', det: ['até 2 páginas', 'até 2 dias', '1 revisão'], desc: 'Uma lore curta e certeira: origem, personalidade e motivação do seu personagem, pronta para a whitelist.' },
    { nome: 'Plano Elaborado', tag: 'História completa', det: ['até 6 páginas', 'até 3 dias', '2 revisões'], desc: 'A vida inteira do personagem: infância, acontecimentos marcantes, linha do tempo, motivações e ganchos para suas cenas.' },
    { nome: 'Plano Família', tag: 'Para linhagens', destaque: true, det: ['até 12 páginas', 'até 5 dias'], desc: 'Origem da linhagem, guia de construção de personagem, árvore genealógica, pilares de identidade, significado do brasão e ganchos para novos membros.' },
    { nome: 'Plano Família Premium', tag: 'Linhagem + 3 lores', det: ['até 12 páginas + 3 lores', 'até 7 dias'], desc: 'Tudo do Plano Família, mais a lore elaborada de três personagens principais da casa.' },
  ] },
  { id: 'cronicas-avulsas', nome: 'Crônicas · Lores avulsas', itens: [
    { nome: 'Lore para whitelist', tag: 'Aprovação', det: ['1 página', 'até 2 dias'], desc: 'Objetiva e dentro das regras: origem, personalidade e motivação para passar na whitelist.' },
    { nome: 'Lore curta de personagem', tag: 'Personagem', det: ['1–2 páginas', 'até 2 dias'], desc: 'A história de origem do seu personagem, com personalidade e motivação principal bem definidas.' },
    { nome: 'Lore elaborada de personagem', tag: 'Personagem', det: ['4–6 páginas', 'até 3 dias'], desc: 'História completa: infância, acontecimentos marcantes, linha do tempo, motivações e ganchos para suas cenas.' },
    { nome: 'Lore de dupla ou personagens ligados', tag: 'Dupla', det: ['10–16 páginas', 'prazo a combinar'], desc: 'Histórias entrelaçadas de dois personagens, com passado em comum e cronologia integrada.' },
    { nome: 'Guia de construção de personagem', tag: 'Para grupos', det: ['3–6 páginas', 'prazo a combinar'], desc: 'A base para todo o grupo criar seus personagens: origem, valores e caminhos de entrada para novos membros.' },
    { nome: 'Lore de organização ou facção', tag: 'Facção', det: ['8–15 páginas', 'prazo a combinar'], desc: 'História, hierarquia, código de conduta e objetivos da sua organização, gangue ou ordem.' },
  ] },
  { id: 'cronicas-servidor', nome: 'Crônicas · Servidor ou cidade', itens: [
    { nome: 'Servidor ou cidade · Pequeno', tag: 'Em início', det: ['prazo a combinar'], desc: 'Para servidores começando ou com poucos grupos: história geral, contexto da cidade e principais facções.' },
    { nome: 'Servidor ou cidade · Médio', tag: 'Em crescimento', destaque: true, det: ['prazo a combinar'], desc: 'História do servidor, regiões, facções principais e linha do tempo de eventos.' },
    { nome: 'Servidor ou cidade · Grande', tag: 'Mundo inteiro', det: ['prazo a combinar'], desc: 'Ambientação completa: história detalhada, regiões, todas as facções, personagens-chave e eventos.' },
  ] },
];

export const ADICIONAIS = [
  'Versões curtas para redes',
  'Revisão extra',
  'Entrega expressa (24h, sujeita à agenda)',
  'Crônicas: brasão ilustrado com significados',
  'Crônicas: personagem adicional na família',
];
