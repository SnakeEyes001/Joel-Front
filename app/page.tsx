/* 'use client';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();
  return (
    <main className="min-h-screen bg-brand-gray flex flex-col items-center justify-center p-6">
      <section className="text-center max-w-2xl space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-blue">Bienvenue chez Joël</h1>
        <p className="text-lg text-gray-600">Votre compagnon de confiance pour trouver un artisan fiable, obtenir un devis transparent, et suivre l’intervention en temps réel.</p>
        <Button variant="accent" className="mt-4" onClick={() => router.push('/request')}>🚀 Commencer une demande</Button>
      </section>

      <section className="mt-16 grid md:grid-cols-3 gap-6 w-full max-w-5xl">
        <Card>
          <h2 className="text-xl font-semibold text-brand-blue">🔍 Devis Transparent</h2>
          <p className="mt-2 text-gray-600 text-sm">Décrivez votre problème, Joël génère un devis clair avant toute intervention.</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-brand-blue">🛠️ Artisans Fiables</h2>
          <p className="mt-2 text-gray-600 text-sm">Des artisans qualifiés reçoivent vos demandes et vous assurent un service rapide et de qualité.</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-brand-blue">📍 Suivi en Temps Réel</h2>
          <p className="mt-2 text-gray-600 text-sm">Suivez la progression de votre artisan et sa localisation sur une carte interactive.</p>
        </Card>
      </section>

      <footer className="mt-16 text-gray-500 text-sm">© {new Date().getFullYear()} Joël. Tous droits réservés.</footer>
    </main>
  );
}
 */

"use client";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  return (
    <main className="min-h-screen bg-gradient-to-br from-bg-dark via-[#0f0f1a] to-[#1a1a2e] flex flex-col items-center justify-center p-6 text-text-primary">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl space-y-6"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-brand-orange via-brand-blue to-brand-green text-transparent bg-clip-text">
          Bienvenue chez Joël
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed">
          Votre compagnon de confiance pour{" "}
          <span className="text-brand-orange font-semibold">
            trouver un artisan fiable
          </span>
          , obtenir un{" "}
          <span className="text-brand-blue font-semibold">
            devis transparent
          </span>
          , et suivre l’intervention{" "}
          <span className="text-brand-green font-semibold">en temps réel</span>.
        </p>
        <Button
          variant="accent"
          className="mt-6 px-6 py-3 text-lg shadow-lg hover:scale-105 transform transition"
          onClick={() => router.push("/request")}
        >
          🚀 Commencer une demande
        </Button>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-20 grid md:grid-cols-3 gap-8 w-full max-w-6xl"
      >
        <Card className="bg-bg-card p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition transform">
          <h2 className="text-xl font-semibold text-brand-orange">
            🔍 Devis Transparent
          </h2>
          <p className="mt-3 text-text-secondary text-sm leading-relaxed">
            Décrivez votre problème et Joël génère un{" "}
            <span className="text-text-primary font-medium">devis clair</span>{" "}
            avant toute intervention.
          </p>
        </Card>

        <Card className="bg-bg-card p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition transform">
          <h2 className="text-xl font-semibold text-brand-blue">
            🛠️ Artisans Fiables
          </h2>
          <p className="mt-3 text-text-secondary text-sm leading-relaxed">
            Des artisans{" "}
            <span className="text-text-primary font-medium">qualifiés</span>{" "}
            assurent un service{" "}
            <span className="text-text-primary font-medium">
              rapide et de qualité
            </span>
            .
          </p>
        </Card>

        <Card className="bg-bg-card p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition transform">
          <h2 className="text-xl font-semibold text-brand-green">
            📍 Suivi en Temps Réel
          </h2>
          <p className="mt-3 text-text-secondary text-sm leading-relaxed">
            Suivez la{" "}
            <span className="text-text-primary font-medium">
              progression de votre artisan
            </span>{" "}
            sur une carte interactive.
          </p>
        </Card>
      </motion.section>

      {/* Footer */}
      <footer className="mt-20 text-text-secondary text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-brand-orange font-semibold">Joël</span>. Tous
        droits réservés.
      </footer>
    </main>
  );
}
