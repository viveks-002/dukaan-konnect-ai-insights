import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    sender: { type: String, enum: ["customer", "provider", "assistant"], required: true },
  text: { type: String, required: true, trim: true },
  sentAt: { type: Date, default: Date.now },
});

const conversationSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    providerName: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    messages: {
      type: [messageSchema],
      validate: [(m) => m.length > 0, "At least one message is required"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Conversation", conversationSchema);