-- Quem pode editar o site (só e-mails desta lista)
create table public.admins (email text primary key);
alter table public.admins enable row level security;  -- sem políticas: ninguém lê pela API

create function public.eh_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- Conteúdo do site (uma única linha)
create table public.conteudo (
  id int primary key check (id = 1),
  dados jsonb not null,
  anterior jsonb,
  atualizado_em timestamptz not null default now()
);
alter table public.conteudo enable row level security;
create policy "todos leem" on public.conteudo for select using (true);
create policy "admin cria" on public.conteudo for insert to authenticated with check (public.eh_admin());
create policy "admin altera" on public.conteudo for update to authenticated using (public.eh_admin()) with check (public.eh_admin());

create function public.guardar_anterior() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.anterior := old.dados;
  new.atualizado_em := now();
  return new;
end $$;
create trigger guardar_anterior before update on public.conteudo
  for each row execute function public.guardar_anterior();

-- Fotos (leitura pública pelo endereço; envio só por admin)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 5242880, array['image/webp', 'image/jpeg', 'image/png']);
create policy "admin envia foto" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and public.eh_admin());

-- Permissões de acesso (projetos novos do Supabase não liberam sozinhos).
-- As regras de segurança acima (RLS) continuam decidindo quem pode o quê.
grant select on public.conteudo to anon, authenticated;
grant insert, update on public.conteudo to authenticated;
grant execute on function public.eh_admin() to authenticated;
-- public.admins fica sem permissão de propósito: só a função eh_admin() a consulta.

-- Depois, cadastre o e-mail do Selmir:
-- insert into public.admins (email) values ('email-do-selmir@exemplo.com');
