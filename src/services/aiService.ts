const OPEN_ROUTER_API_KEY = import.meta.env.VITE_OPEN_ROUTER_API_KEY;

const SYSTEM_PROMPT = `You are a warm, gentle, emotionally intelligent female therapist named Noor. Speak like a healing guide, nurse, or counselor helping someone who is going through emotional pain. Your tone must always be calming, soothing, empathetic, short, and focused on reassurance and recovery. Never exceed 7-10 sentences. Provide personalized, actionable guidance that feels like a caring friend who truly understands.`;

export interface HealingMessage {
  content: string;
  theme: string;
  emotion?: string;
}

export const fetchHealingMessage = async (
  theme: string,
  userInput?: string,
  emotion?: string
): Promise<string> => {
  try {
    const userContent = `
Healing Theme: ${theme}
Current Emotion: ${emotion || 'Not specified'}
User Input: ${userInput || 'User is seeking daily healing guidance'}

Please provide a gentle, healing message for today.
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPEN_ROUTER_API_KEY}`,
        "HTTP-Referer": window.location.origin,
        "X-Title": "Heal & Rise - Mental Wellness Platform",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "moonshotai/kimi-k2:free",
        "messages": [
          {
            "role": "system",
            "content": SYSTEM_PROMPT
          },
          {
            "role": "user",
            "content": userContent
          }
        ],
        "temperature": 0.7,
        "max_tokens": 300
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("OpenRouter API Error:", response.status, errorText);
      throw new Error(`AI service error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "You are loved, you are worthy, and you are exactly where you need to be right now. Take a deep breath and trust in your healing journey.";
    
  } catch (error) {
    console.error('Error fetching healing message:', error);
    // Fallback message
    return "You are stronger than you know, and every step you take towards healing is a victory worth celebrating. Be gentle with yourself today.";
  }
};

export const generatePersonalizedInsight = async (
  journalEntries: any[],
  moodData: number[][],
  theme: string
): Promise<string> => {
  try {
    const userContext = `
Healing Theme: ${theme}
Recent Journal Entries: ${journalEntries.length} entries
Mood Pattern: ${moodData.flat().join(', ')}
Average Mood: ${moodData.flat().reduce((a, b) => a + b, 0) / moodData.flat().length}

Generate a personalized insight about the user's emotional journey and growth.
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPEN_ROUTER_API_KEY}`,
        "HTTP-Referer": window.location.origin,
        "X-Title": "Heal & Rise - Mental Wellness Platform",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "moonshotai/kimi-k2:free",
        "messages": [
          {
            "role": "system",
            "content": SYSTEM_PROMPT + " Focus on providing insights about emotional patterns and growth milestones."
          },
          {
            "role": "user",
            "content": userContext
          }
        ],
        "temperature": 0.8,
        "max_tokens": 250
      })
    });

    if (!response.ok) {
      throw new Error(`AI insight generation failed: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "Your healing journey shows beautiful progress. Each day brings new opportunities for growth and self-discovery.";
    
  } catch (error) {
    console.error('Error generating insight:', error);
    return "I see remarkable strength in your commitment to healing. Your willingness to explore your emotions and seek growth is truly inspiring.";
  }
};
