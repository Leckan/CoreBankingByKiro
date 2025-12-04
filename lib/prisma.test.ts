import { prisma } from './prisma';

describe('Prisma Client', () => {
  it('should connect to the database', async () => {
    // Simple connection test
    await expect(prisma.$connect()).resolves.not.toThrow();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });
});
