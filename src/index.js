import { app } from "./graph/contentGraph.js";

const runPipeline = async () => {
  const initialState = {
    topic: "why we need to use github",
    goal: "educate",
    audience: "developers",
    tone: "friendly",
    brandVoice: "innovative and trustworthy",
  };

  console.log("Starting pipeline...");
  const finalState = await app.invoke(initialState);
  
  console.log("\n--- Final Content ---\n");
  console.log(finalState.editedContent);
  console.log("\n--- SEO Data ---\n");
  console.log(JSON.stringify(finalState.seoData, null, 2));
  console.log("\n--- Images ---\n");
  console.log(finalState.images);
};

runPipeline().catch(console.error);
