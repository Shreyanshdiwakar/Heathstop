import openai from './services/openai.js';

async function testOpenAI() {
    try {
        console.log('Testing OpenAI connection...');
        const completion = await openai.chat.completions.create({
            messages: [{ role: 'user', content: 'Hello, are you working?' }],
            model: 'gpt-3.5-turbo',
        });
        console.log('Success:', completion.choices[0].message.content);
    } catch (error) {
        console.error('Error:', error.message);
    }
}

testOpenAI();
