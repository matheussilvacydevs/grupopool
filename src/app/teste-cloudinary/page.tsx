"use client";

import { useState } from "react";

export default function TesteCloudinary() {
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Seus dados baseados nos prints que você mandou
  const CLOUD_NAME = "dje2eup3k"; 
  const UPLOAD_PRESET = "grupopool"; 

  const handleUpload = async () => {
    if (!image) return alert("Selecione uma imagem primeiro!");

    setLoading(true);
    setError(null);
    setUrl(null);

    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Erro desconhecido no upload");
      }

      setUrl(data.secure_url); // Sucesso!
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-10 gap-6">
      <h1 className="text-2xl font-bold text-blue-500">Teste de Conexão Cloudinary</h1>
      
      <div className="bg-neutral-900 p-8 rounded-xl border border-neutral-700 w-full max-w-md flex flex-col gap-4">
        {/* Input de Arquivo */}
        <input 
          type="file" 
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
          className="block w-full text-sm text-slate-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />

        {/* Botão de Upload */}
        <button
          onClick={handleUpload}
          disabled={loading || !image}
          className="w-full bg-green-600 hover:bg-green-500 disabled:bg-gray-600 py-3 rounded-lg font-bold transition-all"
        >
          {loading ? "Enviando..." : "Testar Upload Agora"}
        </button>

        {/* Resultados */}
        {error && (
          <div className="p-4 bg-red-900/50 border border-red-500 rounded text-red-200 text-sm">
            ❌ Erro: {error}
          </div>
        )}

        {url && (
          <div className="p-4 bg-green-900/50 border border-green-500 rounded text-green-200 text-sm flex flex-col gap-2 break-all">
            <p className="font-bold">✅ Sucesso! Link gerado:</p>
            <a href={url} target="_blank" className="underline text-blue-300 hover:text-blue-100">
              {url}
            </a>
            <img src={url} alt="Teste" className="mt-2 w-full h-32 object-contain bg-black/50 rounded" />
          </div>
        )}
      </div>
      
      <div className="text-neutral-500 text-sm">
        Cloud Name: {CLOUD_NAME} | Preset: {UPLOAD_PRESET}
      </div>
    </div>
  );
}