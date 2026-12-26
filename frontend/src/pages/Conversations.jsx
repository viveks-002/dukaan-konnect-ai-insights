import { useEffect, useState } from "react";
import { getConversations } from "../services/api.js";
import ConversationCard from "../components/ConversationCard.jsx";

export default function Conversations() {
  const [list, setList] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getConversations().then(setList).catch((e) => setError(e.message));
  }, []);

  if (error) return <p>{error}</p>;
  return list.map((c) => <ConversationCard key={c._id} conversation={c} />);
}