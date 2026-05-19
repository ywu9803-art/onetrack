create extension if not exists pgcrypto;

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),

  name text not null,
  contact text not null,
  age text not null,
  location text not null,
  education text not null,
  current_life_stage text not null,
  current_player_state text not null,
  current_status text not null,
  languages text,
  experience text not null,
  budget text,
  time_available text,

  current_blockers text[] not null,
  ten_year_fear text[] not null,
  current_problem text,

  core_desires text[] not null,
  alive_feeling text[] not null,
  priority_order text,
  ideal_3_years text not null,

  decision_style text not null,
  execution_style text[] not null,
  stress_response text[] not null,
  learning_style text[] not null,
  energy_pattern text not null,

  potential_areas text[] not null,
  praised_for text[],
  preferred_work_mode text[],

  mission_preference text[] not null,
  future_identity_words text[] not null,
  ten_year_assets text[] not null,
  undesired_life text[],

  archetype_scores jsonb,
  primary_archetype text,
  primary_archetype_label text,
  secondary_archetypes text[],
  archetype_summary text,
  player_type_summary text,
  main_buff text,
  main_debuff text,
  recommended_mission text,

  birth_date date,
  birth_time text,
  birth_time_accuracy text,
  birth_place text,
  birth_calendar_type text,
  gender_for_bazi text,
  bazi_known text,
  bazi_text text,
  metaphysics_preference text,
  bazi_chart_json jsonb,
  bazi_summary text,

  turning_point_story text,
  long_term_interest text,
  desired_judgement text,
  extra text,

  consent boolean not null default false,

  agent_report text,
  processing_status text not null default 'pending',
  error_message text,
  model_used text,
  prompt_version text default 'v0.4-life-mission-archetypes'
);

create index if not exists submissions_created_at_idx on public.submissions (created_at desc);
create index if not exists submissions_processing_status_idx on public.submissions (processing_status);
create index if not exists submissions_primary_archetype_idx on public.submissions (primary_archetype);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_submissions_updated_at on public.submissions;

create trigger set_submissions_updated_at
before update on public.submissions
for each row
execute function public.set_updated_at();

alter table public.submissions enable row level security;
