import OpenAI from 'openai';

// Model-agnostic configuration
// Supports: OpenAI, DeepSeek, Grok, Anthropic (via OpenAI-compatible API), etc.

const provider = process.env.AI_PROVIDER || 'openai';
const apiKey = process.env.AI_API_KEY;
const baseURL = process.env.AI_BASE_URL;
const model = process.env.AI_MODEL || 'gpt-4o-mini';

if (!apiKey) {
  throw new Error('AI_API_KEY is not defined in environment variables');
}

// Provider configurations
const providerConfigs: Record<string, { baseURL?: string; defaultModel: string }> = {
  openai: {
    defaultModel: 'gpt-4o-mini',
  },
  deepseek: {
    baseURL: 'https://api.deepseek.com',
    defaultModel: 'deepseek-chat',
  },
  grok: {
    baseURL: 'https://api.x.ai/v1',
    defaultModel: 'grok-beta',
  },
  groq: {
    baseURL: 'https://api.groq.com/openai/v1',
    defaultModel: 'llama-3.1-70b-versatile',
  },
  together: {
    baseURL: 'https://api.together.xyz/v1',
    defaultModel: 'meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo',
  },
  anthropic: {
    baseURL: 'https://api.anthropic.com/v1',
    defaultModel: 'claude-3-5-sonnet-20241022',
  },
};

const config = providerConfigs[provider.toLowerCase()] || {};

export const openai = new OpenAI({
  apiKey,
  baseURL: baseURL || config.baseURL, // Custom baseURL takes precedence
});

// Export model to use
export const MODEL = model || config.defaultModel || 'gpt-4o-mini';

// Export provider info for logging
export const PROVIDER_INFO = {
  provider,
  model: MODEL,
  baseURL: baseURL || config.baseURL || 'https://api.openai.com/v1',
};

// Log configuration on startup (only in development)
if (process.env.NODE_ENV === 'development') {
  console.log('🤖 AI Configuration:');
  console.log(`   Provider: ${PROVIDER_INFO.provider}`);
  console.log(`   Model: ${PROVIDER_INFO.model}`);
  console.log(`   Base URL: ${PROVIDER_INFO.baseURL}`);
}
