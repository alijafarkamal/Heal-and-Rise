const MURF_API_KEY = import.meta.env.VITE_MURF_API_KEY;
const MURF_VOICE_ID = import.meta.env.VITE_MURF_VOICE_ID;
const MURF_STYLE = import.meta.env.VITE_MURF_STYLE;

export interface VoiceOptions {
  rate?: number;
  pitch?: number;
  style?: string;
}

export const generateVoice = async (
  text: string, 
  options: VoiceOptions = {}
): Promise<string> => {
  try {
    const {
      rate = 30,
      pitch = -12,
      style = MURF_STYLE
    } = options;

    const payload: any = {
      text,
      voiceId: MURF_VOICE_ID,
      format: 'MP3',
      rate,
      pitch
    };

    // Only include style if it exists and is not empty
    if (style && style.trim() !== '') {
      payload.style = style;
    }

    const response = await fetch('https://api.murf.ai/v1/speech/stream', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': MURF_API_KEY,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Murf API Error:", response.status, errorText);
      throw new Error(`Murf.ai error ${response.status}: ${errorText}`);
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
    
  } catch (error) {
    console.error('Voice generation failed:', error);
    throw error;
  }
};

export const preloadVoiceForText = async (text: string): Promise<string> => {
  // Pre-generate voice for faster playback
  return generateVoice(text, {
    rate: 25, // Slightly slower for healing content
    pitch: -15, // More soothing tone
    style: 'Meditative'
  });
};
