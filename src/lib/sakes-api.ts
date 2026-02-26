import type { Sake } from "@/types/sake";

// Aponta para o servidor Node.js que vocês vão criar
const API_URL = "http://localhost:3001/api/sakes";

export const sakesApi = {
  // Ler todos (GET)
  list: async (): Promise<Sake[]> => {
    const res = await fetch(API_URL);
    return res.json();
  },

  // Criar (POST)
  create: async (data: Omit<Sake, "id" | "created_at">): Promise<Sake> => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Atualizar (PUT)
  update: async (sake: Sake): Promise<{ success: boolean }> => {
    const res = await fetch(`${API_URL}/${sake.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tipo: sake.tipo,
        marca: sake.marca,
        regiao: sake.regiao,
        teor_alcoolico: sake.teor_alcoolico,
      }),
    });
    return res.json();
  },

  // Deletar (DELETE)
  delete: async (id: string): Promise<{ success: boolean }> => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    return res.json();
  },
};