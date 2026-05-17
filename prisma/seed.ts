import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Seed a test user with Pro subscription + license
  const user = await prisma.user.upsert({
    where: { email: "test@trademarket.io" },
    update: {},
    create: {
      email:         "test@trademarket.io",
      name:          "Test Trader",
      emailVerified: true,
    },
  });

  await prisma.subscription.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId:            user.id,
      planId:            "PRO",
      status:            "ACTIVE",
      currentPeriodStart: new Date(),
      currentPeriodEnd:  new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.license.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId:    user.id,
      key:       "TEST-LICENSE-KEY-0001",
      isActive:  true,
      maxDevices: 2,
    },
  });

  console.log("Seed complete — test user:", user.email);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
