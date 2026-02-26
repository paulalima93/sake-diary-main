import { Pencil, Trash2, Wine } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Sake } from "@/types/sake";

interface SakeListProps {
  sakes: Sake[];
  isLoading: boolean;
  onEdit: (sake: Sake) => void;
  onDelete: (id: string) => void;
}

const SakeList = ({ sakes, isLoading, onEdit, onDelete }: SakeListProps) => {
  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-40 animate-pulse rounded-lg bg-card border border-border" />
        ))}
      </div>
    );
  }

  if (sakes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-muted-foreground">
        <Wine className="mb-3 h-10 w-10 text-primary/40" />
        <p className="font-body text-sm">Nenhum saquê cadastrado ainda.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {sakes.map((sake) => (
        <div
          key={sake.id}
          className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40"
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-heading text-lg font-semibold text-primary">
                {sake.marca}
              </h3>
              <span className="inline-block mt-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary font-body">
                {sake.tipo}
              </span>
            </div>
            <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onEdit(sake)}
                className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onDelete(sake.id)}
                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground font-body">
            <span>📍 {sake.regiao}</span>
            <span>🍶 {sake.teor_alcoolico}%</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SakeList;
