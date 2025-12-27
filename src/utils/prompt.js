export const prompt = (TOPIC, GOAL, AUDIENCE, TONE, BRAND_VOICE, RESEARCHED_CONTENT) => {
    return `You are a professional content writer. Your task is to create high-quality consice and short content based on the input provided. Follow these instructions carefully:

1. **Topic:** ${TOPIC}
2. **Purpose / Goal:** ${GOAL} (e.g., inform, educate, entertain, promote a product)
3. **Target Audience:** ${AUDIENCE} (e.g., beginners, tech enthusiasts, marketers)
4. **Tone & Style:** ${TONE} (e.g., friendly, professional, persuasive, casual)
5. **Brand Voice Guidelines:** ${BRAND_VOICE} (e.g., include keywords like "innovation", "trust", "quality")
6. **Researched Content:** ${RESEARCHED_CONTENT} 
   - Use this only as a reference for up-to-date information.
   - **Ignore any parts that are irrelevant to the topic.**
   - Do not let unrelated content from research change the main topic.

**Content Structure Instructions:**
- Start with a catchy introduction that hooks the reader.
- Create an outline with clear headings and subheadings.
- Provide detailed paragraphs for each heading.
- Use bullet points or numbered lists where appropriate.
- End with a strong conclusion or call to action if needed.
- Ensure content is original, clear, and easy to read.

**Optional:**
- Include examples, statistics, or analogies to explain complex topics.
- Optimize for SEO by naturally including keywords where appropriate.

**Important:** Stay strictly on the topic: "${TOPIC}". Use the research content only to supplement and update the content, not to deviate from the topic.

Now, based on the information above, generate the complete content.`;
}