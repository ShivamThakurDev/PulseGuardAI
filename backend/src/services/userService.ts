import { query } from "../db";
import { isDatabaseAvailable, upsertMemoryUser } from "../store";
import { UserProfile } from "../types";

export async function ensureUser(user: UserProfile): Promise<UserProfile> {
  const fullName = user.fullName?.trim() || "Demo Patient";
  const carePlan = user.carePlan?.trim() || "general";

  if (!isDatabaseAvailable()) {
    return upsertMemoryUser({
      id: user.id,
      fullName,
      age: user.age,
      carePlan
    });
  }

  await query(
    `
      insert into app_users (id, full_name, age, care_plan)
      values ($1, $2, $3, $4)
      on conflict (id) do update
      set full_name = excluded.full_name,
          age = excluded.age,
          care_plan = excluded.care_plan
    `,
    [user.id, fullName, user.age ?? null, carePlan]
  );

  return {
    id: user.id,
    fullName,
    age: user.age,
    carePlan
  };
}
