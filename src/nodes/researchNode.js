import dotenv from 'dotenv'
import { TavilySearch } from "@langchain/tavily";
import { Tool } from 'langchain'
import { object } from 'zod';
dotenv.config()
console.log(process.env.GOOGLE_API_KEY)




const researchNode = async (state) => {
  const searchTool = new TavilySearch({ maxResults: 3 });
  console.log("Researching topic:", state.topic);
  
  const ans = await searchTool.invoke({ query: state.topic });
  const result = ans.results;
  let content = "";
  for (let i of result) {
    content += i.content + " ";
  }
  
  console.log("Research complete.");
  return { researchData: content };
};

export default researchNode;