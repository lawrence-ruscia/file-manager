import { z } from 'zod';
import { validateEnv } from '@file-manager/shared-utils';

const apiEnvSchema = z.object({
  PORT: z
    .string()
    .default('3000')
    .transform((val) => parseInt(val, 10)),
  DATABASE_URL: z.string(),
  NODE_ENV: z.string().default('development'),
});

export const env = validateEnv(apiEnvSchema, process.env);

export type ApiEnv = z.infer<typeof apiEnvSchema>;
