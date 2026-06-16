import { z } from 'zod';

export const validateEnv = (schema: z.ZodObject, envData: unknown) => {
  const result = schema.safeParse(envData);

  if (!result.success) {
    console.error('Invalid environment variable: ', z.prettifyError(result.error));
    process.exit(1); // Crash early
  }

  return result.data;
};
