// Pacotes padrão da landing (nomes da Tabela de Preços, sem valores).
// Usados quando nada foi publicado pelo Construtor de Sites (Mesa → Designer → Construtor de Sites → Pacotes).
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
