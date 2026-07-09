// Load environment variables
import 'dotenv/config';  // automatically loads variables from .env

import OpenAI from "openai";

// Initialize OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Example API call
async function run() {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "user", content: "Hello! Can you introduce yourself?" }
    ]
  });

  console.log(response.choices[0].message.content);
}

run();
