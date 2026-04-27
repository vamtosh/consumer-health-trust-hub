import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPLIANCE_QUEUE, BRANDS } from '../data';
import { cn } from '../lib/utils';
import { 
  Activity, ShieldCheck, AlertCircle, CheckCircle2, 
  XCircle, Edit3, Send, ArrowLeft, Info, Brain, Zap, Sparkles
} from 'lucide-react';

export default function ComplianceCopilot() {
  const [selectedId, setSelectedId] = useState<string>('PR-184');
  const [isResolving, setIsResolving] = useState(false);
  const [resolvedFlags, setResolvedFlags] = useState<Set<number>>(new Set());

  const selectedItem = COMPLIANCE_QUEUE.find(i => i.id === selectedId) || COMPLIANCE_QUEUE[0];
  const brand = BRANDS.find(b => b.id === selectedItem.brandId);

  const handleApproveWithEdits = async () => {
    setIsResolving(true);
    for (let i = 0; i < selectedItem.flags.length; i++) {
        if (selectedItem.flags[i].type !== 'green') {
            await new Promise(r => setTimeout(r, 400));
            setResolvedFlags(prev => new Set(prev).add(i));
        }
    }
    await new Promise(r => setTimeout(r, 600));
    setIsResolving(false);
  };

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in duration-200">
      {/* Top Stats Bar */}
      <div className="flex bg-white border border-border divide-x divide-border shadow-sm">
        <Stat label="Items Reviewed" value="142" sub="this_cycle" />
        <Stat label="Avg. Latency" value="1.4s" sub="baseline_4.7s" color="text-emerald-600" />
        <Stat label="Violation Rate" value="3.8%" sub="MTD_trend" />
        <div className="flex-1 flex items-center justify-end px-6">
           <div className="flex items-center gap-2 px-3 py-1 bg-muted border border-border text-[9px] font-bold text-primary uppercase">
              <Activity className="w-3 h-3 text-emerald-500" /> Co-pilot_Neural_Active
           </div>
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Review Queue Rail */}
        <div className="w-64 shrink-0 flex flex-col">
          <div className="bg-header border border-border p-3 flex justify-between items-center mb-2">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-primary">Review_Queue</h3>
            <span className="text-[9px] font-mono opacity-50">{COMPLIANCE_QUEUE.length}</span>
          </div>
          <div className="flex-1 space-y-px bg-border border border-border overflow-y-auto no-scrollbar">
            {COMPLIANCE_QUEUE.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                    setSelectedId(item.id);
                    setResolvedFlags(new Set());
                }}
                className={cn(
                  "w-full text-left p-4 bg-white hover:bg-canvas transition-all relative group",
                  selectedId === item.id && "bg-canvas ring-1 ring-inset ring-primary z-10"
                )}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[9px] font-mono text-gray-400">{item.id}</span>
                  <span className="text-[8px] font-bold px-1 border border-border bg-muted text-gray-400 uppercase">
                    {item.type}
                  </span>
                </div>
                <div className="font-bold text-primary text-[11px] mb-1 uppercase tracking-tight">
                  {BRANDS.find(b => b.id === item.brandId)?.id}_SYNC
                </div>
                {item.flags.some(f => f.type === 'red') && (
                  <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-rose-500"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Workspace Workspace */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 grid grid-cols-5 gap-6 min-h-0">
            {/* Visual Editor rendering */}
            <div className="col-span-3 bg-white border border-border flex flex-col min-h-0">
               <div className="p-4 bg-header border-b border-border flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest">ASSET_INSPECTOR: {selectedItem.id}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="text-[9px] font-bold text-gray-400 uppercase">Magnification</span>
                     <div className="h-1 w-20 bg-canvas border border-border"></div>
                  </div>
               </div>
               
               <div className="flex-1 overflow-y-auto p-12 bg-muted/30 relative">
                  <div className="max-w-md mx-auto bg-white border border-border p-8 space-y-6 relative group">
                     {/* Asset Canvas */}
                     <div className="w-full aspect-[3/1] bg-canvas border border-border mb-4 flex items-center justify-center">
                        <div className="text-[10px] font-mono text-gray-300">MEDIA_BUFFER_0x224</div>
                     </div>
                     
                     <div className="relative">
                        <h5 className={cn(
                          "text-xl font-serif font-bold text-primary mb-2 transition-colors italic",
                          resolvedFlags.has(0) ? "text-emerald-700 bg-emerald-50" : ""
                        )}>
                           {resolvedFlags.has(0) ? "Fast-absorbing relief for night recovery" : "Fast-acting relief for deep sleep"}
                        </h5>
                     </div>

                     <div className="relative">
                        <p className={cn(
                          "text-xs text-gray-500 leading-tight transition-colors",
                          resolvedFlags.has(1) ? "text-emerald-700 bg-emerald-50" : ""
                        )}>
                           Our patented formula {resolvedFlags.has(1) ? "supports natural sleep cycles" : "ensures 8 hours of uninterrupted rest"} allowing your body to recover while you dream.
                        </p>
                     </div>

                     <div className="pt-6 border-t border-border">
                        <p className="text-[9px] text-gray-400 italic font-sans leading-tight">
                          *These statements have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease.
                        </p>
                     </div>
                  </div>
               </div>

               <div className="p-4 bg-header border-t border-border flex justify-between items-center">
                  <button className="text-[10px] font-bold text-gray-400 hover:text-primary flex items-center gap-2 uppercase tracking-widest">
                     <ArrowLeft className="w-3 h-3" /> REJECT_TO_CREATIVE
                  </button>
                  <div className="flex gap-2">
                     <button className="px-4 py-1.5 bg-white border border-border text-[10px] font-bold uppercase tracking-widest hover:bg-canvas transition-colors">
                        APPROVE_AS_IS
                     </button>
                     <button 
                        onClick={handleApproveWithEdits}
                        disabled={isResolving}
                        className="px-4 py-1.5 bg-primary text-canvas text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-primary border border-primary transition-all flex items-center gap-2"
                     >
                        {isResolving ? <Activity className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                        APPLY_AI_EDITS
                     </button>
                  </div>
               </div>
            </div>

            {/* Neural Diagnostics Side-panel */}
            <div className="col-span-2 space-y-6 overflow-y-auto no-scrollbar">
               <div className="bg-primary text-canvas p-6 shadow-sm">
                  <h3 className="text-[10px] font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-accent">
                    <Brain className="w-3.5 h-3.5" /> CO_PILOT_LOGIC
                  </h3>
                  <div className="space-y-6">
                     <ReasoningStep 
                        label="CLAIM_VALIDATION" 
                        text="Matched 4 tokens against GPR_CORPUS_v2. Detected 18% semantic drift on 'fast-acting' vs baseline." 
                        status="warning"
                     />
                     <ReasoningStep 
                        label="ETHICAL_GUARD" 
                        text="Audience segments verified against VULN_GUIDE_2024. Composition within compliance bounds." 
                        status="success"
                     />
                     <ReasoningStep 
                        label="SAFETY_ANCHOR" 
                        text="Active surveillance flag #PV-92 detected. Auto-patching mandatory disclaimer string." 
                        status="success"
                     />
                  </div>
               </div>

               <div className="bg-white border border-border p-6">
                  <h3 className="text-[10px] font-bold text-primary mb-6 flex items-center gap-2 uppercase tracking-widest">
                    <Edit3 className="w-3.5 h-3.5 text-accent" /> PROPOSED_DIFFS
                  </h3>
                  <div className="space-y-4">
                     <DiffItem label="HEADLINE" prev='"Fast-acting relief..."' next='"Fast-absorbing formula..."' />
                     <DiffItem label="BODY" prev='"...ensures 8 hours of rest"' next='"...supports natural sleep cycles"' />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Neural Link Overlay */}
      <AnimatePresence>
        {isResolving && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-50 flex items-center justify-center p-8 pointer-events-none"
          >
            <div className="bg-white p-8 border border-border shadow-2xl text-center max-w-sm">
               <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto mb-4 animate-pulse" />
               <h4 className="text-lg font-serif font-bold text-primary mb-2 italic">Neural_Sync_Active</h4>
               <p className="text-gray-500 text-[10px] font-mono leading-tight mb-4 uppercase tracking-tighter">Auto-applying compliant claims and logging audit trail to LEDGER...</p>
               <div className="h-1 bg-canvas border border-border overflow-hidden">
                  <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1, repeat: Infinity }} className="h-full w-1/2 bg-primary" />
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Stat({ label, value, sub, color = "text-primary" }: { label: string; value: string; sub: string; color?: string }) {
  return (
    <div className="px-6 py-3">
      <div className="text-[8px] uppercase font-bold text-gray-400 mb-1 tracking-widest">{label}</div>
      <div className={cn("text-xl font-mono font-bold leading-none mb-1", color)}>{value}</div>
      <div className="text-[8px] text-gray-400 font-bold uppercase tracking-tighter">{sub}</div>
    </div>
  );
}

function ReasoningStep({ label, text, status }: { label: string; text: string; status: 'success' | 'warning' }) {
  return (
    <div className="flex gap-4">
       <div className={cn(
         "w-1.5 h-1.5 mt-1.5 shrink-0",
         status === 'success' ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" : "bg-accent shadow-[0_0_8px_rgba(224,120,86,0.5)]"
       )}></div>
       <div>
          <div className="text-[8px] font-bold text-white/40 uppercase mb-1 tracking-widest">{label}</div>
          <p className="text-[10px] text-canvas/80 leading-normal font-sans">{text}</p>
       </div>
    </div>
  );
}

function DiffItem({ label, prev, next }: { label: string, prev: string, next: string }) {
  return (
    <div className="p-3 bg-canvas border border-border">
      <div className="text-[8px] font-bold text-gray-400 mb-2 uppercase">{label}</div>
      <div className="text-[10px] font-mono text-gray-400 line-through mb-1">{prev}</div>
      <div className="text-[10px] font-mono font-bold text-emerald-700">{next}</div>
    </div>
  );
}
