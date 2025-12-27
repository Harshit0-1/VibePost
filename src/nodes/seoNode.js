import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import * as z from 'zod'
import dotenv from 'dotenv'
dotenv.config()

const model = new ChatGoogleGenerativeAI({
    model : 'gemini-2.5-flash'
})

const seoSchema = z.object({
  metaTitle: z.string(),
  metaDescription: z.string(),
  keywords: z.array(z.string()),
  slug: z.string()
});

const structuredModel = model.withStructuredOutput(seoSchema);

const seoNode = async (state) => {
  console.log("Optimizing for SEO...");
  
  const seoPrompt = `
    You are an SEO expert. Analyze the following content and provide a meta title, meta description, a list of relevant keywords, and a URL slug.
    
    Content: ${state.editedContent}
    
    Provide the SEO data in a structured format.
  `;

  const response = await structuredModel.invoke(seoPrompt);
  
  console.log("SEO optimization complete.");
  return { seoData: response };
};

export default seoNode;
