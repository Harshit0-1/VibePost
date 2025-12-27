import dotenv from 'dotenv'
import { prompt } from '../utils/prompt.js'
import researchNode from './researchNode.js'
import * as z from 'zod'
import { createAgent, Tool } from 'langchain'
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
dotenv.config()

export const structureOutput = z.object({
  topic: z.string(),
  keywords: z.array(z.string()),
  visual_search_query: z
    .string()
    .describe("Short 2–4 word phrase for image search"),
  content: z.string()
});
let model = new ChatGoogleGenerativeAI({
    model : 'gemini-2.5-flash'
})
export const get_image = async (keyword) => {
  const url = `https://pixabay.com/api/?key=53918531-e3441222089c07fdf7f73ba93&q=${encodeURIComponent(
    keyword
  )}&image_type=photo&safesearch=true&per_page=5`;

  const res = await fetch(url).then(r => r.json());

  if (!res.hits) return [];

  return res.hits.map(hit => ({
    images: hit.largeImageURL,
    tags: hit.tags
  }));
};
model = model.withStructuredOutput(structureOutput)

export const outlineNode = async (state) => {
  const currentRetry = state.retryCount || 0;
  console.log(`Generating outline for: ${state.topic} (Attempt: ${currentRetry + 1})`);
  
  const contentResult = await model.invoke(
    prompt(
      state.topic,
      state.goal,
      state.audience,
      state.tone,
      state.brandVoice,
      state.researchData
    )
  );

  console.log("Visual Search Query:", contentResult.visual_search_query);
  const images = await get_image(contentResult.visual_search_query);
  console.log("Fetched image tags:", images.map(img => img.tags));

  const validationKeywords = [
    ...state.topic.toLowerCase().split(' '),
    ...(contentResult.keywords || []).map(k => k.toLowerCase())
  ].filter(k => k.length > 3);

  const isRelevant = images.some(img => {
    const tags = img.tags.toLowerCase();
    return validationKeywords.some(keyword => tags.includes(keyword));
  });

  if (!isRelevant && currentRetry < 2) {
    console.log(`Images not relevant enough for keywords: ${validationKeywords.join(', ')}. Retrying...`);
    return {
      retryCount: currentRetry + 1
    };
  }

  console.log("Outline and relevant images generated.");
  return {
    outline: contentResult,
    images: images,
    retryCount: 0 
  };
};

export default outlineNode;

