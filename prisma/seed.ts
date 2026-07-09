import { PrismaClient, type Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import type { BuilderThemeSchema, ThemeElement } from "../src/lib/builder-schema";

const prisma = new PrismaClient();

function text(
  id: string,
  boundTo: string | null,
  content: string,
  x: number,
  y: number,
  width: number,
  fontSize: number,
  extra: Partial<ThemeElement["style"]> = {},
): ThemeElement {
  return {
    id,
    type: "text",
    boundTo,
    content,
    src: "",
    href: "",
    position: { x, y, width, height: fontSize * 1.6, rotate: 0, zIndex: 1 },
    style: {
      fontFamily: "Cormorant Garamond",
      fontSize,
      color: "#2b2320",
      fontWeight: 400,
      align: "center",
      ...extra,
    },
    customerPermissions: { canEditColor: true, canEditFont: false },
    hideOnMobile: false,
  };
}

function image(id: string, boundTo: string, x: number, y: number, width: number, height: number): ThemeElement {
  return {
    id,
    type: "image",
    boundTo,
    content: "",
    src: "",
    href: "",
    position: { x, y, width, height, rotate: 0, zIndex: 1 },
    style: { objectFit: "cover", borderRadius: 8 },
    customerPermissions: {},
    hideOnMobile: false,
  };
}

const seedThemeSchema: BuilderThemeSchema = {
  version: 1,
  sections: [
    {
      id: "sec_hero",
      type: "hero",
      order: 0,
      hidden: false,
      background: { type: "color", value: "#faf6f0" },
      height: "100vh",
      elements: [
        text("el_hero_subtitle", null, "Toyumuza dəvətlisiniz", 420, 260, 600, 20, { color: "#a8354a" }),
        text("el_hero_bride", "brideName", "Gəlin", 220, 310, 400, 64),
        text("el_hero_amp", null, "&", 690, 320, 60, 40),
        text("el_hero_groom", "groomName", "Bəy", 820, 310, 400, 64),
        text("el_hero_date", "weddingDate", "Tarix", 420, 440, 600, 22),
        text("el_hero_venue", "venueName", "Məkan", 420, 480, 600, 18, { fontWeight: 300 }),
      ],
    },
    {
      id: "sec_story",
      type: "blank",
      order: 1,
      hidden: false,
      background: { type: "color", value: "#ffffff" },
      height: "60vh",
      elements: [
        text("el_story_title", null, "Hekayəmiz", 520, 80, 400, 36, { color: "#a8354a" }),
        text("el_story_body", "storyText", "Hekayə mətni", 320, 160, 800, 22, {
          fontFamily: "Inter",
          fontWeight: 300,
          lineHeight: 1.6,
        }),
      ],
    },
    {
      id: "sec_gallery",
      type: "gallery",
      order: 2,
      hidden: false,
      background: { type: "color", value: "#faf6f0" },
      height: "70vh",
      elements: [
        text("el_gallery_title", null, "Xatirələrimiz", 520, 40, 400, 32, { color: "#a8354a" }),
        image("el_gallery_1", "photo_1", 80, 120, 400, 400),
        image("el_gallery_2", "photo_2", 520, 120, 400, 400),
        image("el_gallery_3", "photo_3", 960, 120, 400, 400),
      ],
    },
    {
      id: "sec_footer",
      type: "footer",
      order: 3,
      hidden: false,
      background: { type: "color", value: "#2b2320" },
      height: "30vh",
      elements: [
        text("el_footer_bride", "brideName", "Gəlin", 480, 60, 180, 28, { color: "#faf6f0" }),
        text("el_footer_amp", null, "&", 660, 66, 40, 24, { color: "#faf6f0" }),
        text("el_footer_groom", "groomName", "Bəy", 700, 60, 180, 28, { color: "#faf6f0" }),
        text("el_footer_note", null, "Sizi aramızda görmək istərdik", 420, 110, 600, 16, {
          color: "#faf6f0",
          fontWeight: 300,
        }),
      ],
    },
  ],
};

const themeSchemaJson = seedThemeSchema as unknown as Prisma.InputJsonValue;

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
      name: "Demo İstifadəçi",
    },
  });

  const theme = await prisma.theme.upsert({
    where: { slug: "zerif-bag" },
    update: {
      schema: themeSchemaJson,
      publishedSchema: themeSchemaJson,
      status: "published",
    },
    create: {
      name: "Zərif Bağ",
      slug: "zerif-bag",
      status: "published",
      schema: themeSchemaJson,
      publishedSchema: themeSchemaJson,
    },
  });

  const invitation = await prisma.invitation.upsert({
    where: { slug: "sebine-ve-orxan" },
    update: {},
    create: {
      userId: customer.id,
      themeId: theme.id,
      slug: "sebine-ve-orxan",
      brideName: "Səbinə",
      groomName: "Orxan",
      weddingDate: new Date("2026-09-20T18:00:00.000Z"),
      venueName: "Bağ Toy Sarayı",
      venueAddress: "Nəsimi rayonu, Bakı",
      storyText: "2019-cu ildə bir dost görüşündə tanış olduq və o gündən bəri ayrılmadıq.",
      language: "az",
      customStyles: {},
      musicUrl: null,
      giftEnabled: true,
      giftIban: "AZ21 NABZ 0000 0000 1370 1000 1944",
      giftAccountHolder: "Səbinə Əliyeva",
      status: "published",
      publishedAt: new Date(),
      timelineItems: {
        create: [
          { time: "18:00", title: "Qarşılama", sortOrder: 0 },
          { time: "19:00", title: "Nikah mərasimi", sortOrder: 1 },
          { time: "20:00", title: "Şam yeməyi", sortOrder: 2 },
          { time: "21:30", title: "Rəqs", sortOrder: 3 },
        ],
      },
      menuItems: {
        create: [
          { category: "Başlanğıc", name: "Mövsüm Salatı", sortOrder: 0 },
          { category: "Əsas Yemək", name: "Qrilli Levrek", sortOrder: 1 },
          { category: "Əsas Yemək", name: "Dana Bonfile", sortOrder: 2 },
          { category: "Şirniyyat", name: "Cheesecake", sortOrder: 3 },
        ],
      },
      rsvps: {
        create: [
          { guestName: "Aynur Məmmədova", attending: true, guestCount: 2 },
          { guestName: "Elçin Hüseynov", attending: false, guestCount: 1, note: "Şəhərdən kənardayam" },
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
