import { StateGraph, Annotation } from "@langchain/langgraph";
import researchNode from "../nodes/researchNode.js";
import outlineNode from "../nodes/outlineNode.js";
import draftNode from "../nodes/draftNode.js";
import editorNode from "../nodes/editorNode.js";
import seoNode from "../nodes/seoNode.js";

const StateAnnotation = Annotation.Root({
  topic: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  goal: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  audience: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  tone: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  brandVoice: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  researchData: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  outline: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  draft: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  editedContent: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  seoData: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  images: Annotation({
    reducer: (x, y) => y ?? x,
  }),
  retryCount: Annotation({
    reducer: (x, y) => y ?? x,
  }),
});

const workflow = new StateGraph(StateAnnotation)
  .addNode("research_node", researchNode)
  .addNode("outline_node", outlineNode)
  .addNode("draft_node", draftNode)
  .addNode("editor_node", editorNode)
  .addNode("seo_node", seoNode)
  .addEdge("__start__", "research_node")
  .addEdge("research_node", "outline_node")
  .addConditionalEdges(
    "outline_node",
    (state) => {
      if (state.retryCount > 0 && !state.outline) {
        return "retry";
      }
      return "continue";
    },
    {
      retry: "outline_node",
      continue: "draft_node",
    }
  )
  .addEdge("draft_node", "editor_node")
  .addEdge("editor_node", "seo_node")
  .addEdge("seo_node", "__end__");

export const app = workflow.compile();
