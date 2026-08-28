import OpenAI from "openai";
import "dotenv/config";
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const askAI = async (message: string) => {
  const response = await openai.responses.create({
    model: "gpt-5-mini",
    input: message,
  });

  return response.output_text;
};
