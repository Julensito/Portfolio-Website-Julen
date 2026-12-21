const API = "https://api.github.com";
const filePath = "data/reviews.json";

function headers() {
  return {
    "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`,
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json"
  };
}
async function readReviews() {
  const url = `${API}/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/contents/${filePath}`;
  const r = await fetch(url, { headers: headers() });
  if (r.status === 404) return { reviews: [], sha: null };
  if (!r.ok) throw new Error(`GitHub read failed: ${r.status}`);
  const file = await r.json();
  const raw = Buffer.from(file.content, "base64").toString("utf8");
  return { reviews: JSON.parse(raw), sha: file.sha };
}
async function saveReviews(reviews, sha, message) {
  const url = `${API}/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/contents/${filePath}`;
  const body = {
    message,
    content: Buffer.from(JSON.stringify(reviews, null, 2) + "\n").toString("base64"),
    ...(sha ? { sha } : {})
  };
  const r = await fetch(url, { method: "PUT", headers: headers(), body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`GitHub write failed: ${r.status}`);
}
module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  try {
    if (!process.env.GITHUB_TOKEN || !process.env.GITHUB_OWNER || !process.env.GITHUB_REPO) {
      return res.status(500).json({ error: "Faltan variables de configuración en Vercel." });
    }
    if (req.method === "GET") {
      const { reviews } = await readReviews();
      return res.status(200).json(reviews.filter(x => x.status === "approved"));
    }
    if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido." });
    const invite = String(req.body?.invite || "");
    if (!process.env.REVIEW_INVITE_TOKEN || invite !== process.env.REVIEW_INVITE_TOKEN) {
      return res.status(403).json({ error: "Este enlace de invitación no es válido." });
    }
    const name = String(req.body?.name || "").trim().slice(0, 80);
    const course = String(req.body?.course || "").trim().slice(0, 120);
    const comment = String(req.body?.comment || "").trim();
    const rating = Number(req.body?.rating);
    const words = comment ? comment.split(/\s+/).length : 0;
    if (!name || !course || !comment || !Number.isInteger(rating) || rating < 1 || rating > 5 || words > 400) {
      return res.status(400).json({ error: "Revisa los campos. El comentario admite hasta 400 palabras." });
    }
    const { reviews, sha } = await readReviews();
    reviews.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name, course, rating, comment,
      date: new Date().toISOString(),
      status: "pending"
    });
    await saveReviews(reviews, sha, "Añadir reseña pendiente");
    return res.status(201).json({ message: "¡Gracias! Tu reseña se ha enviado y está pendiente de aprobación." });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "No se ha podido guardar la reseña. Inténtalo más tarde." });
  }
};
