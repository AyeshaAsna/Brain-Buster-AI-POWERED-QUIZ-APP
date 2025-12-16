/**
 * Gemini Free Tier Question Generator
 * Generates 10 intelligent comprehension questions using Google's Gemini API
 * Questions and answers are AI-generated based on paragraph content
 */

const GEMINI_API_KEY = 'AIzaSyCjE25bn-JQNrW3MuDNrmlxinZtWkic26A';

// Call Gemini API using REST endpoint with better error handling
const callGeminiAPI = async (prompt) => {
  try {
    console.log('Calling Gemini API...');
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            topP: 0.95,
            topK: 40,
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    console.log('API Response Status:', response.status);
    
    if (!response.ok) {
      const errorData = await response.text();
      console.error('API Error Response:', errorData);
      throw new Error(`API Error ${response.status}: ${errorData}`);
    }

    const data = await response.json();
    console.log('API Response:', JSON.stringify(data).substring(0, 300));
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content || !data.candidates[0].content.parts) {
      console.error('Invalid response structure:', data);
      throw new Error('Invalid response structure from API');
    }
    
    const responseText = data.candidates[0].content.parts[0].text;
    console.log('API Response Text Length:', responseText.length);
    return responseText;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
};

// Main question generator function using Gemini API
const generateQuestions = async (paragraph) => {
  if (!paragraph || paragraph.trim().length === 0) {
    throw new Error('Paragraph is empty');
  }

  try {
    const prompt = `Based on the following paragraph, generate exactly 10 multiple-choice questions with 4 options each.

IMPORTANT: Return ONLY valid JSON with this exact structure (no additional text):
{
  "questions": [
    {
      "question": "What is the main topic?",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswerIndex": 0
    }
  ]
}

Paragraph:
${paragraph}

Requirements:
- Generate exactly 10 questions
- Each question must have exactly 4 options
- correctAnswerIndex must be 0, 1, 2, or 3 (the index of the correct answer in the options array)
- All questions must be answerable from the paragraph
- Return ONLY the JSON object, no markdown, no backticks, no other text`;

    const responseText = await callGeminiAPI(prompt);
    
    console.log('Raw API Response:', responseText.substring(0, 500));
    
    // Parse the JSON response
    let questionsData;
    try {
      // Clean the response text
      let cleanedResponse = responseText.trim();
      
      // Remove markdown code blocks if present
      if (cleanedResponse.startsWith('```json')) {
        cleanedResponse = cleanedResponse.replace(/^```json\n/, '').replace(/\n```$/, '');
      } else if (cleanedResponse.startsWith('```')) {
        cleanedResponse = cleanedResponse.replace(/^```\n/, '').replace(/\n```$/, '');
      }
      
      // Try to extract JSON from the response (in case there's extra text)
      const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        console.error('No JSON found in response. Full response:', responseText);
        throw new Error('No JSON found in response');
      }
      
      questionsData = JSON.parse(jsonMatch[0]);
      console.log('Parsed questions:', questionsData.questions.length);
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', responseText);
      console.error('Parse error:', parseError.message);
      throw new Error(`Failed to parse AI response: ${parseError.message}`);
    }

    if (!questionsData.questions || questionsData.questions.length === 0) {
      throw new Error('No questions generated');
    }

    // Format questions for the app with proper validation
    const formattedQuestions = questionsData.questions.slice(0, 10).map((q, idx) => {
      // Validate options array
      const options = Array.isArray(q.options) ? q.options : [q.options];
      
      // Validate correct answer index
      let correctAnswerIndex = parseInt(q.correctAnswerIndex) || 0;
      if (correctAnswerIndex < 0 || correctAnswerIndex >= options.length) {
        correctAnswerIndex = 0;
      }
      
      return {
        id: idx + 1,
        question: q.question || `Question ${idx + 1}`,
        options: options,
        correctAnswer: correctAnswerIndex,
      };
    });

    console.log('Generated questions:', formattedQuestions.length);
    return formattedQuestions;
  } catch (error) {
    console.error('Question generation error:', error);
    throw new Error(`Failed to generate questions: ${error.message}`);
  }
};

export { generateQuestions };
