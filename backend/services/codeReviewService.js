import { client } from "../config/ai.js";
import { cleanResponse } from "../utils/cleanResponse.js";

export const reviewCodeService = async ({
  problem,
  approach,
  code,
  language,
}) => {
  try {
    const completion = await client.chat.completions.create({
      model: "deepseek/deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a strict code reviewer evaluating implementation quality.",
        },
        {
          role: "user",
          content: `
Problem:
${problem}

Approach:
${approach}

Code (${language}):
${code}

Evaluate the code on these criteria:
- Correctness: Does it solve the problem correctly?
- Readability: Is the code clear and well-structured?
- Maintainability: Can others understand and modify it easily?
- Optimization: Is it efficient in time and space complexity?
- Edge Cases: Are potential edge cases handled?
- Coding Standards: Does it follow best practices?

Return JSON in this EXACT format:

{
  "score": 0,
  "feedback": "",
  "strengths": [],
  "missing": [],
  "improvements": []
}

RULES:
* score must be between 1 and 10
* be strict in evaluation
* feedback must be a single paragraph
* arrays contain strings only
* return ONLY raw JSON
* no markdown
* no explanations outside JSON
`,
        },
      ],
    });

    const response = completion.choices[0].message.content;

    console.log("RAW OPENROUTER RESPONSE:", response);

    const cleaned = cleanResponse(response);

    console.log("CLEANED RESPONSE:", cleaned);

    let parsed;

    try {
      parsed = JSON.parse(cleaned);
    } catch (parseError) {
      console.error("JSON PARSE ERROR:", parseError);
      console.error("FAILED RESPONSE:", cleaned);
      throw new Error("Invalid JSON response from OpenRouter");
    }

    return parsed;
  } catch (error) {
    console.error("SERVICE ERROR:", error);
    throw error;
  }
};
