/* 'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import Loader from '@/components/ui/Loader';

export default function QuotePage(){
  const params = useSearchParams();
  const jobId = params.get('jobId');
  const router = useRouter();
  const [quote,setQuote]=useState<any>(null);

  useEffect(()=>{
    if(!jobId) return;
    async function fetchQuote(){
      // in our backend the quote was already created, call /status or /job to fetch details
      const res = await fetch(`http://localhost:3001/job/status?jobId=${jobId}`);
      const s = await res.json();
      // to get full job info we call a simple endpoint - backend currently returns job details on quote call already
      const res2 = await fetch(`http://localhost:3001/job/quote?jobId=${jobId}`);
      // if quote endpoint returns error, fallback to stored object
      try { const q = await res2.json(); setQuote(q); } catch(e){ setQuote({ jobId }); }
    }
    fetchQuote();
  },[jobId]);

  if(!quote) return <Loader text="Chargement du devis..." />;

  async function accept(){
    await fetch('http://localhost:3001/job/accept', {
      method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ jobId: quote.jobId })
    });
    router.push(`/details?jobId=${quote.jobId}`);
  }

  return (
    <main className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Votre devis</h1>
      <div className="space-y-2">
        <div className="p-4 border rounded"><strong>Service:</strong> {quote.service}</div>
        <div className="p-4 border rounded"><strong>Description:</strong> {quote.description}</div>
        <div className="p-4 border rounded"><strong>Prix:</strong> {quote.price}€</div>
        <div className="p-4 border rounded"><strong>Breakdown:</strong>
          <div>Labour: {quote.breakdown?.labour ?? '—'}€</div>
          <div>Travel: {quote.breakdown?.travel ?? '—'}€</div>
          <div>Material: {quote.breakdown?.material ?? '—'}€</div>
        </div>
      </div>

      <div className="flex space-x-4 mt-4">
        <Button variant="primary" onClick={accept}>Accepter</Button>
        <Button variant="secondary" onClick={()=>router.push('/request')}>Refuser</Button>
      </div>
    </main>
  )
}
 */

/* "use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

export default function QuotePage() {
  const params = useSearchParams();
  const jobId = params.get("jobId");
  const router = useRouter();
  const [quote, setQuote] = useState<any>(null);

  useEffect(() => {
    if (!jobId) return;
    async function fetchQuote() {
      const res = await fetch(
        `http://localhost:3001/job/status?jobId=${jobId}`
      );
      await res.json(); // not used, but could check status
      try {
        const res2 = await fetch(
          `http://localhost:3001/job/quote?jobId=${jobId}`
        );
        const q = await res2.json();
        console.log(q);
        setQuote(q);
      } catch (e) {
        setQuote({ jobId });
      }
    }
    fetchQuote();
  }, [jobId]);

  if (!quote) return <Loader text="Chargement du devis..." />;

  async function accept() {
    await fetch("http://localhost:3001/job/accept", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId: quote.jobId }),
    });
    router.push(`/details?jobId=${quote.jobId}`);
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
          Votre devis
        </h1>

        <div className="space-y-4">
          <div className="p-4 bg-bg-dark rounded-xl border border-gray-700">
            <strong className="text-brand-orange">Service:</strong>{" "}
            {quote.service}
          </div>
          <div className="p-4 bg-bg-dark rounded-xl border border-gray-700">
            <strong className="text-brand-blue">Description:</strong>{" "}
            {quote.description}
          </div>
          <div className="p-4 bg-bg-dark rounded-xl border border-gray-700 text-lg font-semibold">
            <strong className="text-brand-green">Prix:</strong> {quote.price}€
          </div>
          <div className="p-4 bg-bg-dark rounded-xl border border-gray-700">
            <strong className="text-brand-orange">Breakdown:</strong>
            <div className="mt-2 text-sm text-text-secondary space-y-1">
              <div>🛠️ Main-d'œuvre: {quote.breakdown?.labour ?? "—"}€</div>
              <div>🚗 Déplacement: {quote.breakdown?.travel ?? "—"}€</div>
              <div>📦 Matériel: {quote.breakdown?.material ?? "—"}€</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-6 mt-8">
          <Button
            variant="accent"
            onClick={accept}
            className="px-6 py-3 text-lg hover:scale-105 transform transition"
          >
            ✅ Accepter
          </Button>
          <Button
            variant="secondary"
            onClick={() => router.push("/request")}
            className="px-6 py-3 text-lg hover:scale-105 transform transition"
          >
            ❌ Refuser
          </Button>
        </div>
      </motion.section>
    </main>
  );
}
 */

"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

export default function QuotePage() {
  const params = useSearchParams();
  const jobId = params.get("jobId");
  const router = useRouter();
  const [quote, setQuote] = useState<any>(null);

  useEffect(() => {
    if (!jobId) return;

    async function fetchQuote() {
      try {
        // GET /job pour récupérer le job existant
        const res = await fetch(`http://localhost:3001/job?jobId=${jobId}`);
        if (!res.ok) throw new Error("Job introuvable");
        const q = await res.json();
        setQuote(q);
      } catch (e) {
        console.error(e);
        setQuote({ jobId });
      }
    }

    fetchQuote();
  }, [jobId]);

  if (!quote) return <Loader text="Chargement du devis..." />;

  async function accept() {
    await fetch("http://localhost:3001/job/accept", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId: quote.jobId }),
    });
    router.push(`/details?jobId=${quote.jobId}`);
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
          Votre devis
        </h1>

        <div className="space-y-4">
          <div className="p-4 bg-bg-dark rounded-xl border border-gray-700">
            <strong className="text-brand-orange">Service:</strong>{" "}
            {quote.service}
          </div>
          <div className="p-4 bg-bg-dark rounded-xl border border-gray-700">
            <strong className="text-brand-blue">Description:</strong>{" "}
            {quote.description}
          </div>
          <div className="p-4 bg-bg-dark rounded-xl border border-gray-700 text-lg font-semibold">
            <strong className="text-brand-green">Prix:</strong> {quote.price}€
          </div>
          <div className="p-4 bg-bg-dark rounded-xl border border-gray-700">
            <strong className="text-brand-orange">Breakdown:</strong>
            <div className="mt-2 text-sm text-text-secondary space-y-1">
              <div>🛠️ Main-d'œuvre: {quote.breakdown?.labour ?? "—"}€</div>
              <div>🚗 Déplacement: {quote.breakdown?.travel ?? "—"}€</div>
              <div>📦 Matériel: {quote.breakdown?.material ?? "—"}€</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-6 mt-8">
          <Button
            variant="accent"
            onClick={accept}
            className="px-6 py-3 text-lg hover:scale-105 transform transition"
          >
            ✅ Accepter
          </Button>
          <Button
            variant="secondary"
            onClick={() => router.push("/request")}
            className="px-6 py-3 text-lg hover:scale-105 transform transition"
          >
            ❌ Refuser
          </Button>
        </div>
      </motion.section>
    </main>
  );
}
