export default function adminAuth(req, res, next) {
  const password = process.env.ADMIN_PASSWORD;
  const isPublic =
    ["/chat", "/api/chat", "/api/health", "/favicon.svg"].includes(req.path) ||
    req.path.startsWith("/assets/");
  if (!password || isPublic) return next();

  const encoded = (req.headers.authorization || "").split(" ")[1] || "";
  const given = Buffer.from(encoded, "base64").toString();
  if (given === `admin:${password}`) return next();

  res.set("WWW-Authenticate", 'Basic realm="Admin"').status(401).send("Login required");
}