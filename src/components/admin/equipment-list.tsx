"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Equipment {
  id: string;
  codigo: string;
  nome: string;
  categoria: string;
  local: string;
  ativo: boolean;
  criadoEm: Date;
}

interface EquipmentListProps {
  equipamentos: Equipment[];
  onDeactivate: (id: string) => void;
}

export function EquipmentList({ equipamentos, onDeactivate }: EquipmentListProps) {
  const [equipamentoToDeactivate, setEquipamentoToDeactivate] = useState<Equipment | null>(null);

  const handleDeactivateClick = (equipamento: Equipment) => {
    setEquipamentoToDeactivate(equipamento);
  };

  const handleConfirmDeactivate = () => {
    if (equipamentoToDeactivate) {
      onDeactivate(equipamentoToDeactivate.id);
      setEquipamentoToDeactivate(null);
    }
  };

  const handleCancelDeactivate = () => {
    setEquipamentoToDeactivate(null);
  };

  if (equipamentos.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-lg">Nenhum equipamento encontrado</p>
        <Link href="/admin/equipamentos/novo">
          <Button className="mt-4">Cadastrar Primeiro Equipamento</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <div className="inline-block min-w-full align-middle">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted">
            <tr>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                Código
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                Nome
              </th>
              <th className="hidden md:table-cell px-3 sm:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                Categoria
              </th>
              <th className="hidden lg:table-cell px-3 sm:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                Local
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                Status
              </th>
              <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border">
            {equipamentos.map((equipamento) => (
              <tr key={equipamento.id} className={equipamento.ativo ? "hover:bg-muted" : "bg-muted/50"}>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium text-card-foreground">
                  {equipamento.codigo}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-card-foreground">
                  {equipamento.nome}
                </td>
                <td className="hidden md:table-cell px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-card-foreground">
                  {equipamento.categoria}
                </td>
                <td className="hidden lg:table-cell px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-muted-foreground">
                  {equipamento.local}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm">
                  {equipamento.ativo ? (
                    <span className="inline-flex items-center rounded-full border px-2 sm:px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground border-border">
                      Ativo
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border px-2 sm:px-2.5 py-0.5 text-xs font-semibold bg-muted text-muted-foreground border-border">
                      Inativo
                    </span>
                  )}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium">
                  <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                    <Link href={"/admin/equipamentos/" + equipamento.id + "/qrcode"}>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs">
                        QR Code
                      </Button>
                    </Link>
                    <Link href={"/admin/equipamentos/" + equipamento.id + "/editar"}>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs">
                        Editar
                      </Button>
                    </Link>
                    {equipamento.ativo && (
                      <Button
                        variant="destructive"
                        size="sm"
                        className="w-full sm:w-auto text-xs"
                        onClick={() => handleDeactivateClick(equipamento)}
                      >
                        Desativar
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AlertDialog open={!!equipamentoToDeactivate} onOpenChange={(open) => !open && handleCancelDeactivate()}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Desativação</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja desativar o equipamento{" "}
              <strong>{equipamentoToDeactivate?.nome}</strong> (
              {equipamentoToDeactivate?.codigo})?
              <br />
              <br />
              Esta ação não pode ser desfeita diretamente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancelDeactivate}>
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDeactivate}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Desativar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
