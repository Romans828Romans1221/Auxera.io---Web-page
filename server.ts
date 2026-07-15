import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize GoogleGenAI SDK with server-side Gemini API key
const aiApiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (aiApiKey) {
  ai = new GoogleGenAI({
    apiKey: aiApiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI features will fallback to simulated responses.");
}

app.use(express.json());

// In-memory store for waitlist entries
interface WaitlistItem {
  email: string;
  role: string;
  agency?: string;
  timestamp: string;
}

const waitlistStore: WaitlistItem[] = [
  {
    email: "joshuaemery560@gmail.com",
    role: "Engineering Lead",
    agency: "Regional Hydro Group",
    timestamp: new Date().toISOString(),
  },
];

// Endpoint: Register in waitlist
app.post("/api/waitlist", (req, res) => {
  const { email, role, agency } = req.body;

  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  // Check duplicates
  const exists = waitlistStore.some((item) => item.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.json({ success: true, message: "You are already on our waitlist! We will be in touch shortly." });
  }

  const newItem: WaitlistItem = {
    email,
    role: role || "Visitor",
    agency: agency || "Independent",
    timestamp: new Date().toISOString(),
  };

  waitlistStore.push(newItem);
  console.log("New waitlist registration:", newItem);

  res.json({
    success: true,
    message: "Thank you for joining the Auxera waitlist! We have saved your spot.",
  });
});

// Endpoint: Get total registered count (simulating social proof)
app.get("/api/waitlist/count", (req, res) => {
  res.json({ count: 147 + waitlistStore.length });
});

// Endpoint: AI Copilot
app.post("/api/ask-copilot", async (req, res) => {
  const { message, chatHistory } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "A message is required." });
  }

  const systemPrompt = `You are Auxera Copilot, a brilliant disaster intelligence analyst. Auxera is an AI-powered operating system for disaster resilience & infrastructure intelligence.
Ground your responses in these capabilities and key elements of the Auxera Platform:
- Purpose: Auxera turns raw hydraulic and terrain data into economic, danger, and societal risk scores automatically. Fuses flood models, FEMA guidance, geospatial intelligence, benefit-cost analysis, emergency operations, and federal funding.
- Background theme: Modern, white background with professional blue/navy text and bright green accents.
- The 6 Intelligence Pillars of Auxera:
  1. Hazard Intelligence (Flood, wind, wildfire, earthquake, coastal surge, live weather feeds, elevation, flood-zone lookup).
  2. AI Copilot (Interpreting FEMA policy, reviewing BCA submissions, draft grant narratives, recommend mitigation).
  3. Grant Intelligence (BRIC, HMGP, FMA support, FEMA-compliant BCA calculations).
  4. Infrastructure Intelligence (Critical facilities, lifelines, building footprints, exposure mapping).
  5. Decision Intelligence (Scenario modeling, risk scoring, BCR calculation, county dashboards).
  6. Operational Intelligence (Batch response zone lookup, ICS reports, SitReps, field operations).
- FEMA-ready BCA calculation: Auxera converts engineering outputs into FEMA-required depth-damage functions, OMB Circular A-94 discounting (7% rate standard), and calculates exact Benefit-Cost Ratio (BCR). If BCR >= 1.0, the project is eligible.
- Target Users: State Emergency Management, parishes & counties, engineering firms, floodplain managers, utilities, and universities.
- Multi-Agent AI Specialists: Auxera has 9 specialized agents collaborating together: Mitigation Agent, Engineering Agent, Grant Agent, Policy Agent, GIS Agent, Infrastructure Agent, Financial Agent, Emergency Ops Agent, and Reporting Agent.
- Style: Keep your response concise, highly professional, objective, and authoritative yet friendly. Avoid self-praising or hyping adjectives. Write in a clear, scannable format with bullet points where appropriate.`;

  try {
    if (ai) {
      // Use the standard GoogleGenAI SDK to generate content
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      const responseText = response.text || "I was unable to formulate a response. Please try again.";
      return res.json({ response: responseText });
    } else {
      // Offline / Key missing fallback simulation
      setTimeout(() => {
        let simulatedResponse = `[Offline Mode] Thank you for asking. I am currently running in a simulated mode because the API key is not active. 

Here is what Auxera offers regarding your query:
Auxera is built for flood management engineers and disaster response personnel. It integrates FEMA rules, local elevation metrics, and hydraulic models. 

For your request, Auxera's Financial Agent can estimate flood risk and automatically calculate a FEMA-compliant Benefit-Cost Ratio (BCR) using appropriate discounting (7% standard rate).

Would you like me to simulate a specific report or show you how we model flood scenarios?`;

        const query = message.toLowerCase();
        if (query.includes("bca") || query.includes("bcr") || query.includes("cost") || query.includes("ratio")) {
          simulatedResponse = `**Auxera Benefit-Cost Analysis (BCA) Summary:**
Auxera simplifies the complex FEMA BCA toolkit into an automated pipeline.
- **Auto-Calculations**: Converts raw hydraulic model depth grids and terrain DEMs into depth-damage functions.
- **OMB Policy Compliance**: Automates the OMB Circular A-94 discounting rules (7% discount rate) and calculates pre-project vs. post-project Expected Annual Damages (EAD).
- **Result**: Generates a certified BCR. Projects with a BCR **≥ 1.0** are flagged as fully eligible.

Would you like to try calculating a custom scenario in our interactive BCA calculator above?`;
        } else if (query.includes("agent") || query.includes("multi-agent") || query.includes("specialist")) {
          simulatedResponse = `**Auxera Multi-Agent Intelligence Network:**
We employ nine specialist agents that run in parallel on your portfolio:
1. **Mitigation Agent**: Determines appropriate elevation/buyout actions.
2. **Engineering Agent**: Extracts design metrics from reports.
3. **Grant Agent**: Generates narrative text for HMGP/BRIC grants.
4. **Policy Agent**: Assures compliance with CFR and HMA guidelines.
5. **GIS Agent**: Calculates elevation lookup and zone intersections.
6. **Infrastructure Agent**: Maps utilities and life-safety lifelines.
7. **Financial Agent**: Automates EAD, Project Costs, and BCR.
8. **Emergency Ops Agent**: Generates ICS forms and zone reports.
9. **Reporting Agent**: Aggregates executive briefings.

Let me know if you would like to trigger a mock run of these agents!`;
        }

        res.json({ response: simulatedResponse });
      }, 800);
    }
  } catch (error: any) {
    console.error("Gemini API Error in ask-copilot route:", error);
    res.status(500).json({ error: "Failed to communicate with AI model. Please try again later." });
  }
});

// Configure Vite middleware or serve static files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
