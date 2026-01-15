import { getRequestById } from "@/lib/actions/requests";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertTriangle, CheckCircle } from "lucide-react";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ConfirmacaoPage({ params }: PageProps) {
  const { id } = await params;
  const result = await getRequestById(id);

  if (!result.success || !result.data) {
    return (
      <div className="min-h-screen bg-muted py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card p-8 rounded-lg shadow text-center">
            <div className="flex justify-center mb-4">
              <AlertTriangle className="w-16 h-16 text-destructive" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Solicitação Não Encontrada</h1>
            <p className="text-muted-foreground mb-6">
              {result.error || "A solicitação não foi encontrada no sistema."}
            </p>
            <Link href="/solicitar">
              <Button>Nova Solicitação</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const request = result.data;

  const getUrgenciaStyle = (urgencia: string) => {
    if (urgencia === "ALTA") return "bg-destructive/10 text-destructive";
    if (urgencia === "MEDIA") return "bg-accent text-accent-foreground";
    return "bg-secondary text-secondary-foreground";
  };

  const getUrgenciaLabel = (urgencia: string) => {
    if (urgencia === "ALTA") return "Alta";
    if (urgencia === "MEDIA") return "Média";
    return "Baixa";
  };

  return (
    <div className="min-h-screen bg-muted py-4 sm:py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card p-4 sm:p-6 lg:p-8 rounded-lg shadow">
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex justify-center mb-3 sm:mb-4">
              <CheckCircle className="w-16 h-16 sm:w-20 sm:h-20 text-secondary-foreground" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Solicitação Enviada!</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Sua solicitação foi registrada com sucesso
            </p>
          </div>

          <div className="bg-accent p-4 sm:p-6 rounded-lg mb-4 sm:mb-6">
            <div className="text-center">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1">Número da Solicitação</p>
              <p className="text-2xl sm:text-3xl font-bold text-primary break-all">{request.numero}</p>
              <p className="text-xs text-muted-foreground mt-2">
                Guarde este número para referência futura
              </p>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            <div>
              <h3 className="font-semibold text-base sm:text-lg mb-3">Detalhes da Solicitação</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Equipamento</p>
                <p className="font-semibold">{request.equipamento?.nome}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Local</p>
                <p className="font-semibold">{request.equipamento?.local}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Solicitante</p>
                <p className="font-semibold">{request.solicitanteNome}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Departamento</p>
                <p className="font-semibold">{request.solicitanteDepartamento}</p>
              </div>
            </div>

            <div>
              <p className="text-muted-foreground mb-1 text-sm">Urgência</p>
              <span
                className={"inline-block px-3 py-1 rounded-full text-sm font-semibold " + getUrgenciaStyle(request.urgencia)}
              >
                {getUrgenciaLabel(request.urgencia)}
              </span>
            </div>

            <div>
              <p className="text-muted-foreground mb-1 text-sm">Descrição do Problema</p>
              <p className="bg-muted p-3 rounded text-sm">{request.descricao}</p>
            </div>

            {request.fotoUrl && (
              <div>
                <p className="text-muted-foreground mb-2 text-sm">Foto Anexada</p>
                <img
                  src={request.fotoUrl}
                  alt="Foto do problema"
                  className="max-w-md rounded border"
                />
              </div>
            )}

            <div>
              <p className="text-muted-foreground mb-1 text-sm">Status</p>
              <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-primary/10 text-primary">
                {request.status}
              </span>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-3">Próximos Passos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="text-primary mr-2">1.</span>
                <span>
                  Sua solicitação será analisada pela equipe de manutenção
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">2.</span>
                <span>
                  Um técnico responsável será atribuído ao chamado
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">3.</span>
                <span>
                  O reparo será realizado conforme a urgência e disponibilidade
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link href="/solicitar" className="flex-1">
              <Button variant="outline" className="w-full">
                Nova Solicitação
              </Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button className="w-full">Concluir</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
