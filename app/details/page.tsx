/* 'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/components/ui/Loader';
import Timeline from '@/components/Timeline';
import Button from '@/components/ui/Button';

const Map = dynamic(()=>import('@/components/Map'), { ssr:false });

export default function DetailsPage(){
  const params = useSearchParams();
  const jobId = params.get('jobId');
  const [status,setStatus]=useState<any>(null);
  const [artisan,setArtisan]=useState<any>(null);
  const clientLocation = { lat: 48.8566, lng: 2.3522 };

  useEffect(()=>{
    if(!jobId) return;
    let mounted=true;
    async function tick(){
      const res = await fetch(`http://localhost:3001/job/status?jobId=${jobId}`);
      const s = await res.json();
      if(!mounted) return;
      setStatus(s);
      if(['accepted_by_artisan','in_progress'].includes(s.jobStatus)){
        const ares = await fetch(`http://localhost:3001/job/artisan?jobId=${jobId}`);
        const a = await ares.json();
        setArtisan(a.location);
      }
    }
    tick();
    const interval = setInterval(tick, 5000);
    return ()=>{ mounted=false; clearInterval(interval); }
  },[jobId]);

  if(!status) return <Loader text="Chargement du suivi..." />;

  return (
    <main className="p-6 space-y-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">Détails du job</h1>
      <p className="font-semibold">Current Status: {status.jobStatus}</p>

      <Timeline currentStatus={status.jobStatus} />

      <div>
        <h2 className="text-xl font-semibold mt-4">Localisation</h2>
        <Map artisan={artisan} client={clientLocation} />
      </div>

      {status.jobStatus==='finished_by_artisan' && (
        <Button variant="danger" onClick={()=>window.location.href='/request'}>Terminer</Button>
      )}
    </main>
  )
}
 */

/* "use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Loader from "@/components/ui/Loader";
import Timeline from "@/components/Timeline";
import Button from "@/components/ui/Button";

const Map = dynamic(() => import("@/components/Map"), { ssr: false });

export default function DetailsPage() {
  const params = useSearchParams();
  const jobId = params.get("jobId");
  const [status, setStatus] = useState<any>(null);
  const [artisan, setArtisan] = useState<any>(null);
  const clientLocation = { lat: 48.8566, lng: 2.3522 };

  useEffect(() => {
    if (!jobId) return;
    let mounted = true;
    async function tick() {
      const res = await fetch(
        `http://localhost:3001/job/status?jobId=${jobId}`
      );
      const s = await res.json();
      if (!mounted) return;
      setStatus(s);
      if (["accepted_by_artisan", "in_progress"].includes(s.jobStatus)) {
        const ares = await fetch(
          `http://localhost:3001/job/artisan?jobId=${jobId}`
        );
        const a = await ares.json();
        setArtisan(a.location);
      }
    }
    tick();
    const interval = setInterval(tick, 5000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [jobId]);

  if (!status) return <Loader text="Chargement du suivi..." />;

 
  const statusColor =
    {
      waiting_for_payment: "text-yellow-400",
      waiting_for_artisan: "text-blue-400",
      accepted_by_artisan: "text-green-400",
      in_progress: "text-brand-orange",
      finished_by_artisan: "text-red-400",
    }[status.jobStatus] || "text-text-primary";

  return (
    <main className="min-h-screen bg-gradient-to-br from-bg-dark via-[#0f0f1a] to-[#1a1a2e] flex items-center justify-center p-6">
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl bg-bg-card rounded-2xl shadow-2xl p-8 space-y-8"
      >
        <h1 className="text-3xl font-extrabold text-center bg-gradient-to-r from-brand-orange to-brand-blue bg-clip-text text-transparent">
          Détails du Job
        </h1>

     

        <p className={`text-center text-lg font-semibold ${statusColor}`}>
          Current Status:{" "}
          {status?.jobStatus
            ? status.jobStatus.replaceAll("_", " ")
            : "Chargement..."}
        </p>

       
        <div className="bg-bg-dark p-4 rounded-xl border border-gray-700 shadow-inner">
          <Timeline currentStatus={status.jobStatus} />
        </div>

       
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Localisation
          </h2>
          <div className="rounded-xl overflow-hidden border border-gray-700 shadow-lg h-[400px]">
            <Map artisan={artisan} client={clientLocation} />
          </div>
        </div>

       
        {status.jobStatus === "finished_by_artisan" && (
          <div className="text-center">
            <Button
              variant="danger"
              className="px-6 py-3 text-lg hover:scale-105 transform transition"
              onClick={() => (window.location.href = "/request")}
            >
              ✅ Terminer
            </Button>
          </div>
        )}
      </motion.section>
    </main>
  );
} */

"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Loader from "@/components/ui/Loader";
import Timeline from "@/components/Timeline";
import Button from "@/components/ui/Button";

const Map = dynamic(() => import("@/components/Map"), { ssr: false });

export default function DetailsPage() {
  const params = useSearchParams();
  const jobId = params.get("jobId");
  const [status, setStatus] = useState<any>(null);
  const [artisan, setArtisan] = useState<any>(null);
  const clientLocation = { lat: 48.8566, lng: 2.3522, name: "Client" };

  useEffect(() => {
    if (!jobId) return;
    let mounted = true;

    async function tick() {
      const res = await fetch(
        `http://localhost:3001/job/status?jobId=${jobId}`
      );
      const s = await res.json();
      if (!mounted) return;
      setStatus(s);

      if (["accepted_by_artisan", "in_progress"].includes(s.jobStatus)) {
        const ares = await fetch(
          `http://localhost:3001/job/artisan?jobId=${jobId}`
        );
        const a = await ares.json();
        setArtisan(a); // <- passer tout l'objet artisan, pas juste location
      }
    }

    tick();
    const interval = setInterval(tick, 5000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [jobId]);

  if (!status) return <Loader text="Chargement du suivi..." />;

  const statusColor =
    {
      waiting_for_payment: "text-yellow-400",
      waiting_for_artisan: "text-blue-400",
      accepted_by_artisan: "text-green-400",
      in_progress: "text-brand-orange",
      finished_by_artisan: "text-red-400",
    }[status.jobStatus] || "text-text-primary";

  return (
    <main className="min-h-screen bg-gradient-to-br from-bg-dark via-[#0f0f1a] to-[#1a1a2e] flex items-center justify-center p-6">
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl bg-bg-card rounded-2xl shadow-2xl p-8 space-y-8"
      >
        <h1 className="text-3xl font-extrabold text-center bg-gradient-to-r from-brand-orange to-brand-blue bg-clip-text text-transparent">
          Détails du Job
        </h1>

        <p className={`text-center text-lg font-semibold ${statusColor}`}>
          Current Status:{" "}
          {status?.jobStatus?.replaceAll("_", " ") ?? "Chargement..."}
        </p>

        <div className="bg-bg-dark p-4 rounded-xl border border-gray-700 shadow-inner">
          <Timeline currentStatus={status.jobStatus} />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Localisation
          </h2>
          <div className="rounded-xl overflow-hidden border border-gray-700 shadow-lg h-[400px]">
            <Map artisan={artisan} client={clientLocation} />
          </div>
        </div>

        {status.jobStatus === "finished_by_artisan" && (
          <div className="text-center">
            <Button
              variant="danger"
              className="px-6 py-3 text-lg hover:scale-105 transform transition"
              onClick={() => (window.location.href = "/request")}
            >
              ✅ Terminer
            </Button>
          </div>
        )}
      </motion.section>
    </main>
  );
}
