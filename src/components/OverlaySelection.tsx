
import Lyrics from './icons/Lyrics';
import Waveform from './icons/Waveform';

const overlayOptions = [
  { id: 'lyrics', name: 'Lyrics', icon: Lyrics },
  { id: 'waveform', name: 'Waveform', icon: Waveform },
  { id: 'both', name: 'Both', icon: null },
  { id: 'none', name: 'None', icon: null },
];

interface OverlaySelectionProps {
  selectedOverlay: string;
  onOverlayChange: (overlay: string) => void;
}

export default function OverlaySelection({ selectedOverlay, onOverlayChange }: OverlaySelectionProps) {

  return (
    <div id="overlay-selection-container">
      <h2 className="text-sm font-semibold tracking-tight mb-2 text-[--text-secondary] uppercase">4. Overlays</h2>
      <div className="grid grid-cols-2 gap-3">
        {overlayOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => onOverlayChange(option.id)}
            className={`flex items-center justify-center space-x-2 p-3 text-sm rounded-md transition-all duration-200 ${selectedOverlay === option.id ? 'bg-[--accent-color] text-white ring-2 ring-white/50' : 'bg-slate-700/50 text-[--text-secondary] hover:bg-slate-700/80 hover:text-[--text-primary]'}`}>
            {option.icon && <option.icon className="w-4 h-4" />}
            <span>{option.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
