import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Mock Emergency Endpoint
  app.post("/api/emergency", (req, res) => {
    const { lat, lng, timestamp } = req.body;
    console.log(`🚨 EMERGENCY ALERT TRIGGERED! Location: ${lat}, ${lng} at ${timestamp}`);
    // In a real app, this would trigger SMS APIs (Twilio), push notifications to responders, etc.
    res.json({ success: true, message: "Emergency responders and predefined contacts have been notified with your location." });
  });

  // Mock Secure Chat Endpoint
  app.post("/api/chat", (req, res) => {
    const { message } = req.body;
    
    // Simple mock responses based on keywords
    let reply = "A legal representative has received your message and will respond shortly. Your identity remains strictly confidential.";
    
    const lowerMsg = message.toLowerCase();
    if (lowerMsg.includes("divorce") || lowerMsg.includes("khula")) {
      reply = "In Pakistan, a woman can seek dissolution of marriage through 'Khula' via the Family Courts. Would you like us to connect you with a family lawyer for a free, confidential consultation?";
    } else if (lowerMsg.includes("harassment") || lowerMsg.includes("workplace")) {
      reply = "Under the Protection against Harassment of Women at the Workplace Act, 2010, you have the right to file a complaint to the Ombudsperson or your organization's internal inquiry committee. We can guide you through the drafting process safely.";
    } else if (lowerMsg.includes("violence") || lowerMsg.includes("abuse")) {
      reply = "If you are in immediate danger, please use the Panic Button to alert authorities. For legal protection, you can file for a protection order under provincial domestic violence laws. An advocate is reviewing your case now.";
    }

    setTimeout(() => {
      res.json({ reply, timestamp: new Date().toISOString() });
    }, 1500);
  });

  // Vite middleware for development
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
