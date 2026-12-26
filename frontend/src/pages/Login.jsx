import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../services/api.js";

export default function Login() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { token } = await login(password);
      localStorage.setItem("token", token);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="chat login" onSubmit={handleSubmit}>
      <div className="chat-head"><h2>DukaanKonnect Admin</h2></div>
      <div className="chat-setup">
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="error">{error}</p>}
        <p><button>Log in</button></p>
      </div>
    </form>
  );
}