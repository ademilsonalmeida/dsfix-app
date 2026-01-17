import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EquipmentForm } from "@/components/forms/equipment-form";

export default function NovoEquipamentoPage() {
  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8 bg-muted">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Novo Equipamento</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2">
            Cadastre um novo equipamento no sistema
          </p>
        </div>

        <Card className="border">
          <CardHeader>
            <CardTitle>Dados do Equipamento</CardTitle>
          </CardHeader>
          <CardContent>
            <EquipmentForm mode="create" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
