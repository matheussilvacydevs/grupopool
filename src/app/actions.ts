"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache"; // Importante para atualizar a tela

const globalForPrisma = global as unknown as { prisma: PrismaClient };

const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

interface CreateItemData {
  section: string;
  title: string;
  description?: string;
  category?: string;
  src?: string;
  iconName?: string;
}

// 1. Buscar itens
export async function getItems() {
  try {
    const items = await prisma.siteItem.findMany({
      orderBy: { createdAt: "desc" },
    });
    
    // TRUQUE DE MESTRE: Converte tudo para JSON simples antes de enviar
    // Isso evita o erro de "Date object" que está quebrando seu site
    return JSON.parse(JSON.stringify(items));
  } catch (error) {
    console.error("Erro ao buscar itens:", error);
    return []; 
  }
}

// 2. Criar item
export async function createItem(data: CreateItemData) {
  try {
    await prisma.siteItem.create({
      data: {
        section: data.section,
        title: data.title,
        description: data.description || null,
        category: data.category || null,
        src: data.src || null,
        iconName: data.iconName || null,
      },
    });

    // Avisa o Next.js que a página mudou e precisa recarregar
    revalidatePath("/");
    
    // NÃO retornamos o item aqui para evitar o erro de serialização
    return { success: true }; 

  } catch (error) {
    console.error("Erro ao criar item:", error);
    return { success: false, error: "Falha ao salvar no banco" };
  }
}

// 3. Deletar item
export async function deleteItem(id: string) {
  try {
    await prisma.siteItem.delete({
      where: { id },
    });
    
    revalidatePath("/");
    
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar item:", error);
    return { success: false, error: "Falha ao deletar" };
  }
}