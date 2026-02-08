// src/app/actions.ts
"use server";

import { PrismaClient } from "@prisma/client";

// Evita criar múltiplas conexões com o banco no hot-reload
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// Definição do tipo para garantir segurança
interface CreateItemData {
  section: string;
  title: string;
  description?: string;
  category?: string;
  src?: string;
  iconName?: string;
}

// 1. Buscar itens (GET)
export async function getItems() {
  try {
    const items = await prisma.siteItem.findMany({
      orderBy: { createdAt: "desc" }, // Ordena pelos mais novos
    });
    return items;
  } catch (error) {
    console.error("Erro ao buscar itens:", error);
    // Retorna array vazio para não quebrar a tela com erro 500
    return []; 
  }
}

// 2. Criar item (POST)
export async function createItem(data: CreateItemData) {
  try {
    const newItem = await prisma.siteItem.create({
      data: {
        section: data.section,
        title: data.title,
        description: data.description || null,
        category: data.category || null,
        src: data.src || null, // AQUI: Só aceita URL, não salva arquivo
        iconName: data.iconName || null,
      },
    });
    return { success: true, item: newItem };
  } catch (error) {
    console.error("Erro ao criar item:", error);
    return { success: false, error: "Falha ao salvar no banco" };
  }
}

// 3. Deletar item (DELETE)
export async function deleteItem(id: string) {
  try {
    await prisma.siteItem.delete({
      where: { id },
    });
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar item:", error);
    return { success: false, error: "Falha ao deletar" };
  }
}