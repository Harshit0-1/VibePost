# VibePost.AI - Content Generation Pipeline

A full-stack content generation pipeline built with LangGraph, Express, and React.

## Features
- **Multi-node Pipeline**: Orchestrates Research, Outline, Draft, Edit, and SEO optimization nodes.
- **Iterative Image Generation**: Automatically validates image relevance and retries with refined queries if needed.
- **Clean Content Output**: Optimized prompts to ensure high-quality articles without meta-commentary or conversational filler.
- **Component-Based Architecture**: Modular React frontend for better maintainability.

## Setup

1. **Clone the repository**
2. **Install Root Dependencies**
   ```bash
   npm install
   ```
3. **Install Frontend Dependencies**
   ```bash
   cd frontend && npm install
   ```
4. **Configure Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   GOOGLE_API_KEY=your_google_api_key
   TAVILY_API_KEY=your_tavily_api_key
   PIXABAY_API_KEY=your_pixabay_api_key
   ```

## Running the Application

### Development Mode
Run the backend and frontend separately for real-time updates:
- **Backend**: `node server.js` (starts on port 5000)
- **Frontend**: `cd frontend && npm run dev` (starts on port 5173)

### Production Mode
Serve the entire application from the backend:
1. **Build the frontend**: `npm run build`
2. **Start the server**: `npm start`
   Access the app at `http://localhost:5000`

## Tech Stack
- **Backend**: Node.js, Express, LangGraph, LangChain
- **Frontend**: React, Vite, CSS
- **APIs**: Google Gemini (2.5-flash), Tavily Search, Pixabay
