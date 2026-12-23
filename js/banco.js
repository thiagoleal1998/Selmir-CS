/* Acesso ao Supabase por fetch (sem bibliotecas). Sem configuração, usa o navegador (modo teste). */
(function () {
  const { url, chave } = window.BANCO;
  const online = Boolean(url && chave);
  const LOCAL = "selmir_teste", SESSAO = "selmir_sessao";
  const ler = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const gravar = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  async function pedir(caminho, opcoes = {}, token) {
    const r = await fetch(url + caminho, {
      ...opcoes,
      headers: { apikey: chave, ...(token ? { Authorization: "Bearer " + token } : {}), ...opcoes.headers },
    });
    const corpo = await r.json().catch(() => null);
    if (!r.ok) throw new Error((corpo && (corpo.msg || corpo.message || corpo.error_description)) || "Erro " + r.status);
    return corpo;
  }
  const json = (dados, method = "POST", extra = {}) => ({ method, body: JSON.stringify(dados), headers: { "Content-Type": "application/json", ...extra } });

  function guardarSessao(s) {
    gravar(SESSAO, { access: s.access_token, refresh: s.refresh_token, expira: Date.now() + s.expires_in * 1000 });
  }
  async function token() {
    let s = ler(SESSAO);
    if (!s) throw new Error("Sessão encerrada. Entre novamente.");
    if (Date.now() > s.expira - 60000) {
      guardarSessao(await pedir("/auth/v1/token?grant_type=refresh_token", json({ refresh_token: s.refresh })));
      s = ler(SESSAO);
    }
    return s.access;
  }

  window.banco = {
    online,
    logado: () => !online || Boolean(ler(SESSAO)),
    sair: () => localStorage.removeItem(SESSAO),
    async entrar(email, senha) {
      guardarSessao(await pedir("/auth/v1/token?grant_type=password", json({ email, password: senha })));
      const admin = await pedir("/rest/v1/rpc/eh_admin", json({}), await token());
      if (!admin) { this.sair(); throw new Error("Esta conta não tem permissão para editar o site."); }
    },
    async trocarSenha(senha) {
      await pedir("/auth/v1/user", json({ password: senha }, "PUT"), await token());
    },
    /* Devolve { dados, anterior } */
    async carregar() {
      if (!online) return ler(LOCAL) || { dados: null, anterior: null };
      const controle = new AbortController();
      const limite = setTimeout(() => controle.abort(), 6000);
      try {
        const linhas = await pedir("/rest/v1/conteudo?id=eq.1&select=dados,anterior", { signal: controle.signal });
        return linhas[0] || { dados: null, anterior: null };
      } finally { clearTimeout(limite); }
    },
    async salvar(dados) {
      if (!online) return gravar(LOCAL, { dados, anterior: (ler(LOCAL) || {}).dados || null });
      const r = await pedir("/rest/v1/conteudo?on_conflict=id",
        json({ id: 1, dados }, "POST", { Prefer: "resolution=merge-duplicates,return=representation" }), await token());
      if (!r || !r.length) throw new Error("O banco não aceitou a gravação.");
    },
    /* Recebe um Blob já reduzido; devolve o endereço da foto */
    async enviarFoto(blob) {
      if (!online) {
        return new Promise((ok, falha) => {
          const f = new FileReader();
          f.onload = () => ok(f.result);
          f.onerror = falha;
          f.readAsDataURL(blob);
        });
      }
      const ext = blob.type === "image/webp" ? "webp" : blob.type === "image/png" ? "png" : "jpg";
      const nome = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      await pedir("/storage/v1/object/fotos/" + nome, { method: "POST", body: blob, headers: { "Content-Type": blob.type } }, await token());
      return `${url}/storage/v1/object/public/fotos/${nome}`;
    },
  };

  /* Junta o conteúdo salvo com o padrão (para campos novos não ficarem vazios). */
  window.juntarConteudo = (salvo) => {
    const base = JSON.parse(JSON.stringify(window.SITE_PADRAO));
    if (!salvo) return base;
    const secoes = {};
    Object.keys(base.secoes).forEach((k) => (secoes[k] = { ...base.secoes[k], ...(salvo.secoes || {})[k] }));
    return { ...base, ...salvo, secoes };
  };
})();
