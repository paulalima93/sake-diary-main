import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { sakesApi } from "@/lib/sakes-api";
import SakeForm from "@/components/SakeForm";
import SakeList from "@/components/SakeList";
import type { Sake } from "@/types/sake";

const Index = () => {
  const queryClient = useQueryClient();
  const [editingSake, setEditingSake] = useState<Sake | null>(null);

  const { data: sakes = [], isLoading } = useQuery({
    queryKey: ["sakes"],
    queryFn: () => sakesApi.list(),
  });

  const createMutation = useMutation({
    mutationFn: sakesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sakes"] });
      toast.success("Saquê cadastrado com sucesso!");
    },
    onError: () => toast.error("Erro ao cadastrar saquê."),
  });

  const updateMutation = useMutation({
    mutationFn: (sake: Sake) => sakesApi.update(sake),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sakes"] });
      setEditingSake(null);
      toast.success("Saquê atualizado!");
    },
    onError: () => toast.error("Erro ao atualizar saquê."),
  });

  const deleteMutation = useMutation({
    mutationFn: sakesApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sakes"] });
      toast.success("Saquê removido!");
    },
    onError: () => toast.error("Erro ao remover saquê."),
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-heading text-lg font-bold">酒</span>
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold text-primary">Sake Registry</h1>
            <p className="text-xs text-muted-foreground font-body tracking-widest uppercase">
              Cadastro de Saquê · MongoDB
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10 grid gap-10 lg:grid-cols-[400px_1fr]">
        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-6">
            {editingSake ? "Editar Saquê" : "Novo Saquê"}
          </h2>
          <SakeForm
            editingSake={editingSake}
            onCancel={() => setEditingSake(null)}
            onSubmit={(data) => {
              if (editingSake) {
                updateMutation.mutate({ ...editingSake, ...data });
              } else {
                createMutation.mutate(data);
              }
            }}
            isLoading={createMutation.isPending || updateMutation.isPending}
          />
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-6">
            Saquês Cadastrados
            <span className="ml-2 text-sm text-muted-foreground font-body">({sakes.length})</span>
          </h2>
          <SakeList
            sakes={sakes}
            isLoading={isLoading}
            onEdit={setEditingSake}
            onDelete={(id) => deleteMutation.mutate(id)}
          />
        </section>
      </main>
    </div>
  );
};

export default Index;
