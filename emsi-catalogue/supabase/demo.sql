-- Projet de démonstration vide uniquement. Les commandes sont partagées.
create table public.commandes (
  id text primary key,
  date text not null,
  total numeric not null,
  contenu jsonb not null
);
alter table public.commandes enable row level security;
grant select, insert, delete on public.commandes to anon;
create policy lecture_demo on public.commandes for select to anon using (true);
create policy ajout_demo on public.commandes for insert to anon with check (true);
create policy suppression_demo on public.commandes for delete to anon using (true);
