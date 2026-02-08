"use server";

import { PrismaClient } from "@prisma/client";

// Definição do tipo para o Prisma Global
const globalForPrisma = global as unknown as { prisma: PrismaClient };

// AQUI ESTAVA O ERRO: Removi o "export" desta linha
const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// --- TIPOS ---
interface CreateItemData {
  section: string;
  title: string;
  description?: string;
  category?: string;
  src?: string;
  iconName?: string;
}

// --- FUNÇÕES (Estas SIM devem ter export) ---

// 1. Buscar itens (GET)
export async function getItems() {
  try {
    const items = await prisma.siteItem.findMany({
      orderBy: { createdAt: "desc" },
    });
    // Converte datas para string se necessário, ou retorna direto
    return items;
  } catch (error) {
    console.error("Erro ao buscar itens:", error);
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
        src: data.src || null,
        iconName: data.iconName || null,
      },
    });
    return { success: true, item: newItem };
  } catch (error) {
    console.error("Erro ao criar item:", error);
    // Não lançamos erro para não quebrar a UI, retornamos um objeto de erro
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