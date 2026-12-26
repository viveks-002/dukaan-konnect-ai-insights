import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getConversation, getAnalysis, analyzeConversation } from "../services/api.js";
import AnalysisResult from "../components/AnalysisResult.jsx";

export default function ConversationDetails() {
  const { id } = useParams();
  const [conversation, setConversation] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getConversation(id).then(setConversation).catch((e) => setError(e.message));
    getAnalysis(id).then(setAnalysis).catch(() => setAnalysis(null));
  }, [id]);

  async function handleAnalyze() {
    setLoading(true);
    setError("");
    try {
      setAnalysis(await analyzeConversation(id));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (!conversation) return <p>{error || "Loading..."}</p>;

  return (
    <>
      <div className="card">
        <h3>{conversation.customerName} → {conversation.providerName}</h3>
        {conversation.messages.map((m) => (
          <p key={m._id}><b>{m.sender}:</b> {m.text}</p>
        ))}
      </div>
      <button onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze with AI"}
      </button>
      {error && <p>{error}</p>}
      {analysis && <AnalysisResult analysis={analysis} />}
    </>
  );
}