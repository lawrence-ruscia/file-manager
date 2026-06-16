import { PrismaClient, Prisma } from './generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = process.env['DATABASE_URL'];

const prismaSingleton = () => {
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({
    adapter,
    log:
      process.env['NODE_ENV'] === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error', 'warn'],
    errorFormat: process.env.NODE_ENV === 'development' ? 'pretty' : 'colorless',
  });
};

// Declare the type on globalThis to prevent TypeScript errors
declare global {
  var prismaGlobal: ReturnType<typeof prismaSingleton> | undefined;
}

// If the global instance doesn't exist, create it. Otherwise, reuse it
const prisma = globalThis.prismaGlobal ?? prismaSingleton();

export { prisma };

// Used to access to models, enums, and input types without exposing PrismaClient
export type * from './generated/prisma/client';

// Used to access helper types like Prisma.UserUpdateInput
export { Prisma };

// In development, stored the instance of globalThis so it survives hot-reloads
if (process.env.NODE_ENV !== 'production') {
  globalThis.prismaGlobal = prisma;
}
