/* Conteúdo INICIAL do site. Depois de publicado, o Selmir edita tudo pelo painel (admin.html);
   este arquivo só vale enquanto nada foi salvo no painel, ou se o banco estiver fora do ar. */
window.SITE_PADRAO = {
  marca: "selmir_cs",
  logo: "assets/logo.png",
  fotoCapa: "assets/logo.png",
  corDestaque: "#2d8cff",
  tituloAba: "Selmir_CS | Impressão 3D, Biscuit e Decorações",

  whatsapp: "5511999999999",
  instagram: "selmir_cs",
  email: "contato@exemplo.com.br",
  cidade: "Sua cidade/UF",
  horario: "Seg a Sex, 8h às 18h",
  slogan: "Impressão 3D, biscuit e decorações feitos sob medida",

  heroEtiqueta: "Impressão 3D · Biscuit · Decorações",
  heroTitulo: "Do digital ao artesanal, feito sob medida para você.",
  heroDestaque: "artesanal",
  heroTexto: "Peças 3D, biscuit modelado à mão e decorações personalizadas. Conte sua ideia e receba o orçamento direto no WhatsApp.",
  botaoPrincipal: "Pedir orçamento",
  botaoSecundario: "Como funciona",
  vantagens: ["Sem pedido mínimo alto", "Envio para todo o Brasil", "Personalização total"],

  secoes: {
    passos: { mostrar: true, titulo: "Como funciona", texto: "Simples e sem burocracia, do primeiro contato à entrega." },
    produtos: { mostrar: true, titulo: "Produtos e serviços", texto: "Uma amostra do que fazemos. Não achou o que procura? Chame no WhatsApp." },
    materiais: { mostrar: true, titulo: "Materiais", texto: "Escolhemos o material certo para cada uso." },
    portfolio: { mostrar: true, titulo: "Portfólio", texto: "Alguns trabalhos feitos." },
    depoimentos: { mostrar: true, titulo: "O que dizem os clientes", texto: "" },
    faq: { mostrar: true, titulo: "Perguntas frequentes", texto: "" },
    orcamento: { mostrar: true, titulo: "Peça seu orçamento", texto: "Preencha e vamos abrir o WhatsApp com sua mensagem pronta." },
  },

  categorias: [
    { id: "3d", nome: "Impressão 3D" },
    { id: "biscuit", nome: "Biscuit" },
    { id: "decoracao", nome: "Decorações" },
  ],

  produtos: [
    { cat: "3d", emoji: "🧩", nome: "Peças de reposição", desc: "Encaixes, tampas, engrenagens e peças que não se acham mais." },
    { cat: "3d", emoji: "📐", nome: "Protótipos", desc: "Teste seu projeto antes de fabricar em escala, sem molde." },
    { cat: "3d", emoji: "🔑", nome: "Chaveiros e brindes", desc: "Com nome, logo ou personagem. Ótimo para empresas e eventos." },
    { cat: "3d", emoji: "🏆", nome: "Troféus e placas", desc: "Troféus personalizados para campeonatos, times e homenagens." },
    { cat: "3d", emoji: "🖼️", nome: "Litofania", desc: "Sua foto vira um quadro que ganha vida quando iluminado." },
    { cat: "3d", emoji: "🧸", nome: "Miniaturas e action figures", desc: "Personagens, colecionáveis e bonecos articulados." },
    { cat: "biscuit", emoji: "🎂", nome: "Topos de bolo", desc: "Modelados à mão em biscuit, no tema da sua festa." },
    { cat: "biscuit", emoji: "🎁", nome: "Lembrancinhas", desc: "Para aniversários, casamentos, batizados e chás de bebê." },
    { cat: "biscuit", emoji: "🧙", nome: "Personagens em biscuit", desc: "Seu personagem favorito ou a sua família em versão fofa." },
    { cat: "biscuit", emoji: "💍", nome: "Noivinhos e topos de casamento", desc: "Casais personalizados com a sua cara." },
    { cat: "decoracao", emoji: "🎄", nome: "Decoração de Natal", desc: "Enfeites, árvores, presépios e itens para a ceia." },
    { cat: "decoracao", emoji: "🐰", nome: "Decoração de Páscoa", desc: "Coelhos, cestas e lembranças para a data." },
    { cat: "decoracao", emoji: "🎈", nome: "Decoração de festas", desc: "Painéis, centros de mesa e itens temáticos." },
    { cat: "decoracao", emoji: "🏠", nome: "Decoração para casa", desc: "Vasos, luminárias, nichos e peças exclusivas." },
  ],

  passos: [
    { nome: "Conte sua ideia", desc: "Envie o arquivo 3D, uma foto de referência ou só descreva o que você quer." },
    { nome: "Receba o orçamento", desc: "Valor e prazo combinados direto pelo WhatsApp, sem compromisso." },
    { nome: "Aprove e pague", desc: "Aprovando, confirmamos o pedido e começamos a produção." },
    { nome: "Produção e entrega", desc: "Feito com cuidado e conferido antes de enviar ou retirar." },
  ],

  materiais: [
    { nome: "PLA", desc: "Versátil e com ótimo acabamento. Ideal para decoração e protótipos." },
    { nome: "PETG", desc: "Mais resistente e durável. Bom para peças de uso diário." },
    { nome: "ABS", desc: "Resistente ao calor e a impactos. Para peças técnicas." },
    { nome: "TPU", desc: "Flexível e emborrachado. Capas, vedações e protetores." },
    { nome: "Biscuit", desc: "Massa modelada à mão, pintada e finalizada. Prazo maior por ser 100% artesanal." },
  ],

  portfolio: [
    { cat: "3d", emoji: "🏆", nome: "Troféu personalizado" },
    { cat: "biscuit", emoji: "🎂", nome: "Topo de bolo infantil" },
    { cat: "3d", emoji: "🖼️", nome: "Litofania de família" },
    { cat: "decoracao", emoji: "🎄", nome: "Kit decoração de Natal" },
    { cat: "biscuit", emoji: "🎁", nome: "Lembrancinhas de festa" },
    { cat: "3d", emoji: "🧩", nome: "Peça técnica sob medida" },
  ],

  // Vazio de propósito: depoimentos só entram quando forem de clientes reais.
  depoimentos: [],

  faq: [
    { nome: "Como faço um orçamento?", desc: "Preencha o formulário abaixo ou chame no WhatsApp. Você pode enviar um arquivo 3D, uma foto de referência ou só descrever a ideia." },
    { nome: "Quais formatos de arquivo 3D vocês aceitam?", desc: "STL, OBJ e 3MF são os mais comuns. Se você não tem o arquivo, consulte sobre a modelagem 3D." },
    { nome: "Qual o prazo de produção?", desc: "Depende do tamanho e da quantidade. O prazo é informado no orçamento; biscuit e decorações artesanais pedem mais tempo." },
    { nome: "Vocês fazem biscuit personalizado?", desc: "Sim! Topos de bolo, lembrancinhas, personagens e muito mais, feitos à mão no tema que você escolher." },
    { nome: "Como funciona a entrega?", desc: "Enviamos para todo o Brasil ou você pode retirar. Frete combinado no orçamento." },
    { nome: "Como cuidar de uma peça de biscuit?", desc: "Guarde longe de sol forte, umidade e calor. Limpe com pano seco e macio." },
  ],

  tiposFormulario: ["Impressão 3D", "Biscuit", "Decoração", "Modelagem 3D", "Outro"],
};
