document.addEventListener("DOMContentLoaded", () => {
  initApp();
  /**
 * MindCare AI – Frontend Script
 * Handles: chat sending, emotion display, mood history, theme toggle, UI state
 */
 
"use strict";
 
// ─────────────────────────────────────────────
//  DOM References
// ─────────────────────────────────────────────
const chatWindow      = document.getElementById("chatWindow");
const messagesEl      = document.getElementById("messages");
const userInput       = document.getElementById("userInput");
const sendBtn         = document.getElementById("sendBtn");
const typingIndicator = document.getElementById("typingIndicator");
const welcomeState    = document.getElementById("welcomeState");
const clearChatBtn    = document.getElementById("clearChat");
const menuBtn         = document.getElementById("menuBtn");
const sidebar         = document.getElementById("sidebar");
const sidebarClose    = document.getElementById("sidebarClose");
const themeToggle     = document.getElementById("themeToggle");
const themeIcon       = document.getElementById("themeIcon");
const themeText       = document.getElementById("themeText");
const moodList        = document.getElementById("moodList");
const refreshHistory  = document.getElementById("refreshHistory");
const promptChips     = document.querySelectorAll(".prompt-chip");
 
// ─────────────────────────────────────────────
//  State
// ─────────────────────────────────────────────
let currentTheme  = "dark";
let isBotTyping   = false;
let hasMessages   = false;
 
// Sidebar overlay element (created once)
const sidebarOverlay = document.createElement("div");
sidebarOverlay.className = "sidebar-overlay";
document.body.appendChild(sidebarOverlay);
 
// Emotion emoji map
const EMOTION_EMOJI = {
  Happy:   "😊",
  Sad:     "💙",
  Angry:   "😤",
  Anxious: "😟",
  Neutral: "😐",
};
 
// ─────────────────────────────────────────────
//  Theme Management
// ─────────────────────────────────────────────
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("mindcare-theme", theme);
 
  if (theme === "dark") {
    themeIcon.textContent = "🌙";
    themeText.textContent = "Dark Mode";
  } else {
    themeIcon.textContent = "☀️";
    themeText.textContent = "Light Mode";
  }
}
 
// Load saved theme or default to dark
applyTheme(localStorage.getItem("mindcare-theme") || "dark");
 
themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});
 
// ─────────────────────────────────────────────
//  Sidebar Controls
// ─────────────────────────────────────────────
function openSidebar() {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("visible");
  loadMoodHistory();
}
 
function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("visible");
}
 
menuBtn.addEventListener("click", openSidebar);
sidebarClose.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);
refreshHistory.addEventListener("click", loadMoodHistory);
 
// ─────────────────────────────────────────────
//  Prompt Chips
// ─────────────────────────────────────────────
promptChips.forEach(chip => {
  chip.addEventListener("click", () => {
    const prompt = chip.dataset.prompt;
    userInput.value = prompt;
    autoResizeTextarea();
    sendMessage();
  });
});
 
// ─────────────────────────────────────────────
//  Auto-resize Textarea
// ─────────────────────────────────────────────
function autoResizeTextarea() {
  userInput.style.height = "auto";
  userInput.style.height = Math.min(userInput.scrollHeight, 120) + "px";
}
 
userInput.addEventListener("input", autoResizeTextarea);
 
// ─────────────────────────────────────────────
//  Keyboard Shortcuts
// ─────────────────────────────────────────────
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});
 
sendBtn.addEventListener("click", sendMessage);
 
// ─────────────────────────────────────────────
//  Timestamp Formatter
// ─────────────────────────────────────────────
function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
 
// ─────────────────────────────────────────────
//  Hide Welcome State
// ─────────────────────────────────────────────
function hideWelcome() {
  if (!hasMessages) {
    hasMessages = true;
    welcomeState.style.animation = "fadeSlideIn 0.3s ease reverse forwards";
    setTimeout(() => welcomeState.remove(), 300);
  }
}
 
