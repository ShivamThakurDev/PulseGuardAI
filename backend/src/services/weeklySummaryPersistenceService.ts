import { query } from "../db";
import {
  getMemoryStoredWeeklySummary,
  isDatabaseAvailable,
  setMemoryStoredWeeklySummary
} from "../store";
import { WeeklySummaryResponse } from "../types";

type WeeklySummaryRow = {
  payload: WeeklySummaryResponse;
};

export async function getStoredWeeklySummary(userId: string): Promise<WeeklySummaryResponse | null> {
  if (!isDatabaseAvailable()) {
    return getMemoryStoredWeeklySummary(userId);
  }

  const result = await query<WeeklySummaryRow>(
    `
      select payload
      from weekly_summaries
      where user_id = $1
    `,
    [userId]
  );

  return result.rows[0]?.payload ?? null;
}

export async function persistWeeklySummary(summary: WeeklySummaryResponse): Promise<void> {
  if (!isDatabaseAvailable()) {
    setMemoryStoredWeeklySummary(summary.userId, summary);
    return;
  }

  await query(
    `
      insert into weekly_summaries (user_id, generated_at, payload)
      values ($1, $2::timestamptz, $3::jsonb)
      on conflict (user_id) do update
      set generated_at = excluded.generated_at,
          payload = excluded.payload
    `,
    [summary.userId, summary.generatedAt, JSON.stringify(summary)]
  );
}
