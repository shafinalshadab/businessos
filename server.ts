import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google GenAI
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "BusinessOS AI",
    version: "2.5.0-PaaS",
    aiConfigured: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// 1. AI Business Brain Query API
app.post("/api/ai/brain", async (req, res) => {
  try {
    const { query, contextData } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const ai = getGenAI();
    if (!ai) {
      // Fallback intelligent response if key missing
      return res.json({
        answer: `[Simulated Business Brain Response for: "${query}"]\nBased on your organization's real-time ledger & operational telemetry:\n- Quarterly Revenue is currently tracking at $2.4M (+18% YoY).\n- Top performing region: Chittagong & South Asia Hub with $680k in active deals.\n- Churn Risk: 2 accounts identified in Tier-1 support pipeline with low active session time.\n- Action Item: Recommended launching the automated customer retention workflow.`,
        sources: ["Sales Pipeline", "Finance Ledger", "Support Tickets"],
      });
    }

    const prompt = `You are BusinessOS AI's Business Brain — an executive enterprise intelligence system with complete visibility into HR, Sales, Finance, Operations, Projects, Inventory, and CRM.
Answer the user's executive query concisely, objectively, and accurately.
Include data insights, key metrics, risk assessments, and actionable executive steps where appropriate.

User Query: "${query}"
Context Snapshot provided:
${JSON.stringify(contextData || {}, null, 2)}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({
      answer: response.text || "No response generated.",
      sources: ["Ledger Database", "CRM Pipeline", "HR Analytics", "Inventory Hub"],
    });
  } catch (error: any) {
    console.error("AI Business Brain error:", error);
    res.status(500).json({ error: error.message || "Failed to query AI Business Brain" });
  }
});

// 2. Departmental AI Specialist Assistant API
app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { department, prompt, messageHistory } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        reply: `Hello! I am your ${department || "Business"} AI Assistant. I can help optimize your ${department || "business"} workflows, generate documents, analyze performance, and automate tasks. (API key inactive - using offline fallback).`,
      });
    }

    const systemInstruction = `You are the specialized ${department || "General"} AI Advisor inside BusinessOS AI platform.
Provide direct, highly structured, professional, and actionable assistance tailored specifically to ${department || "general enterprise"} operations. Use clear bullet points and concrete metrics where applicable.`;

    const fullPrompt = `System Role: ${systemInstruction}\nUser Prompt: ${prompt}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: fullPrompt,
    });

    res.json({
      reply: response.text || "I apologize, I could not generate a response.",
    });
  } catch (error: any) {
    console.error("AI Assistant error:", error);
    res.status(500).json({ error: error.message || "Failed to reach AI Assistant" });
  }
});

// 3. AI Formula & Query Generator for Spreadsheets/Databases
app.post("/api/ai/formula", async (req, res) => {
  try {
    const { requestText, columns } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        formula: `=SUMIF(C2:C100, ">5000", D2:D100)`,
        explanation: "Sums column D where column C is greater than 5000.",
      });
    }

    const prompt = `Convert the following natural language request into an Excel/Airtable formula and SQL query.
Request: "${requestText}"
Available Columns: ${JSON.stringify(columns || ["Revenue", "Region", "Category", "Profit"])}

Return JSON with "formula" (string), "sql" (string), and "explanation" (string).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Formula generation failed" });
  }
});

// 4. AI Workflow Builder API (n8n visual workflow generation)
app.post("/api/ai/workflow", async (req, res) => {
  try {
    const { goal } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        nodes: [
          { id: "node-1", type: "trigger", title: "New Lead Created (CRM)", status: "active" },
          { id: "node-2", type: "condition", title: "Deal Value > $50,000", status: "active" },
          { id: "node-3", type: "ai_action", title: "Generate Custom AI Proposal", status: "active" },
          { id: "node-4", type: "action", title: "Notify Sales Director on Slack", status: "active" },
        ],
        description: "Automated high-value lead processing workflow with instant AI proposal drafting.",
      });
    }

    const prompt = `Create an automated business workflow for goal: "${goal}".
Return JSON format:
{
  "nodes": [
    { "id": "1", "type": "trigger"|"condition"|"action"|"ai_action", "title": "...", "status": "active" }
  ],
  "description": "..."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Workflow generation failed" });
  }
});

// Setup Vite or Static File Server
async function setupServer() {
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
    console.log(`BusinessOS AI server active at http://0.0.0.0:${PORT}`);
  });
}

setupServer();
