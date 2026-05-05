const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

// This route no longer uses OpenAI. It uses a basic algorithm to simulate AI.
app.post('/api/analyze', (req, res) => {
  const text = req.body.text || "";
  const textLower = text.toLowerCase();

  // 1. Define our mock AI logic
  let sentiment = "neutral";
  let confidence = 0.82;
  let scores = { positive: 0.10, negative: 0.08, neutral: 0.82 };
  let analysis = "The tweet does not contain strong emotional language.";
  let keywords = [];
  let emoji = "😐";

  // Check for Positive words
  const posWords = ["won", "best", "proud", "great", "happy", "love", "amazing", "good", "excited"];
  const hasPos = posWords.filter(w => textLower.includes(w));

  // Check for Negative words
  const negWords = ["crash", "terrible", "wasted", "bad", "sad", "hate", "worst", "missing", "failed", "error"];
  const hasNeg = negWords.filter(w => textLower.includes(w));

  // 2. Decide the sentiment based on keywords
  if (hasPos.length > hasNeg.length) {
    sentiment = "positive";
    confidence = 0.94;
    scores = { positive: 0.94, negative: 0.02, neutral: 0.04 };
    analysis = "The tweet expresses positive emotion or achievement.";
    keywords = hasPos;
    emoji = "🎉";
  } else if (hasNeg.length > hasPos.length) {
    sentiment = "negative";
    confidence = 0.89;
    scores = { positive: 0.03, negative: 0.89, neutral: 0.08 };
    analysis = "The tweet expresses frustration, sadness, or a negative experience.";
    keywords = hasNeg;
    emoji = "📉";
  } else {
    // If neutral, grab some random words as keywords
    const words = text.split(" ").filter(w => w.length > 4);
    keywords = words.slice(0, 2); 
  }

  // 3. Send the formatted JSON back to the frontend
  // We use setTimeout to add a fake 1-second delay so it "feels" like real AI processing
  setTimeout(() => {
    res.json({
      sentiment: sentiment,
      confidence: confidence,
      scores: scores,
      analysis: analysis,
      keywords: keywords,
      emoji: emoji
    });
  }, 1000); 
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Mock AI Server running on http://localhost:" + PORT);
});