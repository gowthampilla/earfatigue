import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { score, answers } = await req.json();

    const prompt = `
      You are an elite wellness AI analyzing a user's cognitive audio fatigue.
      The user scored ${score}/100 on the cognitive stress scale (0 is perfect, 100 is severe burnout).
      
      Here are their raw habits based on our 0-3 index (where 3 is the most extreme):
      - Earphone usage: Option ${answers[0]} (0: 1-2h, 1: 3-5h, 2: 6-8h, 3: 8+h)
      - Daily meetings: Option ${answers[1]} (0: 0-1, 1: 2-4, 2: 5-7, 3: 8+)
      - Mental exhaustion after calls: Option ${answers[2]} (0: Never to 3: Always)
      - Focus struggles: Option ${answers[3]} (0: Never to 3: Very Often)
      - Listening volume: Option ${answers[4]} (0: Low to 3: Very High)
      - Continuous >2h usage: Option ${answers[5]} (0: Never to 3: Almost Always)

      Based on this specific data, generate exactly 3 short, premium, highly personalized insights or warnings. 
      Keep them scientific but accessible (Linear/Apple aesthetic). No markdown, no fluff.
      
      You must respond strictly in JSON format matching this structure:
      {
        "insights": ["insight 1", "insight 2", "insight 3"]
      }
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // You can change this to gpt-4o for better reasoning if desired
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }],
    });

    const result = JSON.parse(completion.choices[0].message.content || '{"insights": []}');

    return NextResponse.json(result);
  } catch (error) {
    console.error("OpenAI API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate insights." },
      { status: 500 }
    );
  }
}