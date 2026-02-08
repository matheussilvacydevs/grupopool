"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGlobal } from "@/context/GlobalContext"; // Ajuste o import se necessário
import { X, Upload, Lock, Image as ImageIcon, Check, Loader2, Video, Type, Grid } from "lucide-react";

const SECTIONS = [
  { id: "hero", label: "Hero (Topo)", icon: Video },
  { id: "services", label: "Serviços", icon: Grid },
  { id: "gallery", label: "Galeria", icon: ImageIcon },
  { id: "companies", label: "Empresas", icon: Grid },
  { id: "business", label: "Negócios", icon: Type },
  { id: "technical", label: "Técnico", icon: Grid },
  { id: "social_proof", label: "Social", icon: Type },
];

export function SecretModal() {
  const { isAdminOpen, closeAdmin, addItem, isLoggedIn, login, adminSection } = useGlobal();
  
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("gallery");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [extraInfo, setExtraInfo] = useState("");
  
  // SEPARANDO: imageFile é o preview (string), rawFile é o arquivo real para upload
  const [imageFile, setImageFile] = useState<string | null>(null);
  const [rawFile, setRawFile] = useState<File | null>(null);

  // Mudar aba quando o contexto mandar
  useEffect(() => {
    if (isAdminOpen && adminSection) {
      setActiveTab(adminSection);
    }
  }, [isAdminOpen, adminSection]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(password)) alert("Senha incorreta!");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // Aumentei para 5MB
        alert("Imagem muito grande (Max 5MB)");
        return;
      }
      setRawFile(file); // Guarda o arquivo bruto para o Cloudinary

      // Gera preview local
      const reader = new FileReader();
      reader.onloadend = () => setImageFile(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const uploadToCloudinary = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "grupopool"); // Seu preset configurado
    
    // Seu Cloud Name: dje2eup3k
    const res = await fetch("https://api.cloudinary.com/v1_1/dje2eup3k/image/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Erro no upload da imagem");
    const data = await res.json();
    return data.secure_url; // Retorna o link https://...
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return alert("Título obrigatório");
    setIsSubmitting(true);

    try {
      let finalImageUrl = imageFile;

      // Se tiver um arquivo novo selecionado, faz o upload AGORA
      if (rawFile) {
        finalImageUrl = await uploadToCloudinary(rawFile);
      }

      const payload: any = { section: activeTab, title: title };

      switch (activeTab) {
        case "gallery":
          if (!finalImageUrl) throw new Error("Foto obrigatória");
          payload.category = description || "Geral";
          payload.src = finalImageUrl; // Salva o LINK do Cloudinary
          break;
        case "companies":
          payload.description = description;
          payload.src = finalImageUrl || "";
          break;
        case "hero":
          payload.description = description;
          payload.src = extraInfo || finalImageUrl; 
          break;
        case "technical":
          payload.description = description;
          payload.iconName = extraInfo;
          payload.category = extraInfo; 
          break;
        default: // services, business, social_proof
          payload.description = description;
          payload.iconName = extraInfo || "Settings";
      }

      await addItem(payload);
      
      // Limpar form
      setTitle(""); 
      setDescription(""); 
      setExtraInfo(""); 
      setImageFile(null);
      setRawFile(null);
      
      alert("Salvo com sucesso!");
      closeAdmin();
    } catch (error: any) {
      console.error(error);
      alert("Erro ao salvar: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderInputs = () => {
    switch (activeTab) {
      case "gallery": return <><ImageUploadField imageFile={imageFile} onChange={handleImageUpload} label="Foto" /><Input label="Título" value={title} onChange={setTitle} /><Input label="Categoria" value={description} onChange={setDescription} /></>;
      case "companies": return <><ImageUploadField imageFile={imageFile} onChange={handleImageUpload} label="Logo" /><Input label="Nome" value={title} onChange={setTitle} /><Input label="Descrição" value={description} onChange={setDescription} /></>;
      case "hero": return <><Input label="Título" value={title} onChange={setTitle} /><Input label="Subtítulo" value={description} onChange={setDescription} /><Input label="Link Vídeo (ou upload imagem abaixo)" value={extraInfo} onChange={setExtraInfo} /><ImageUploadField imageFile={imageFile} onChange={handleImageUpload} label="Ou Imagem de Fundo" /></>;
      case "technical": return <><Input label="Título" value={title} onChange={setTitle} /><Input label="Descrição" value={description} onChange={setDescription} /><Input label="Tópicos (separe por vírgula)" value={extraInfo} onChange={setExtraInfo} /></>;
      default: return <><Input label="Título" value={title} onChange={setTitle} /><Input label="Descrição" value={description} onChange={setDescription} isTextArea /><Input label="Ícone (Inglês)" value={extraInfo} onChange={setExtraInfo} /></>;
    }
  };

  return (
    <AnimatePresence>
      {isAdminOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeAdmin} className="absolute inset-0 bg-black/90 backdrop-blur-md" />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-2xl bg-neutral-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-white/10 bg-neutral-800/50">
              <h2 className="text-xl font-bold text-white flex items-center gap-2"><Lock size={18} className="text-red-500" /> Admin</h2>
              <button onClick={closeAdmin} className="text-neutral-500 hover:text-white"><X /></button>
            </div>
            <div className="p-6 overflow-y-auto custom-scrollbar">
              {!isLoggedIn ? (
                <form onSubmit={handleLogin} className="flex flex-col gap-6 text-center py-10">
                  <input type="password" autoFocus placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white text-center" />
                  <button className="w-full bg-red-600 text-white font-bold py-4 rounded-xl">Entrar</button>
                </form>
              ) : (
                <div className="flex flex-col gap-6">
                  <div className="flex gap-2 overflow-x-auto pb-2 snap-x">
                    {SECTIONS.map((s) => (
                      <button key={s.id} onClick={() => setActiveTab(s.id)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm whitespace-nowrap snap-start ${activeTab === s.id ? "bg-blue-600 text-white" : "bg-white/5 text-neutral-400"}`}>
                        <s.icon size={14} /> {s.label}
                      </button>
                    ))}
                  </div>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {renderInputs()}
                    <button disabled={isSubmitting} className="mt-4 w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl flex justify-center gap-2">
                      {isSubmitting ? <Loader2 className="animate-spin" /> : <Check />} 
                      {isSubmitting ? "Enviando Imagem..." : "Salvar"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Input({ label, value, onChange, isTextArea }: any) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-semibold text-neutral-400 uppercase ml-1">{label}</label>
      {isTextArea ? 
        <textarea value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded-xl p-3 text-white outline-none resize-none" rows={3} /> :
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded-xl p-3 text-white outline-none" />
      }
    </div>
  );
}

function ImageUploadField({ imageFile, onChange, label }: any) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-semibold text-neutral-400 uppercase ml-1">{label}</label>
      <div className="relative w-full h-32 bg-black/30 rounded-xl border-2 border-dashed border-white/10 overflow-hidden flex items-center justify-center group hover:border-blue-500 cursor-pointer">
        <input type="file" accept="image/*" onChange={onChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
        {imageFile ? <img src={imageFile} className="w-full h-full object-contain" /> : <ImageIcon className="text-neutral-500" />}
      </div>
    </div>
  );
}