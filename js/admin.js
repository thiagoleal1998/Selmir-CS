(function () {
  const $ = (s) => document.querySelector(s);
  let dados, anterior, aba = 0, sujo = false, enviando = 0;

  /* ---------- helpers de tela ---------- */
  function el(tag, props = {}, ...filhos) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...filhos.filter(Boolean));
    return n;
  }
  const botao = (texto, onclick, classe = "") => el("button", { type: "button", className: "btn " + classe, textContent: texto, onclick });
  function mudou() { sujo = true; $("#estado").textContent = "● Há alterações não publicadas"; }

  function campo(obj, chave, rotulo, { tipo = "text", dica, opcoes } = {}) {
    let input;
    if (tipo === "area") input = el("textarea", { rows: 3 });
    else if (tipo === "lista") input = el("textarea", { rows: 5 });
    else if (tipo === "escolha") input = el("select", {}, ...opcoes.map((o) => el("option", { value: o.id, textContent: o.nome })));
    else input = el("input", { type: tipo });

    if (tipo === "checkbox") {
      input.checked = !!obj[chave];
      input.onchange = () => { obj[chave] = input.checked; mudou(); };
      return el("label", { className: "marcar" }, input, rotulo);
    }
    input.value = tipo === "lista" ? (obj[chave] || []).join("\n") : obj[chave] ?? "";
    input.oninput = () => { obj[chave] = tipo === "lista" ? input.value.split("\n") : input.value; mudou(); };
    return el("label", {}, rotulo, dica && el("small", { textContent: dica }), input);
  }

  /* Reduz a foto antes de enviar (fotos de celular são enormes) */
  async function reduzir(arquivo) {
    const bmp = await createImageBitmap(arquivo);
    const max = banco.online ? 1400 : 700;
    const escala = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const tela = el("canvas", { width: Math.round(bmp.width * escala), height: Math.round(bmp.height * escala) });
    tela.getContext("2d").drawImage(bmp, 0, 0, tela.width, tela.height);
    return new Promise((ok) => tela.toBlob(ok, "image/webp", 0.82));
  }

  function foto(obj, chave, rotulo, podeTirar = true) {
    const caixa = el("div", { className: "foto" });
    const arquivo = el("input", { type: "file", accept: "image/*", hidden: true });
    arquivo.onchange = async () => {
      if (!arquivo.files[0]) return;
      enviando++;
      $("#estado").textContent = "Enviando foto…";
      try { obj[chave] = await banco.enviarFoto(await reduzir(arquivo.files[0])); mudou(); }
      catch (e) { alert("Não consegui enviar a foto: " + e.message); $("#estado").textContent = ""; }
      enviando--;
      desenhar();
    };
    caixa.append(el("b", { textContent: rotulo }));
    if (obj[chave]) caixa.append(el("img", { src: obj[chave], alt: "" }));
    caixa.append(arquivo, botao(obj[chave] ? "📷 Trocar foto" : "📷 Escolher foto", () => arquivo.click()));
    if (obj[chave] && podeTirar) caixa.append(botao("Tirar foto", () => { delete obj[chave]; mudou(); desenhar(); }, "perigo"));
    return caixa;
  }

  /* Lista de itens com adicionar, mover e apagar */
  function lista(chave, { novo, nomeItem, campos }) {
    const itens = dados[chave];
    const caixa = el("div");
    caixa.append(botao("+ Adicionar " + nomeItem, () => {
      itens.unshift(novo());
      mudou(); desenhar();
      const primeiro = document.querySelector("#conteudo details");
      primeiro.open = true;
      primeiro.querySelector("input, textarea")?.focus();
    }, "primario"), el("p", { className: "ajuda", textContent: "Toque em um item para editar." }));

    itens.forEach((item, i) => {
      const titulo = el("span", { textContent: item.nome || "(sem nome)" });
      const miniatura = item.img ? el("img", { src: item.img, alt: "" }) : item.emoji ? el("span", { className: "icone", textContent: item.emoji }) : null;
      const d = el("details", { className: "caixa", open: !!item._aberto }, el("summary", {}, miniatura, titulo));
      d.ontoggle = () => Object.defineProperty(item, "_aberto", { value: d.open, writable: true, configurable: true });
      d.addEventListener("input", () => (titulo.textContent = item.nome || "(sem nome)"));
      const mover = (p) => { [itens[i], itens[i + p]] = [itens[i + p], itens[i]]; mudou(); desenhar(); };
      const sobe = botao("↑ Subir", () => mover(-1)), desce = botao("↓ Descer", () => mover(1));
      sobe.disabled = i === 0; desce.disabled = i === itens.length - 1;
      d.append(...campos(item), el("div", { className: "botoes" }, sobe, desce, botao("🗑 Apagar", () => {
        if (!confirm(`Apagar "${item.nome || "este item"}"?`)) return;
        itens.splice(i, 1); mudou(); desenhar();
      }, "perigo")));
      caixa.append(d);
    });
    return caixa;
  }

  const caixa = (...f) => el("div", { className: "caixa" }, ...f);
  function secao(id) {
    const s = dados.secoes[id];
    return caixa(campo(s, "mostrar", "Mostrar esta parte no site", { tipo: "checkbox" }), campo(s, "titulo", "Título"), campo(s, "texto", "Texto abaixo do título"));
  }
  const opcoesCat = () => [...dados.categorias, { id: "", nome: "Sem categoria" }];
  const camposComFoto = (item) => [
    campo(item, "nome", "Nome"),
    campo(item, "cat", "Categoria", { tipo: "escolha", opcoes: opcoesCat() }),
    foto(item, "img", "Foto"),
    campo(item, "emoji", "Ícone (aparece se não tiver foto)"),
  ];
  const nomeDesc = (rotuloNome, rotuloDesc) => (i) => [campo(i, "nome", rotuloNome), campo(i, "desc", rotuloDesc, { tipo: "area" })];

  /* ---------- abas ---------- */
  const abas = [
    ["📞 Contato", "Como o cliente fala com você.", () => [caixa(
      campo(dados, "whatsapp", "WhatsApp", { tipo: "tel", dica: "Com DDD. Exemplo: 11 98888-7777" }),
      campo(dados, "instagram", "Instagram", { dica: "Só o nome do perfil, sem @" }),
      campo(dados, "email", "E-mail"), campo(dados, "cidade", "Cidade"), campo(dados, "horario", "Horário de atendimento"))]],
    ["🏠 Começo da página", "A primeira coisa que o visitante vê.", () => [caixa(
      campo(dados, "heroEtiqueta", "Frase pequena de cima"),
      campo(dados, "heroTitulo", "Título grande", { tipo: "area" }),
      campo(dados, "heroDestaque", "Palavra do título que fica colorida"),
      campo(dados, "heroTexto", "Texto de apresentação", { tipo: "area" }),
      foto(dados, "fotoCapa", "Foto principal", false),
      campo(dados, "botaoPrincipal", "Texto do botão principal"),
      campo(dados, "botaoSecundario", "Texto do segundo botão"),
      campo(dados, "vantagens", "Vantagens", { tipo: "lista", dica: "Uma por linha" }))]],
    ["🛍 Produtos", "O que você vende.", () => [secao("produtos"), lista("produtos", {
      nomeItem: "produto", novo: () => ({ nome: "", desc: "", cat: dados.categorias[0]?.id || "", emoji: "✨" }),
      campos: (p) => [...camposComFoto(p), campo(p, "desc", "Descrição", { tipo: "area" }), campo(p, "preco", "Preço (opcional)", { dica: "Exemplo: A partir de R$ 25" })],
    })]],
    ["📸 Portfólio", "Fotos de trabalhos já feitos.", () => [secao("portfolio"), lista("portfolio", {
      nomeItem: "trabalho", novo: () => ({ nome: "", cat: dados.categorias[0]?.id || "", emoji: "✨" }), campos: camposComFoto,
    })]],
    ["🗂 Categorias", "Os botões que filtram produtos e portfólio.", () => [lista("categorias", {
      nomeItem: "categoria", novo: () => ({ id: "c" + Date.now(), nome: "" }), campos: (c) => [campo(c, "nome", "Nome")],
    })]],
    ["⭐ Depoimentos", "Coloque só opiniões de clientes de verdade. Sem nenhuma, esta parte fica escondida.", () => [secao("depoimentos"), lista("depoimentos", {
      nomeItem: "depoimento", novo: () => ({ nome: "", desc: "" }), campos: nomeDesc("Nome do cliente", "O que disse"),
    })]],
    ["❓ Perguntas", "Dúvidas comuns dos clientes.", () => [secao("faq"), lista("faq", {
      nomeItem: "pergunta", novo: () => ({ nome: "", desc: "" }), campos: nomeDesc("Pergunta", "Resposta"),
    })]],
    ["🔢 Como funciona", "Os passos de uma encomenda.", () => [secao("passos"), lista("passos", {
      nomeItem: "passo", novo: () => ({ nome: "", desc: "" }), campos: nomeDesc("Nome do passo", "Explicação"),
    })]],
    ["🧱 Materiais", "Materiais que você usa.", () => [secao("materiais"), lista("materiais", {
      nomeItem: "material", novo: () => ({ nome: "", desc: "" }), campos: nomeDesc("Material", "Explicação"),
    })]],
    ["📝 Orçamento", "O formulário que abre o WhatsApp.", () => [secao("orcamento"), caixa(campo(dados, "tiposFormulario", "Opções de tipo de produto", { tipo: "lista", dica: "Uma por linha" }))]],
    ["🎨 Aparência", "Nome, logo e cor do site.", () => [caixa(
      campo(dados, "marca", "Nome da marca"), foto(dados, "logo", "Logo", false),
      campo(dados, "corDestaque", "Cor de destaque", { tipo: "color" }),
      campo(dados, "slogan", "Frase do rodapé"),
      campo(dados, "tituloAba", "Título da aba do navegador"))]],
    ["⚙ Conta e ajuda", "Senha e recuperação.", () => {
      const desfazer = botao("↩ Voltar para a publicação anterior", () => {
        if (!confirm("Trazer de volta a versão anterior? Depois clique em Salvar e publicar.")) return;
        dados = juntarConteudo(anterior); mudou(); desenhar();
      });
      desfazer.disabled = !anterior;
      const itens = [caixa(el("p", { className: "ajuda", textContent: "Publicou algo errado? Volte uma versão." }), desfazer)];
      if (banco.online) {
        const senha = el("input", { type: "password", autocomplete: "new-password", minLength: 8 });
        itens.push(caixa(el("label", {}, "Nova senha (mínimo 8 letras ou números)", senha), el("div", { className: "botoes" },
          botao("Trocar senha", async () => {
            if (senha.value.length < 8) return alert("A senha precisa ter pelo menos 8 caracteres.");
            try { await banco.trocarSenha(senha.value); senha.value = ""; alert("Senha trocada!"); }
            catch (e) { alert("Não consegui trocar: " + e.message); }
          }),
          botao("Sair do painel", () => { if (!sujo || confirm("Sair sem publicar as alterações?")) { sujo = false; banco.sair(); location.reload(); } }, "perigo"))));
      }
      return itens;
    }],
  ];

  function desenhar() {
    const y = scrollY;
    $("#abas").replaceChildren(...abas.map(([nome], i) => {
      const b = botao(nome, () => { aba = i; desenhar(); scrollTo(0, 0); });
      b.setAttribute("aria-current", i === aba);
      return b;
    }));
    const [nome, ajuda, montar] = abas[aba];
    $("#conteudo").replaceChildren(el("h2", { textContent: nome }), el("p", { className: "ajuda", textContent: ajuda }), ...montar());
    scrollTo(0, y);
  }

  $("#salvar").onclick = async () => {
    if (enviando) return alert("Espere a foto terminar de enviar.");
    const b = $("#salvar");
    b.disabled = true;
    $("#estado").textContent = "Publicando…";
    try {
      const antes = (await banco.carregar()).dados;
      await banco.salvar(dados);
      anterior = antes;
      sujo = false;
      $("#estado").textContent = "✔ Publicado!";
      desenhar();
    } catch (e) {
      $("#estado").textContent = "● Não publicado";
      alert("Não consegui publicar: " + e.message + "\nSuas alterações continuam na tela.");
    }
    b.disabled = false;
  };

  $("#previa").onclick = () => {
    try {
      localStorage.setItem("selmir_previa", JSON.stringify(dados));
      window.open("index.html?previa=1", "selmir_previa");
    } catch { alert("Não consegui montar a pré-visualização neste navegador."); }
  };

  addEventListener("beforeunload", (e) => { if (sujo) e.preventDefault(); });

  async function abrir() {
    try {
      const atual = await banco.carregar();
      dados = juntarConteudo(atual.dados);
      anterior = atual.anterior;
    } catch (e) {
      // Não abre com o conteúdo padrão: publicar por cima apagaria o que o Selmir já fez.
      document.body.textContent = "Não consegui carregar o site agora. Verifique a internet e recarregue a página.";
      return;
    }
    $("#login").hidden = true;
    $("#painel").hidden = false;
    $("#avisoTeste").hidden = banco.online;
    desenhar();
  }

  $("#login").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target.elements;
    $("#erroLogin").textContent = "";
    try { await banco.entrar(f.email.value.trim(), f.senha.value); await abrir(); }
    catch (erro) { $("#erroLogin").textContent = erro.message === "Invalid login credentials" ? "E-mail ou senha incorretos." : erro.message; }
  };

  if (banco.logado()) abrir(); else $("#login").hidden = false;
})();
