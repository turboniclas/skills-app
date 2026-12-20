import "server-only";

import { z } from "zod";

export const requestLoginCodeSchema = z.object({
  email: z.email("Bitte gib eine gültige E-Mail-Adresse ein.").trim().toLowerCase(),
});

export const verifyLoginCodeSchema = z.object({
  email: z.email().trim().toLowerCase(),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Der Code hat 6 Ziffern."),
});
