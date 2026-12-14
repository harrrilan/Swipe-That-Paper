create table public.papers (
  id bigint generated always as identity primary key,
  doi text not null unique check (doi = lower(doi)),
  title text not null,
  authors text not null,
  journal text not null,
  year integer not null,
  domain text not null,
  url text not null unique check (url like 'https://%'),
  source_basis text not null check (source_basis in ('abstract','full_text')),
  headline text not null,
  summary jsonb not null check (jsonb_typeof(summary) = 'array' and jsonb_array_length(summary) > 0),
  art text
);
alter table public.papers enable row level security;
revoke all on public.papers from public, anon, authenticated;
grant select on public.papers to anon, authenticated;
create policy "Public paper catalog" on public.papers for select to anon, authenticated using (true);
