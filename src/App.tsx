/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import AudioUpload from './components/AudioUpload';
import SongDetails from './components/SongDetails';
import VibeSelection from './components/VibeSelection';
import { useState } from 'react';
import { extractAudio, detectBeats } from './services/ffmpegService';
import { getLyrics, generateVideoPlan } from './services/geminiService';
import { processVideo } from './services/videoService';
import LoaderCircle from './components/icons/LoaderCircle';
import OverlaySelection from './components/OverlaySelection';
import VideoPlanDisplay from './components/VideoPlanDisplay';
import Visualizer from './components/Visualizer';
import VideoSettings from './components/VideoSettings';
import { useRef } from 'react';

export default function App() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [songDetails, setSongDetails] = useState({ title: '', artist: '', album: '' });
  const [lyrics, setLyrics] = useState<string | null>(null);
  const [selectedVibe, setSelectedVibe] = useState('Particle Vortex'); // Default vibe
  const [videoPlan, setVideoPlan] = useState<any | null>(null);
  const [processedVideoUrl, setProcessedVideoUrl] = useState<string | null>(null);
  const [processingStatus, setProcessingStatus] = useState('');
  const [selectedOverlay, setSelectedOverlay] = useState('both');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [resolution, setResolution] = useState('1080p');

  const handleGenerateVideo = async () => {
    if (!audioFile) return;

    setIsGenerating(true);
    setProcessingStatus('Extracting audio...');
    try {
      const audioBlob = audioFile;
      setProcessingStatus('Detecting beats...');
      console.log('Audio extracted:', audioBlob);

      const beats = await detectBeats(audioBlob);
      setProcessingStatus('Getting lyrics...');
      console.log('Detected beats:', beats);

      if (songDetails.title && songDetails.artist) {
        const fetchedLyrics = await getLyrics(songDetails.title, songDetails.artist);
        setProcessingStatus('Generating video plan...');
        setLyrics(fetchedLyrics);
        console.log('Fetched lyrics:', fetchedLyrics);

        const plan = await generateVideoPlan(selectedVibe, fetchedLyrics, beats, selectedOverlay, aspectRatio, resolution);
        setProcessingStatus('Applying effects to video...');
        setVideoPlan(plan);
        console.log('Generated video plan:', plan);
        if (plan) {
          const processedBlob = await processVideo(audioFile, plan, aspectRatio, resolution);
          setProcessedVideoUrl(URL.createObjectURL(processedBlob));
        }
      } else {
        // Generate plan without lyrics if no song details are provided
        const plan = await generateVideoPlan(selectedVibe, null, beats, selectedOverlay, aspectRatio, resolution);
        setProcessingStatus('Applying effects to video...');
        setVideoPlan(plan);
        console.log('Generated video plan (no lyrics):', plan);
        if (plan) {
          const processedBlob = await processVideo(audioFile, plan, aspectRatio, resolution);
          setProcessedVideoUrl(URL.createObjectURL(processedBlob));
        }
      }
      // Next steps: video processing, etc.
    } catch (error) {
      console.error('Error generating video:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[--bg-color] flex items-center justify-center p-4 md:p-8 font-sans">
      <main className="w-full max-w-6xl bg-[--card-bg] rounded-2xl shadow-2xl flex flex-col text-[--text-primary] overflow-hidden animate-spectrum-border">
        
        {/* Top Section: Immersive Preview */}
        <div className="relative bg-slate-950/40 border-b border-[--border-color] aspect-video md:aspect-[21/9] min-h-[300px] flex flex-col items-center justify-center overflow-hidden">
          {audioFile ? (
            <>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60">
                <Visualizer audioRef={audioRef} vibe={selectedVibe} />
              </div>
              <div className="z-10 w-full max-w-2xl px-8 mt-auto mb-12">
                <audio 
                  ref={audioRef}
                  src={processedVideoUrl || URL.createObjectURL(audioFile)} 
                  controls 
                  className="w-full custom-audio-player" 
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-500 space-y-4">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center">
                <LoaderCircle className="w-8 h-8 opacity-20" />
              </div>
              <p className="text-sm font-medium uppercase tracking-widest">Awaiting Audio Input</p>
            </div>
          )}

          {/* Header Overlay */}
          <div className="absolute top-6 left-8 flex items-center space-x-4">
            <div className="bg-[--accent-color] p-2 rounded-lg shadow-lg">
              <h1 className="text-lg font-bold tracking-tighter font-mono text-white">FSV-STUDIO</h1>
            </div>
            <div className="h-4 w-px bg-slate-700"></div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Full Spectrum Visualiser</p>
          </div>

          {/* Status Overlay */}
          {isGenerating && (
            <div className="absolute top-6 right-8 bg-slate-900/80 backdrop-blur-md border border-slate-700 px-4 py-2 rounded-full flex items-center space-x-3 shadow-xl">
              <LoaderCircle className="animate-spin w-4 h-4 text-[--accent-color]" />
              <span className="text-xs font-bold text-slate-200 uppercase tracking-tight">{processingStatus}</span>
            </div>
          )}
        </div>

        {/* Bottom Section: Horizontal Control Grid */}
        <div className="flex-1 overflow-y-auto bg-slate-900/20">
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            
            {/* Col 1: Source & Info */}
            <div className="space-y-8">
              <AudioUpload onAudioUpload={setAudioFile} audioFile={audioFile} />
              <SongDetails songDetails={songDetails} setSongDetails={setSongDetails} />
            </div>

            {/* Col 2: Style & Overlays */}
            <div className="space-y-8">
              <VibeSelection selectedVibe={selectedVibe} onVibeChange={setSelectedVibe} />
              <OverlaySelection selectedOverlay={selectedOverlay} onOverlayChange={setSelectedOverlay} />
            </div>

            {/* Col 3: Technical Specs */}
            <div className="space-y-8">
              <VideoSettings 
                aspectRatio={aspectRatio} 
                setAspectRatio={setAspectRatio} 
                resolution={resolution} 
                setResolution={setResolution} 
              />
              
              <div className="pt-4">
                <button 
                  onClick={handleGenerateVideo}
                  disabled={!audioFile || isGenerating}
                  className="w-full py-4 bg-[--accent-color] text-white font-bold rounded-xl hover:brightness-110 active:scale-[0.98] transition-all duration-200 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed flex items-center justify-center shadow-xl text-sm uppercase tracking-widest">
                  {isGenerating ? (
                    <><LoaderCircle className="animate-spin w-5 h-5 mr-3" /> Processing</>
                  ) : (
                    'Generate Final Video'
                  )}
                </button>
              </div>
            </div>

            {/* Col 4: Output Plan */}
            <div className="lg:border-l lg:border-slate-800 lg:pl-10">
              <VideoPlanDisplay plan={videoPlan} />
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
