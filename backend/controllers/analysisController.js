import Conversation from "../models/Conversation.js";
import Analysis from "../models/Analysis.js";
import { analyzeChat } from "../services/aiService.js";

export async function createAnalysis(req, res) {
  const conversation = await Conversation.findById(req.params.conversationId);
  if (!conversation) return res.status(404).json({ message: "Conversation not found" });

  const result = await analyzeChat(conversation);
  const analysis = await Analysis.findOneAndUpdate(
    { conversation: conversation._id },
    result,
    { upsert: true, returnDocument: "after", runValidators: true }
  );
  res.json(analysis);
}

export async function getAnalysis(req, res) {
  const analysis = await Analysis.findOne({ conversation: req.params.conversationId });
  if (!analysis) return res.status(404).json({ message: "Not analyzed yet" });
  res.json(analysis);
}
export async function getAllAnalyses(req, res) {
  res.json(await Analysis.find());
}