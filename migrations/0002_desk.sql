-- Shared daily briefing. Unowned public copy — no personal data.
create table if not exists desk_briefings (
  day        date primary key,
  payload    jsonb not null,
  created_at timestamptz not null default now()
);