// ─────────────────────────────────────────────
//  Append Message Bubble
// ─────────────────────────────────────────────
function appendMessage({ role, text, emotion = null }) {
  hideWelcome();
 
  const row = document.createElement("div");
  row.className = `message-row ${role}`;
 
  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = role === "user" ? "You" : "✦";
 
  const content = document.createElement("div");
  content.className = "message-content";
 
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
 
  const time = document.createElement("div");
  time.className = "message-time";
  time.textContent = formatTime();
 
  content.appendChild(bubble);
 
  // Show emotion tag only for bot messages with an emotion
  if (role === "bot" && emotion) {
    const tag = document.createElement("div");
    tag.className = `emotion-tag emotion-${emotion}`;
    tag.textContent = `${EMOTION_EMOJI[emotion] || "💭"} ${emotion}`;
    content.insertBefore(tag, bubble);
  }
 
  content.appendChild(time);
  row.appendChild(avatar);
  row.appendChild(content);
  messagesEl.appendChild(row);
 
  scrollToBottom();
  return row;
}
 
// ─────────────────────────────────────────────
//  Scroll to Latest Message
// ─────────────────────────────────────────────
function scrollToBottom() {
  chatWindow.scrollTo({ top: chatWindow.scrollHeight, behavior: "smooth" });
}
 
// ─────────────────────────────────────────────
//  Show / Hide Typing Indicator
// ─────────────────────────────────────────────
function showTyping() {
  isBotTyping = true;
  typingIndicator.classList.remove("hidden");
  scrollToBottom();
}
 
function hideTyping() {
  isBotTyping = false;
  typingIndicator.classList.add("hidden");
}
 
// ─────────────────────────────────────────────
//  Error Message Bubble
// ─────────────────────────────────────────────
function appendError(msg) {
  const row = appendMessage({ role: "bot", text: `⚠️ ${msg}` });
  row.querySelector(".bubble").style.borderColor = "rgba(248,113,113,0.4)";
}
 
// ─────────────────────────────────────────────
//  Send Message — Core Flow
// ─────────────────────────────────────────────
async function sendMessage() {
  const text = userInput.value.trim();
 
  // Guard: empty input or bot still typing
  if (!text || isBotTyping) return;
 
  // Disable input while waiting
  userInput.value = "";
  userInput.style.height = "auto";
  sendBtn.disabled = true;
 
  // Show user message immediately
  appendMessage({ role: "user", text });
 
  // Simulate a brief pause then show typing indicator
  await sleep(200);
  showTyping();
 
  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
 
    if (!response.ok) {
      const err = await response.json().catch(() => ({ error: "Server error" }));
      throw new Error(err.error || `HTTP ${response.status}`);
    }
 
    const data = await response.json();
 
    // Simulate natural thinking delay (700–1400ms) for realism
    const thinkingDelay = 700 + Math.random() * 700;
    await sleep(thinkingDelay);
 
    hideTyping();
    appendMessage({ role: "bot", text: data.reply, emotion: data.emotion });
 
  } catch (error) {
    await sleep(400);
    hideTyping();
    appendError(error.message || "Something went wrong. Please try again.");
  } finally {
    sendBtn.disabled = false;
    userInput.focus();
  }
}
 
