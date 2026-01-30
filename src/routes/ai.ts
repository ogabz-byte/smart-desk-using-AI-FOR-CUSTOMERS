import { Router } from "express";
import { authMiddleware } from "../middleware/auth"; // protect route
import { prisma } from "../utils/prisma";

const router = Router();

// Mocked AI response
const generateMockedAIResponse = async (prompt: string) => {
  // Simulate some AI logic
  return `This is a mocked AI response for your prompt: "${prompt}"`;
};

// POST /ai
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    // Generate mocked response
    const aiResponse = await generateMockedAIResponse(prompt);

    // Optionally: store AI usage
    if (req.user) {
     await prisma.aIUsage.create({
  data: {
    tokensUsed: prompt.length,
    organizationId: req.user.organizationId, // make sure this is defined
  },
});

    }

    return res.status(200).json({ response: aiResponse });
  } catch (error) {
    console.error("AI ERROR:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
