import Conversation from "../models/Conversation.js";
import Analysis from "../models/Analysis.js";
import { replyToCustomer } from "../services/aiService.js";

export async function sendMessage(req, res) {
  const { conversationId, customerName, service, message } = req.body ?? {};
  const text = String(message ?? "").trim();
  if (!text || text.length > 500) {
    return res.status(400).json({ message: "Message must be 1-500 characters" });
  }

  const conversation = conversationId
    ? await Conversation.findById(conversationId)
    : new Conversation({ customerName, service, providerName: "DK Assistant" });
  if (!conversation) return res.status(404).json({ message: "Chat not found" });

  conversation.messages.push({ sender: "customer", text });
  await conversation.validate();
  const reply = await replyToCustomer(conversation);
  conversation.messages.push({ sender: "assistant", text: reply });
  await conversation.save();
  await Analysis.deleteOne({ conversation: conversation._id }); // purana analysis outdated

  res.json(conversation);
}