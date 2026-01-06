// In production, API routes are served from the same domain (use relative paths)
// In development with Vercel CLI, use the Vercel dev server URL
// If VITE_API_URL is not set, use relative paths (works in production)
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export interface ChatResponse {
  response: string;
}

export interface DiagnoseResponse {
  name: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
}

export async function chatWithGroq(
  message: string,
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = []
): Promise<ChatResponse> {
  try {
    // Use relative path if API_BASE_URL is empty (production), otherwise use the configured URL
    const apiUrl = API_BASE_URL ? `${API_BASE_URL}/api/chat` : '/api/chat';
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        conversationHistory,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API error response:', errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Groq chat error:', error);
    throw error;
  }
}

export async function diagnoseWithGroq(
  imageBase64?: string,
  imageDescription?: string
): Promise<DiagnoseResponse> {
  try {
    // Use relative path if API_BASE_URL is empty (production), otherwise use the configured URL
    const apiUrl = API_BASE_URL ? `${API_BASE_URL}/api/diagnose` : '/api/diagnose';
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageBase64,
        imageDescription,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API error response:', errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Groq diagnose error:', error);
    throw error;
  }
}

export async function checkHealth(): Promise<{
  status: string;
  services: {
    groq: {
      configured: boolean;
      status: string;
    };
  };
}> {
  try {
    // Use relative path if API_BASE_URL is empty (production), otherwise use the configured URL
    const apiUrl = API_BASE_URL ? `${API_BASE_URL}/api/health` : '/api/health';
    
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`Health check failed: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
}

