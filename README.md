# Site Selmir_CS

- Site: `index.html`
- Painel do Selmir: `admin.html`

## Como o Selmir usa o painel
1. Abrir o endereço do site com `/admin.html` no final e entrar com e-mail e senha.
2. Escolher a parte no menu (Produtos, Contato, etc.) e mudar o que quiser.
3. "Ver como vai ficar" mostra antes de publicar.
4. "Salvar e publicar" coloca no ar.
5. Errou? Em "Conta e ajuda" dá para voltar para a publicação anterior.

## Ligar o banco (uma vez só)
1. Criar um projeto no Supabase e rodar `supabase/setup.sql`.
2. Em Authentication, criar o usuário do Selmir e **desativar novos cadastros**.
3. `insert into public.admins (email) values ('email-do-selmir');`
4. Colocar a URL do projeto e a chave publishable em `js/banco-config.js`.

Sem isso o site funciona em **modo teste**: o painel salva só no navegador de quem está usando.

## Publicar
Enviar a pasta para Netlify, Vercel ou GitHub Pages. Edições feitas no painel não exigem publicar de novo.

## Testar no computador
`python -m http.server 8000` e abrir http://localhost:8000 e http://localhost:8000/admin.html
