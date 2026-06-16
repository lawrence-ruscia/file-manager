import { z } from 'zod';

export const webEnvSchema = z.object({
  VITE_API_URL: z.url().default('http://localhost:3000'),
});

export const result = webEnvSchema.safeParse(import.meta.env);

if (!result.success) {
  throw new Error(`Frontend Env Validation Failed: ${z.prettifyError(result.error)}`);
}

export const env = result.data;
