import { generateText } from './gemini';
import { GoogleGenerativeAI } from '@google/generative-ai';

jest.mock('@google/generative-ai');

describe('gemini ai utility', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv, GEMINI_API_KEY: 'test-api-key' };
    
    // Mocking the chain of calls in GoogleGenerativeAI
    (GoogleGenerativeAI as jest.Mock).mockImplementation(() => ({
      getGenerativeModel: jest.fn().mockReturnValue({
        generateContent: jest.fn().mockResolvedValue({
          response: {
            text: () => 'Mocked AI response'
          }
        })
      })
    }));
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('should generate text from a prompt', async () => {
    const prompt = 'Hello, world!';
    const response = await generateText(prompt);
    expect(response).toBe('Mocked AI response');
  });

  it('should handle API errors gracefully', async () => {
    const prompt = ''; // Empty prompt triggers internal validation
    await expect(generateText(prompt)).rejects.toThrow('Prompt cannot be empty.');
  });

  it('should throw error if API key is missing', async () => {
    delete process.env.GEMINI_API_KEY;
    await expect(generateText('Hello')).rejects.toThrow('GEMINI_API_KEY is not defined');
  });
});
