import { Music4 } from 'lucide-react';

interface SongDetailsProps {
  songDetails: { title: string; artist: string; album: string };
  setSongDetails: (details: { title: string; artist: string; album: string }) => void;
}

export default function SongDetails({ songDetails, setSongDetails }: SongDetailsProps) {
  return (
    <div id="song-details-container">
      <h2 className="text-sm font-semibold tracking-tight mb-2 text-[--text-secondary] uppercase">2. Song Details</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="song-title" className="text-xs font-medium text-[--text-secondary]">Song Title</label>
          <input type="text" id="song-title" placeholder='e.g. "Bohemian Rhapsody"' className="w-full mt-1 p-2 bg-slate-900/50 rounded-md border border-[--border-color] focus:outline-none focus:ring-2 focus:ring-[--accent-color] text-sm text-[--text-primary] placeholder:text-slate-500" value={songDetails.title} onChange={(e) => setSongDetails({ ...songDetails, title: e.target.value })} />
        </div>
        <div>
          <label htmlFor="artist-name" className="text-xs font-medium text-[--text-secondary]">Artist</label>
          <input type="text" id="artist-name" placeholder='e.g. "Queen"' className="w-full mt-1 p-2 bg-slate-900/50 rounded-md border border-[--border-color] focus:outline-none focus:ring-2 focus:ring-[--accent-color] text-sm text-[--text-primary] placeholder:text-slate-500" value={songDetails.artist} onChange={(e) => setSongDetails({ ...songDetails, artist: e.target.value })} />
        </div>
        <div>
          <label htmlFor="album-name" className="text-xs font-medium text-[--text-secondary]">Album (Optional)</label>
          <input type="text" id="album-name" placeholder='e.g. "A Night at the Opera"' className="w-full mt-1 p-2 bg-slate-900/50 rounded-md border border-[--border-color] focus:outline-none focus:ring-2 focus:ring-[--accent-color] text-sm text-[--text-primary] placeholder:text-slate-500" value={songDetails.album} onChange={(e) => setSongDetails({ ...songDetails, album: e.target.value })} />
        </div>
      </div>
    </div>
  );
}
