import { PrismaClient, type Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { demoThemeSchema } from "../src/lib/demo-theme";

const prisma = new PrismaClient();
const themeSchemaJson = demoThemeSchema as unknown as Prisma.InputJsonValue;

async function main() {
  const adminPasswordHash = await bcrypt.hash("admin12345", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@diggiart.local" },
    update: {},
    create: {
      email: "admin@diggiart.local",
      passwordHash: adminPasswordHash,
      name: "Admin",
      isAdmin: true,
    },
  });

  const customerPasswordHash = await bcrypt.hash("demo12345", 12);
  const customer = await prisma.user.upsert({
    where: { email: "demo@diggiart.local" },
    update: {},
    create: {
      email: "demo@diggiart.local",
      passwordHash: customerPasswordHash,
      name: "Demo Kullanıcı",
    },
  });

  const theme = await prisma.theme.upsert({
    where: { slug: "zarif-bahce" },
    update: {
      schema: themeSchemaJson,
      publishedSchema: themeSchemaJson,
      status: "published",
    },
    create: {
      name: "Zarif Bahçe",
      slug: "zarif-bahce",
      status: "published",
      schema: themeSchemaJson,
      publishedSchema: themeSchemaJson,
    },
  });

  const invitation = await prisma.invitation.upsert({
    where: { slug: "elif-ve-kaan" },
    update: {},
    create: {
      userId: customer.id,
      themeId: theme.id,
      slug: "elif-ve-kaan",
      brideName: "Elif",
      groomName: "Kaan",
      weddingDate: new Date("2026-09-20T18:00:00.000Z"),
      venueName: "Bahçe Davet Salonu",
      venueAddress: "Sarıyer, İstanbul",
      storyText: "2019 yılında bir arkadaş buluşmasında tanıştık ve o günden beri ayrılmadık.",
      language: "tr",
      customStyles: { primaryColor: "#c94a5c", font: "Cormorant Garamond" },
      status: "published",
      publishedAt: new Date(),
      timelineItems: {
        create: [
          { time: "18:00", title: "Kokteyl", sortOrder: 0 },
          { time: "19:00", title: "Tören", sortOrder: 1 },
          { time: "20:00", title: "Yemek", sortOrder: 2 },
          { time: "21:30", title: "Dans", sortOrder: 3 },
        ],
      },
      menuItems: {
        create: [
          { category: "Başlangıç", name: "Mevsim Salata", sortOrder: 0 },
          { category: "Ana Yemek", name: "Izgara Levrek", sortOrder: 1 },
          { category: "Ana Yemek", name: "Dana Bonfile", sortOrder: 2 },
          { category: "Tatlı", name: "Cheesecake", sortOrder: 3 },
        ],
      },
      rsvps: {
        create: [
          { guestName: "Ayşe Yılmaz", attending: true, guestCount: 2 },
          { guestName: "Mehmet Demir", attending: false, guestCount: 1, note: "Şehir dışındayım" },
        ],
      },
    },
  });

  console.log({ admin: admin.email, customer: customer.email, theme: theme.slug, invitation: invitation.slug });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
