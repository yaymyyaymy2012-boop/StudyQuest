import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export type Question =
  | {
      type: 'multiple_choice';
      question: string;
      options: string[];
      correctIndex: number;
    }
  | {
      type: 'type_answer';
      question: string;
      answer: string;
    }
  | {
      type: 'match';
      pairs: { left: string; right: string }[];
    }
  | {
      type: 'flashcard';
      front: string;
      back: string;
    };

export type GeneratedLesson = {
  title: string;
  questions: Question[];
};

export async function generateStudySet(notes: string): Promise<{ lessons: GeneratedLesson[] }> {
  const prompt = `Je bent een expert studie-assistent. Zet de onderstaande notities om in een JSON object met lessen (bolletjes).

Regels:
- Maak 3 tot 6 lessen
- Elke les heeft 4 tot 7 vragen
- Gebruik verschillende vraagtypes:
  1. multiple_choice: 4 opties, 1 correcte (correctIndex 0-3)
  2. type_answer: open vraag met exact antwoord
  3. match: 3-5 paren om te koppelen
  4. flashcard: voorkant + achterkant

Antwoord ALLEEN met pure JSON in dit format (geen markdown):
{
  "lessons": [
    {
      "title": "Les 1 - Introductie",
      "questions": [
        {
          "type": "multiple_choice",
          "question": "Wat is ...?",
          "options": ["A", "B", "C", "D"],
          "correctIndex": 0
        }
      ]
    }
  ]
}

Notities:
${notes}`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.35,
  });

  const content = response.choices[0]?.message?.content || '{}';
  return JSON.parse(content);
}
