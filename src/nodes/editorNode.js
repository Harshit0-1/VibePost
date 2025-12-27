import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import dotenv from 'dotenv'
dotenv.config()

const model = new ChatGoogleGenerativeAI({
    model : 'gemini-2.5-flash'
})

const editorNode = async (state) => {
  console.log("Editing content...");
  
  const editPrompt = `
    You are a professional editor. Review and improve the following draft for clarity, flow, grammar, and alignment with the brand voice.
    
    Brand Voice: ${state.brandVoice}
    Draft: ${state.draft}
    
    Provide the polished, final version of the content.
    
    IMPORTANT: Output ONLY the polished content itself. Do not include any introductory phrases like "Here is the polished version", no meta-commentary, no markdown separators like '---', and no conversational filler. The output should be ready to be published as-is.
  `;

  const response = await model.invoke(editPrompt);
  
  console.log("Editing complete.");
  return { editedContent: response.content };
};

export default editorNode;
