import { useState } from 'react';
import { FUNNEL_DATA, BRANDS } from '../data';
import { cn } from '../lib/utils';
import { ArrowDown, TrendingUp, TrendingDown, Clock, Smartphone, Monitor } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface ConversionFunnelProps {
  brandId: string;
}

export default function ConversionFunnel({ brandId }: ConversionFunnelProps) {
  const [device, setDevice] = useState<'all' | 'mobile' | 'desktop'>('all');
  const data = FUNNEL_DATA.all; // Defaulting to all for demo

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex justify-between items-end bg-header border border-border p-4">
        <div>
          <h2 className="text-xl font-serif font-bold text-primary italic leading-tight">Growth_Performance_Index</h2>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-tighter">REF_LOG: CONV_EFFICIENCY_v9.2</p>
        </div>
        
        <div className="flex border border-border p-0.5 bg-white">
          {['all', 'mobile', 'desktop'].map((d) => (
            <button
              key={d}
              onClick={() => setDevice(d as any)}
              className={cn(
                "px-3 py-1 text-[10px] font-bold uppercase transition-all",
                device === d ? "bg-primary text-canvas" : "text-gray-400 hover:text-primary"
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[500px]">
        <div className="lg:col-span-8 bg-white border border-border p-6 overflow-y-auto no-scrollbar">
          <h3 className="text-[10px] font-bold text-primary mb-6 flex items-center gap-2 uppercase tracking-widest">
            <TrendingUp className="w-3.5 h-3.5 text-accent" /> Funnel_Execution_Cycle
          </h3>
          
          <div className="space-y-1 divide-y divide-border border-b border-border">
            {data.map((stage, idx) => (
              <div key={idx} className="group hover:bg-canvas transition-colors py-3">
                <div className="grid grid-cols-12 items-center gap-4">
                  <div className="col-span-3">
                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">STAGE_{idx + 1}</div>
                    <div className="text-sm font-bold text-primary tracking-tight">{stage.name}</div>
                  </div>
                  
                  <div className="col-span-5 h-6 relative flex items-center bg-canvas">
                    <div 
                      className="h-full bg-primary/20 border-r border-primary transition-all duration-500"
                      style={{ width: `${(stage.count / data[0].count) * 100}%` }}
                    >
                      <div 
                        className="h-full bg-primary/40" 
                        style={{ width: `${stage.conversionFromPrior}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="col-span-2">
                    <div className="text-[14px] font-mono font-bold text-primary">{stage.count.toLocaleString()}</div>
                    <div className="text-[9px] font-bold text-gray-400">UNITS</div>
                  </div>

                  <div className="col-span-2 text-right">
                    <div className="text-sm font-mono font-bold text-primary">{stage.conversionFromPrior}%</div>
                    <div className={cn("text-[9px] font-bold flex items-center justify-end gap-1", stage.delta > 0 ? "text-emerald-600" : "text-rose-600")}>
                      {stage.delta > 0 ? "+" : ""}{stage.delta}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-primary text-canvas p-6 shadow-sm flex-1">
            <h3 className="text-[10px] font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-accent">
              <Clock className="w-3.5 h-3.5" /> DROP_OFF_DIAG
            </h3>
            <div className="space-y-6">
              <DiagnosticItem 
                issue="Medication-Allergy"
                impact="280K"
                desc="High friction exit at step 6 of 9."
              />
              <DiagnosticItem 
                issue="Addr_Validation"
                impact="410K"
                desc="Mobile shipping validation timeout."
              />
            </div>
          </div>

          <div className="bg-white border border-border p-6 h-64">
            <h3 className="text-[10px] font-bold text-primary mb-6 uppercase tracking-widest">RETENTION_CURVE</h3>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={RetentionSeries}>
                  <XAxis dataKey="day" hide />
                  <YAxis hide />
                  <Line 
                    type="stepAfter" 
                    dataKey="algos" 
                    stroke="#141414" 
                    strokeWidth={2} 
                    dot={false}
                  />
                  <Line 
                    type="stepAfter" 
                    dataKey="aleph" 
                    stroke="#E07856" 
                    strokeWidth={2} 
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex gap-4 text-[9px] font-mono">
               <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-primary"></div>ALG_R</div>
               <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-accent"></div>AL_SL</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DiagnosticItem({ issue, impact, desc }: { issue: string; impact: string; desc: string }) {
  return (
    <div className="space-y-1.5 group cursor-pointer border-b border-white/10 pb-4 last:border-0">
      <div className="flex justify-between items-baseline">
        <div className="text-xs font-bold group-hover:text-accent transition-colors">ERR_{issue.toUpperCase()}</div>
        <div className="text-sm font-mono font-bold text-accent">€{impact}</div>
      </div>
      <p className="text-[10px] text-canvas/50 leading-tight">{desc}</p>
    </div>
  );
}

const RetentionSeries = Array.from({ length: 10 }, (_, i) => ({
  day: `Day ${i * 10}`,
  algos: 100 * Math.pow(0.85, i),
  aleph: 100 * Math.pow(0.95, i),
  gut: 100 * Math.pow(0.91, i),
  vita: 100 * Math.pow(0.88, i),
}));
