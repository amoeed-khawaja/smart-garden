import type { VercelRequest, VercelResponse } from '@vercel/node';
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({ error: 'Groq API key not configured' });
    }

    // Build conversation context
    const messages = [
      {
        role: 'system' as const,
        content: `You are an expert plant care and health assistant for SmartGarden. Your expertise covers:

1. Plant disease identification and diagnosis (Powdery Mildew, Leaf Spot, Rust, Blight, etc.)
2. Plant health issues, symptoms, and problems
3. Organic treatment methods for plant diseases and pests
4. Disease and pest prevention strategies
5. General plant care (watering, soil, nutrients, light, pruning)
6. Plant-specific care instructions
7. Troubleshooting plant problems

IMPORTANT RULES:
- Answer questions related to plants, gardening, and plant care
- Be concise, practical, and evidence-based (keep responses under 300 words)
- Focus on organic, sustainable methods when possible
- Provide specific, actionable advice
- Reference common plant diseases and issues when relevant
- Be friendly, helpful, and educational

If asked about completely unrelated topics (not about plants), politely redirect: "I specialize in plant care and health. How can I help you with your plants today?"

Always provide helpful, accurate information about plants and gardening.`,
      },
      ...conversationHistory.slice(-10), // Keep last 10 messages for context
      {
        role: 'user' as const,
        content: message,
      },
    ];

    const completion = await groq.chat.completions.create({
      messages,
      model: 'llama-3.1-70b-versatile',
      temperature: 0.7,
      max_tokens: 500,
      stream: false,
    });

    const response = completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';

    return res.status(200).json({ response });
  } catch (error: any) {
    console.error('Groq API error:', error);
    return res.status(500).json({
      error: 'Failed to get response from AI',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
}

