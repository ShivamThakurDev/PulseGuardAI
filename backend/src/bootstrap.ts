import { query } from "./db";
import { setDatabaseAvailability } from "./store";

export async function bootstrapDatabase(): Promise<void> {
  try {
    await query(`
      create table if not exists app_users (
        id text primary key,
        full_name text not null,
        age integer,
        care_plan text default 'general',
        created_at timestamptz not null default now()
      );
    `);

    await query(`
      create table if not exists health_events (
        id bigserial primary key,
        user_id text not null references app_users(id) on delete cascade,
        event_type text not null,
        event_time timestamptz not null,
        heart_rate integer,
        blood_glucose double precision,
        systolic_bp integer,
        diastolic_bp integer,
        sleep_hours double precision,
        steps integer,
        symptom_severity integer,
        medication_taken boolean,
        stress_level integer,
        adherence_status text,
        created_at timestamptz not null default now()
      );
    `);

    await query(`
      create index if not exists idx_health_events_user_time
      on health_events(user_id, event_time desc);
    `);

    await query(`
      create table if not exists weekly_summaries (
        user_id text primary key references app_users(id) on delete cascade,
        generated_at timestamptz not null default now(),
        payload jsonb not null
      );
    `);

    await query(`
      create table if not exists alert_cases (
        id uuid primary key,
        user_id text not null references app_users(id) on delete cascade,
        status text not null,
        risk_level text not null,
        risk_probability double precision not null,
        reason_signals jsonb not null,
        summary text not null,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now(),
        acknowledged_at timestamptz,
        resolved_at timestamptz
      );
    `);

    await query(`
      create index if not exists idx_alert_cases_user_updated
      on alert_cases(user_id, updated_at desc);
    `);

    setDatabaseAvailability(true);
  } catch (error) {
    setDatabaseAvailability(false);
    console.warn("PostgreSQL unavailable. Falling back to in-memory demo storage.");
    console.warn(error);
  }
}
