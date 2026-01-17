"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createRequest } from "@/lib/actions/requests";
import { uploadPhoto } from "@/lib/actions/upload";
import type { Equipamento } from "@/types/database";
import { CameraCapture } from "@/components/camera/camera-capture";
import { Camera, Upload, X } from "lucide-react";

interface RequestFormProps {
  equipamento: Equipamento;
}

export default function RequestForm({ equipamento }: RequestFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [showCamera, setShowCamera] = useState(false);

  const [formData, setFormData] = useState({
    solicitanteNome: "",
    solicitanteDepartamento: "",
    descricao: "",
    urgencia: "MEDIA" as "ALTA" | "MEDIA" | "BAIXA",
  });

  const uploadFile = async (file: File) => {
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const result = await uploadPhoto(formData);

      if (result.success && result.url) {
        setPhotoUrl(result.url);
      } else {
        setError(result.error || "Erro ao fazer upload da foto");
      }
    } catch (err) {
      console.error("Upload error:", err);
      setError("Erro ao fazer upload da foto");
    } finally {
      setUploading(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadFile(file);
  };

  const handleCameraCapture = async (file: File) => {
    setShowCamera(false);
    uploadFile(file);
  };

  const removePhoto = () => {
    setPhotoUrl("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await createRequest({
        equipamentoId: equipamento.id,
        ...formData,
        fotoUrl: photoUrl || "",
      });

      if (result.success && result.data) {
        router.push("/confirmacao/" + result.data.id);
      } else {
        setError(result.error || "Erro ao criar solicitação");
      }
    } catch (err) {
      console.error("Submit error:", err);
      setError("Erro ao criar solicitação");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-6">
        <div className="bg-card border p-6 rounded-lg shadow mb-6">
          <h3 className="font-semibold mb-2">Equipamento Selecionado</h3>
          <p className="text-sm">
            <strong>Nome:</strong> {equipamento.nome}
          </p>
          <p className="text-sm">
            <strong>Local:</strong> {equipamento.local}
          </p>
          <p className="text-sm">
            <strong>Categoria:</strong> {equipamento.categoria}
          </p>
        </div>

        <div>
          <Label htmlFor="solicitanteNome">Seu Nome *</Label>
          <Input
            id="solicitanteNome"
            type="text"
            value={formData.solicitanteNome}
            onChange={(e) => setFormData({ ...formData, solicitanteNome: e.target.value })}
            required
            minLength={2}
            maxLength={100}
            placeholder="Ex: João Silva"
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="solicitanteDepartamento">Departamento *</Label>
          <Input
            id="solicitanteDepartamento"
            type="text"
            value={formData.solicitanteDepartamento}
            onChange={(e) => setFormData({ ...formData, solicitanteDepartamento: e.target.value })}
            required
            minLength={2}
            maxLength={50}
            placeholder="Ex: Desenvolvimento"
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="descricao">Descrição do Problema *</Label>
          <textarea
            id="descricao"
            value={formData.descricao}
            onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
            required
            minLength={10}
            maxLength={1000}
            rows={4}
            placeholder="Descreva o problema em detalhes..."
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>

        <div>
          <Label htmlFor="urgencia">Urgência *</Label>
          <select
            id="urgencia"
            value={formData.urgencia}
            onChange={(e) =>
              setFormData({
                ...formData,
                urgencia: e.target.value as "ALTA" | "MEDIA" | "BAIXA",
              })
            }
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="BAIXA">Baixa</option>
            <option value="MEDIA">Média</option>
            <option value="ALTA">Alta</option>
          </select>
        </div>

        <div className="flex flex-col">
          <Label>Foto do Problema (opcional)</Label>
          {photoUrl ? (
            <div className="mt-2 relative inline-block">
              <img
                src={photoUrl}
                alt="Foto do problema"
                className="max-w-full sm:max-w-xs rounded border"
              />
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={removePhoto}
                className="absolute top-2 left-2"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div className="mt-2 space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCamera(true)}
                  disabled={uploading}
                  className="w-full"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Tirar Foto
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("foto")?.click()}
                  disabled={uploading}
                  className="w-full"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Escolher Arquivo
                </Button>
              </div>
              <Input
                id="foto"
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handlePhotoUpload}
                disabled={uploading}
                className="hidden"
              />
              {uploading && <p className="text-sm text-gray-500 text-center">Enviando foto...</p>}
            </div>
          )}
        </div>

        {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded">{error}</div>}

        <Button type="submit" className="w-full" disabled={loading || uploading}>
          {loading ? "Enviando..." : "Enviar Solicitação"}
        </Button>
      </div>
      {showCamera && (
        <CameraCapture onCapture={handleCameraCapture} onClose={() => setShowCamera(false)} />
      )}
    </form>
  );
}
