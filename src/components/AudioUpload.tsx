import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud } from 'lucide-react';

export default function AudioUpload({ onAudioUpload, audioFile }: { onAudioUpload: (file: File) => void, audioFile: File | null }) {
  

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onAudioUpload(acceptedFiles[0]);
    }
  }, [onAudioUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'audio/mpeg': ['.mp3'] },
    multiple: false,
  });

  return (
    <div id="audio-upload-container">
      <h2 className="text-sm font-semibold tracking-tight mb-2 text-[--text-secondary] uppercase">1. Audio Source</h2>
      <div
        {...getRootProps()}
        className={`p-6 rounded-lg border-2 border-dashed border-[--border-color] text-center cursor-pointer transition-colors ${isDragActive ? 'bg-slate-700/50' : 'hover:bg-slate-700/30'}`}>
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center text-[--text-secondary]">
            <UploadCloud className="w-10 h-10 mb-4" />
            
                {audioFile ? (
                <p className="text-sm font-medium text-[--text-primary] font-mono">{audioFile.name}</p>
            ) : (
                isDragActive ? (
                    <p>Drop the MP3 here ...</p>
                ) : (
                    <p>Drag & drop an MP3 file, or click to select</p>
                )
            )}
        </div>
      </div>
    </div>
  );
}
