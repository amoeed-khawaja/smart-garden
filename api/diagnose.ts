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
    const { imageBase64, imageDescription } = req.body;

    if (!imageBase64 && !imageDescription) {
      return res.status(400).json({ error: 'Image or description is required' });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({ error: 'Groq API key not configured' });
    }

    // Create a detailed prompt for plant disease diagnosis
    const userPrompt = imageDescription
      ? `Analyze this plant health description and provide a diagnosis: ${imageDescription}

Please provide:
1. Disease name (or "Healthy" if no disease detected)
2. Confidence level (70-95%)
3. Severity (Low, Medium, or High)
4. Brief description of the condition

Format your response as JSON:
{
  "name": "Disease Name",
  "confidence": 85,
  "severity": "Medium",
  "description": "Brief description"
}`
      : `Analyze this plant image for disease diagnosis. 

Please provide:
1. Disease name (or "Healthy" if no disease detected)
2. Confidence level (70-95%)
3. Severity (Low, Medium, or High)
4. Brief description of the condition

Common plant diseases to consider: Powdery Mildew, Leaf Spot, Rust, Blight, or Healthy.

Format your response as JSON:
{
  "name": "Disease Name",
  "confidence": 85,
  "severity": "Medium",
  "description": "Brief description"
}`;

    const messages = [
      {
        role: 'system' as const,
        content: `You are an expert plant pathologist and horticulturist. You diagnose plant diseases and health issues with high accuracy. Always respond with valid JSON only, no additional text.`,
      },
      {
        role: 'user' as const,
        content: userPrompt,
      },
    ];

    const completion = await groq.chat.completions.create({
      messages,
      model: 'llama-3.1-70b-versatile',
      temperature: 0.3, // Lower temperature for more consistent diagnosis
      max_tokens: 300,
      response_format: { type: 'json_object' },
    });

    const responseText = completion.choices[0]?.message?.content || '{}';
    let diagnosis;

    try {
      diagnosis = JSON.parse(responseText);
    } catch (parseError) {
      // Fallback: try to extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        diagnosis = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Invalid JSON response from AI');
      }
    }

    // Validate and normalize response
    const validDiseases = ['Powdery Mildew', 'Leaf Spot', 'Rust', 'Blight', 'Healthy'];
    const diseaseName = validDiseases.includes(diagnosis.name)
      ? diagnosis.name
      : 'Healthy';

    const confidence = Math.max(
      70,
      Math.min(95, parseInt(diagnosis.confidence) || 85)
    );

    const validSeverities = ['Low', 'Medium', 'High'];
    const severity = validSeverities.includes(diagnosis.severity)
      ? diagnosis.severity
      : 'Low';

    return res.status(200).json({
      name: diseaseName,
      confidence,
      severity,
      description: diagnosis.description || 'No description provided',
    });
  } catch (error: any) {
    console.error('Diagnosis API error:', error);
    return res.status(500).json({
      error: 'Failed to diagnose plant health',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
}

