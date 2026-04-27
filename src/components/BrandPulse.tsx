import { motion } from 'motion/react';
import { Brand } from '../types';
import { cn } from '../lib/utils';
import { AlertCircle, CheckCircle2, Info, TrendingUp, ArrowUpRight, Activity, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

interface BrandPulseProps {
  brands: Brand[];
  onNavigate: (view: any) => void;
}

export default function BrandPulse({ brands, onNavigate }: BrandPulseProps) {
  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-px bg-border border border-border">
        {brands.map((brand) => (
          <motion.div
            key={brand.id}
            className="group relative bg-white overflow-hidden p-6 hover:bg-canvas transition-colors duration-100"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="inline-block px-1.5 py-0.5 border border-border text-[9px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  {brand.category}
                </span>
                <h3 className="text-2xl font-serif font-bold text-primary italic">
                  {brand.name}
                </h3>
              </div>
              
              <div className="flex items-center gap-1">
                <SignalIcon status={brand.trustSignals.adverseEvent} label="AE" />
                <SignalIcon status={brand.trustSignals.complaint} label="CP" />
                <SignalIcon status={brand.trustSignals.compliance} label="CL" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="border-r border-border pr-6">
                <div className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-1">MTD_REV</div>
                <div className="text-xl font-mono font-bold text-primary">€{(brand.revenueMTD / 1000000).toFixed(2)}M</div>
              </div>
              <div className="col-span-2 flex items-center gap-6">
                <div className="relative w-12 h-12 shrink-0">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="24" cy="24" r="22" fill="none" stroke="#E4E3E0" strokeWidth="4" />
                    <circle 
                      cx="24" cy="24" r="22" fill="none" 
                      stroke={brand.accentColor} strokeWidth="4" 
                      strokeDasharray={`${2 * Math.PI * 22}`}
                      strokeDashoffset={`${2 * Math.PI * 22 * (1 - brand.targetPercent / 100)}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-bold">
                    {brand.targetPercent}%
                  </div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-primary uppercase">Target Velocity</div>
                  <div className="text-[10px] font-mono text-gray-500">REF_ID: TRG_{brand.id.toUpperCase()}_01</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-px bg-border border-y border-border mb-6">
              <Metric label="CVR" value={`${brand.conversionRate}%`} />
              <Metric label="RPT" value={`${brand.repeatPurchaseRate}%`} />
              <Metric label="SENT" value={brand.sentimentScore.toFixed(1)} />
            </div>

            <div className="h-16 w-full opacity-60 filter grayscale group-hover:grayscale-0 transition-all">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={brand.revenueSparkline}>
                  <Area 
                    type="stepAfter" 
                    dataKey="value" 
                    stroke={brand.accentColor} 
                    fill={brand.accentColor}
                    fillOpacity={0.1}
                    strokeWidth={1}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Quick Actions overlay (replaces hover insight for density) */}
            <div className="mt-4 flex gap-2">
               <button 
                 onClick={() => onNavigate('funnel')}
                 className="flex-1 border border-border py-2 text-[10px] font-bold uppercase tracking-widest bg-primary text-canvas hover:bg-white hover:text-primary transition-colors"
               >
                 Execute_Audit
               </button>
               <button className="px-3 border border-border hover:bg-muted transition-colors">
                  <ArrowUpRight className="w-3 h-3" />
               </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="p-3 bg-header border border-border flex justify-between items-center">
           <h2 className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-2">
             <Activity className="w-4 h-4" /> Active_Alert_Threads
           </h2>
           <span className="text-[10px] font-mono opacity-50">FILTER: SEVERITY {'>'}= 3</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SignalCard 
            title="REVENUE_LIFT: ALEPH_SLEEP"
            description="MTD revenue is 18% ahead of plan, driven by 27% lift in returning customers in the DACH region."
            type="success"
            onAction={() => onNavigate('funnel')}
          />
          <SignalCard 
            title="COMPLIANCE_DRIFT: ALGOS_PR-184"
            description="Personalization rule #PR-184 is showing claim-language drift — 9% of impressions in the past 72 hrs."
            type="warning"
            onAction={() => onNavigate('engine')}
          />
          <SignalCard 
            title="AE_SIGNAL: GUT_HARMONY"
            description="Logged 3 adverse-event reports in the past 14 days versus a baseline of 0.4 — review urgently."
            type="danger"
            onAction={() => onNavigate('safety')}
          />
        </div>
      </div>
    </div>
  );
}

function SignalIcon({ status, label }: { status: 'green' | 'amber' | 'red'; label: string }) {
  const colors = {
    green: 'border-emerald-500 text-emerald-600',
    amber: 'border-amber-500 text-amber-600',
    red: 'border-rose-500 text-rose-600',
  };
  return (
    <div className={cn("px-1.5 py-0.5 border text-[8px] font-mono font-bold bg-white", colors[status])}>
      {label}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white py-2 px-4">
      <div className="text-[8px] uppercase font-bold text-gray-400 mb-0.5">{label}</div>
      <div className="text-xs font-mono font-bold text-primary">{value}</div>
    </div>
  );
}

function SignalCard({ title, description, type, onAction }: { title: string; description: string; type: 'success' | 'warning' | 'danger'; onAction: () => void }) {
  const styles = {
    success: { border: 'border-border', accent: 'bg-emerald-500', icon: CheckCircle2 },
    warning: { border: 'border-border', accent: 'bg-amber-500', icon: Info },
    danger: { border: 'border-border', accent: 'bg-rose-500', icon: AlertTriangle },
  };
  const config = styles[type];
  
  return (
    <div className={cn("p-5 border bg-white flex flex-col h-full", config.border)}>
      <div className="flex items-center gap-3 mb-3">
        <div className={cn("w-1.5 h-1.5 rounded-full", config.accent)}></div>
        <h4 className="text-[10px] font-bold text-primary tracking-tighter uppercase">{title}</h4>
      </div>
      <p className="text-[11px] text-gray-500 mb-4 flex-1 font-sans leading-tight">{description}</p>
      <button 
        onClick={onAction}
        className="w-full py-1.5 border border-border text-[9px] font-bold text-primary hover:bg-primary hover:text-canvas transition-colors uppercase tracking-widest"
      >
        Execute_Audit
      </button>
    </div>
  );
}
