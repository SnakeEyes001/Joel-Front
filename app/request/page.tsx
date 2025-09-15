/* 'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Loader from '@/components/ui/Loader';

const SERVICES = ["Locksmith","Plumber","Electrician"];

export default function RequestPage(){
  const router = useRouter();
  const [service,setService]=useState('');
  const [description,setDescription]=useState('');
  const [photo,setPhoto]=useState<File|null>(null);
  const [preview,setPreview]=useState<string|null>(null);
  const [loading,setLoading]=useState(false);

  function handlePhoto(e:any){
    const f = e.target.files?.[0];
    if(f){ setPhoto(f); setPreview(URL.createObjectURL(f)); }
  }

  async function handleSubmit(e:any){
    e.preventDefault();
    if(!service || description.length<3) return alert('Choisir un service et description >=3 chars');
    setLoading(true);
    const res = await fetch('http://localhost:3001/job/quote', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ service, description })
    });
    const data = await res.json();
    setLoading(false);
    router.push(`/quote?jobId=${data.jobId}`);
  }

  return (
    <main className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Nouvelle demande</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select value={service} onChange={(e)=>setService(e.target.value)} className="w-full border rounded p-2">
          <option value="">-- Choisir un service --</option>
          {SERVICES.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>

        <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Décrire le problème" className="w-full border rounded p-2" />

        <input type="file" accept="image/*" onChange={handlePhoto} />
        {preview && <img src={preview} alt="preview" className="h-20" />}

        {!loading ? <Button type="submit">Soumettre</Button> : <Loader text="Génération du devis..." />}
      </form>
    </main>
  )
}
 */

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

const SERVICES = ["Locksmith", "Plumber", "Electrician"];

export default function RequestPage() {
  const router = useRouter();
  const [service, setService] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handlePhoto(e: any) {
    const f = e.target.files?.[0];
    if (f) {
      setPhoto(f);
      setPreview(URL.createObjectURL(f));
    }
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    if (!service || description.length < 3) {
      return alert("Choisir un service et description >= 3 caractères");
    }
    setLoading(true);
    const res = await fetch("http://localhost:3001/job/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service, description }),
    });
    const data = await res.json();
    setLoading(false);
    router.push(`/quote?jobId=${data.jobId}`);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-bg-dark via-[#0f0f1a] to-[#1a1a2e] flex items-center justify-center p-6">
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg bg-bg-card rounded-2xl shadow-2xl p-8"
      >
        <h1 className="text-3xl font-extrabold text-center bg-gradient-to-r from-brand-orange to-brand-blue bg-clip-text text-transparent mb-6">
          Nouvelle Demande
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service select */}
          <div>
            <label className="block text-sm text-text-secondary mb-2">
              Service
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full p-3 rounded-xl bg-bg-dark border border-gray-700 text-text-primary focus:ring-2 focus:ring-brand-orange focus:outline-none"
            >
              <option value="">-- Choisir un service --</option>
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-text-secondary mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Décrire le problème..."
              className="w-full p-3 rounded-xl bg-bg-dark border border-gray-700 text-text-primary focus:ring-2 focus:ring-brand-blue focus:outline-none min-h-[120px]"
            />
          </div>

          {/* Upload photo */}
          <div>
            <label className="block text-sm text-text-secondary mb-2">
              Photo (optionnelle)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              className="w-full text-sm text-gray-400 file:mr-3 file:py-2 file:px-4 
                         file:rounded-lg file:border-0 file:text-sm file:font-semibold
                         file:bg-brand-orange file:text-white hover:file:bg-orange-600"
            />
            {preview && (
              <div className="mt-3">
                <img
                  src={preview}
                  alt="preview"
                  className="h-28 w-auto rounded-lg shadow-md border border-gray-700"
                />
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="text-center">
            {!loading ? (
              <Button
                type="submit"
                variant="accent"
                className="px-6 py-3 text-lg hover:scale-105 transform transition"
              >
                Soumettre
              </Button>
            ) : (
              <Loader text="Génération du devis..." />
            )}
          </div>
        </form>
      </motion.section>
    </main>
  );
}