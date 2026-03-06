import { Maximize, Monitor } from 'lucide-react';

interface VideoSettingsProps {
  aspectRatio: string;
  setAspectRatio: (ratio: string) => void;
  resolution: string;
  setResolution: (res: string) => void;
}

const aspectRatios = [
  { id: '16:9', name: '16:9 (Landscape)' },
  { id: '4:3', name: '4:3 (Classic)' },
  { id: '1:1', name: '1:1 (Square)' },
];

const resolutions = [
  { id: '720p', name: '720p (HD)' },
  { id: '1080p', name: '1080p (Full HD)' },
];

export default function VideoSettings({ aspectRatio, setAspectRatio, resolution, setResolution }: VideoSettingsProps) {
  return (
    <div id="video-settings-container" className="space-y-6">
      <div>
        <h2 className="text-sm font-semibold tracking-tight mb-3 text-[--text-secondary] uppercase flex items-center gap-2">
          <Maximize className="w-4 h-4" /> 5. Aspect Ratio
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {aspectRatios.map((ratio) => (
            <button
              key={ratio.id}
              onClick={() => setAspectRatio(ratio.id)}
              className={`p-2 text-xs text-center rounded-md transition-all duration-200 ${
                aspectRatio === ratio.id 
                ? 'bg-[--accent-color] text-white ring-2 ring-white/50' 
                : 'bg-slate-700/50 text-[--text-secondary] hover:bg-slate-700/80 hover:text-[--text-primary]'
              }`}
            >
              {ratio.id}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold tracking-tight mb-3 text-[--text-secondary] uppercase flex items-center gap-2">
          <Monitor className="w-4 h-4" /> 6. Resolution
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {resolutions.map((res) => (
            <button
              key={res.id}
              onClick={() => setResolution(res.id)}
              className={`p-2 text-xs text-center rounded-md transition-all duration-200 ${
                resolution === res.id 
                ? 'bg-[--accent-color] text-white ring-2 ring-white/50' 
                : 'bg-slate-700/50 text-[--text-secondary] hover:bg-slate-700/80 hover:text-[--text-primary]'
              }`}
            >
              {res.id}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
