// Import OpenAI client for OpenRouter
import { client } from "../config/ai.js";

// Import response cleaner utility
import { cleanResponse } from "../utils/cleanResponse.js";

// Service function to evaluate user approach
export const reviewApproachService = async ({
  problem,
  approach,
}) => {
  try {
    // Generate AI completion response using OpenRouter
    const completion = await client.chat.completions.create({
      model: "deepseek/deepseek-chat",
      messages: [
        {
          role: "system",
          content: "You are a strict coding mentor.",
        },
        {
          role: "user",
          content: `
Problem:
${problem}

Approach:
${approach}

Return ONLY valid JSON:
{
  "score": number,
  "feedback": string,
  "missing": [string],
  "improvements": [string]
}

score MUST be an integer between 1 and 10 ONLY.
Never return values above 10.
`,
        },
      ],
    });

    // Extract text response
    const response = completion.choices[0].message.content;

    // Log raw response
    console.log(
      "RAW OPENROUTER RESPONSE:",
      response
    );

    // Clean markdown formatting
    const cleaned = cleanResponse(response);

    // Log cleaned response
    console.log(
      "CLEANED RESPONSE:",
      cleaned
    );

    let parsed;

    // Safe JSON parsing
    try {
      parsed = JSON.parse(cleaned);
    } catch (parseError) {
      console.error(
        "JSON PARSE ERROR:",
        parseError
      );
      console.error(
        "FAILED RESPONSE:",
        cleaned
      );
      throw new Error(
        "Invalid JSON response from OpenRouter"
      );
    }

    // Return parsed response with pass evaluation
    return {
      ...parsed,
      passed: parsed.score >= 7,
    };

  } catch (error) {
    console.error(
      "SERVICE ERROR:",
      error
    );
    throw error;
  }
};
