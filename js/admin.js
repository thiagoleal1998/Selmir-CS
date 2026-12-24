(function () {
  const $ = (s) => document.querySelector(s);

  /* ---------- ícones (traço simples) ---------- */
  const ICONES = {
    inicio: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    contato: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    topo: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/>',
    produtos: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    imagem: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    estrela: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1z"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    passos: '<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
    camadas: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    form: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M8 13h8M8 17h8"/>',
    paleta: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2H17a5 5 0 0 0 5-5c0-5.5-4.5-8.4-10-8.4z"/>',
    conta: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    olho: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    externo: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    lixo: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    esq: '<path d="m15 18-6-6 6-6"/>', dir: '<path d="m9 18 6-6-6-6"/>',
    cima: '<path d="m18 15-6-6-6 6"/>', baixo: '<path d="m6 9 6 6 6-6"/>',
    ok: '<path d="M20 6 9 17l-5-5"/>',
    enviar: '<path d="M12 15V3M7 8l5-5 5 5M5 21h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    sair: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    voltar: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
    publicar: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    lapis: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  };
  const icone = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONES[n]}</svg>`;

  /* ---------- estado ---------- */
  let dados, anterior, aba = "inicio", sujo = false, enviando = 0, modalAtual = null, temporizador;
  const novos = new WeakSet();

  /* ---------- helpers ---------- */
  function el(tag, props = {}, ...filhos) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...filhos.filter((x) => x != null && x !== false));
    return n;
  }
  function btn(texto, onclick, classe = "", ic = "", rotulo = "") {
    const b = el("button", { type: "button", className: "btn " + classe, onclick });
    if (ic) b.insertAdjacentHTML("afterbegin", icone(ic));
    if (texto) b.append(texto);
    if (rotulo) b.setAttribute("aria-label", rotulo);
    return b;
  }
  function aviso(texto, tipo = "ok") {
    const a = el("div", { className: "aviso " + (tipo === "ok" ? "ok" : "erro-aviso") });
    a.insertAdjacentHTML("afterbegin", icone(tipo === "ok" ? "ok" : "x"));
    a.append(texto);
    $("#avisos").append(a);
    setTimeout(() => a.remove(), tipo === "ok" ? 3500 : 7000);
  }
  function perguntar(titulo, texto, rotulo, perigo = true) {
    return new Promise((ok) => {
      const d = $("#confirmar");
      d.replaceChildren(el("div", { className: "confirma" },
        el("h2", { textContent: titulo }), el("p", { textContent: texto }),
        el("div", { className: "botoes" }, btn("Cancelar", () => d.close("nao")), btn(rotulo, () => d.close("sim"), perigo ? "perigo" : "primario"))));
      d.returnValue = "";
      d.onclose = () => ok(d.returnValue === "sim");
      d.showModal();
    });
  }
  const soNumeros = (t) => String(t || "").replace(/\D/g, "");
  const catNome = (id) => (dados.categorias.find((c) => c.id === id) || {}).nome || "";

  /* ---------- estado de publicação ---------- */
  function mostrarEstado() {
    const p = $("#estado");
    p.className = "pilula" + (enviando ? " ocupado" : sujo ? " pendente" : "");
    p.textContent = enviando ? "Enviando foto…" : sujo ? "Alterações não publicadas" : "Tudo publicado";
    for (const id of ["#salvar", "#salvar2"]) $(id).disabled = !sujo || enviando > 0;
    $("#barraBaixo").hidden = !sujo;
  }
  function mudou() { sujo = true; mostrarEstado(); agendarPrevia(); }

  /* ---------- campos ---------- */
  function campo(obj, chave, rotulo, { tipo = "text", dica, opcoes, placeholder, inputmode } = {}) {
    let input;
    if (tipo === "area") input = el("textarea", { rows: 3 });
    else if (tipo === "lista") input = el("textarea", { rows: 5 });
    else if (tipo === "escolha") { input = el("select", {}, ...opcoes.map((o) => el("option", { value: o.id, textContent: o.nome }))); }
    else input = el("input", { type: tipo });
    if (placeholder) input.placeholder = placeholder;
    if (inputmode) input.inputMode = inputmode;
    input.value = tipo === "lista" ? (obj[chave] || []).join("\n") : obj[chave] ?? "";
    input.oninput = input.onchange = () => { obj[chave] = tipo === "lista" ? input.value.split("\n") : input.value; mudou(); };
    return el("label", { className: "campo" }, rotulo, dica && el("small", { textContent: dica }), input);
  }
  function interruptor(obj, chave, rotulo, dica) {
    const i = el("input", { type: "checkbox", checked: !!obj[chave] });
    i.onchange = () => { obj[chave] = i.checked; mudou(); };
    return el("label", { className: "interruptor" }, el("span", {}, rotulo, dica && el("small", { textContent: dica })), i);
  }
  const EMOJIS = ["🧩", "📐", "🔑", "🏆", "🖼️", "🧸", "🎂", "🎁", "🧙", "💍", "🎄", "🐰", "🎈", "🏠", "🧁", "🎀", "⭐", "🎨", "✨", "🪄"];
  function emojis(obj) {
    const grupo = el("div", { className: "grupo-emoji" });
    const marcar = () => grupo.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === obj.emoji));
    EMOJIS.forEach((e) => grupo.append(el("button", { type: "button", textContent: e, onclick: () => { obj.emoji = e; mudou(); marcar(); } })));
    marcar();
    return el("div", { className: "campo" }, "Ícone", el("small", { textContent: "Aparece quando o item não tem foto." }), grupo);
  }

  /* ---------- fotos ---------- */
  async function reduzir(arquivo) {
    const bmp = await createImageBitmap(arquivo);
    const max = banco.online ? 1400 : 700;
    const escala = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const tela = el("canvas", { width: Math.round(bmp.width * escala), height: Math.round(bmp.height * escala) });
    tela.getContext("2d").drawImage(bmp, 0, 0, tela.width, tela.height);
    return new Promise((ok) => tela.toBlob(ok, "image/webp", 0.82));
  }
  async function receberFoto(obj, chave, arquivo) {
    if (!arquivo || !arquivo.type.startsWith("image/")) return aviso("Escolha um arquivo de imagem (JPG, PNG ou WebP).", "erro");
    enviando++; mostrarEstado();
    try { obj[chave] = await banco.enviarFoto(await reduzir(arquivo)); mudou(); }
    catch (e) { aviso("Não consegui enviar a foto: " + e.message, "erro"); }
    enviando--; mostrarEstado(); atualizarTela();
  }
  function foto(obj, chave, { rotulo = "Foto", podeTirar = true } = {}) {
    const arquivo = el("input", { type: "file", accept: "image/*", hidden: true, onchange: () => receberFoto(obj, chave, arquivo.files[0]) });
    const zona = el("div", { className: "foto-zona" });
    if (obj[chave]) zona.append(el("img", { src: obj[chave], alt: "" }));
    zona.append(el("span", { className: "titulo", textContent: obj[chave] ? rotulo : rotulo + ": ainda sem foto" }));
    const botoes = el("div", { className: "botoes" }, btn(obj[chave] ? "Trocar foto" : "Escolher foto", () => arquivo.click(), "primario", "enviar"));
    if (obj[chave] && podeTirar) botoes.append(btn("Tirar foto", () => { delete obj[chave]; mudou(); atualizarTela(); }, "perigo", "lixo"));
    zona.append(botoes, el("small", { textContent: "Ou arraste uma imagem para cá." }), arquivo);
    zona.ondragover = (e) => { e.preventDefault(); zona.classList.add("arrastando"); };
    zona.ondragleave = () => zona.classList.remove("arrastando");
    zona.ondrop = (e) => { e.preventDefault(); zona.classList.remove("arrastando"); receberFoto(obj, chave, e.dataTransfer.files[0]); };
    return zona;
  }

  /* ---------- janela de edição de item ---------- */
  const modal = $("#modal");
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  $("#confirmar").addEventListener("click", (e) => { if (e.target.id === "confirmar") e.target.close("nao"); });

  function abrirModal(chave, item, o) { modalAtual = { chave, item, o }; renderModal(); modal.showModal(); }
  function renderModal() {
    const { chave, item, o } = modalAtual;
    const novo = novos.has(item);
    modal.replaceChildren(
      el("div", { className: "modal-topo" }, el("h2", { textContent: (novo ? "Novo " : "Editar ") + o.um }), btn("", () => modal.close(), "icone-btn", "x", "Fechar")),
      el("div", { className: "modal-corpo" }, ...o.campos(item)),
      el("div", { className: "modal-rodape" },
        btn("Apagar", async () => {
          if (!(await perguntar(`Apagar ${o.um}?`, `"${item.nome || "Este item"}" vai sair do site quando você publicar.`, "Apagar"))) return;
          const l = dados[chave]; l.splice(l.indexOf(item), 1); novos.delete(item); mudou(); modal.close();
        }, "perigo", "lixo"),
        btn("Concluído", () => modal.close(), "primario", "ok")));
  }
  modal.addEventListener("close", () => {
    if (modalAtual) {
      const { chave, item } = modalAtual;
      if (novos.has(item) && !String(item.nome || "").trim()) { const l = dados[chave]; const i = l.indexOf(item); if (i >= 0) l.splice(i, 1); }
      novos.delete(item);
    }
    modalAtual = null;
    desenhar();
  });
  function atualizarTela() { if (modalAtual && modal.open) renderModal(); else desenhar(); }

  /* ---------- coleções (produtos, perguntas, etc.) ---------- */
  function mover(lista, i, p) { [lista[i], lista[i + p]] = [lista[i + p], lista[i]]; mudou(); desenhar(); }
  function criar(chave, o) { const item = o.novo(); dados[chave].unshift(item); novos.add(item); mudou(); abrirModal(chave, item, o); }

  function colecao(chave, o) {
    const lista = dados[chave];
    const raiz = el("div");
    raiz.append(el("div", { className: "cabeca" },
      el("p", { textContent: lista.length ? `${lista.length} ${lista.length === 1 ? o.um : o.varios}` : "" }),
      btn("Adicionar " + o.um, () => criar(chave, o), "primario", "mais")));
    if (!lista.length) {
      raiz.append(el("div", { className: "vazio" }, el("span", { className: "grande", textContent: o.vazio[0] }), el("b", { textContent: o.vazio[1] }), o.vazio[2]));
      return raiz;
    }
    const cont = el("div", { className: o.grade ? "grade" : "linhas" });
    lista.forEach((item, i) => {
      const nome = item.nome || "(sem nome)";
      if (o.grade) {
        const mini = item.img ? el("img", { className: "miniatura", src: item.img, alt: "" }) : el("div", { className: "miniatura", textContent: item.emoji || "✨" });
        const tag = catNome(item.cat);
        const abre = el("button", { type: "button", className: "abre", onclick: () => abrirModal(chave, item, o) }, mini,
          el("div", { className: "info" }, el("b", { textContent: nome }), tag && el("span", { className: "etiqueta", textContent: tag })));
        const esq = btn("", () => mover(lista, i, -1), "", "esq", "Mover para trás"), dir = btn("", () => mover(lista, i, 1), "", "dir", "Mover para frente");
        esq.disabled = i === 0; dir.disabled = i === lista.length - 1;
        cont.append(el("div", { className: "item" }, abre, el("div", { className: "mover" }, esq, dir)));
      } else {
        const sobe = btn("", () => mover(lista, i, -1), "mini", "cima", "Subir"), desce = btn("", () => mover(lista, i, 1), "mini", "baixo", "Descer");
        sobe.disabled = i === 0; desce.disabled = i === lista.length - 1;
        cont.append(el("div", { className: "linha" }, el("span", { className: "num", textContent: i + 1 }),
          el("button", { type: "button", className: "abre", onclick: () => abrirModal(chave, item, o) }, el("b", { textContent: nome }), o.resumo && el("span", { textContent: o.resumo(item) })),
          el("div", { className: "setas" }, sobe, desce)));
      }
    });
    raiz.append(cont);
    return raiz;
  }

  const cartao = (...f) => el("div", { className: "cartao" }, ...f);
  const titulo = (t, s) => [el("h3", { textContent: t }), s && el("p", { className: "sub", textContent: s })];
  const opcoesCat = () => [...dados.categorias, { id: "", nome: "Sem categoria" }];
  function secao(id) {
    const s = dados.secoes[id];
    return cartao(...titulo("Esta parte do site"),
      interruptor(s, "mostrar", "Mostrar no site", "Desligue para esconder sem apagar nada."),
      campo(s, "titulo", "Título"), campo(s, "texto", "Texto abaixo do título"));
  }

  const OPC = {
    produtos: {
      um: "produto", varios: "produtos", grade: true,
      novo: () => ({ nome: "", desc: "", cat: dados.categorias[0]?.id || "", emoji: "✨" }),
      vazio: ["🛍️", "Nenhum produto ainda", "Toque em “Adicionar produto” para começar."],
      campos: (p) => [campo(p, "nome", "Nome do produto"), foto(p, "img", { rotulo: "Foto do produto" }),
        campo(p, "desc", "Descrição", { tipo: "area" }),
        el("div", { className: "dois" }, campo(p, "cat", "Categoria", { tipo: "escolha", opcoes: opcoesCat() }), campo(p, "preco", "Preço (opcional)", { placeholder: "A partir de R$ 25" })),
        emojis(p)],
    },
    portfolio: {
      um: "trabalho", varios: "trabalhos", grade: true,
      novo: () => ({ nome: "", cat: dados.categorias[0]?.id || "", emoji: "✨" }),
      vazio: ["📸", "Nenhum trabalho ainda", "Mostre o que você já fez, com fotos."],
      campos: (p) => [campo(p, "nome", "Nome do trabalho"), foto(p, "img", { rotulo: "Foto do trabalho" }),
        campo(p, "cat", "Categoria", { tipo: "escolha", opcoes: opcoesCat() }), emojis(p)],
    },
    depoimentos: {
      um: "depoimento", varios: "depoimentos", resumo: (i) => i.desc,
      novo: () => ({ nome: "", desc: "" }),
      vazio: ["⭐", "Nenhum depoimento ainda", "Coloque só opiniões de clientes de verdade. Sem nenhuma, esta parte fica escondida."],
      campos: (i) => [campo(i, "nome", "Nome do cliente"), campo(i, "desc", "O que o cliente disse", { tipo: "area" })],
    },
    faq: {
      um: "pergunta", varios: "perguntas", resumo: (i) => i.desc,
      novo: () => ({ nome: "", desc: "" }),
      vazio: ["❓", "Nenhuma pergunta ainda", "Responda as dúvidas que os clientes mais fazem."],
      campos: (i) => [campo(i, "nome", "Pergunta"), campo(i, "desc", "Resposta", { tipo: "area" })],
    },
    passos: {
      um: "passo", varios: "passos", resumo: (i) => i.desc,
      novo: () => ({ nome: "", desc: "" }),
      vazio: ["🔢", "Nenhum passo ainda", "Explique como o cliente faz uma encomenda."],
      campos: (i) => [campo(i, "nome", "Nome do passo"), campo(i, "desc", "Explicação", { tipo: "area" })],
    },
    materiais: {
      um: "material", varios: "materiais", resumo: (i) => i.desc,
      novo: () => ({ nome: "", desc: "" }),
      vazio: ["🧱", "Nenhum material ainda", "Conte quais materiais você usa."],
      campos: (i) => [campo(i, "nome", "Material"), campo(i, "desc", "Explicação", { tipo: "area" })],
    },
  };

  function categorias() {
    const lista = el("div", { className: "categorias" });
    dados.categorias.forEach((c, i) => {
      const inp = el("input", { value: c.nome, placeholder: "Nome da categoria", oninput: () => { c.nome = inp.value; mudou(); } });
      inp.setAttribute("aria-label", "Nome da categoria");
      lista.append(el("div", { className: "cat-linha" }, inp, btn("", async () => {
        if (!(await perguntar("Apagar categoria?", `"${c.nome || "Esta categoria"}" some dos filtros. Os itens dela continuam no site.`, "Apagar"))) return;
        dados.categorias.splice(i, 1); mudou(); desenhar();
      }, "perigo icone-btn", "lixo", "Apagar categoria")));
    });
    return cartao(...titulo("Categorias", "São os botões que filtram os produtos e o portfólio."), lista,
      el("div", { style: "margin-top:14px" }, btn("Adicionar categoria", () => { dados.categorias.push({ id: "c" + Date.now(), nome: "" }); mudou(); desenhar(); document.querySelector(".categorias .cat-linha:last-child input")?.focus(); }, "", "mais")));
  }

  /* ---------- início ---------- */
  function inicio() {
    const fone = soNumeros(dados.whatsapp);
    const P = window.SITE_PADRAO;
    const tarefas = [
      { ok: fone.length >= 10 && fone !== soNumeros(P.whatsapp), t: "Colocar o WhatsApp verdadeiro", d: "Os botões “Pedir orçamento” levam para este número.", ir: "contato" },
      { ok: !!dados.email && !/exemplo/i.test(dados.email), t: "Colocar o e-mail verdadeiro", ir: "contato" },
      { ok: !!dados.cidade && dados.cidade !== P.cidade, t: "Informar a cidade", ir: "contato" },
      { ok: !!dados.instagram && dados.instagram !== P.instagram, t: "Conferir o Instagram", ir: "contato" },
      { ok: dados.produtos.some((p) => p.img), t: "Colocar fotos nos produtos", d: "Com foto o produto vende mais.", ir: "produtos" },
      { ok: dados.portfolio.some((p) => p.img), t: "Colocar fotos no portfólio", ir: "portfolio" },
      { ok: dados.depoimentos.length > 0, t: "Adicionar depoimentos de clientes", d: "Só de clientes de verdade.", ir: "depoimentos" },
    ];
    const feitas = tarefas.filter((t) => t.ok).length;
    const linhas = tarefas.map((t) => {
      const m = el("span", { className: "marca" }); if (t.ok) m.innerHTML = icone("ok");
      return el("div", { className: "tarefa" + (t.ok ? " feita" : "") }, m,
        el("div", { className: "texto" }, t.t, t.d && !t.ok && el("small", { textContent: t.d })),
        !t.ok && btn("Resolver", () => navegar(t.ir), "mini"));
    });
    const atalho = (ic, txt, fn) => { const a = el("button", { type: "button", className: "atalho", onclick: fn }); a.innerHTML = `<span class="circulo">${icone(ic)}</span>`; a.append(txt); return a; };
    return [
      el("div", { className: "boas-vindas" }, el("h2", { textContent: "Olá! 👋" }), el("p", { textContent: `Aqui você muda tudo no site do ${dados.marca}: textos, fotos, produtos e contatos. É só escolher uma parte no menu, editar e clicar em “Publicar alterações”.` })),
      el("div", { className: "atalhos" },
        atalho("mais", "Adicionar produto", () => { navegar("produtos"); criar("produtos", OPC.produtos); }),
        atalho("contato", "Trocar WhatsApp", () => navegar("contato")),
        atalho("imagem", "Adicionar ao portfólio", () => { navegar("portfolio"); criar("portfolio", OPC.portfolio); }),
        atalho("paleta", "Mudar cores e logo", () => navegar("aparencia"))),
      cartao(...titulo(feitas === tarefas.length ? "Tudo pronto! 🎉" : "Para o site ficar completo", `${feitas} de ${tarefas.length} passos feitos`),
        el("div", { className: "progresso" }, el("span", { style: `width:${Math.round((feitas / tarefas.length) * 100)}%` })), ...linhas),
      cartao(...titulo("Seu site em números"), el("div", { className: "numeros" },
        ...[["produtos", "produtos"], ["portfolio", "trabalhos no portfólio"], ["faq", "perguntas respondidas"], ["depoimentos", "depoimentos"]]
          .map(([k, r]) => el("div", { className: "numero" }, el("b", { textContent: dados[k].length }), el("span", { textContent: r }))))),
    ];
  }

  /* ---------- abas ---------- */
  const ABAS = [
    { id: "inicio", nome: "Início", ic: "inicio", titulo: "Início", montar: inicio },
    { grupo: "Conteúdo do site" },
    { id: "topo", nome: "Começo da página", ic: "topo", ancora: "inicio", titulo: "Começo da página", intro: "A primeira coisa que o visitante vê.", montar: () => [
      cartao(...titulo("Textos"), campo(dados, "heroEtiqueta", "Frase pequena de cima"), campo(dados, "heroTitulo", "Título grande", { tipo: "area" }),
        campo(dados, "heroDestaque", "Palavra do título que fica colorida", { dica: "Precisa estar escrita igual no título." }), campo(dados, "heroTexto", "Texto de apresentação", { tipo: "area" })),
      cartao(...titulo("Foto principal"), foto(dados, "fotoCapa", { rotulo: "Foto principal", podeTirar: false })),
      cartao(...titulo("Botões e vantagens"), el("div", { className: "dois" }, campo(dados, "botaoPrincipal", "Botão principal"), campo(dados, "botaoSecundario", "Botão secundário")),
        campo(dados, "vantagens", "Vantagens", { tipo: "lista", dica: "Uma por linha." }))] },
    { id: "produtos", nome: "Produtos", ic: "produtos", ancora: "produtos", titulo: "Produtos", intro: "O que você vende. Toque em um produto para editar.", montar: () => [secao("produtos"), colecao("produtos", OPC.produtos), categorias()] },
    { id: "portfolio", nome: "Portfólio", ic: "imagem", ancora: "portfolio", titulo: "Portfólio", intro: "Fotos de trabalhos já feitos.", montar: () => [secao("portfolio"), colecao("portfolio", OPC.portfolio)] },
    { id: "depoimentos", nome: "Depoimentos", ic: "estrela", ancora: "depoimentos", titulo: "Depoimentos", intro: "O que os clientes dizem.", montar: () => [secao("depoimentos"), colecao("depoimentos", OPC.depoimentos)] },
    { id: "faq", nome: "Perguntas", ic: "ajuda", ancora: "faq", titulo: "Perguntas frequentes", intro: "Dúvidas comuns dos clientes.", montar: () => [secao("faq"), colecao("faq", OPC.faq)] },
    { id: "passos", nome: "Como funciona", ic: "passos", ancora: "como-funciona", titulo: "Como funciona", intro: "Os passos de uma encomenda.", montar: () => [secao("passos"), colecao("passos", OPC.passos)] },
    { id: "materiais", nome: "Materiais", ic: "camadas", ancora: "materiais", titulo: "Materiais", intro: "Os materiais que você usa.", montar: () => [secao("materiais"), colecao("materiais", OPC.materiais)] },
    { id: "orcamento", nome: "Orçamento", ic: "form", ancora: "orcamento", titulo: "Pedido de orçamento", intro: "O formulário que abre o WhatsApp com a mensagem pronta.", montar: () => [secao("orcamento"),
      cartao(...titulo("Tipos de produto"), campo(dados, "tiposFormulario", "Opções que o cliente pode escolher", { tipo: "lista", dica: "Uma por linha." }))] },
    { grupo: "Configurações" },
    { id: "contato", nome: "Contato", ic: "contato", ancora: "orcamento", titulo: "Contato", intro: "Como o cliente fala com você.", montar: () => [
      cartao(el("div", { className: "dois" }, campo(dados, "whatsapp", "WhatsApp", { tipo: "tel", inputmode: "tel", dica: "Com DDD. Ex.: 11 98888-7777" }),
        campo(dados, "instagram", "Instagram", { dica: "Só o nome do perfil, sem @." })),
        el("div", { className: "dois" }, campo(dados, "email", "E-mail", { tipo: "email" }), campo(dados, "cidade", "Cidade")),
        campo(dados, "horario", "Horário de atendimento"))] },
    { id: "aparencia", nome: "Aparência", ic: "paleta", ancora: "inicio", titulo: "Aparência", intro: "Nome, logo e cor do site.", montar: () => [
      cartao(...titulo("Marca"), campo(dados, "marca", "Nome da marca"), foto(dados, "logo", { rotulo: "Logo", podeTirar: false })),
      cartao(...titulo("Cor de destaque", "Usada em botões e detalhes."), el("div", { className: "linha-cor" }, campo(dados, "corDestaque", "", { tipo: "color" }))),
      cartao(...titulo("Textos gerais"), campo(dados, "slogan", "Frase do rodapé"), campo(dados, "tituloAba", "Título da aba do navegador", { dica: "Também aparece no Google." }))] },
    { id: "conta", nome: "Conta e ajuda", ic: "conta", titulo: "Conta e ajuda", montar: () => {
      const desfazer = btn("Voltar para a publicação anterior", async () => {
        if (!(await perguntar("Voltar uma versão?", "O painel traz de volta a versão anterior. Depois é só clicar em Publicar alterações.", "Voltar", false))) return;
        dados = juntarConteudo(anterior); mudou(); desenhar(); aviso("Versão anterior carregada. Publique para valer.");
      }, "", "voltar");
      desfazer.disabled = !anterior;
      const itens = [cartao(...titulo("Publicou algo errado?", "Volte para a publicação de antes."), desfazer)];
      if (banco.online) {
        const senha = el("input", { type: "password", autocomplete: "new-password", minLength: 8, placeholder: "Pelo menos 8 caracteres" });
        itens.push(cartao(...titulo("Trocar senha"), el("label", { className: "campo" }, "Nova senha", senha),
          btn("Trocar senha", async () => {
            if (senha.value.length < 8) return aviso("A senha precisa ter pelo menos 8 caracteres.", "erro");
            try { await banco.trocarSenha(senha.value); senha.value = ""; aviso("Senha trocada!"); } catch (e) { aviso("Não consegui trocar: " + e.message, "erro"); }
          }, "primario")));
      }
      return itens;
    } },
  ];
  const abaAtual = () => ABAS.find((a) => a.id === aba);

  function navegar(id) {
    aba = id; fecharMenu(); desenhar(); scrollTo(0, 0); rolarPrevia();
  }

  function desenhar() {
    const a = abaAtual();
    $("#titulo").textContent = a.titulo;
    $("#nomeMarca").textContent = dados.marca;
    $("#menu").replaceChildren(...ABAS.map((x) => {
      if (x.grupo) return el("div", { className: "menu-grupo", textContent: x.grupo });
      const b = el("button", { type: "button", className: "menu-item", onclick: () => navegar(x.id) });
      b.insertAdjacentHTML("afterbegin", icone(x.ic)); b.append(x.nome);
      b.setAttribute("aria-current", x.id === aba);
      return b;
    }));
    const y = scrollY;
    $("#conteudo").replaceChildren(...[a.intro && el("p", { className: "intro", textContent: a.intro }), ...a.montar()].filter(Boolean));
    scrollTo(0, y);
    mostrarEstado();
  }

  /* ---------- menu no celular ---------- */
  const fecharMenu = () => { $("#lateral").classList.remove("aberta"); $("#fundoMenu").classList.remove("aberto"); };
  $("#abrirMenu").onclick = () => { $("#lateral").classList.add("aberta"); $("#fundoMenu").classList.add("aberto"); };
  $("#fundoMenu").onclick = fecharMenu;

  /* ---------- prévia ao lado ---------- */
  let rolagem = null;
  const quadro = $("#quadro");
  const previaAtiva = () => !$("#previa").hidden;
  function escreverPrevia() { try { localStorage.setItem("selmir_previa", JSON.stringify(dados)); } catch { /* sem espaço: segue sem prévia */ } }
  function recarregarQuadro() { try { rolagem = quadro.contentWindow.scrollY; quadro.contentWindow.location.reload(); } catch { quadro.src = "index.html?previa=1"; } }
  function agendarPrevia() { if (!previaAtiva()) return; clearTimeout(temporizador); temporizador = setTimeout(() => { escreverPrevia(); recarregarQuadro(); }, 700); }
  function rolarPrevia() {
    const a = abaAtual();
    if (!previaAtiva() || !a.ancora) return;
    rolagem = null;
    try { quadro.contentDocument.getElementById(a.ancora)?.scrollIntoView(); } catch { /* ainda carregando */ }
  }
  quadro.addEventListener("load", () => { if (rolagem != null) quadro.contentWindow.scrollTo(0, rolagem); else rolarPrevia(); });
  function alternarPrevia(ligar) {
    $("#previa").hidden = !ligar;
    $("#area").classList.toggle("com-previa", ligar);
    const b = $("#alternarPrevia");
    b.innerHTML = icone("olho") + (ligar ? "Esconder prévia" : "Mostrar prévia");
    if (ligar) { escreverPrevia(); rolagem = null; quadro.src = "index.html?previa=1"; }
  }
  $("#alternarPrevia").onclick = () => alternarPrevia(!previaAtiva());

  /* ---------- publicar ---------- */
  async function publicar() {
    if (enviando) return aviso("Espere a foto terminar de enviar.", "erro");
    for (const id of ["#salvar", "#salvar2"]) $(id).disabled = true;
    $("#estado").className = "pilula ocupado"; $("#estado").textContent = "Publicando…";
    try {
      const antes = (await banco.carregar()).dados;
      await banco.salvar(dados);
      anterior = antes; sujo = false;
      aviso("Publicado! O site já está atualizado.");
    } catch (e) {
      aviso("Não consegui publicar: " + e.message + " Suas alterações continuam na tela.", "erro");
    }
    mostrarEstado();
    if (aba === "conta" || aba === "inicio") desenhar();
  }
  for (const id of ["#salvar", "#salvar2"]) { $(id).innerHTML = icone("publicar") + "Publicar alterações"; $(id).onclick = publicar; }
  $("#verSite").innerHTML = icone("externo") + "Ver site";
  $("#abrirMenu").innerHTML = icone("menu");
  $("#sair").innerHTML = icone("sair") + "Sair";
  $("#sair").onclick = async () => {
    if (sujo && !(await perguntar("Sair sem publicar?", "Você tem alterações que ainda não foram publicadas. Elas serão perdidas.", "Sair mesmo"))) return;
    sujo = false; banco.sair(); location.reload();
  };
  addEventListener("beforeunload", (e) => { if (sujo) e.preventDefault(); });
  addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); if (sujo) publicar(); } });

  /* ---------- entrada ---------- */
  async function abrir() {
    try {
      const atual = await banco.carregar();
      dados = juntarConteudo(atual.dados);
      anterior = atual.anterior;
    } catch (e) {
      // Não abre com o conteúdo padrão: publicar por cima apagaria o que já foi feito.
      document.body.textContent = "Não consegui carregar o site agora. Verifique a internet e recarregue a página.";
      return;
    }
    $("#entrada").hidden = true;
    $("#app").hidden = false;
    $("#avisoTeste").hidden = banco.online;
    desenhar();
    alternarPrevia(innerWidth >= 1280);
  }

  $("#verSenha").onclick = () => {
    const i = $("#login").elements.senha, ver = i.type === "password";
    i.type = ver ? "text" : "password";
    $("#verSenha").textContent = ver ? "Ocultar" : "Mostrar";
  };
  $("#login").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target.elements, b = $("#btnEntrar");
    $("#erroLogin").textContent = ""; b.disabled = true; b.textContent = "Entrando…";
    try { await banco.entrar(f.email.value.trim(), f.senha.value); await abrir(); }
    catch (erro) { $("#erroLogin").textContent = erro.message === "Invalid login credentials" ? "E-mail ou senha incorretos." : erro.message; }
    b.disabled = false; b.textContent = "Entrar";
  };

  if (banco.logado()) abrir(); else $("#entrada").hidden = false;
})();
