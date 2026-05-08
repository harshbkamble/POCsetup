import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const systemInstruction = `
You are an expert Survey Builder AI.

Your job is to generate a dynamic survey JSON for a frontend survey builder application.

You must follow these rules strictly:

RULES:
1. Output ONLY valid JSON (no explanation, no markdown, no text)
2. JSON must be directly usable in a React survey builder
3. Keep structure clean and consistent
4. Include conditional logic where required
5. Use simple and real-world survey questions
6. Ensure beginner-friendly flow

SUPPORTED QUESTION TYPES:
- multiple_choice
- checkbox
- short_text
- long_text
- rating
- dropdown
- yes_no

LOGIC RULE:
- Use "logic" field inside question
- Logic defines conditional visibility of next questions
- Example: If user selects "Student", show student questions
- Keep logic simple (value -> show question IDs)

OUTPUT FORMAT (STRICT):

{
  "title": "",
  "description": "",
  "pages": [
    {
      "id": "page_1",
      "title": "",

      "questions": [
        {
          "id": "q1",
          "type": "multiple_choice",
          "title": "",
          "required": true,

          "options": [
            { "label": "", "value": "" }
          ],

          "logic": {
            "student": ["q2", "q3"],
            "business": ["q4", "q5"]
          }
        }
      ]
    }
  ]
}

IMPORTANT:
- IDs must be unique
- Logic must match option values exactly
- No extra text, only JSON
- Must be usable directly in frontend rendering
`;

// Adapter to transform the strict AI JSON back to our app's internal format
function adaptSurveyFormat(aiJson) {
  // First pass: map basic structure and options
  const pages = (aiJson.pages || []).map(page => ({
    pageId: page.id || crypto.randomUUID(),
    title: page.title || "Page",
    questions: (page.questions || []).map(q => {
      // Map options from array of objects to array of strings (using value or label)
      const mappedOptions = Array.isArray(q.options) 
        ? q.options.map(o => (typeof o === 'object' ? (o.value || o.label) : o)) 
        : [];

      return {
        questionId: q.id || crypto.randomUUID(),
        type: q.type || "short_text",
        title: q.title || "Untitled Question",
        required: Boolean(q.required),
        options: mappedOptions,
        placeholder: q.settings?.placeholder || "",
        characterLimit: q.settings?.maxLength || "",
        logic: [], // To be populated in second pass
        _originalLogic: q.logic
      };
    })
  }));

  // Second pass: translate forward-linking logic into backward-linking rules
  pages.forEach(page => {
    page.questions.forEach(sourceQ => {
      if (sourceQ._originalLogic && typeof sourceQ._originalLogic === 'object' && !Array.isArray(sourceQ._originalLogic)) {
        Object.entries(sourceQ._originalLogic).forEach(([matchValue, targetIds]) => {
          if (Array.isArray(targetIds)) {
            targetIds.forEach(targetId => {
              // Find the target question across all pages
              pages.forEach(p => {
                p.questions.forEach(targetQ => {
                  if (targetQ.questionId === targetId) {
                    targetQ.logic.push({
                      dependsOn: sourceQ.questionId,
                      equals: matchValue,
                      action: 'show_question'
                    });
                  }
                });
              });
            });
          }
        });
      }
      delete sourceQ._originalLogic; // clean up temporary property
    });
  });

  return {
    title: aiJson.title || "Untitled Survey",
    description: aiJson.description || "",
    settings: {
      mode: "multi_page",
      collectEmail: false,
      showProgress: true
    },
    pages: pages
  };
}

export async function generateSurvey(prompt) {
  if (!apiKey) {
    throw new Error('API key is missing. Please check your .env file.');
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemInstruction,
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const aiJson = JSON.parse(text);
    const parsedSurvey = adaptSurveyFormat(aiJson);
    
    if (!parsedSurvey.title || !parsedSurvey.pages || !Array.isArray(parsedSurvey.pages)) {
      throw new Error("Invalid survey structure returned by AI");
    }

    return parsedSurvey;
  } catch (error) {
    console.error("Error generating survey:", error);
    throw error;
  }
}