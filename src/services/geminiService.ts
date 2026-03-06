import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function getLyrics(title: string, artist: string): Promise<string | null> {
  const prompt = `Find the lyrics for the song "${title}" by ${artist}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text ?? null;
  } catch (error) {
    console.error('Error fetching lyrics:', error);
    return null;
  }
}

export async function generateVideoPlan(vibe: string, lyrics: string | null, beats: number[], selectedOverlay: string, aspectRatio: string, resolution: string): Promise<any | null> {
  const prompt = `
    Create a highly immersive video generation plan for a music video.
    Vibe: ${vibe}
    Selected Overlay: ${selectedOverlay}
    Aspect Ratio: ${aspectRatio}
    Resolution: ${resolution}
    Lyrics: ${lyrics || 'No lyrics provided.'}
    Beat Timestamps (in seconds): ${JSON.stringify(beats)}

    The plan should be a JSON object with an array of "events". Each event should have:
    - "timestamp": The time in seconds when the effect should occur (must be one of the provided beat timestamps).
    - "effect": A vivid, descriptive visual effect to apply that matches the vibe.

    Vibe Descriptions:
    - Particle Vortex: High-energy particle systems, swirling vortexes, dynamic light trails.
    - Classic Spectrum: Polished, full-color spectrum analyzer, high-fidelity bars.
    - Nebula: Polished, colorful, cosmic nebula visualizer, swirling and fully responsive to music.
    - Lofi Chill: Soft colors, slow movements, cozy indoor scenes.
    - Cosmic Journey: Nebulas, starfields, warping through space with shifting background colors.
    - Nature Escape: Lush forests, flowing water, sunlight through leaves.
    - Liquid Aura: Flowing, colorful gradients, organic shapes pulsing to the beat (iTunes style).
    - Arpeggio: Musical notes swirling and dancing across the screen, dynamically scaling and contrasting with a shifting background.

    IMPORTANT: Respond with only the raw JSON object, without any markdown formatting.
    Ensure effects are synced precisely to the provided beat timestamps.

    Example response:
    {
      "events": [
        { "timestamp": 1.2, "effect": "A flash of neon light" },
        { "timestamp": 2.4, "effect": "A glitchy transition" }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    const text = response.text;
    if (!text) {
        console.error('Empty response from Gemini for video plan.');
        return null;
    }

    // Find the start and end of the JSON object to handle potential markdown
    const startIndex = text.indexOf('{');
    const endIndex = text.lastIndexOf('}');
    if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
        const jsonString = text.substring(startIndex, endIndex + 1);
        return JSON.parse(jsonString);
    }

    console.error('Could not parse JSON from response:', text);
    return null;
  } catch (error) {
    console.error('Error generating video plan:', error);
    return null;
  }
}
