import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { prompt } from '../utils/prompt.js'
import dotenv from 'dotenv'
dotenv.config()

const model = new ChatGoogleGenerativeAI({
    model : 'gemini-2.5-flash'
})

const draftNode = async (state) => {
  console.log("Drafting content...");
  
  const draftPrompt = `
    You are a professional content writer. Use the following outline and research data to write a complete, high-quality article.
    
    Topic: ${state.topic}
    Goal: ${state.goal}
    Audience: ${state.audience}
    Tone: ${state.tone}
    Brand Voice: ${state.brandVoice}
    
    Outline: ${JSON.stringify(state.outline)}
    Research Data: ${state.researchData}
    
    Write the full content now. 
    
    IMPORTANT: Output ONLY the article content. Do not include any introductory or concluding remarks, meta-commentary, or markdown separators like '---'. Start directly with the headline or the first paragraph.
  `;

  const response = await model.invoke(draftPrompt);
  
  console.log("Draft complete.");
  return { draft: response.content };
};

export default draftNode;
