import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Sake } from "@/types/sake";

const TIPOS = ["Junmai", "Honjozo", "Ginjo", "Daiginjo", "Nigori", "Sparkling", "Futsushu", "Outro"];

interface SakeFormProps {
  editingSake: Sake | null;
  onCancel: () => void;
  onSubmit: (data: Omit<Sake, "id" | "created_at">) => void;
  isLoading: boolean;
}

const SakeForm = ({ editingSake, onCancel, onSubmit, isLoading }: SakeFormProps) => {
  const [tipo, setTipo] = useState("");
  const [marca, setMarca] = useState("");
  const [regiao, setRegiao] = useState("");
  const [teor, setTeor] = useState("");

  useEffect(() => {
    if (editingSake) {
      setTipo(editingSake.tipo);
      setMarca(editingSake.marca);
      setRegiao(editingSake.regiao);
      setTeor(String(editingSake.teor_alcoolico));
    } else {
      resetForm();
    }
  }, [editingSake]);

  const resetForm = () => {
    setTipo("");
    setMarca("");
    setRegiao("");
    setTeor("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const teorNum = parseFloat(teor);
    if (!tipo || !marca || !regiao || isNaN(teorNum) || teorNum < 0 || teorNum > 100) return;
    onSubmit({ tipo, marca, regiao, teor_alcoolico: teorNum });
    if (!editingSake) resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-border bg-card p-6">
      <div className="space-y-2">
        <Label htmlFor="marca" className="text-foreground">Marca</Label>
        <Input
          id="marca"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          placeholder="Ex: Hakutsuru"
          required
          maxLength={100}
          className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tipo" className="text-foreground">Tipo</Label>
        <Select value={tipo} onValueChange={setTipo} required>
          <SelectTrigger className="bg-secondary border-border text-foreground">
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            {TIPOS.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="regiao" className="text-foreground">Região</Label>
        <Input
          id="regiao"
          value={regiao}
          onChange={(e) => setRegiao(e.target.value)}
          placeholder="Ex: Kyoto, Niigata"
          required
          maxLength={100}
          className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="teor" className="text-foreground">Teor Alcoólico (%)</Label>
        <Input
          id="teor"
          type="number"
          step="0.1"
          min="0"
          max="100"
          value={teor}
          onChange={(e) => setTeor(e.target.value)}
          placeholder="Ex: 15.5"
          required
          className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isLoading} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold">
          {isLoading ? "Salvando..." : editingSake ? "Atualizar" : "Cadastrar"}
        </Button>
        {editingSake && (
          <Button type="button" variant="outline" onClick={onCancel} className="border-border text-foreground hover:bg-secondary">
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};

export default SakeForm;
