import OpenAI from "openai";

// This is using Replit's AI Integrations service, which provides OpenAI-compatible API access without requiring your own OpenAI API key.
const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY
});

interface Goal {
  title: string;
  description: string;
}

interface Course {
  id: number;
  title: string;
  description: string | null;
  provider: string;
  level: string;
}

export async function generateCourseRecommendations(
  goals: Goal[],
  courses: Course[]
): Promise<{ courseId: number; reasoning: string }[]> {
  const goalsText = goals
    .map((g, i) => `${i + 1}. ${g.title}: ${g.description}`)
    .join("\n");

  const coursesText = courses
    .map(
      (c, i) =>
        `${i + 1}. [ID: ${c.id}] ${c.title} by ${c.provider} (${c.level}): ${c.description || "No description"}`
    )
    .join("\n");

  const prompt = `You are an executive coaching AI assistant. Based on the user's professional development goals, recommend the most relevant courses from the available catalog.

USER GOALS:
${goalsText}

AVAILABLE COURSES:
${coursesText}

Task: Analyze the user's goals and recommend 3-5 courses that best align with their objectives. For each recommendation, provide:
1. The course ID (as listed above)
2. A brief explanation (1-2 sentences) of why this course is relevant to their goals

Respond in JSON format:
{
  "recommendations": [
    {
      "courseId": number,
      "reasoning": "string"
    }
  ]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      max_completion_tokens: 8192,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    const parsed = JSON.parse(content);
    return parsed.recommendations || [];
  } catch (error) {
    console.error("Error generating course recommendations:", error);
    return [];
  }
}
