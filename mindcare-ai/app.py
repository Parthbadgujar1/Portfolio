"""
MindCare AI – Emotion-Aware Mental Health Assistant
Flask Backend: routing, emotion detection, response engine, mood tracking
"""
 
import sqlite3
import random
import re
from datetime import datetime
from flask import Flask, request, jsonify, render_template
 
# Try importing TextBlob; fall back to VADER if unavailable
try:
    from textblob import TextBlob
    NLP_ENGINE = "textblob"
except ImportError:
    try:
        from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
        vader_analyzer = SentimentIntensityAnalyzer()
        NLP_ENGINE = "vader"
    except ImportError:
        NLP_ENGINE = "basic"
 
app = Flask(__name__)
DB_PATH = "mindcare.db"
 
# ─────────────────────────────────────────────
#  Database Setup
# ─────────────────────────────────────────────
 
def init_db():
    """Create the mood_history table if it doesn't exist."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS mood_history (
            id        INTEGER PRIMARY KEY AUTOINCREMENT,
            message   TEXT    NOT NULL,
            emotion   TEXT    NOT NULL,
            timestamp TEXT    NOT NULL
        )
    """)
    conn.commit()
    conn.close()
 
 
def save_mood(message: str, emotion: str):
    """Persist a chat message and its detected emotion to the database."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    cursor.execute(
        "INSERT INTO mood_history (message, emotion, timestamp) VALUES (?, ?, ?)",
        (message, emotion, timestamp)
    )
    conn.commit()
    conn.close()
 
 
def get_mood_history():
    """Retrieve all past mood records, newest first."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM mood_history ORDER BY id DESC")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]
 
 
# ─────────────────────────────────────────────
#  Emotion Detection
# ─────────────────────────────────────────────
 
# Keywords that hint at specific emotions regardless of polarity score
EMOTION_KEYWORDS = {
    "angry": [
        "angry", "furious", "rage", "hate", "mad", "irritated",
        "frustrated", "annoyed", "outraged", "livid", "infuriated"
    ],
    "anxious": [
        "anxious", "worried", "nervous", "scared", "fear", "panic",
        "stress", "stressed", "overwhelmed", "afraid", "dread",
        "terror", "uneasy", "restless"
    ],
    "sad": [
        "sad", "depressed", "unhappy", "miserable", "heartbroken",
        "lonely", "hopeless", "crying", "grief", "sorrow", "melancholy",
        "devastated", "hurt", "lost", "empty"
    ],
    "happy": [
        "happy", "joyful", "excited", "great", "wonderful", "amazing",
        "fantastic", "grateful", "blessed", "cheerful", "elated",
        "thrilled", "delighted", "love", "awesome"
    ],
}
 
 
def detect_emotion(text: str) -> str:
    """
    Classify the emotion in *text* as one of:
    Happy | Sad | Angry | Anxious | Neutral
 
    Strategy:
    1. Keyword scan (highest priority – catches explicit emotion words).
    2. Sentiment polarity via TextBlob / VADER / basic heuristic.
    """
    lower_text = text.lower()
 
    # 1. Keyword-based detection
    keyword_hits = {emotion: 0 for emotion in EMOTION_KEYWORDS}
    for emotion, keywords in EMOTION_KEYWORDS.items():
        for kw in keywords:
            if re.search(r"\b" + kw + r"\b", lower_text):
                keyword_hits[emotion] += 1
 
    # Return the emotion with the most keyword matches (if any)
    best_match = max(keyword_hits, key=keyword_hits.get)
    if keyword_hits[best_match] > 0:
        return best_match.capitalize()
 
    # 2. Polarity-based detection
    if NLP_ENGINE == "textblob":
        analysis = TextBlob(text)
        polarity = analysis.sentiment.polarity   # –1.0 … +1.0
        subjectivity = analysis.sentiment.subjectivity
 
        if polarity > 0.3:
            return "Happy"
        elif polarity < -0.5:
            return "Sad"
        elif polarity < -0.2 and subjectivity > 0.5:
            return "Angry"
        elif polarity < -0.1:
            return "Anxious"
        else:
            return "Neutral"
 
    elif NLP_ENGINE == "vader":
        scores = vader_analyzer.polarity_scores(text)
        compound = scores["compound"]
 
        if compound >= 0.35:
            return "Happy"
        elif compound <= -0.55:
            return "Sad"
        elif compound <= -0.30:
            return "Angry"
        elif compound <= -0.10:
            return "Anxious"
        else:
            return "Neutral"
 
    else:
        # Absolute fallback: very basic word count heuristic
        positive_words = {"good", "great", "fine", "okay", "well", "nice"}
        negative_words = {"bad", "terrible", "horrible", "awful", "worst"}
        words = set(lower_text.split())
        if words & positive_words:
            return "Happy"
        elif words & negative_words:
            return "Sad"
        return "Neutral"
 
 
