import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Server-side Gemini initialization
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", engine: "GMS AI Creator OS v10.0" });
});

// API Endpoint 1: Semantic Director Analysis
app.post("/api/gemini/semantic-analyze", async (req, res) => {
  try {
    const { transcript, discipline = "General Science" } = req.body;
    if (!transcript) {
      return res.status(400).json({ error: "Transcript is required" });
    }

    const ai = getGeminiClient();
    const prompt = `You are the AI Semantic Director™ for GMS AI Creator OS. Analyze the following spoken transcript for educational video editing in the discipline "${discipline}".
    
Transcript:
"${transcript}"

Break the transcript into timed sentences or logical clauses. For each clause, provide:
1. "text": exact clause text
2. "context": core semantic topic
3. "emotion": tone/emotion (e.g. Enthusiastic, Explanatory, Serious, Dramatic)
4. "speed": speaking pace estimate (Normal, Fast, Slow)
5. "visualOverlay": recommended visual element (e.g. Animated Map, Math Formula, Code Block, Satellite View, Infographic Chart, Key Term Callout, 3D Anatomy)
6. "overlayDetails": specific description or code/formula data to render
7. "brollPrompt": search prompt for visual stock/B-roll
8. "cameraDirective": camera motion (e.g. Smooth Slow Zoom In, Pan Right, Dynamic Jump Cut, Wide Shot)
9. "effects": list of visual FX (e.g. Animated Arrow, Laser Pointer, Highlight Ring, Particle Trail)

Return a strict JSON object with a key "clauses" containing an array of clause objects.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (err: any) {
    console.error("Semantic Analysis Error:", err);
    res.status(500).json({ error: err.message || "Failed to perform semantic analysis" });
  }
});

// API Endpoint 2: Education Diagram & Visual Asset Generator
app.post("/api/gemini/education-diagram", async (req, res) => {
  try {
    const { subject, prompt } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the AI Education Director™ specialized in generating high-quality interactive SVG diagrams, code snippets, or mathematical formulas for "${subject}".
    
Task: ${prompt}

Return a JSON object:
{
  "title": "Diagram / Visual Title",
  "type": "svg" | "code" | "formula" | "chart",
  "content": "For SVG, valid clean SVG code string. For code, formatted code with syntax language. For formula, formatted LaTeX/Math string. For chart, JSON data array with labels and values.",
  "explanation": "Brief explanation of what this visual represents",
  "keyTakeaways": ["point 1", "point 2", "point 3"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (err: any) {
    console.error("Education Diagram Error:", err);
    res.status(500).json({ error: err.message || "Failed to generate educational asset" });
  }
});

// API Endpoint 3: Engagement Audit & Auto-Fix
app.post("/api/gemini/engagement-audit", async (req, res) => {
  try {
    const { transcript, segments } = req.body;
    const ai = getGeminiClient();

    const prompt = `Analyze this video content structure for audience engagement optimization.
Transcript: "${transcript}"

Provide an audit JSON object with:
- "overallScore": integer (0 to 100)
- "retentionPacing": "Optimal" | "Needs Acceleration" | "Monotonous"
- "boringSections": array of { timestamp: string, reason: string, recommendedFix: string }
- "audioQualityTip": string
- "lightingTip": string
- "framingTip": string
- "suggestedBrollCount": integer
- "suggestedSoundEffects": string[]`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (err: any) {
    console.error("Engagement Audit Error:", err);
    res.status(500).json({ error: err.message || "Failed to perform engagement audit" });
  }
});

// API Endpoint 4: Research Engine Grounded Query
app.post("/api/gemini/research", async (req, res) => {
  try {
    const { query } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Perform accurate scientific and educational research for this topic: "${query}". Provide concise structured insights, key facts, statistics, historical dates, and verified citations.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const searchUrls = groundingChunks.map((c: any) => c.web).filter(Boolean);

    res.json({
      text: response.text,
      sources: searchUrls,
    });
  } catch (err: any) {
    console.error("Research Engine Error:", err);
    res.status(500).json({ error: err.message || "Failed to complete research query" });
  }
});

// API Endpoint 5: AI Auto Course Builder
app.post("/api/gemini/auto-course", async (req, res) => {
  try {
    const { title, topic, transcript } = req.body;
    const ai = getGeminiClient();

    const prompt = `You are the AI Auto Course Builder™ in GMS AI Creator OS.
From this topic "${topic}" and transcript "${transcript}", generate a complete online course package in JSON:
{
  "courseTitle": "${title || topic}",
  "description": "Comprehensive course description",
  "targetAudience": "Who this course is designed for",
  "modules": [
    {
      "moduleTitle": "Module 1 title",
      "lessons": [
        { "title": "Lesson 1.1", "duration": "12 mins", "summary": "Lesson overview", "keyConcepts": ["c1", "c2"] }
      ]
    }
  ],
  "slides": [
    { "slideNumber": 1, "title": "Slide title", "bulletPoints": ["point 1", "point 2"], "speakerNotes": "Notes" }
  ],
  "handbookOutline": "Markdown handbook content summary",
  "quiz": [
    { "question": "Quiz Q1", "options": ["A", "B", "C", "D"], "correctAnswer": 0, "explanation": "Why correct" }
  ],
  "marketing": {
    "landingPageHeadline": "Catchy headline",
    "emailAnnouncement": "Email draft text",
    "blogArticle": "Blog post outline"
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (err: any) {
    console.error("Course Builder Error:", err);
    res.status(500).json({ error: err.message || "Failed to generate course" });
  }
});

// API Endpoint 6: AI Content Repurposing Suite
app.post("/api/gemini/repurpose", async (req, res) => {
  try {
    const { transcript, title } = req.body;
    const ai = getGeminiClient();

    const prompt = `Repurpose the following video script into multi-channel marketing content.
Title: "${title}"
Transcript: "${transcript}"

Return a JSON object:
{
  "youtubeShorts": { "title": "Shorts Title", "script": "9:16 vertical video script with visual markers", "hook": "First 3-second hook" },
  "linkedInPost": "Professional text post with insights, bullet points, and hashtags",
  "twitterThread": ["Tweet 1/5", "Tweet 2/5", "Tweet 3/5", "Tweet 4/5", "Tweet 5/5"],
  "blogArticle": "# Article Title\\n\\nIntro paragraph...\\n\\n## Key Section\\n...\\n\\nConclusion",
  "newsletterEmail": "Subject: ...\\n\\nHi Creator,\\n...",
  "podcastShowNotes": "Episode summary and key takeaways for audio listeners"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (err: any) {
    console.error("Repurposing Error:", err);
    res.status(500).json({ error: err.message || "Failed to repurpose content" });
  }
});

// API Endpoint 7: AI Multi-Language Translation
app.post("/api/gemini/translate", async (req, res) => {
  try {
    const { transcript, targetLanguage, voiceTone } = req.body;
    const ai = getGeminiClient();

    const prompt = `Translate this video transcript accurately into ${targetLanguage} while preserving natural speech tone (${voiceTone || "Professional & Engaging"}).
Transcript: "${transcript}"

Return JSON:
{
  "targetLanguage": "${targetLanguage}",
  "translatedTranscript": "Translated text",
  "subtitles": [
    { "id": 1, "start": "00:00.00", "end": "00:04.50", "text": "Translated sentence line 1" }
  ],
  "lipSyncNotes": "Estimated timing adjustments for vocal length differences"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (err: any) {
    console.error("Translation Error:", err);
    res.status(500).json({ error: err.message || "Failed to translate content" });
  }
});

// Mount Vite middleware for dev or static server for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GMS AI Creator OS Server active on http://localhost:${PORT}`);
  });
}

startServer();
