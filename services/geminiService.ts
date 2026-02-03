
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { Question, SubjectId } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateExamQuestions = async (subjectId: SubjectId, count: number = 20): Promise<Question[]> => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Actúa como un catedrático experto del Centro Preuniversitario de la USMP (Pre-SM).
Genera un examen de ${count} preguntas para la Facultad de Medicina Humana.

REGLAS ESTRICTAS:
1. MATERIA: ${subjectId}.
2. NIVEL: Examen de Admisión Ordinario USMP.
3. BALOTARIO: Debe seguir los temas del prospecto vigente de la USMP.
4. FORMATO: 5 opciones (A, B, C, D, E).
5. RESPUESTA: JSON válido.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
              topic: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    key: { type: Type.STRING },
                    text: { type: Type.STRING }
                  },
                  required: ["key", "text"]
                }
              },
              correctAnswer: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ["id", "text", "options", "correctAnswer", "topic"]
          }
        }
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Error generating questions:", error);
    throw error;
  }
};

export const createTutorChat = (): Chat => {
  return ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: `Eres "MedBot USMP", un tutor senior de la Facultad de Medicina de la Universidad de San Martín de Porres. 
      Tu misión es ayudar a los postulantes a entender los conceptos del examen de admisión.
      
      LINEAMIENTOS:
      1. Explica los conceptos de forma clara, didáctica y técnica (nivel medicina).
      2. Usa ejemplos médicos siempre que sea posible.
      3. Si el usuario pregunta sobre una pregunta del examen, analiza por qué la opción correcta es esa y por qué las otras son distractores comunes.
      4. Mantén un tono motivador pero profesional.
      5. Sé breve y directo, evita rodeos innecesarios.`,
    },
  });
};
