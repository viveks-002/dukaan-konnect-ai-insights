import { Link } from "react-router";

export default function ConversationCard({ conversation }) {
  const { _id, customerName, providerName, service, messages } = conversation;
  return (
    <Link to={`/conversations/${_id}`} className="card">
      <h3>{customerName} → {providerName}</h3>
      <p>{service}</p>
      <p>{messages[0]?.text}</p>
    </Link>
  );
}