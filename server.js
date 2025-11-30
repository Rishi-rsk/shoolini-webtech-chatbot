const express = require("express");
const fs = require("fs");
const path = require("path");
const natural = require("natural");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Load knowledge base
const dataPath = path.join(__dirname, "data", "shoolini_pages.json");
const documents = JSON.parse(fs.readFileSync(dataPath, "utf8"));

// Build TF-IDF index (RAG Retrieval)
const TfIdf = natural.TfIdf;
const tfidf = new TfIdf();

documents.forEach((doc) => {
  tfidf.addDocument(doc.content);
});

// Helper: clean text a bit
function clean(text) {
  return text.replace(/\s+/g, " ").trim();
}

// Retrieve top-k relevant docs
function retrieve(question, k = 3) {
  const scores = [];

  tfidf.tfidfs(question, (i, value) => {
    scores.push({
      score: value,
      doc: documents[i],
    });
  });

  return scores
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .filter((x) => x.score > 0);
}

// Simple local “generation” step (no external LLM)
function generateAnswer(question, hits) {
  if (!hits.length) {
    return (
      "I couldn't find this information in my Shoolini website knowledge.\n" +
      "Try asking about: admissions, B.Tech CSE, hostel, placements, about Shoolini, etc."
    );
  }

  const best = hits[0].doc;
  const text = clean(best.content);

  // Take first 2–3 sentences as summary
  const sentences = text.split(". ").filter((s) => s.trim().length > 0);
  const summary = sentences.slice(0, 3).join(". ") + ".";

  return (
    `**Section:** ${best.section}\n` +
    `**Source:** ${best.url}\n\n` +
    `${summary}\n\n` +
    `If you want, you can ask more specific questions about this section.`
  );
}

// API endpoint
app.post("/api/ask", (req, res) => {
  const question = (req.body.question || "").trim();
  if (!question) {
    return res.json({ answer: "Please enter a valid question about Shoolini University." });
  }

  const hits = retrieve(question);
  const answer = generateAnswer(question, hits);

  res.json({ answer });
});

// Start server
app.listen(PORT, () => {
  console.log(`Shoolini WebTech Chatbot running at http://localhost:${PORT}`);
});
