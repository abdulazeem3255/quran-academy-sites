/* ============================================================================
   HifzPro Chatbot — floating FAQ assistant, static JS, NO backend.
   Hard rule: never invents facts. Anything unsure -> WhatsApp handoff.
   Prices below are copied EXACTLY from index.html pricing cards.
============================================================================ */
(function () {
  "use strict";
  var WA = "923065015322";
  var WA_URL = function (text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); };

  /* ---------- injected styles ---------- */
  var css =
    ".hp-root,.hp-root *{box-sizing:border-box;font-family:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;}" +
    ".hp-fab{position:fixed;right:20px;bottom:100px;z-index:9989;width:64px;height:64px;border-radius:50%;border:0;cursor:pointer;" +
    "background:linear-gradient(135deg,#b8860b,#e6c15a);color:#fff;font-size:32px;display:grid;place-items:center;" +
    "box-shadow:0 10px 30px rgba(184,134,11,.5);transition:transform .3s cubic-bezier(.22,1,.36,1);}" +
    ".hp-fab:hover{transform:scale(1.1) rotate(-6deg);}.hp-fab:active{transform:scale(.94);}" +
    ".hp-panel{position:fixed;right:20px;bottom:180px;z-index:9989;width:min(360px,calc(100vw - 32px));max-height:min(540px,calc(100dvh - 210px));" +
    "background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.28);display:flex;flex-direction:column;" +
    "transform:translateY(24px) scale(.96);opacity:0;pointer-events:none;transform-origin:bottom right;" +
    "transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .3s;}" +
    ".hp-panel.open{transform:none;opacity:1;pointer-events:auto;}" +
    ".hp-head{background:linear-gradient(135deg,#0b5b4e,#0e7c68);color:#fff;padding:16px 18px;display:flex;align-items:center;gap:12px;}" +
    ".hp-av{width:46px;height:46px;border-radius:50%;flex:0 0 auto;background:rgba(255,255,255,.14);display:grid;place-items:center;font-size:24px;}" +
    ".hp-head b{display:block;font-size:16px;}.hp-head small{color:#cfe9d8;font-size:12px;}" +
    ".hp-close{margin-left:auto;width:44px;height:44px;border-radius:12px;border:0;cursor:pointer;background:rgba(255,255,255,.14);color:#fff;font-size:18px;}" +
    ".hp-body{background:#f4f1ea;padding:16px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:10px;}" +
    ".hp-msg{max-width:88%;background:#fff;border-radius:4px 14px 14px 14px;padding:11px 14px;font-size:14.5px;line-height:1.6;color:#1a1a1a;" +
    "box-shadow:0 1px 2px rgba(0,0,0,.1);animation:hp-in .35s cubic-bezier(.22,1,.36,1);}" +
    ".hp-msg.user{align-self:flex-end;background:#dcf8c6;border-radius:14px 4px 14px 14px;}" +
    ".hp-msg a{color:#0b5b4e;font-weight:600;}" +
    "@keyframes hp-in{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:none;}}" +
    ".hp-quick{display:flex;flex-wrap:wrap;gap:8px;}" +
    ".hp-quick button{min-height:44px;padding:10px 16px;border-radius:999px;cursor:pointer;border:1.5px solid #b8860b;background:#fff;" +
    "color:#8a6308;font-size:13.5px;font-weight:700;transition:all .25s;}" +
    ".hp-quick button:hover{background:#b8860b;color:#fff;transform:translateY(-2px);}" +
    ".hp-wa-btn{display:inline-block;margin-top:8px;padding:12px 20px;border-radius:999px;background:#25d366;color:#fff !important;" +
    "font-weight:700;text-decoration:none;font-size:14.5px;box-shadow:0 4px 14px rgba(37,211,102,.4);}" +
    ".hp-foot{display:flex;gap:8px;padding:12px;background:#f0ede6;align-items:center;}" +
    ".hp-input{flex:1;min-height:48px;border:0;border-radius:999px;padding:12px 18px;font-size:15px;background:#fff;color:#1a1a1a;outline:none;box-shadow:inset 0 0 0 1px #ddd;}" +
    ".hp-input:focus{box-shadow:inset 0 0 0 2px #b8860b;}" +
    ".hp-send{width:52px;height:52px;border-radius:50%;border:0;cursor:pointer;flex:0 0 auto;background:#b8860b;color:#fff;font-size:22px;display:grid;place-items:center;}" +
    "@media(prefers-reduced-motion:reduce){.hp-msg,.hp-fab{animation:none;transition:none;}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- markup ---------- */
  var root = document.createElement("div");
  root.className = "hp-root";
  root.innerHTML =
    '<div class="hp-panel" id="hpPanel" role="dialog" aria-label="HifzPro assistant chat" aria-hidden="true">' +
      '<div class="hp-head"><div class="hp-av">🌙</div><div><b>HifzPro Assistant</b><small>● Online — answers instantly</small></div>' +
      '<button class="hp-close" id="hpClose" aria-label="Close chat">✕</button></div>' +
      '<div class="hp-body" id="hpBody"></div>' +
      '<div class="hp-foot"><input class="hp-input" id="hpInput" type="text" placeholder="Ask about Hifz classes…" aria-label="Type your question" maxlength="300" />' +
      '<button class="hp-send" id="hpSend" aria-label="Send">➤</button></div>' +
    "</div>" +
    '<button class="hp-fab" id="hpFab" aria-label="Chat with the HifzPro assistant" aria-expanded="false">💬</button>';
  document.body.appendChild(root);

  var panel = document.getElementById("hpPanel"),
      fab = document.getElementById("hpFab"),
      closeBtn = document.getElementById("hpClose"),
      body = document.getElementById("hpBody"),
      input = document.getElementById("hpInput"),
      send = document.getElementById("hpSend"),
      greeted = false;

  var waBtn = function (label) {
    return '<a class="hp-wa-btn" href="' + WA_URL("Assalam-o-Alaikum! I have a question about HifzPro Hifz classes.") + '" target="_blank" rel="noopener">' + (label || "💬 Chat on WhatsApp") + "</a>";
  };

  function addMsg(html, isUser) {
    var d = document.createElement("div");
    d.className = "hp-msg" + (isUser ? " user" : "");
    d.innerHTML = html;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }

  function addQuick() {
    var q = document.createElement("div");
    q.className = "hp-quick";
    var opts = ["📚 Courses", "💰 Fees", "🎁 Free Trial", "🧕 Female Teacher", "📞 Contact"];
    opts.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = o;
      b.addEventListener("click", function () { handleUser(o); });
      q.appendChild(b);
    });
    body.appendChild(q);
    body.scrollTop = body.scrollHeight;
  }

  function openPanel() {
    panel.classList.add("open"); panel.setAttribute("aria-hidden", "false");
    fab.setAttribute("aria-expanded", "true");
    if (!greeted) {
      greeted = true;
      addMsg("Assalam-o-Alaikum! 🌙 Welcome to <b>HifzPro</b> — I'm the assistant. Ask me anything about our Hifz classes, or tap a button below. 👇");
      addQuick();
    }
    setTimeout(function () { input.focus(); }, 350);
  }
  function closePanel() {
    panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true");
    fab.setAttribute("aria-expanded", "false");
  }
  fab.addEventListener("click", function () { panel.classList.contains("open") ? closePanel() : openPanel(); });
  closeBtn.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });

  /* ---------- knowledge base (Hifz only; exact facts from the site) ---------- */
  var waFallback = 'Hmm, I want to give you the right answer — "Let me connect you on WhatsApp and our team will confirm 🙂" ' + waBtn("💬 Connect on WhatsApp");

  var KB = [
    { k: ["sabaq", "sabqi", "manzil", "method", "system", "revision", "forget", "retain"],
      r: "📖 <b>Sabaq</b> = the new portion memorized in each class.<br>🔁 <b>Sabqi</b> = revision of the last 7 days of Sabaq.<br>🗂️ <b>Manzil</b> = a permanent rotation through all Juz memorized so far — so nothing is ever forgotten. This is the classical 3-layer system Huffaz have used for centuries. " + waBtn() },
    { k: ["how long", "long does", "duration", "years", "months", "complete", "finish", "whole quran", "time take"],
      r: "Honestly? It varies by age, daily practice and consistency. Roughly: <b>Juz Amma</b> takes 3–6 months, and <b>full Hifz</b> takes <b>2–5 years</b> of steady memorization. No real academy can promise a fixed date — be careful of anyone who does. 🙂 " + waBtn("💬 Ask about your timeline") },
    { k: ["fee", "price", "cost", "much", "plan", "$"],
      r: "Our plans (billed monthly, cancel anytime):<br>• <b>Part-Time — $40/mo</b>: 2 classes/week<br>• <b>Regular — $55/mo</b>: 3 classes/week (most popular)<br>• <b>Intensive — $70/mo</b>: 5 classes/week<br>10% sibling discount available. " + waBtn("💬 Discuss plans") },
    { k: ["trial", "free", "demo", "test"],
      r: "Yes! 🎁 You get <b>3 full 1-on-1 classes free</b> — no card, no obligation. Your tutor assesses the student's level and sets the starting point. " + waBtn("🎁 Book my free trial") },
    { k: ["female", "hafiza", "lady", "ladies", "sister", "daughter", "girl", "woman", "women"],
      r: "Yes! 🧕 Certified <b>female Hifz teachers (Hafizas)</b> are available for daughters, sisters and ladies — at <b>no extra cost</b>. Just request one when booking. " + waBtn("🧕 Request a female teacher") },
    { k: ["class duration", "30 min", "how long class", "minute", "session length"],
      r: "Each class is <b>30 minutes</b> of focused 1-on-1 memorization — the perfect length for kids to stay attentive. 🙂 " + waBtn() },
    { k: ["age", "kid", "child", "children", "adult", "old"],
      r: "Kids can start memorizing short surahs from about <b>age 4–5</b>. The sweet spot for a full Hifz program is <b>8–9</b>. And yes — <b>adults can memorize too</b>, at any age, with shorter focused sessions. 🙂 " + waBtn() },
    { k: ["report", "progress", "track", "parent", "update"],
      r: "Parents get a <b>weekly WhatsApp report</b> — Sabaq completed, Sabqi scores and Manzil Juz covered — plus a <b>monthly call</b> with the tutor. You may also sit in on any class. 📊 " + waBtn() },
    { k: ["timing", "schedule", "time", "when", "weekend", "slot"],
      r: "We teach <b>24/7 across all timezones</b> — before school, after Maghrib, or on weekends (USA, UK, Canada, Australia, Gulf). Missed classes can be rescheduled with notice. " + waBtn("🕐 Find a time slot") },
    { k: ["zoom", "whatsapp class", "meet", "online", "how classes", "platform"],
      r: "Classes are live <b>1-on-1 on Zoom, WhatsApp or Google Meet</b> — your choice. Just a phone, tablet or laptop is needed. 📱 " + waBtn() },
    { k: ["tutor", "teacher", "hafiz", "switch", "change teacher"],
      r: "All tutors are <b>certified Huffaz</b> (male &amp; female), background-checked. Not the right fit? <b>Switching tutors is free</b>, anytime — usually rematched within 24 hours. " + waBtn() },
    { k: ["course", "program", "learn", "offer", "qaida", "nazra", "juz amma"],
      r: "We offer: <b>Hifz (Quran memorization)</b> 1-on-1, <b>Juz Amma for kids</b>, <b>Weekend-Only Hifz</b>, and a <b>Hifz Restart</b> program. (Kids who can't read yet start with Qaida &amp; Nazra first.) " + waBtn("📚 Ask about a course") },
    { k: ["contact", "number", "phone", "call", "message"],
      r: "WhatsApp us at <b>+92 306 5015322</b> — we reply within minutes, 7 days a week. " + waBtn("📞 Open WhatsApp chat") },
    { k: ["salam", "hello", "hi", "hey", "assalam"],
      r: "Wa Alaikum Assalam! 🌙 How can I help you today — courses, fees, free trial, or a female teacher? Tap a button below 👇", quick: true }
  ];

  function findAnswer(text) {
    var t = " " + text.toLowerCase() + " ";
    for (var i = 0; i < KB.length; i++) {
      for (var j = 0; j < KB[i].k.length; j++) {
        if (t.indexOf(KB[i].k[j]) !== -1) return KB[i];
      }
    }
    return null;
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function handleUser(raw) {
    var text = (raw || "").trim();
    if (!text) { input.focus(); return; }
    addMsg(escapeHtml(text), true);
    input.value = "";
    setTimeout(function () {
      var hit = findAnswer(text);
      if (hit) {
        addMsg(hit.r);
        if (hit.quick) addQuick();
      } else {
        addMsg(waFallback);
      }
    }, 450);
  }

  send.addEventListener("click", function () { handleUser(input.value); });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") handleUser(input.value); });
})();
