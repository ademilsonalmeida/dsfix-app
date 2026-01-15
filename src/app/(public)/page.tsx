"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { QRScanner } from "@/components/scanner/qr-scanner";
import { Smartphone, Camera, Search, Zap, ClipboardList, Wrench } from "lucide-react";

export default function HomePage() {
  const [showScanner, setShowScanner] = useState(false);

  return (
    <>
      {showScanner && <QRScanner onClose={() => setShowScanner(false)} />}

      <div className="min-h-screen bg-gradient-to-b from-accent to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-foreground">
              Sistema de Manutenção
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground px-4">
              Solicite manutenção de equipamentos de forma rápida e fácil
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
            <div className="bg-card p-6 sm:p-8 rounded-lg shadow-lg">
              <div className="text-center mb-4 sm:mb-6">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <Smartphone className="w-12 h-12 sm:w-16 sm:h-16 text-primary" />
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold mb-2">Escaneie o QR Code</h2>
                <p className="text-sm sm:text-base text-muted-foreground mb-4">
                  Use a câmera do dispositivo para escanear o QR Code do equipamento
                </p>
              </div>
              <Button className="w-full mb-4" size="lg" onClick={() => setShowScanner(true)}>
                <Camera className="w-5 h-5 mr-2" />
                Abrir Scanner
              </Button>
              <div className="bg-accent p-4 rounded text-sm text-accent-foreground">
                <p className="font-semibold mb-2">Como usar:</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Clique em &quot;Abrir Scanner&quot;</li>
                  <li>Permita o acesso à câmera</li>
                  <li>Aponte para o QR Code do equipamento</li>
                  <li>A detecção é automática</li>
                </ol>
              </div>
            </div>

            <div className="bg-card p-6 sm:p-8 rounded-lg shadow-lg">
              <div className="text-center mb-4 sm:mb-6">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <Search className="w-12 h-12 sm:w-16 sm:h-16 text-primary" />
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold mb-2">Pesquise o Equipamento</h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Se o QR Code não estiver disponível, pesquise pelo nome ou localização
                </p>
              </div>
              <Link href="/solicitar">
                <Button className="w-full" size="lg">
                  Iniciar Pesquisa
                </Button>
              </Link>
            </div>
          </div>

          {/* <div className="bg-white p-6 sm:p-8 rounded-lg shadow">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-center">
            Informações Importantes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-sm">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Zap className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-1 text-base sm:text-sm">Rápido</h4>
              <p className="text-gray-600 text-sm">
                Solicitação em menos de 2 minutos
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <ClipboardList className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-1 text-base sm:text-sm">Organizado</h4>
              <p className="text-gray-600 text-sm">
                Receba número de confirmação
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Wrench className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-1 text-base sm:text-sm">Eficiente</h4>
              <p className="text-gray-600 text-sm">
                Equipe atende por prioridade
              </p>
            </div>
          </div>
        </div> */}

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>
              Acesso administrativo:{" "}
              <Link href="/admin" className="text-primary hover:underline">
                Dashboard Admin
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
