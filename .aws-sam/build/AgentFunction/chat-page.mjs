export const CHAT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nube — Music Store</title>
<style>
/* ── Design tokens ────────────────────────────────────────── */
:root {
  --bg:     #0b1520;
  --panel:  #122032;
  --card:   #16283e;
  --border: #1e3a57;
  --accent: #ff9900;
  --accent2:#ffb84d;
  --text:   #eaf1f8;
  --dim:    #7a9dbf;
  --radius: 14px;
  --shadow: 0 8px 32px rgba(0,0,0,.55);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: var(--bg); color: var(--text);
       font-family: -apple-system,"Segoe UI",Roboto,sans-serif; min-height: 100vh; }

/* ── Store header ─────────────────────────────────────────── */
.site-header {
  position: sticky; top: 0; z-index: 100;
  background: rgba(11,21,32,.88); backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 32px; height: 64px;
}
.logo { font-size: 22px; font-weight: 800; letter-spacing: -.5px;
        color: var(--accent); text-decoration: none; }
.logo span { color: var(--text); }
nav { display: flex; gap: 28px; }
nav a { color: var(--dim); text-decoration: none; font-size: 14px;
        font-weight: 500; transition: color .15s; }
nav a:hover { color: var(--text); }
.nav-cta { background: var(--accent); color: #111 !important;
           padding: 8px 18px; border-radius: 8px; font-weight: 700 !important; }

/* ── Hero ─────────────────────────────────────────────────── */
.hero {
  display: flex; flex-direction: column; align-items: center;
  text-align: center; padding: 96px 24px 80px;
  background: radial-gradient(ellipse 80% 60% at 50% 0%, #1a3a5c55 0%, transparent 70%);
}
.hero-badge { background: #1a3a5c; border: 1px solid var(--border);
              color: var(--accent); font-size: 12px; font-weight: 700;
              letter-spacing: .8px; text-transform: uppercase;
              padding: 5px 14px; border-radius: 99px; margin-bottom: 24px; }
.hero h1 { font-size: clamp(36px,6vw,72px); font-weight: 900; line-height: 1.06;
           letter-spacing: -2px; max-width: 800px; }
.hero h1 em { font-style: normal; color: var(--accent); }
.hero p { color: var(--dim); font-size: 18px; max-width: 520px;
          margin: 20px auto 40px; line-height: 1.6; }
.hero-btns { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; }
.btn-primary { background: var(--accent); color: #111; padding: 14px 32px;
               border-radius: 10px; font-size: 16px; font-weight: 700;
               text-decoration: none; transition: background .15s; }
.btn-primary:hover { background: var(--accent2); }
.btn-secondary { background: transparent; color: var(--text); padding: 14px 32px;
                 border-radius: 10px; font-size: 16px; font-weight: 600;
                 text-decoration: none; border: 1px solid var(--border);
                 transition: border-color .15s; }
.btn-secondary:hover { border-color: var(--accent); }

/* ── Section ──────────────────────────────────────────────── */
section { padding: 72px 32px; max-width: 1200px; margin: 0 auto; }
.section-label { font-size: 12px; font-weight: 700; letter-spacing: 1px;
                 text-transform: uppercase; color: var(--accent); margin-bottom: 12px; }
.section-title { font-size: 32px; font-weight: 800; letter-spacing: -.5px;
                 margin-bottom: 8px; }
.section-sub { color: var(--dim); font-size: 16px; margin-bottom: 48px; }

/* ── Product grid ─────────────────────────────────────────── */
.products { display: grid;
            grid-template-columns: repeat(auto-fill, minmax(220px,1fr)); gap: 20px; }
.product-card {
  background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 24px 20px 20px; display: flex; flex-direction: column; gap: 12px;
  transition: border-color .2s, transform .2s;
}
.product-card:hover { border-color: var(--accent); transform: translateY(-3px); }
.product-icon { font-size: 48px; line-height: 1; }
.product-name { font-size: 16px; font-weight: 700; }
.product-desc { color: var(--dim); font-size: 13px; line-height: 1.5; flex: 1; }
.product-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 4px; }
.product-price { font-size: 20px; font-weight: 800; color: var(--accent); }
.product-stock { font-size: 12px; color: #4caf50; font-weight: 600; }
.product-stock.out { color: #f44336; }
.add-btn { background: var(--accent); color: #111; border: none; border-radius: 8px;
           padding: 8px 14px; font-size: 13px; font-weight: 700; cursor: pointer;
           transition: background .15s; }
.add-btn:hover { background: var(--accent2); }

/* ── Features strip ───────────────────────────────────────── */
.features { display: grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap: 24px; }
.feature-card { background: var(--card); border: 1px solid var(--border);
                border-radius: var(--radius); padding: 28px 24px; }
.feature-icon { font-size: 32px; margin-bottom: 14px; }
.feature-title { font-weight: 700; margin-bottom: 6px; }
.feature-desc { color: var(--dim); font-size: 14px; line-height: 1.5; }

/* ── Footer ───────────────────────────────────────────────── */
footer { text-align: center; padding: 40px 24px;
         border-top: 1px solid var(--border); color: var(--dim); font-size: 13px; }

/* ── Chat bubble (collapsed) ──────────────────────────────── */
#chat-bubble {
  position: fixed; bottom: 28px; right: 28px; z-index: 900;
  width: 58px; height: 58px; border-radius: 50%;
  background: var(--accent); color: #111; border: none; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 26px; box-shadow: var(--shadow);
  transition: transform .2s, background .15s;
}
#chat-bubble:hover { background: var(--accent2); transform: scale(1.08); }
#chat-bubble .badge {
  position: absolute; top: 2px; right: 2px; background: #e53935;
  width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--bg);
}

