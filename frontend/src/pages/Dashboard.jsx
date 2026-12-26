import { useEffect, useState } from "react";
import { getConversations, getAllAnalyses } from "../services/api.js";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getConversations(), getAllAnalyses()])
      .then(([c, a]) =>
        setStats({
          Conversations: c.length,
          Analyzed: a.length,
          "High urgency": a.filter((x) => x.urgency === "high").length,
        })
      )
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p>{error}</p>;
  if (!stats) return <p>Loading...</p>;

  return (
    <div className="stats">
      {Object.entries(stats).map(([label, value]) => (
        <div className="card" key={label}>
          <p>{label}</p>
          <h1>{value}</h1>
        </div>
      ))}
    </div>
  );
}