import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '..', '.env') });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    // Note: listModels is not directly available on genAI instance in some versions, 
    // but let's try to get a model and see if we can list. 
    // Actually, the error message suggested calling ListModels.
    // In the node SDK, it might be different.
    // Let's try a simple generation with a known safe model 'gemini-pro' to verify the key at least.
    
    console.log('Testing gemini-2.5-flash with JSON config...');
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: 'Return {"hello": "world"} JSON' }] }],
        generationConfig: {
            responseMimeType: 'application/json'
        }
    });
    console.log('Success with gemini-2.5-flash JSON:', result.response.text());
  } catch (error) {
    console.error('Error with gemini-2.5-flash JSON:', error.message);
  }
}

listModels();
