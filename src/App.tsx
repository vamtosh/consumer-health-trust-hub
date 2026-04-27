/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, BarChart3, Users, Settings2, ShieldCheck, 
  ChevronDown, Search, Bell, AlertTriangle, CheckCircle2,
  Package, LayoutGrid, Zap
} from 'lucide-react';
import { cn } from './lib/utils';
import { BRANDS, PORTFOLIO_KPIS } from './data';
import BrandPulse from './components/BrandPulse';
import ConversionFunnelView from './components/ConversionFunnel';
import AudienceView from './components/AudienceView';
import PersonalizationView from './components/PersonalizationView';
import SafetyMonitor from './components/SafetyMonitor';
import ComplianceCopilot from './components/ComplianceCopilot';

type View = 'pulse' | 'funnel' | 'audience' | 'engine' | 'safety' | 'copilot';

export default function App() {
  const [activeView, setActiveView] = useState<View>('pulse');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');

  const navItems = [
    { id: 'pulse', label: 'Brand Pulse', icon: LayoutGrid },
    { id: 'funnel', label: 'Conversion Funnel', icon: BarChart3 },
    { id: 'audience', label: 'First-Party Audience', icon: Users },
    { id: 'engine', label: 'Personalization Engine', icon: Zap },
    { id: 'safety', label: 'Trust & Safety Monitor', icon: ShieldCheck },
    { id: 'copilot', label: 'Compliance Co-pilot', icon: Activity },
  ];

  const currentBrandData = useMemo(() => {
    if (selectedBrand === 'all') return BRANDS;
    return BRANDS.filter(b => b.id === selectedBrand);
  }, [selectedBrand]);

  return (
    <div className="flex h-screen overflow-hidden font-sans bg-canvas text-primary">
      {/* Side Navigation */}
      <nav className="w-16 border-r border-border flex flex-col items-center py-6 bg-canvas">
        <div className="w-10 h-10 border-2 border-border flex items-center justify-center font-bold text-lg mb-8">Ω</div>
        
        <div className="flex-1 w-full space-y-6 px-2 flex flex-col items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              title={item.label}
              className={cn(
                "w-10 h-10 flex items-center justify-center border transition-all duration-100",
                activeView === item.id 
                  ? "bg-primary text-canvas border-primary shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)]" 
                  : "border-transparent text-primary/60 hover:border-border hover:bg-muted"
              )}
            >
              <item.icon className="w-5 h-5" />
            </button>
          ))}
        </div>

        <div className="w-10 h-10 rounded-full border border-border bg-muted flex items-center justify-center text-[10px] font-bold">PI</div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-canvas overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-6">
            <h1 className="font-serif italic text-xl tracking-tight">Trust Operations</h1>
            <span className="text-[10px] font-mono bg-primary text-canvas px-1.5 py-0.5 uppercase tracking-tighter">Live Context: ROOT_HUB-Q2</span>
            
            <div className="h-4 w-px bg-border/20"></div>
            
            <div className="relative">
              <select 
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="appearance-none bg-canvas/30 border border-border px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest focus:outline-none"
              >
                <option value="all">ALL_PORTFOLIO</option>
                {BRANDS.map(b => (
                  <option key={b.id} value={b.id}>{b.name.toUpperCase()}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-primary pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex gap-6">
              <HeaderStat label="Efficiency" value="94.2%" />
              <HeaderStat label="Signal Index" value="99.98" />
              <HeaderStat label="Latency" value="14ms" />
            </div>
            <div className="h-8 w-px bg-border/20"></div>
            <div className="text-[10px] font-mono opacity-50 uppercase">{new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
          </div>
        </header>

        {/* Global Operational Sync Bar */}
        <div className="bg-header border-b border-border flex items-center divide-x divide-border shrink-0">
          <KPITile label="REVENUE_MTD" value={`€${(PORTFOLIO_KPIS.revenueMTD / 1000000).toFixed(1)}M`} delta="+12%" />
          <KPITile label="CONVERSION" value={`${PORTFOLIO_KPIS.conversionRate}%`} delta="+0.8%" />
          <KPITile label="REPEAT_RATE" value={`${PORTFOLIO_KPIS.repeatPurchaseRate}%`} delta="+3.1%" />
          <KPITile label="SAFETY_ALERT" value={PORTFOLIO_KPIS.adverseEventIndex.toString()} delta="WARN" isAlert />
        </div>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-6 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {activeView === 'pulse' && <BrandPulse brands={currentBrandData} onNavigate={setActiveView} />}
              {activeView === 'funnel' && <ConversionFunnelView brandId={selectedBrand} />}
              {activeView === 'audience' && <AudienceView />}
              {activeView === 'engine' && <PersonalizationView onNavigate={setActiveView} />}
              {activeView === 'safety' && <SafetyMonitor />}
              {activeView === 'copilot' && <ComplianceCopilot />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function HeaderStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-right">
      <p className="text-[9px] uppercase opacity-50 font-bold tracking-widest leading-none mb-1">{label}</p>
      <p className="font-mono text-lg leading-none">{value}</p>
    </div>
  );
}

function KPITile({ label, value, delta, isAlert = false }: { label: string; value: string; delta: string; isAlert?: boolean }) {
  return (
    <div className="px-6 py-2 flex items-center gap-4">
      <div className="text-[9px] font-bold opacity-60 uppercase">{label}</div>
      <div className="font-mono text-xl font-bold">{value}</div>
      <div className={cn("text-[10px] font-bold px-1 py-0.5", isAlert ? "bg-rose-500 text-white" : "text-emerald-700")}>{delta}</div>
    </div>
  );
}
