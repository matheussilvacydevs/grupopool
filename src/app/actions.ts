"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

// Evita múltiplas instâncias do Prisma no hot-reload
const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function getItems() {
  const items = await prisma.siteItem.findMany({
    orderBy: { createdAt: 'desc' }
  });
  return items;
}

export async function createItem(data: {
  section: string;
  title: string;
  category?: string;
  description?: string;
  src?: string;
  iconName?: string;
}) {
  await prisma.siteItem.create({
    data: {
      section: data.section,
      title: data.title,
      category: data.category || "",
      description: data.description || "",
      src: data.src || "",
      iconName: data.iconName || "",
    },
  });
  // Atualiza a tela de todo mundo instantaneamente
  revalidatePath("/");
}

export async function deleteItem(id: string) {
  await prisma.siteItem.delete({
    where: { id },
  });
  revalidatePath("/");
}