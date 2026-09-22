-- Daily Moonshot abundance edition. Unowned public copy. No personal data.
create table if not exists journal_editions (
  day        date primary key,
  payload    jsonb not null,
  created_at timestamptz not null default now()
);
