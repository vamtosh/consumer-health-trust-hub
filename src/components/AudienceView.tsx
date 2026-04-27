import { motion } from 'motion/react';
import { AUDIENCE_TIERS } from '../data';
import { cn } from '../lib/utils';
import { Users, Fingerprint, ShieldCheck, ArrowUpRight, Lock } from 'lucide-react';

export default function AudienceView() {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-header border border-border p-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-serif font-bold text-primary italic leading-tight">First-Party_Audience_Registry</h2>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-tighter">NODE_ID: CONSENT_ROOT.04</p>
        </div>
        <div className="flex gap-8">
          <div className="text-right">
            <div className="text-[9px] uppercase font-bold text-gray-400 tracking-widest">Active_Records</div>
            <div className="text-lg font-mono font-bold text-primary">1,982,001</div>
          </div>
          <div className="text-right">
            <div className="text-[9px] uppercase font-bold text-gray-400 tracking-widest">Renewal_Cycle</div>
            <div className="text-lg font-mono font-bold text-emerald-600">78.4%</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-border p-8 min-h-[500px] flex flex-col">
          <h3 className="text-[10px] font-bold text-primary mb-8 uppercase tracking-widest flex items-center gap-2">
            <Fingerprint className="w-3.5 h-3.5 text-accent" /> Cluster_Intersection_Model
          </h3>
          
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-xs aspect-square">
              <svg viewBox="0 0 400 400" className="w-full h-full grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
                <circle cx="150" cy="150" r="100" fill="none" stroke="#141414" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="250" cy="150" r="100" fill="none" stroke="#141414" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="200" cy="250" r="100" fill="none" stroke="#141414" strokeWidth="1" strokeDasharray="4 4" />
                
                <circle cx="150" cy="150" r="90" fill="#141414" fillOpacity="0.05" />
                <circle cx="250" cy="150" r="90" fill="#141414" fillOpacity="0.05" />
                <circle cx="200" cy="250" r="90" fill="#141414" fillOpacity="0.05" />

                <g className="cursor-crosshair">
                  <rect x="180" y="165" width="40" height="30" fill="#141414" />
                  <text x="200" y="185" textAnchor="middle" className="text-[10px] font-mono font-bold fill-canvas">42K</text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white border border-border p-6 shadow-sm overflow-hidden relative">
            <h3 className="text-[10px] font-bold text-primary mb-6 flex items-center gap-2 uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Tier_Distribution
            </h3>
            <div className="space-y-2">
              {AUDIENCE_TIERS.map((tier) => (
                <div key={tier.name} className="flex items-center gap-4 p-2 border border-transparent hover:border-border transition-colors group">
                  <div className="w-8 h-8 border border-border flex items-center justify-center text-[10px] font-mono font-bold bg-muted">
                    {tier.name[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-0.5">
                      <span className="text-[10px] font-bold text-primary uppercase">{tier.name}</span>
                      <span className="text-[10px] font-mono text-gray-400">{tier.count.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-1 bg-canvas border border-border overflow-hidden p-px">
                      <div className="h-full bg-primary" style={{ width: `${tier.durability}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary text-canvas p-6 flex-1">
            <h3 className="text-[10px] font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-accent">
              <Users className="w-3.5 h-3.5" /> SAVED_SEGMENTS
            </h3>
            <div className="space-y-3">
              <SegmentCard name="RE_MARKET_ALEPH_30D" value="12,402" />
              <SegmentCard name="HIGH_INTENT_QUIZ_04" value="8,110" />
              <SegmentCard name="CROSS_SEG_PROBIOTIC" value="4,240" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SegmentCard({ name, value }: { name: string; value: string }) {
  return (
    <div className="p-3 border border-white/10 hover:bg-white/5 transition-colors cursor-pointer group">
      <div className="text-[9px] font-mono opacity-50 mb-1 flex justify-between">
        <span>STRAT_NODE</span>
        <ArrowUpRight className="w-2.5 h-2.5" />
      </div>
      <div className="flex justify-between items-baseline">
        <span className="text-[10px] font-bold uppercase tracking-tighter">{name}</span>
        <span className="text-xs font-mono font-bold text-accent">{value}</span>
      </div>
    </div>
  );
}

function StatusItem({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div>
      <div className="text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-wider">{label}</div>
      <div className={cn("text-xl font-serif font-bold text-primary", color)}>{value}</div>
    </div>
  );
}
