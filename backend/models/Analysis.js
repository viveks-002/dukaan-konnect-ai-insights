import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      unique: true,
    },
    summary: { type: String, required: true },
    intent: { type: String, required: true },
    sentiment: { type: String, enum: ["positive", "neutral", "negative"], required: true },
    urgency: { type: String, enum: ["low", "medium", "high"], required: true },
    suggestedAction: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Analysis", analysisSchema);