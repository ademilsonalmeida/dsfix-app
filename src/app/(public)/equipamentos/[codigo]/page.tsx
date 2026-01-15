import { getEquipamentoByCodigo } from "@/lib/actions/equipamentos";
import RequestForm from "@/components/forms/request-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

interface PageProps {
  params: Promise<{
    codigo: string;
  }>;
}

export default async function EquipamentoPage({ params }: PageProps) {
  const { codigo } = await params;
  const result = await getEquipamentoByCodigo(codigo);

  if (!result.success || !result.data) {
    return (
      <div className="min-h-screen bg-muted py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card p-8 rounded-lg shadow text-center">
            <div className="flex justify-center mb-4">
              <AlertTriangle className="w-16 h-16 text-destructive" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Equipamento Não Encontrado</h1>
            <p className="text-muted-foreground mb-6">
              {result.error || "O código do equipamento não foi encontrado no sistema."}
            </p>
            <Link href="/solicitar">
              <Button>Pesquisar Equipamento</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const equipamento = result.data;

  return (
    <div className="min-h-screen bg-muted py-4 sm:py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Solicitar Manutenção</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Equipamento identificado via QR Code
          </p>
        </div>

        <div className="bg-card p-6 rounded-lg shadow">
          <RequestForm equipamento={equipamento} />
        </div>

        <div className="mt-6 text-center">
          <Link href="/solicitar" className="text-primary hover:underline">
            Pesquisar outro equipamento
          </Link>
        </div>
      </div>
    </div>
  );
}
