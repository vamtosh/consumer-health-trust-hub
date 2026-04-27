import { motion } from 'motion/react';
import { SAFETY_EVENTS, BRANDS } from '../data';
import { cn } from '../lib/utils';
import { ShieldAlert, AlertTriangle, FileText, Clock, Activity, MapPin, ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function SafetyMonitor() {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-header border border-border p-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-serif font-bold text-primary italic leading-tight">Patient_Safety_Control_Center</h2>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-tighter">SURVEILLANCE_STATE: HIGH_ALERT</p>
        </div>
        <div className="flex gap-6">
          <StatusIndicator label="Global_Sync" active />
          <StatusIndicator label="ML_Guardian" active />
          <StatusIndicator label="Regulatory_API" active />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-border overflow-hidden">
          <div className="p-4 bg-header border-b border-border flex justify-between items-center">
            <h3 className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-500" /> Active_Surveillance_Log
            </h3>
            <span className="text-[9px] font-mono opacity-50">FILTER: SEVERITY {'>'}= 3</span>
          </div>
          <div className="divide-y divide-border">
            {SAFETY_EVENTS.map((event) => (
              <div key={event.id} className="p-4 hover:bg-canvas transition-colors group flex gap-6 items-start">
                <div className={cn(
                  "p-2 border",
                  event.severity >= 3 ? "bg-rose-50 border-rose-200 text-rose-600" : "bg-amber-50 border-amber-200 text-amber-600"
                )}>
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-sm font-bold text-primary truncate tracking-tight">{event.type}</h4>
                    <span className="text-[10px] font-mono font-bold uppercase">SEV_{event.severity}</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-3 leading-tight">{event.description}</p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-gray-400">
                      <Clock className="w-3 h-3" /> {event.date}
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-gray-400">
                      <MapPin className="w-3 h-3" /> {event.brandId.toUpperCase()}
                    </div>
                    <div className="text-[9px] font-mono font-bold bg-muted px-1">ID: {event.id}</div>
                  </div>
                </div>
                <button className="px-4 py-2 border border-border text-[9px] font-bold uppercase tracking-widest hover:bg-primary hover:text-canvas transition-colors">
                  ESCALATE
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-primary text-canvas p-6 shadow-sm">
            <h3 className="text-[10px] font-bold mb-6 uppercase tracking-widest text-accent flex items-center gap-2">
               <Activity className="w-3.5 h-3.5" /> SIGNAL_HEALTH
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <HealthStat label="False Positives" value="0.04%" />
              <HealthStat label="Auto Recovery" value="99.2%" />
            </div>
            <div className="mt-8 h-24 w-full opacity-40">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={SAFETY_EVENTS.map((e, i) => ({ val: Math.random() }))}>
                   <Area type="stepAfter" dataKey="val" stroke="#E07856" fill="#E07856" />
                 </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border border-border p-6">
            <h3 className="text-[10px] font-bold mb-6 uppercase tracking-widest flex items-center gap-2">
               <FileText className="w-3.5 h-3.5" /> REGULATORY_DOCS
            </h3>
            <div className="space-y-2">
              <DocLink label="EU_VIGILANCE_Q2_REPORT.PDF" />
              <DocLink label="FDA_PHARMACO_STDS_2024.PDF" />
              <DocLink label="TGA_CONSUMER_GUIDE_v4.PDF" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusIndicator({ label, active }: { label: string; active: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn("w-1.5 h-1.5 rounded-full", active ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-gray-300 shadow-none")}></div>
      <span className="text-[9px] font-bold uppercase tracking-tighter opacity-70">{label}</span>
    </div>
  );
}

function HealthStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/5 border border-white/10 p-3">
      <div className="text-[8px] font-bold text-accent uppercase mb-1">{label}</div>
      <div className="text-xl font-mono font-bold">{value}</div>
    </div>
  );
}

function DocLink({ label }: { label: string }) {
  return (
    <div className="group flex items-center justify-between p-2 hover:bg-canvas border border-transparent hover:border-border transition-colors cursor-pointer">
      <span className="text-[9px] font-mono font-bold text-gray-500 group-hover:text-primary">{label}</span>
      <ArrowUpRight className="w-3 h-3 text-gray-300 group-hover:text-primary transition-colors" />
    </div>
  );
}
