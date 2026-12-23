(async function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // Conteúdo: pré-visualização do painel > banco > padrão
  let salvo = null;
  try {
    if (new URLSearchParams(location.search).has("previa")) salvo = JSON.parse(localStorage.getItem("selmir_previa"));
    else salvo = (await banco.carregar()).dados;
  } catch (e) { console.warn("Usando conteúdo padrão:", e.message); }
  const S = juntarConteudo(salvo);

  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let fone = String(S.whatsapp).replace(/\D/g, "");
  if (fone.length === 10 || fone.length === 11) fone = "55" + fone;
  const wa = (msg) => `https://wa.me/${fone}${msg ? "?text=" + encodeURIComponent(msg) : ""}`;
  const catNome = (id) => (S.categorias.find((c) => c.id === id) || {}).nome || "";

  // Aparência e textos simples
  if (/^#[0-9a-f]{6}$/i.test(S.corDestaque)) document.documentElement.style.setProperty("--blue", S.corDestaque);
  document.title = S.tituloAba;
  $$("[data-t]").forEach((el) => (el.textContent = S[el.dataset.t] ?? ""));
  $$("[data-logo]").forEach((el) => (el.src = S.logo));
  $("#fotoCapa").src = S.fotoCapa;
  const destaque = S.heroDestaque.trim();
  $("#heroTitulo").innerHTML = destaque && S.heroTitulo.includes(destaque)
    ? S.heroTitulo.split(destaque).map(esc).join(`<span class="glow">${esc(destaque)}</span>`)
    : esc(S.heroTitulo);
  $("#vantagens").innerHTML = S.vantagens.filter(Boolean).map((v) => `<li>✔ ${esc(v)}</li>`).join("");
  $("#tipos").innerHTML = S.tiposFormulario.filter(Boolean).map((t) => `<option>${esc(t)}</option>`).join("");

  // Seções: título, texto e mostrar/ocultar
  const listaDe = { passos: S.passos, produtos: S.produtos, materiais: S.materiais, portfolio: S.portfolio, depoimentos: S.depoimentos, faq: S.faq };
  Object.entries(S.secoes).forEach(([id, s]) => {
    const el = $(`[data-secao="${id}"]`);
    const visivel = s.mostrar && !(id in listaDe && !listaDe[id].length);
    el.hidden = !visivel;
    el.querySelector("h2").textContent = s.titulo;
    const sub = el.querySelector(".sub");
    if (sub) { sub.textContent = s.texto; sub.hidden = !s.texto; }
    if (!visivel) $$(`a[href="#${el.id}"]`).forEach((a) => (a.hidden = true));
  });

  // Menu mobile
  const btn = $("#menuBtn"), menu = $("#menu");
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", menu.classList.toggle("open")));
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  });

  $("#steps").innerHTML = S.passos.map((p) => `<li><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p></li>`).join("");

  const thumb = (p) => p.img
    ? `<img class="thumb" src="${esc(p.img)}" alt="${esc(p.nome)}" loading="lazy">`
    : `<div class="thumb" aria-hidden="true">${esc(p.emoji || "✨")}</div>`;

  function comFiltro(barra, grade, itens, card) {
    const usadas = S.categorias.filter((c) => itens.some((p) => p.cat === c.id));
    const render = (cat) => ($(grade).innerHTML = itens.filter((p) => cat === "todos" || p.cat === cat).map(card).join(""));
    const el = $(barra);
    el.innerHTML = [{ id: "todos", nome: "Todos" }, ...usadas].map((c, i) =>
      `<button class="chip" role="tab" data-cat="${esc(c.id)}" aria-selected="${i === 0}">${esc(c.nome)}</button>`).join("");
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      el.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-selected", x === b));
      render(b.dataset.cat);
    });
    render("todos");
  }

  comFiltro("#filtrosProdutos", "#produtos-grid", S.produtos, (p) => `
    <article class="card">${thumb(p)}
      <div class="card-body">
        ${catNome(p.cat) ? `<span class="tag">${esc(catNome(p.cat))}</span>` : ""}
        <h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p>
        ${p.preco ? `<strong class="preco">${esc(p.preco)}</strong>` : ""}
        <a class="link" target="_blank" rel="noopener" href="${esc(wa("Olá! Tenho interesse em: " + p.nome))}">Pedir orçamento →</a>
      </div>
    </article>`);

  comFiltro("#filtrosPortfolio", "#portfolio-grid", S.portfolio, (p) =>
    `<article class="card">${thumb(p)}<div class="card-body"><h3>${esc(p.nome)}</h3></div></article>`);

  $("#materiais-grid").innerHTML = S.materiais.map((m) =>
    `<article class="card mat"><div class="card-body"><h3>${esc(m.nome)}</h3><p>${esc(m.desc)}</p></div></article>`).join("");

  $("#depoimentos-grid").innerHTML = S.depoimentos.map((d) =>
    `<article class="card quote"><div class="card-body"><p>“${esc(d.desc)}”</p><small>${esc(d.nome)}</small></div></article>`).join("");

  $("#faq-list").innerHTML = S.faq.map((f) => `<details><summary>${esc(f.nome)}</summary><p>${esc(f.desc)}</p></details>`).join("");

  $("#formOrcamento").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target.elements;
    let ok = true;
    ["nome", "desc"].forEach((n) => {
      const vazio = !f[n].value.trim();
      f[n].classList.toggle("err", vazio);
      if (vazio) ok = false;
    });
    if (!ok) return;
    const linhas = ["Olá! Gostaria de um orçamento.", `Nome: ${f.nome.value.trim()}`, `Tipo: ${f.tipo.value}`, `Quantidade: ${f.qtd.value || 1}`];
    if (f.material.value.trim()) linhas.push(`Material/cor: ${f.material.value.trim()}`);
    linhas.push(`Ideia: ${f.desc.value.trim()}`);
    window.open(wa(linhas.join("\n")), "_blank", "noopener");
  });

  const insta = String(S.instagram).replace(/^.*instagram\.com\//, "").replace(/[@/\s]/g, "");
  $("#footContato").innerHTML = `
    <li><a target="_blank" rel="noopener" href="${esc(wa("Olá!"))}">WhatsApp</a></li>
    ${insta ? `<li><a target="_blank" rel="noopener" href="https://instagram.com/${esc(insta)}">@${esc(insta)}</a></li>` : ""}
    ${S.email ? `<li><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>` : ""}
    <li>${esc(S.cidade)}</li><li>${esc(S.horario)}</li>`;
  $("#waFloat").href = wa("Olá! Vim pelo site.");
  $("#ano").textContent = new Date().getFullYear();

  document.body.classList.remove("carregando");
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
