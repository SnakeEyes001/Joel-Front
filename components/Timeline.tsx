/* 'use client';
const STEPS = [
  { key: 'waiting_for_artisan', label: 'En attente artisan' },
  { key: 'accepted_by_artisan', label: 'Artisan assigné' },
  { key: 'in_progress', label: 'En intervention' },
  { key: 'finished_by_artisan', label: 'Terminé' },
];
export default function Timeline({ currentStatus }: any){
  const currentIndex = STEPS.findIndex(s=>s.key===currentStatus);
  return (
    <div className="flex items-center justify-between mt-6">
      {STEPS.map((step, index)=> {
        const isCompleted = index < currentIndex;
        const isActive = index === currentIndex;
        return (
          <div key={step.key} className="flex-1 flex flex-col items-center">
            <div className={`w-8 h-8 flex items-center justify-center rounded-full border-2 ${isCompleted?'bg-green-600 border-green-600 text-white':''} ${isActive?'bg-blue-600 border-blue-600 text-white':''} ${!isCompleted && !isActive?'border-gray-400 text-gray-400':''}`}>{index+1}</div>
            <p className={`mt-2 text-sm text-center ${isCompleted?'text-green-600':''} ${isActive?'text-blue-600 font-semibold':'text-gray-500'}`}>{step.label}</p>
            {index < STEPS.length -1 && <div className={`h-1 w-full -mt-4 ${isCompleted?'bg-green-600':'bg-gray-300'}`} />}
          </div>
        )
      })}
    </div>
  )
}
 */

"use client";
import { motion } from "framer-motion";

const steps = [
  { key: "created", label: "Demande créée", icon: "📋" },
  { key: "quoted", label: "Devis généré", icon: "💰" },
  { key: "accepted_by_artisan", label: "Artisan accepté", icon: "🛠️" },
  { key: "in_progress", label: "En cours", icon: "⚡" },
  { key: "finished_by_artisan", label: "Terminé", icon: "✅" },
];

export default function Timeline({ currentStatus }: { currentStatus: string }) {
  const currentIndex = steps.findIndex((s) => s.key === currentStatus);

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Ligne de progression */}
      <div className="absolute top-5 left-0 w-full h-1 bg-gray-700 rounded-lg" />
      <motion.div
        className="absolute top-5 left-0 h-1 bg-gradient-to-r from-blue-500 to-green-400 rounded-lg"
        initial={{ width: 0 }}
        animate={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
        transition={{ duration: 0.6 }}
      />

      {/* Étapes */}
      <div className="flex justify-between relative z-10">
        {steps.map((step, index) => {
          const isActive = index <= currentIndex;
          return (
            <div
              key={step.key}
              className="flex flex-col items-center text-center w-24"
            >
              <motion.div
                className={`w-10 h-10 flex items-center justify-center rounded-full border-2 
                  ${
                    isActive
                      ? "bg-blue-600 border-blue-400 text-white shadow-lg"
                      : "bg-gray-800 border-gray-600 text-gray-400"
                  }
                `}
                initial={{ scale: 0.8 }}
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ duration: 0.4 }}
              >
                <span className="text-lg">{step.icon}</span>
              </motion.div>
              <span
                className={`mt-2 text-xs font-semibold ${
                  isActive ? "text-gray-100" : "text-gray-500"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
