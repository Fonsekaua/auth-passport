import "dotenv/config";
import { prisma } from "../src/libs/prisma.js";

async function main() {
  const users = [
    { name: "Leon S. Kennedy", email: "leon@prisma.io" },
    {name: "Grace Ashcroft", email: "grace@prisma.io"},
    {name: "Emily Ashcroft", email: "emily@prisma.io"},
    { name: "Oswell E. Spencer", email: "spencer@prisma.io" },
    { name: "Claire Redfield", email: "claire@prisma.io" },
    { name: "Chris Redfield", email: "chris@prisma.io" },
    { name: "Jill Valentine", email: "jill@prisma.io" },
    { name: "Albert Wesker", email: "wesker@prisma.io" },
    { name: "Ada Wong", email: "ada@prisma.io" },
    { name: "Rebecca Chambers", email: "rebecca@prisma.io" },
    { name: "Barry Burton", email: "barry@prisma.io" },
    { name: "Carlos Oliveira", email: "carlos@prisma.io" },
    { name: "Hunk", email: "hunk@prisma.io" },
    { name: "Alexia Ashford", email: "alexia@prisma.io" },
    { name: "Alfred Ashford", email: "alfred@prisma.io" },
  ];

  await prisma.user.createMany({
    data: users.map((user) => ({
      ...user,
      password: "password123",
    })),
    skipDuplicates: true,
  });

  console.log("✅ Seed de Resident Evil executado!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });