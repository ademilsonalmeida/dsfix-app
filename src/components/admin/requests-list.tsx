"use client";

import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Request {
  id: string;
  numero: string;
  solicitanteNome: string;
  solicitanteDepartamento: string;
  descricao: string;
  urgencia: string;
  status: string;
  criadoEm: Date;
  equipamento?: {
    nome: string;
  } | null;
  responsavel?: {
    nome: string;
  } | null;
}

interface RequestsListProps {
  requests: Request[];
  onRequestClick: (id: string) => void;
}

export function RequestsList({ requests, onRequestClick }: RequestsListProps) {
  const getStatusBadge = (status: string) => {
    const colors = {
      PENDENTE: "bg-primary/10 text-primary border-primary/20",
      EM_ANDAMENTO: "bg-accent text-accent-foreground border-border",
      FINALIZADO: "bg-secondary text-secondary-foreground border-border",
      CANCELADO: "bg-destructive/10 text-destructive border-destructive/20",
    };

    const colorClass = colors[status as keyof typeof colors] || colors.PENDENTE;
    return (
      <span
        className={
          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold " +
          colorClass
        }
      >
        {status.replace("_", " ")}
      </span>
    );
  };

  const getUrgenciaBadge = (urgencia: string) => {
    const colors = {
      ALTA: "bg-destructive/10 text-destructive border-destructive/20",
      MEDIA: "bg-accent text-accent-foreground border-border",
      BAIXA: "bg-muted text-muted-foreground border-border",
    };

    const colorClass = colors[urgencia as keyof typeof colors] || colors.MEDIA;
    return (
      <span
        className={
          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold " +
          colorClass
        }
      >
        {urgencia}
      </span>
    );
  };

  if (requests.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-lg">Nenhuma solicitação encontrada</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-border">
        <thead className="bg-muted">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Número
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Solicitante
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Equipamento
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Urgência
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Responsável
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Data
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="bg-card divide-y divide-border">
          {requests.map((request) => (
            <tr key={request.id} className="hover:bg-muted">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                {request.numero}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                <div>
                  <div className="font-medium">{request.solicitanteNome}</div>
                  <div className="text-muted-foreground">{request.solicitanteDepartamento}</div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                {request.equipamento?.nome || "-"}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                {getUrgenciaBadge(request.urgencia)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                {getStatusBadge(request.status)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                {request.responsavel?.nome || "-"}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                {format(new Date(request.criadoEm), "dd/MM/yyyy HH:mm", { locale: ptBR })}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onRequestClick(request.id)}
                >
                  Ver Detalhes
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
