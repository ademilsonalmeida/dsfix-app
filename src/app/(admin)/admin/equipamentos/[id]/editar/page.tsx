"use client";

import { useEffect, useState, useCallback, use } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EquipmentForm } from "@/components/forms/equipment-form";
import { getEquipamentoById } from "@/lib/actions/equipamentos";
import { toast } from "sonner";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

interface Equipamento {
  id: string;
  codigo: string;
  nome: string;
  categoria: string;
  local: string;
  observacoes?: string | null;
}

export default function EditarEquipamentoPage({ params }: PageProps) {
  const { id } = use(params);
  const [equipamento, setEquipamento] = useState<Equipamento | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadEquipamento = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getEquipamentoById(id);
      if (result.success && result.data) {
        setEquipamento(result.data as Equipamento);
      } else {
        toast.error("Equipamento não encontrado");
      }
    } catch (error) {
      console.error("Error loading equipamento:", error);
      toast.error("Erro ao carregar equipamento");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadEquipamento();
  }, [loadEquipamento]);

  if (isLoading) {
    return (
      <div className="min-h-screen p-8 bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Carregando equipamento...</p>
      </div>
    );
  }

  if (!equipamento) {
    return (
      <div className="min-h-screen p-8 bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Equipamento não encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8 bg-muted">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Editar Equipamento</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2">
            {equipamento.nome} - {equipamento.codigo}
          </p>
        </div>

        <Card className="border">
          <CardHeader>
            <CardTitle>Dados do Equipamento</CardTitle>
          </CardHeader>
          <CardContent>
            <EquipmentForm mode="edit" equipamento={equipamento} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
