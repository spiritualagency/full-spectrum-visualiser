import { Film } from 'lucide-react';

interface VideoPlanDisplayProps {
  plan: any;
}

export default function VideoPlanDisplay({ plan }: VideoPlanDisplayProps) {
  if (!plan || !plan.events || plan.events.length === 0) {
    return null;
  }

  return (
    <div id="video-plan-display-container">
      <h2 className="text-sm font-semibold tracking-tight mb-2 text-[--text-secondary] uppercase">Generated Plan</h2>
      <div className="space-y-2 bg-slate-900/50 p-3 rounded-md max-h-48 overflow-y-auto border border-[--border-color]">
        {plan.events.map((event: any, index: number) => (
          <div key={index} className="flex items-center gap-3 text-sm">
            <div className="bg-[--accent-color]/20 p-1.5 rounded-full">
                <Film className="w-4 h-4 text-white/70" />
            </div>
            <div>
                <p className="font-medium text-[--text-primary]">{event.effect}</p>
                <p className="text-[--text-secondary] text-xs font-mono">{event.timestamp.toFixed(2)}s</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
