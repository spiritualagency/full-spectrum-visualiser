import { useEffect, useRef } from 'react';

interface VisualizerProps {
  audioRef: React.RefObject<HTMLAudioElement>;
  vibe: string;
}

// Keep these outside the component to persist across vibe changes and re-renders
let audioContext: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let source: MediaElementAudioSourceNode | null = null;

export default function Visualizer({ audioRef, vibe }: VisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!audioRef.current || !canvasRef.current) return;

    // Initialize AudioContext on first run
    if (!audioContext) {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
    }

    // Initialize Source Node once per audio element
    if (!source && audioRef.current && audioContext && analyser) {
      try {
        source = audioContext.createMediaElementSource(audioRef.current);
        source.connect(analyser);
        analyser.connect(audioContext.destination);
      } catch (e) {
        console.error('Failed to create audio source:', e);
      }
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx || !analyser) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      if (analyser) {
        analyser.getByteFrequencyData(dataArray);
      }

      // Trail effect: different for each vibe
      const trailOpacity = vibe === 'Classic Spectrum' ? 0.4 : (vibe === 'Liquid Aura' ? 0.15 : 0.3);
      ctx.fillStyle = `rgba(10, 15, 30, ${trailOpacity})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Route to specific visualizer
      switch (vibe) {
        case 'Particle Vortex': drawParticleVortex(ctx, canvas, dataArray); break;
        case 'Classic Spectrum': drawClassicSpectrum(ctx, canvas, dataArray); break;
        case 'Nebula': drawNebula(ctx, canvas, dataArray); break;
        case 'Lofi Chill': drawLofiChill(ctx, canvas, dataArray); break;
        case 'Cosmic Journey': drawCosmicJourney(ctx, canvas, dataArray); break;
        case 'Nature Escape': drawNatureEscape(ctx, canvas, dataArray); break;
        case 'Liquid Aura': drawLiquidAura(ctx, canvas, dataArray, bufferLength); break;
        case 'Arpeggio': drawArpeggio(ctx, canvas, dataArray); break;
        default: drawDefault(ctx, canvas, dataArray, bufferLength);
      }
    };

    // ... handlePlay and event listeners ...
    const handlePlay = () => {
      if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
      }
    };

    const audioElement = audioRef.current;
    audioElement.addEventListener('play', handlePlay);

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      audioElement.removeEventListener('play', handlePlay);
    };
  }, [vibe, audioRef]);

  const drawParticleVortex = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const time = Date.now() * 0.001;
    const bass = dataArray[0] / 255;
    
    ctx.save();
    ctx.translate(centerX, centerY);
    
    for (let i = 0; i < 100; i++) {
      const angle = (i / 100) * Math.PI * 2 + time * 0.5;
      const freqValue = dataArray[i % dataArray.length] / 255;
      const radius = 50 + freqValue * 150 + Math.sin(time * 2 + i) * 20;
      
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      
      const hue = (i * 3.6 + time * 50) % 360;
      ctx.fillStyle = `hsla(${hue}, 100%, 70%, ${0.5 + bass * 0.5})`;
      ctx.beginPath();
      ctx.arc(x, y, 2 + freqValue * 4, 0, Math.PI * 2);
      ctx.fill();
      
      // Connect particles with faint lines
      if (i % 10 === 0) {
        ctx.strokeStyle = `hsla(${hue}, 100%, 70%, 0.1)`;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }
    ctx.restore();
  };

  const drawClassicSpectrum = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array) => {
    const barWidth = (canvas.width / dataArray.length) * 2;
    const centerY = canvas.height / 2;
    const time = Date.now() * 0.001;

    for (let i = 0; i < dataArray.length; i++) {
      const value = dataArray[i];
      const percent = value / 255;
      const height = percent * (canvas.height / 2);
      
      const hue = (i / dataArray.length) * 360 + time * 20;
      const gradient = ctx.createLinearGradient(0, centerY - height, 0, centerY + height);
      gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, 0.8)`);
      gradient.addColorStop(0.5, `hsla(${hue + 40}, 100%, 70%, 1)`);
      gradient.addColorStop(1, `hsla(${hue}, 100%, 50%, 0.8)`);
      
      ctx.fillStyle = gradient;
      // Mirror effect
      ctx.fillRect(i * barWidth, centerY - height, barWidth - 1, height * 2);
      
      // Cap
      ctx.fillStyle = '#fff';
      ctx.fillRect(i * barWidth, centerY - height - 2, barWidth - 1, 2);
      ctx.fillRect(i * barWidth, centerY + height, barWidth - 1, 2);
    }
  };

  const drawNebula = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const bass = dataArray[0] / 255;
    const time = Date.now() * 0.001;

    // Expansive Swirling Nebula Clouds - filling more of the display
    ctx.globalCompositeOperation = 'screen';
    for (let j = 0; j < 5; j++) {
      const freqValue = dataArray[j * 15] / 255;
      const radius = canvas.width * (0.3 + freqValue * 0.4); // Larger radius
      const hue = (time * 25 + j * 72) % 360;
      
      const offsetX = Math.cos(time * 0.4 + j * 1.5) * (canvas.width * 0.2);
      const offsetY = Math.sin(time * 0.3 + j * 1.2) * (canvas.height * 0.2);
      
      const gradient = ctx.createRadialGradient(
        centerX + offsetX,
        centerY + offsetY,
        0,
        centerX + offsetX,
        centerY + offsetY,
        radius
      );
      
      gradient.addColorStop(0, `hsla(${hue}, 90%, 50%, ${0.15 + bass * 0.25})`);
      gradient.addColorStop(0.6, `hsla(${hue}, 80%, 40%, ${0.05 + bass * 0.1})`);
      gradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX + offsetX, centerY + offsetY, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    // Swirling particles (Bokeh dots)
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2 + time * 0.8;
      const freqValue = dataArray[i % dataArray.length] / 255;
      const radius = 60 + freqValue * 150;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + freqValue * 0.7})`;
      ctx.beginPath();
      ctx.arc(x, y, 1 + freqValue * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawLofiChill = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array) => {
    const time = Date.now() * 0.001;
    const bass = dataArray[0] / 255;
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, '#ffb7c5');
    gradient.addColorStop(0.5, '#98ddca');
    gradient.addColorStop(1, '#d5ecc2');
    
    // Multiple reactive waves
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);
      ctx.globalAlpha = 0.4 + (j * 0.2);
      
      for (let i = 0; i < dataArray.length; i += 8) {
        const x = (i / dataArray.length) * canvas.width;
        const freqValue = dataArray[i % 32] / 255;
        const y = canvas.height / 2 + Math.sin(time * (1 + j * 0.2) + i * 0.15) * (30 + freqValue * 80);
        ctx.lineTo(x, y);
      }
      
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 3 + j;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    
    // Floating soft bokeh - more responsive
    const bokehColors = ['#ffb7c5', '#98ddca', '#d5ecc2', '#ffd3b6'];
    for (let i = 0; i < 8; i++) {
      const val = dataArray[i * 12] / 255;
      ctx.fillStyle = bokehColors[i % bokehColors.length] + '66';
      ctx.beginPath();
      const bx = (Math.sin(time * 0.4 + i) * 0.4 + 0.5) * canvas.width;
      const by = (Math.cos(time * 0.2 + i) * 0.4 + 0.5) * canvas.height;
      ctx.arc(bx, by, 15 + val * 40, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawCosmicJourney = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const bass = dataArray[0] / 255;
    const time = Date.now() * 0.001;

    // Nebula background with shifting colors
    const bgHue = (time * 20) % 360;
    const nebula = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, canvas.width / 1.2);
    nebula.addColorStop(0, `hsla(${bgHue}, 100%, 15%, ${0.2 + bass * 0.4})`);
    nebula.addColorStop(0.5, `hsla(${(bgHue + 60) % 360}, 80%, 10%, ${bass * 0.2})`);
    nebula.addColorStop(1, 'transparent');
    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Starfield warp
    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2 + time * 0.1;
      const dist = (time * 200 + i * 25) % (canvas.width / 1.2);
      const x = centerX + Math.cos(angle) * dist * (1 + bass * 0.6);
      const y = centerY + Math.sin(angle) * dist * (1 + bass * 0.6);
      
      const size = 1 + (dist / canvas.width) * 5;
      const hue = (i * 6 + time * 30) % 360;
      ctx.fillStyle = `hsla(${hue}, 100%, 90%, ${1 - dist / (canvas.width / 1.2)})`;
      ctx.fillRect(x, y, size, size);
    }

    // Glimmering Light Shards
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2 - time * 0.4;
      const freqValue = dataArray[i * 4] / 255;
      const radius = 100 + freqValue * 180 + Math.sin(time * 1.5 + i) * 40;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle + time * 2);
      
      const shardSize = 3 + freqValue * 10;
      const hue = (time * 50 + i * 15) % 360;
      ctx.fillStyle = `hsla(${hue}, 100%, 85%, ${0.3 + freqValue * 0.7})`;
      
      ctx.beginPath();
      ctx.moveTo(0, -shardSize * 2);
      ctx.lineTo(shardSize, 0);
      ctx.lineTo(0, shardSize * 2);
      ctx.lineTo(-shardSize, 0);
      ctx.closePath();
      ctx.fill();
      
      ctx.shadowBlur = 15;
      ctx.shadowColor = `hsla(${hue}, 100%, 85%, 0.8)`;
      ctx.restore();
    }
  };

  const drawNatureEscape = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const time = Date.now() * 0.001;
    
    for (let i = 0; i < 12; i++) {
      const val = dataArray[i * 8];
      const angle = (i / 12) * Math.PI * 2 + time * 0.2;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle);
      
      const hue = 100 + (val / 255) * 60;
      ctx.beginPath();
      ctx.ellipse(val / 4, 0, val / 2, val / 6, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `hsla(${hue}, 70%, 50%, 0.6)`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  };

  const drawDefault = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array, bufferLength: number, color?: string) => {
    const barWidth = (canvas.width / bufferLength) * 1.5;
    const centerY = canvas.height / 2;
    
    for (let i = 0; i < bufferLength; i++) {
      const barHeight = (dataArray[i] / 255) * (canvas.height / 2);
      const hue = (i / bufferLength) * 360;
      
      ctx.fillStyle = color || `hsla(${hue}, 80%, 60%, 0.8)`;
      ctx.fillRect(i * barWidth, centerY - barHeight, barWidth - 1, barHeight * 2);
    }
  };

  const drawLiquidAura = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array, bufferLength: number) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const time = Date.now() * 0.001;

    ctx.save();
    ctx.translate(centerX, centerY);
    
    for (let j = 0; j < 3; j++) {
      ctx.rotate(time * 0.2 * (j + 1));
      ctx.beginPath();
      
      for (let i = 0; i < bufferLength; i += 2) {
        const angle = (i / bufferLength) * Math.PI * 2;
        const value = dataArray[i];
        const radius = (60 + (value * 0.6)) * (1 + Math.sin(time + j) * 0.1);
        
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      
      ctx.closePath();
      const hue = (time * 20 + j * 60) % 360;
      ctx.strokeStyle = `hsla(${hue}, 80%, 60%, 0.4)`;
      ctx.lineWidth = 2;
      ctx.stroke();
      
      ctx.shadowBlur = 15;
      ctx.shadowColor = `hsla(${hue}, 80%, 60%, 0.5)`;
    }
    ctx.restore();
  };

  const drawArpeggio = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dataArray: Uint8Array) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const time = Date.now() * 0.001;
    const bass = dataArray[0] / 255;

    // Dynamic contrasting background
    const bgHue = (time * 40 + 180) % 360; // Opposite side of the color wheel for contrast
    const bgGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, canvas.width);
    bgGradient.addColorStop(0, `hsla(${bgHue}, 40%, 10%, ${0.1 + bass * 0.2})`);
    bgGradient.addColorStop(1, '#0a0f1e');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const notes = ['♪', '♫', '♬', '♩'];
    const numNotes = 24;

    for (let i = 0; i < numNotes; i++) {
      const freqIndex = Math.floor((i / numNotes) * dataArray.length * 0.5);
      const val = dataArray[freqIndex] / 255;
      
      // Swirl math
      const angle = (i / numNotes) * Math.PI * 2 + time * 0.8;
      const radius = 60 + val * 150 + Math.sin(time * 2 + i) * 30;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      const fontSize = 12 + val * 48;
      const hue = (time * 60 + i * 15) % 360;
      
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle + Math.PI / 2);
      
      // Contrasting color for the note
      ctx.fillStyle = `hsla(${hue}, 100%, 70%, ${0.4 + val * 0.6})`;
      ctx.font = `${fontSize}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Add glow
      ctx.shadowBlur = 15;
      ctx.shadowColor = `hsla(${hue}, 100%, 70%, 0.8)`;
      
      ctx.fillText(notes[i % notes.length], 0, 0);
      ctx.restore();

      // Faint trails
      if (val > 0.7) {
        ctx.strokeStyle = `hsla(${hue}, 100%, 70%, 0.2)`;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }
  };

  return (
    <canvas 
      ref={canvasRef} 
      width={600} 
      height={300} 
      className="w-full h-full rounded-lg"
    />
  );
}
