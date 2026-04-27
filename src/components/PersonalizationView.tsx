import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONALIZATION_RULES, BRANDS } from '../data';
import { cn } from '../lib/utils';
import { Zap, TrendingUp, FileText, ShieldAlert, CheckCircle2, Sparkles } from 'lucide-react';

interface PersonalizationViewProps {
  onNavigate: (view: any) => void;
}

export default function PersonalizationView({ onNavigate }: PersonalizationViewProps) {
  const [selectedId, setSelectedId] = useState<string>('PR-184');

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-header border border-border p-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-serif font-bold text-primary italic leading-tight">Personalization_Engine_Registry</h2>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-tighter">ENGINE_STATE: AUTO_OPTIMIZE</p>
        </div>
        <button 
          onClick={() => onNavigate('copilot')}
          className="px-4 py-2 bg-primary text-canvas text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-primary border border-primary transition-all flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" /> Launch_AI_Review
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-border overflow-hidden">
             <div className="bg-header px-4 py-2 border-b border-border flex justify-between items-center">
               <h3 className="text-[10px] font-bold uppercase tracking-widest">Active_Ruleset</h3>
               <div className="flex gap-4">
                 <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-emerald-500"></div><span className="text-[9px] font-bold">STABLE</span></div>
                 <div className="text-[9px] font-mono opacity-50">SYNC_v1.04</div>
               </div>
             </div>
             <table className="w-full border-collapse text-[11px]">
               <thead>
                 <tr className="bg-canvas border-b border-border text-[9px] uppercase font-bold text-gray-400">
                   <th className="px-4 py-2 text-left">Rule_Agent</th>
                   <th className="px-4 py-2 text-left">Targeting</th>
                   <th className="px-4 py-2 text-right">Lift</th>
                   <th className="px-4 py-2 text-right">Compliance</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-border">
                 {PERSONALIZATION_RULES.map((rule) => (
                   <tr key={rule.id} className="hover:bg-canvas transition-colors group cursor-pointer" onClick={() => setSelectedId(rule.id)}>
                     <td className="px-4 py-3">
                       <div className="font-bold text-primary">{rule.name}</div>
                       <div className="text-[9px] text-gray-400 uppercase">{rule.status}</div>
                     </td>
                     <td className="px-4 py-3">
                       <div className="flex gap-1">
                         <span className="px-1 border border-border bg-white text-[8px] font-bold">{rule.audience}</span>
                       </div>
                     </td>
                     <td className="px-4 py-3 text-right">
                       <span className="font-mono font-bold text-emerald-600">+{rule.lift}%</span>
                     </td>
                     <td className="px-4 py-3 text-right">
                       <div className="flex justify-end gap-1">
                          <div className={cn("w-1.5 h-1.5", rule.lift > 10 ? "bg-emerald-500" : "bg-amber-500")}></div>
                          <span className="font-mono">{(rule.lift + 90).toFixed(0)}%</span>
                       </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-primary text-canvas p-6 shadow-sm">
            <h3 className="text-[10px] font-bold mb-6 uppercase tracking-widest text-accent flex items-center gap-2">
              <Zap className="w-3.5 h-3.5" /> EXPERIMENT_QUEUE
            </h3>
            <div className="space-y-4">
              <ExperimentItem label="H1_WEIGHT_OPT" status="RUNNING" progress={78} />
              <ExperimentItem label="CTA_COLOR_V2" status="PENDING" progress={0} />
              <ExperimentItem label="QUIZ_STEP_REORD" status="STAGED" progress={100} />
            </div>
          </div>

          <div className="bg-white border border-border p-6 text-primary">
            <h3 className="text-[10px] font-bold mb-6 uppercase tracking-widest flex items-center gap-2">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-500" /> COMPLIANCE_TRACE
            </h3>
            <div className="space-y-4 font-mono text-[9px]">
               <div className="flex gap-3">
                 <span className="opacity-40">12:04</span>
                 <span>BLOCK: Claim "Cures Sleep" rejected in DACH</span>
               </div>
               <div className="flex gap-3">
                 <span className="opacity-40">11:58</span>
                 <span>SYNC: Rule #ALG-04 updated for ITA region</span>
               </div>
               <div className="flex gap-3">
                 <span className="opacity-40">11:42</span>
                 <span>FLAG: High variance in conversion - COHORT_B</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExperimentItem({ label, status, progress }: { label: string; status: string; progress: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-baseline">
        <div className="text-[10px] font-bold truncate pr-4">{label}</div>
        <div className="text-[8px] font-mono opacity-50 px-1 border border-white/20">{status}</div>
      </div>
      <div className="h-1 bg-white/10 overflow-hidden">
        <div className="h-full bg-accent" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
}
