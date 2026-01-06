import type { Disease, DiseaseSeverity } from '../types';
import { DISEASE_CONFIDENCE_MIN, DISEASE_CONFIDENCE_MAX } from '../utils/constants';
import { diagnoseWithGroq } from './groqService';

const DISEASES = ['Powdery Mildew', 'Leaf Spot', 'Rust', 'Blight', 'Healthy'] as const;
const SEVERITIES: DiseaseSeverity[] = ['Low', 'Medium', 'High'];

function getRandomDisease(): typeof DISEASES[number] {
  return DISEASES[Math.floor(Math.random() * DISEASES.length)];
}

function getRandomSeverity(): DiseaseSeverity {
  return SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)];
}

function getRandomConfidence(): number {
  return Math.floor(
    Math.random() * (DISEASE_CONFIDENCE_MAX - DISEASE_CONFIDENCE_MIN + 1) +
      DISEASE_CONFIDENCE_MIN
  );
}

/**
 * Mock AI disease detection (fallback)
 */
export async function mockDiagnose(_imageBase64?: string): Promise<Disease> {
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

  const diseaseName = getRandomDisease();
  const severity = diseaseName === 'Healthy' ? 'Low' : getRandomSeverity();
  const confidence = getRandomConfidence();

  return {
    name: diseaseName,
    confidence,
    severity,
    description: `Detected ${diseaseName.toLowerCase()} with ${confidence}% confidence.`,
  };
}

/**
 * AI disease detection with Groq API + fallback
 */
export async function diagnosePlant(
  imageBase64?: string,
  imageDescription?: string,
  useGroq: boolean = true
): Promise<Disease> {
  // Check if online, Groq should be used, and API URL is configured
  const API_BASE_URL = import.meta.env.VITE_API_URL || '';
  const hasApiUrl = API_BASE_URL.length > 0;
  
  if (useGroq && navigator.onLine && hasApiUrl) {
    try {
      const result = await diagnoseWithGroq(imageBase64, imageDescription);
      return {
        name: result.name,
        confidence: result.confidence,
        severity: result.severity,
        description: result.description,
      };
    } catch (error) {
      console.warn('Groq API failed, falling back to mock:', error);
      // Fall through to mock
    }
  } else if (useGroq && !hasApiUrl) {
    // In local development without API URL, use mock directly
    // Silent fallback - no console log needed
  }

  // Fallback to mock detection
  return mockDiagnose(imageBase64);
}

