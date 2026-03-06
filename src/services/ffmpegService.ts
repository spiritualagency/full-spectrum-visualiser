import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { Essentia, EssentiaWASM } from 'essentia.js';

let essentia: Essentia | null = null;

// Essentia.js requires an asynchronous initialization.
async function getEssentia(): Promise<Essentia> {
  if (essentia) {
    return essentia;
  }
  // EssentiaWASM is a promise that resolves to the Wasm module. Await it directly.
  const EssentiaWasmModule = await EssentiaWASM;
  essentia = new Essentia(EssentiaWasmModule);
  return essentia;
}


let ffmpeg: FFmpeg | null;

export async function loadFFmpeg(): Promise<FFmpeg> {
  if (ffmpeg) {
    return ffmpeg;
  }
  ffmpeg = new FFmpeg();
  await ffmpeg.load();
  return ffmpeg;
}

export async function extractAudio(videoFile: File): Promise<Blob> {
  const ffmpegInstance = await loadFFmpeg();
  const videoData = await fetchFile(videoFile);
  await ffmpegInstance.writeFile(videoFile.name, videoData);

  // Extract audio as mp3
  await ffmpegInstance.exec(['-i', videoFile.name, '-vn', '-acodec', 'libmp3lame', 'output.mp3']);

  const audioData = await ffmpegInstance.readFile('output.mp3');
  return new Blob([audioData], { type: 'audio/mpeg' });
}

export async function detectBeats(audioBlob: Blob): Promise<number[]> {
  const essentiaInstance = await getEssentia();
  const audioBuffer = await audioBlob.arrayBuffer();

  // Decode the audio data to get raw PCM data, which Essentia.js expects.
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const decodedAudio = await audioContext.decodeAudioData(audioBuffer);
  const audioChannelData = decodedAudio.getChannelData(0); // Use the first channel

  const audioVector = essentiaInstance.arrayToVector(audioChannelData);

  const beats = essentiaInstance.BeatTrackerMultiFeature(audioVector);
  return Array.from(essentiaInstance.vectorToArray(beats.ticks));
}
