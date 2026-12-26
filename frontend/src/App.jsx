import { Routes, Route, Outlet, Navigate } from "react-router";
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Conversations from "./pages/Conversations.jsx";
import ConversationDetails from "./pages/ConversationDetails.jsx";
import Chat from "./pages/Chat.jsx";
import Login from "./pages/Login.jsx";

function AdminLayout() {
  if (!localStorage.getItem("token")) return <Navigate to="/login" replace />;
  return (
    <div className="layout">
      <Sidebar />
      <main>
        <Navbar />
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/chat" element={<Chat />} />
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/conversations" element={<Conversations />} />
        <Route path="/conversations/:id" element={<ConversationDetails />} />
        <Route path="/assistant" element={<Chat />} />
      </Route>
    </Routes>
  );
}