# ─────────────────────────────────────────────
#  Response Engine
# ─────────────────────────────────────────────
 
RESPONSES = {
    "Happy": [
        "That's wonderful to hear! 😊 Your positive energy is truly uplifting. What's been making you feel so great?",
        "I love that! Happiness is contagious — keep holding onto that feeling. What's been going well for you lately?",
        "You sound like you're in a great headspace right now! That's something to celebrate. Tell me more about what's bringing you joy.",
        "Awesome! It's really heartwarming to hear you're doing well. Moments like these are worth savoring.",
    ],
    "Sad": [
        "I'm really sorry you're feeling this way. 💙 It's okay to feel sad sometimes — you don't have to go through it alone. I'm here.",
        "That sounds really hard, and I want you to know your feelings are completely valid. Would you like to talk about what's been weighing on you?",
        "It takes courage to acknowledge when we're hurting. I'm here to listen without judgment — please share as much or as little as you'd like.",
        "Sadness can feel so heavy. Please be gentle with yourself today. Remember, even the darkest moments eventually pass. 🌱",
    ],
    "Angry": [
        "I can hear that you're really frustrated, and that's completely understandable. 🔥 Sometimes things genuinely are unfair — do you want to talk it through?",
        "It's okay to feel angry. Those emotions are valid. Taking a moment to breathe can help — and I'm here whenever you want to vent.",
        "Anger is often a signal that something important to us has been violated. What happened? I'm listening.",
        "I hear you. That sounds genuinely infuriating. Let it out here — no judgment, just a safe space to process.",
    ],
    "Anxious": [
        "I can sense some worry in your words. 🌿 Take a slow, deep breath — you're safe here. What's on your mind?",
        "Anxiety can feel so overwhelming, but you're not alone in this. Let's take it one small step at a time. What's worrying you most right now?",
        "It's completely okay to feel anxious. Sometimes just naming the fear makes it smaller. What's been making you feel uneasy?",
        "I'm here with you. When anxiety spikes, try grounding yourself: name 5 things you can see around you right now. Then let's talk. 💚",
    ],
    "Neutral": [
        "Thanks for sharing that with me. How are you feeling overall today? I'm here to chat about whatever's on your mind.",
        "I appreciate you opening up. Is there something specific you'd like to explore or talk through?",
        "Got it. Sometimes it helps just to put thoughts into words. Feel free to share anything — big or small.",
        "I'm here and listening. What's been on your mind lately? No topic is too small.",
    ],
}
 
 
def generate_response(emotion: str) -> str:
    """Pick a random empathetic response for the detected emotion."""
    responses_for_emotion = RESPONSES.get(emotion, RESPONSES["Neutral"])
    return random.choice(responses_for_emotion)
 
 
# ─────────────────────────────────────────────
#  Routes
# ─────────────────────────────────────────────
 
@app.route("/")
def index():
    """Serve the main chat interface."""
    return render_template("index.html")
 
 
@app.route("/chat", methods=["POST"])
def chat():
    """
    POST /chat
    Body:  { "message": "<user text>" }
    Returns: { "emotion": "...", "reply": "..." }
    """
    data = request.get_json(silent=True)
 
    if not data or not data.get("message", "").strip():
        return jsonify({"error": "Message cannot be empty."}), 400
 
    user_message = data["message"].strip()
 
    # Core pipeline
    emotion = detect_emotion(user_message)
    reply   = generate_response(emotion)
 
    # Persist to database
    save_mood(user_message, emotion)
 
    return jsonify({"emotion": emotion, "reply": reply})
 
 
@app.route("/mood", methods=["GET"])
def mood():
    """
    GET /mood
    Returns the full mood history as JSON, newest first.
    """
    history = get_mood_history()
    return jsonify(history)
 
 
# ─────────────────────────────────────────────
#  Entry Point
# ─────────────────────────────────────────────
 
if __name__ == "__main__":
    init_db()
    print("✅  MindCare AI is running → http://127.0.0.1:5000")
    app.run(debug=True)