/* ── Chat panel ───────────────────────────────────────────── */
#chat-panel {
  position: fixed; bottom: 100px; right: 28px; z-index: 901;
  width: 380px; height: 540px;
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius); box-shadow: var(--shadow);
  display: flex; flex-direction: column;
  transform: translateY(20px) scale(.97); opacity: 0;
  pointer-events: none;
  transition: transform .22s cubic-bezier(.34,1.56,.64,1), opacity .18s;
}
#chat-panel.open {
  transform: translateY(0) scale(1); opacity: 1; pointer-events: all;
}
#chat-panel.maximized {
  bottom: 0; right: 0; width: 100vw; height: 100vh;
  border-radius: 0; border: none;
}

/* ── Chat header ──────────────────────────────────────────── */
.chat-header {
  display: flex; align-items: center; gap: 10px;
  padding: 14px 16px; border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
.chat-header-avatar {
  width: 34px; height: 34px; border-radius: 50%;
  background: linear-gradient(135deg,#ff9900,#ff6600);
  display: flex; align-items: center; justify-content: center;
  font-size: 17px; flex-shrink: 0;
}
.chat-header-info { flex: 1; min-width: 0; }
.chat-header-name { font-size: 14px; font-weight: 700; }
.chat-header-status { font-size: 11px; color: #4caf50; }
.chat-header-actions { display: flex; gap: 4px; }
.chat-header-actions button {
  background: transparent; border: none; color: var(--dim); cursor: pointer;
  width: 30px; height: 30px; border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
  font-size: 16px; transition: background .15s, color .15s;
}
.chat-header-actions button:hover { background: var(--border); color: var(--text); }

/* ── Chat log ─────────────────────────────────────────────── */
#chat-log {
  flex: 1; overflow-y: auto; padding: 16px; display: flex;
  flex-direction: column; gap: 10px; scroll-behavior: smooth;
}
#chat-log::-webkit-scrollbar { width: 5px; }
#chat-log::-webkit-scrollbar-thumb { background: var(--border); border-radius: 99px; }
.msg { max-width: 82%; padding: 10px 13px; border-radius: 12px;
       line-height: 1.45; white-space: pre-wrap; word-wrap: break-word;
       font-size: 14px; }
.user { align-self: flex-end; background: var(--accent); color: #1a1a1a;
        border-bottom-right-radius: 3px; font-weight: 500; }
.agent { align-self: flex-start; background: var(--card);
         border: 1px solid var(--border); border-bottom-left-radius: 3px; }
.tool-msg { align-self: flex-start; font-size: 11px; color: var(--dim);
             background: #0e1d2e; border: 1px dashed var(--border);
             border-radius: 8px; padding: 5px 10px; max-width: 100%;
             display: flex; align-items: center; gap: 5px; }
.error-msg { align-self: flex-start; background: #3a1010; border: 1px solid #7a2020;
              color: #ffb3b3; font-size: 13px; font-family: ui-monospace,monospace; }
.sys-msg { align-self: center; font-size: 11px; color: var(--dim);
            background: var(--bg); border: 1px solid var(--border);
            border-radius: 99px; padding: 3px 12px; }

/* ── Chat form ────────────────────────────────────────────── */
.chat-form {
  display: flex; gap: 8px; padding: 12px 14px;
  border-top: 1px solid var(--border); flex-shrink: 0;
}
.chat-form input {
  flex: 1; padding: 10px 13px; border-radius: 9px;
  border: 1px solid var(--border); background: var(--bg);
  color: var(--text); font-size: 14px; outline: none;
  transition: border-color .15s;
}
.chat-form input:focus { border-color: var(--accent); }
.chat-form button {
  padding: 10px 16px; border: none; border-radius: 9px;
  background: var(--accent); color: #111; font-size: 14px;
  font-weight: 700; cursor: pointer; transition: background .15s; flex-shrink: 0;
}
.chat-form button:hover { background: var(--accent2); }
.chat-form button:disabled { opacity: .4; cursor: default; }
</style>
</head>
<body>

<!-- ── Site header ────────────────────────────────────────── -->
<header class="site-header">
  <a class="logo" href="#">☁️ Nube<span>Store</span></a>
  <nav>
    <a href="#products">Products</a>
    <a href="#features">Features</a>
    <a href="#" class="nav-cta">Shop Now</a>
  </nav>
</header>

<!-- ── Hero ──────────────────────────────────────────────── -->
<div class="hero">
  <div class="hero-badge">🎵 New arrivals every week</div>
  <h1>The best gear for <em>every musician</em></h1>
  <p>Professional instruments and equipment delivered fast. From beginner kits to studio-grade gear.</p>
  <div class="hero-btns">
    <a href="#products" class="btn-primary">Browse catalog</a>
    <a href="#features" class="btn-secondary">How it works</a>
  </div>
</div>

<!-- ── Products ──────────────────────────────────────────── -->
<section id="products">
  <div class="section-label">Catalog</div>
  <div class="section-title">Featured instruments</div>
  <div class="section-sub">Top picks from our store — ask the assistant for pricing and availability.</div>
  <div class="products">
    <div class="product-card">
      <div class="product-icon">🎸</div>
      <div class="product-name">Electric Guitar</div>
      <div class="product-desc">Solid-body, maple neck, humbucker pickups. Great for rock and blues.</div>
      <div class="product-footer">
        <div>
          <div class="product-price">$299</div>
          <div class="product-stock">In stock</div>
        </div>
        <button class="add-btn">Add to cart</button>
      </div>
    </div>
    <div class="product-card">
      <div class="product-icon">🥁</div>
      <div class="product-name">Drum Kit</div>
      <div class="product-desc">5-piece acoustic kit with hi-hat, crash, and ride cymbals included.</div>
      <div class="product-footer">
        <div>
          <div class="product-price">$450</div>
          <div class="product-stock">In stock</div>
        </div>
        <button class="add-btn">Add to cart</button>
      </div>
    </div>
    <div class="product-card">
      <div class="product-icon">🎹</div>
      <div class="product-name">Keyboard</div>
      <div class="product-desc">61-key semi-weighted with built-in sounds and MIDI out.</div>
      <div class="product-footer">
        <div>
          <div class="product-price">$199</div>
          <div class="product-stock">In stock</div>
        </div>
        <button class="add-btn">Add to cart</button>
      </div>
    </div>
    <div class="product-card">
      <div class="product-icon">🎙️</div>
      <div class="product-name">Microphone</div>
      <div class="product-desc">Condenser mic, cardioid pattern. Perfect for vocals and podcasting.</div>
      <div class="product-footer">
        <div>
          <div class="product-price">$89</div>
          <div class="product-stock">In stock</div>
        </div>
        <button class="add-btn">Add to cart</button>
      </div>
    </div>
    <div class="product-card">
      <div class="product-icon">🎸</div>
      <div class="product-name">Bass Guitar</div>
      <div class="product-desc">4-string precision-style bass, lightweight body, punchy tone.</div>
      <div class="product-footer">
        <div>
          <div class="product-price">$249</div>
          <div class="product-stock">In stock</div>
        </div>
        <button class="add-btn">Add to cart</button>
      </div>
    </div>
    <div class="product-card">
      <div class="product-icon">🎧</div>
      <div class="product-name">Studio Headphones</div>
      <div class="product-desc">Over-ear, 40mm drivers, flat monitoring response. Folds flat.</div>
      <div class="product-footer">
        <div>
          <div class="product-price">$129</div>
          <div class="product-stock out">Low stock</div>
        </div>
        <button class="add-btn">Add to cart</button>
      </div>
    </div>
  </div>
</section>

<!-- ── Features ───────────────────────────────────────────── -->
<section id="features">
  <div class="section-label">Why Nube</div>
  <div class="section-title">Everything you need</div>
  <div class="section-sub">Store, ship, and support — all in one place.</div>
  <div class="features">
    <div class="feature-card">
      <div class="feature-icon">🚀</div>
      <div class="feature-title">Fast shipping</div>
      <div class="feature-desc">2–5 business days to most countries in Latin America and the US.</div>
    </div>
    <div class="feature-card">
      <div class="feature-icon">🏷️</div>
      <div class="feature-title">Best price guarantee</div>
      <div class="feature-desc">Found it cheaper elsewhere? We'll match it and give you a 5% credit.</div>
    </div>
    <div class="feature-card">
      <div class="feature-icon">🤖</div>
      <div class="feature-title">AI-powered assistant</div>
      <div class="feature-desc">Ask anything — stock, pricing, shipping estimates — instantly.</div>
    </div>
    <div class="feature-card">
      <div class="feature-icon">🔒</div>
      <div class="feature-title">Secure checkout</div>
      <div class="feature-desc">End-to-end encrypted payments. Your data never leaves our servers.</div>
    </div>
  </div>
</section>

<footer>© 2026 NubeStore. Built with ☁️ and lots of ☕.</footer>

<!-- ── Chat bubble ─────────────────────────────────────────── -->
<button id="chat-bubble" title="Chat with our assistant" aria-label="Open chat">
  💬
  <span class="badge"></span>
</button>

<!-- ── Chat panel ─────────────────────────────────────────── -->
<div id="chat-panel" role="dialog" aria-label="Agent chat">
  <div class="chat-header">
    <div class="chat-header-avatar">🤖</div>
    <div class="chat-header-info">
      <div class="chat-header-name">Nube Assistant</div>
      <div class="chat-header-status">● Online</div>
    </div>
    <div class="chat-header-actions">
      <button id="btn-maximize" title="Maximize">⤢</button>
      <button id="btn-close" title="Close">✕</button>
    </div>
  </div>
  <div id="chat-log">
    <div class="sys-msg">Hi! Ask me about products, stock, shipping, or coupons 👋</div>
  </div>
  <form class="chat-form" id="chat-form">
    <input id="chat-input" placeholder="Type a message…" autocomplete="off">
    <button type="submit" id="chat-send">Send</button>
  </form>
</div>

<script>
"use strict";

/* ── State ────────────────────────────────────────────────── */
var panelOpen = false;
var panelMax  = false;
var sessionId = crypto.randomUUID();

var bubble   = document.getElementById("chat-bubble");
var panel    = document.getElementById("chat-panel");
var logEl    = document.getElementById("chat-log");
var inputEl  = document.getElementById("chat-input");
var sendBtn  = document.getElementById("chat-send");
var btnMax   = document.getElementById("btn-maximize");
var btnClose = document.getElementById("btn-close");

/* ── Panel open / close ───────────────────────────────────── */
function openPanel() {
  panelOpen = true;
  panel.classList.add("open");
  bubble.querySelector(".badge").style.display = "none";
  inputEl.focus();
}
function closePanel() {
  panelOpen = false;
  panelMax  = false;
  panel.classList.remove("open", "maximized");
  btnMax.textContent = "⤢";
}
function togglePanel() {
  if (panelOpen) closePanel(); else openPanel();
}

/* ── Maximize / restore ───────────────────────────────────── */
function toggleMax() {
  panelMax = !panelMax;
  panel.classList.toggle("maximized", panelMax);
  btnMax.textContent = panelMax ? "⤡" : "⤢";
  inputEl.focus();
}

bubble.addEventListener("click", togglePanel);
btnClose.addEventListener("click", closePanel);
btnMax.addEventListener("click", toggleMax);

/* ── DOM helpers ──────────────────────────────────────────── */
function addMsg(cls, text) {
  var d = document.createElement("div");
  d.className = "msg " + cls;
  d.textContent = text;
  logEl.appendChild(d);
  logEl.scrollTop = logEl.scrollHeight;
  return d;
}
function addTool(name) {
  var d = document.createElement("div");
  d.className = "tool-msg";
  d.textContent = "🔧 " + name;
  logEl.appendChild(d);
  logEl.scrollTop = logEl.scrollHeight;
}

/* ── Chat stream ──────────────────────────────────────────── */
async function ask(message) {
  sendBtn.disabled = true;
  var current = null;
  try {
    var res = await fetch("chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message, sessionId: sessionId }),
    });
    var reader  = res.body.getReader();
    var decoder = new TextDecoder();
    var buf = "";
    while (true) {
      var chunk = await reader.read();
      if (chunk.done) break;
      buf += decoder.decode(chunk.value, { stream: true });
      var lines = buf.split("\\n");
      buf = lines.pop();
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (!line) continue;
        var m = JSON.parse(line);
        if (m.type === "token") {
          if (!current) current = addMsg("agent", "");
          current.textContent += m.text;
          logEl.scrollTop = logEl.scrollHeight;
        } else if (m.type === "tool") {
          current = null;
          addTool("using tool: " + m.name);
        } else if (m.type === "error") {
          current = null;
          addMsg("error-msg", "⚠ " + m.text);
        }
      }
    }
  } catch (err) {
    addMsg("error-msg", "⚠ " + err.message);
  }
  sendBtn.disabled = false;
  inputEl.focus();
}

/* ── Form submit ──────────────────────────────────────────── */
document.getElementById("chat-form").addEventListener("submit", function(e) {
  e.preventDefault();
  var text = inputEl.value.trim();
  if (!text || sendBtn.disabled) return;
  addMsg("user", text);
  inputEl.value = "";
  if (!panelOpen) openPanel();
  ask(text);
});
</script>
</body>
</html>`;
