import Conversation from "../models/Conversation.js";
import Analysis from "../models/Analysis.js";

export async function getConversations(req, res) {
  const conversations = await Conversation.find().sort({ createdAt: -1 });
  res.json(conversations);
}

export async function getConversation(req, res) {
  const conversation = await Conversation.findById(req.params.id);
  if (!conversation) return res.status(404).json({ message: "Conversation not found" });
  res.json(conversation);
}

export async function createConversation(req, res) {
  const { customerName, providerName, service, messages } = req.body ?? {};
  const conversation = await Conversation.create({ customerName, providerName, service, messages });
  res.status(201).json(conversation);
}

export async function deleteConversation(req, res) {
  const conversation = await Conversation.findByIdAndDelete(req.params.id);
  if (!conversation) return res.status(404).json({ message: "Conversation not found" });
  await Analysis.deleteOne({ conversation: conversation._id });
  res.json({ message: "Deleted" });
}