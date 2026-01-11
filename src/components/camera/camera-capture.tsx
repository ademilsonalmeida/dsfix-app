"use client";

import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Camera, RotateCcw, Check } from "lucide-react";

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  onClose: () => void;
}

export function CameraCapture({ onCapture, onClose }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("environment");

  useEffect(() => {
    startCamera();

    return () => {
      stopCamera();
    };
  }, [facingMode]);

  const startCamera = async () => {
    try {
      setError(null);

      // Stop any existing stream
      stopCamera();

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setError("Erro ao acessar a câmera. Verifique as permissões.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    if (!context) return;

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Get image data URL
    const imageDataUrl = canvas.toDataURL("image/jpeg", 0.8);
    setCapturedImage(imageDataUrl);

    // Stop camera after capture
    stopCamera();
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    startCamera();
  };

  const confirmPhoto = () => {
    if (!capturedImage) return;

    // Convert data URL to Blob then to File
    fetch(capturedImage)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], `photo-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        onCapture(file);
        stopCamera();
      });
  };

  const switchCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-black text-white">
        <h2 className="text-xl font-semibold">Tirar Foto</h2>
        <Button variant="ghost" onClick={onClose} className="text-white">
          ✕ Fechar
        </Button>
      </div>

      {/* Camera View */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md mx-4">
            <p className="font-bold">Erro</p>
            <p>{error}</p>
            <Button onClick={startCamera} className="mt-4">
              Tentar Novamente
            </Button>
          </div>
        ) : capturedImage ? (
          <div className="w-full px-4 flex flex-col items-center gap-6">
            <img src={capturedImage} alt="Foto capturada" className="w-full max-w-2xl rounded-lg" />
            <div className="flex gap-4">
              <Button
                onClick={retakePhoto}
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white/30 hover:bg-white/20"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Tirar Outra
              </Button>
              <Button
                onClick={confirmPhoto}
                size="lg"
                className="bg-primary text-primary-foreground"
              >
                <Check className="w-5 h-5 mr-2" />
                Usar Esta Foto
              </Button>
            </div>
          </div>
        ) : (
          <div className="w-full px-4 flex flex-col items-center">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full max-w-md rounded-lg overflow-hidden"
            />
            <div className="mt-6 bg-white bg-opacity-10 text-white px-6 py-4 rounded-lg max-w-md">
              <p className="text-sm text-center flex items-center justify-center gap-2">
                <Camera className="w-4 h-4" />
                Posicione a câmera para capturar o problema
              </p>
              <p className="text-xs text-center mt-2 opacity-75">
                Clique no botão abaixo para tirar a foto
              </p>
            </div>
            <div className="mt-6 flex items-center gap-8">
              <Button
                onClick={switchCamera}
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/20"
                title="Alternar câmera"
              >
                <RotateCcw className="w-6 h-6" />
              </Button>
              <Button
                onClick={capturePhoto}
                size="lg"
                className="w-20 h-20 rounded-full bg-white hover:bg-white/90 p-0"
              >
                <Camera className="w-8 h-8 text-black" />
              </Button>
              <div className="w-14" /> {/* Spacer */}
            </div>
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
