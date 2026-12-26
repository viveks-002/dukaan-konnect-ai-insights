export default function AnalysisResult({ analysis }) {
  return (
    <div className="card">
      <h3>AI Analysis</h3>
      <p><b>Summary:</b> {analysis.summary}</p>
      <p><b>Intent:</b> {analysis.intent}</p>
      <p><b>Sentiment:</b> {analysis.sentiment}</p>
      <p><b>Urgency:</b> <span className={analysis.urgency}>{analysis.urgency}</span></p>
      <p><b>Next action:</b> {analysis.suggestedAction}</p>
    </div>
  );
}