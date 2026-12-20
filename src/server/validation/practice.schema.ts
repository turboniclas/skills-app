import "server-only";

import { z } from "zod";

export const completeDailySkillSchema = z.object({
  skillId: z.uuid(),
});
