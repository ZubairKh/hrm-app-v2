import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.feedback.deleteMany();
  await prisma.absenceRequest.deleteMany();
  await prisma.employeeProfile.deleteMany();
  await prisma.user.deleteMany();

  const alice = await prisma.user.create({
    data: { name: "Alice Manager", email: "alice@demo.io", role: Role.MANAGER }
  });
  const bob = await prisma.user.create({
    data: { name: "Bob Employee", email: "bob@demo.io", role: Role.EMPLOYEE }
  });
  const carol = await prisma.user.create({
    data: { name: "Carol Coworker", email: "carol@demo.io", role: Role.COWORKER }
  });

  await prisma.employeeProfile.createMany({
    data: [
      {
        employeeId: bob.id,
        title: "Senior Frontend Engineer",
        department: "Product Engineering",
        skills: "react,typescript,testing",
        bio: "Builder of delightful UIs.",
        phone: "+49 170 000000",
        salary: 90000,
        address: "Berlin, DE",
        dob: new Date("1993-05-12"),
      },
      {
        employeeId: alice.id,
        title: "Engineering Manager",
        department: "Product Engineering",
        skills: "leadership,coaching,architecture",
        bio: "Enabling teams to ship fast.",
        phone: "+49 170 111111",
        salary: 120000,
        address: "Berlin, DE",
        dob: new Date("1989-03-04"),
      },
    ],
  });

  await prisma.feedback.create({
    data: {
      employeeId: bob.id,
      authorId: carol.id,
      content: "Great collaboration on the billing page refresh!",
    },
  });
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

enum Role {
  MANAGER = "MANAGER",
  EMPLOYEE = "EMPLOYEE",
  COWORKER = "COWORKER",
}