// ─────────────────────────────────────────────
//  Clear Chat
// ─────────────────────────────────────────────
clearChatBtn.addEventListener("click", () => {
  if (!hasMessages) return;
 
  // Fade out messages then clear
  messagesEl.style.transition = "opacity 0.25s";
  messagesEl.style.opacity = "0";
 
  setTimeout(() => {
    messagesEl.innerHTML = "";
    messagesEl.style.opacity = "1";
 
    // Re-inject welcome state
    const ws = document.createElement("div");
    ws.className = "welcome-state";
    ws.id = "welcomeState";
    ws.innerHTML = `
      <div class="welcome-orb"></div>
      <h1 class="welcome-title">Hello, I'm MindCare.</h1>
      <p class="welcome-sub">A safe, judgment-free space to express how you feel.<br/>Share what's on your mind — I'm here to listen.</p>
      <div class="welcome-prompts">
        <button class="prompt-chip" data-prompt="I've been feeling really anxious lately.">😟 Feeling anxious</button>
        <button class="prompt-chip" data-prompt="I'm so happy today, things are going great!">😊 Sharing joy</button>
        <button class="prompt-chip" data-prompt="I'm frustrated and angry about everything.">😤 Need to vent</button>
        <button class="prompt-chip" data-prompt="I feel a bit sad and don't know why.">💙 Feeling sad</button>
      </div>
    `;
    chatWindow.insertBefore(ws, messagesEl);
    hasMessages = false;
 
    // Re-bind prompt chips
    ws.querySelectorAll(".prompt-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        userInput.value = chip.dataset.prompt;
        autoResizeTextarea();
        sendMessage();
      });
    });
  }, 250);
});
 
// ─────────────────────────────────────────────
//  Mood History Loader
// ─────────────────────────────────────────────
async function loadMoodHistory() {
  moodList.innerHTML = "<li class='mood-placeholder'>Loading…</li>";
 
  try {
    const response = await fetch("/mood");
    if (!response.ok) throw new Error("Failed to load history.");
 
    const history = await response.json();
 
    if (!history.length) {
      moodList.innerHTML = "<li class='mood-placeholder'>No history yet. Start chatting!</li>";
      return;
    }
 
    moodList.innerHTML = "";
    history.forEach((entry, idx) => {
      const li = document.createElement("li");
      li.className = "mood-item";
      li.style.animationDelay = `${idx * 0.04}s`;
 
      // Truncate long messages
      const shortMsg = entry.message.length > 60
        ? entry.message.slice(0, 60) + "…"
        : entry.message;
 
      // Format timestamp nicely
      const ts = new Date(entry.timestamp.replace(" ", "T"));
      const timeStr = isNaN(ts)
        ? entry.timestamp
        : ts.toLocaleDateString([], { month: "short", day: "numeric" }) +
          " · " + ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
 
      li.innerHTML = `
        <div class="mood-item-top">
          <span class="mood-badge badge-${entry.emotion}">
            ${EMOTION_EMOJI[entry.emotion] || "💭"} ${entry.emotion}
          </span>
          <span class="mood-time">${timeStr}</span>
        </div>
        <div class="mood-text">${escapeHTML(shortMsg)}</div>
      `;
      moodList.appendChild(li);
    });
 
  } catch (err) {
    moodList.innerHTML = `<li class="mood-placeholder">Error: ${err.message}</li>`;
  }
}
 
// ─────────────────────────────────────────────
//  Utilities
// ─────────────────────────────────────────────
 
/** Promise-based sleep helper. */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
 
/** Escape HTML to prevent XSS in history entries. */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
 
// ─────────────────────────────────────────────
//  Init
// ─────────────────────────────────────────────
userInput.focus();
function initApp() {
  const input = document.querySelector(".chat-input");
  const sendBtn = document.querySelector(".send-btn");

  if (!input || !sendBtn) {
    console.error("Elements not found!");
    return;
  }

  // Enable button when typing
  input.addEventListener("input", () => {
    sendBtn.disabled = input.value.trim() === "";
  });

  // Send message on click
  sendBtn.addEventListener("click", sendMessage);

  // Enter key support
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
}
async function sendMessage() {
  const input = document.querySelector(".chat-input");
  const message = input.value.trim();

  if (!message) return;

  appendMessage({ role: "user", text: message });
  input.value = "";

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await res.json();

    appendMessage({
      role: "bot",
      text: data.reply,
      emotion: data.emotion
    });

  } catch (err) {
    console.error(err);
    appendMessage({
      role: "bot",
      text: "⚠️ Error connecting to server"
    });
  }
}
  
});