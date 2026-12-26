async function request(url, options) {
  const token = localStorage.getItem("token");
  const res = await fetch(`/api${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && url !== "/auth/login") {
    localStorage.removeItem("token");
    window.location.assign("/login");
  }
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

const post = (url, body) => request(url, { method: "POST", body: JSON.stringify(body) });

export const login = (password) => post("/auth/login", { password });
export const sendMessage = (body) => post("/chat", body);
export const getConversations = () => request("/conversations");
export const getConversation = (id) => request(`/conversations/${id}`);
export const getAllAnalyses = () => request("/analysis");
export const getAnalysis = (id) => request(`/analysis/${id}`);
export const analyzeConversation = (id) => request(`/analysis/${id}`, { method: "POST" });