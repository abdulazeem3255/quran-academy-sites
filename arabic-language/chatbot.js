/* ==========================================================================
   ArabiPro — Friendly Assistant Chatbot (static, no backend, zero deps)
   HARD RULE: never invents facts. Unsure answers escalate to WhatsApp.
   Verified facts only:
   - Plans: Starter $34/mo (2 classes/week), Regular $48/mo (3/week),
     Intensive $79/mo (5/week), 10% sibling discount, billed monthly, cancel anytime
   - 3-day free trial: 3 full live 1-on-1 classes, no card, no obligation
   - Native male & female tutors, certified & background-checked
   - Live 1-on-1 via Zoom / WhatsApp video / Google Meet, worldwide timings
   - Kids 4+ (20-30 min classes), adults any age, standard class 30 min
   - 4 levels: Alphabet → Reading & Words → Conversation & Grammar → Quranic Arabic
   - Certificates of completion can be discussed on WhatsApp (not accredited diplomas)
   ========================================================================== */
(function () {
  "use strict";
  var WA = "923065015322";
  var waLink = function (text) {
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  };

  /* ---------------- Knowledge base (keyword → answer) ---------------- */
  var KB = [
    {
      keys: ["fee", "fees", "price", "prices", "cost", "how much", "charge", "payment", "plan"],
      a: "Our published plans are simple: 💰<br><b>Starter</b> — $34/mo (2 classes/week)<br><b>Regular</b> — $48/mo (3/week, most popular)<br><b>Intensive</b> — $79/mo (5/week)<br>Sibling discount: 10% off. Billed monthly, cancel anytime. Want to pick a plan? 👇<br><a class='cb-wa' target='_blank' rel='noopener' href='" + waLink("Assalam-o-Alaikum! I want to discuss Arabic course fees.") + "'>💬 Discuss on WhatsApp</a>"
    },
    {
      keys: ["free trial", "trial", "try", "demo"],
      a: "Yes! 🎁 Our 3-day free trial includes <b>3 full live 1-on-1 classes</b> — no card, no obligation. Your tutor also assesses your level in the trial and recommends the right track.<br><a class='cb-wa' target='_blank' rel='noopener' href='" + waLink("Assalam-o-Alaikum! I want a FREE Arabic trial class.") + "'>🎁 Book My Free Trial</a>"
    },
    {
      keys: ["female", "woman", "women", "daughter", "sister", "girl", "lady", "ladies"],
      a: "Yes! 🧕 We have qualified <b>female Arabic teachers</b> — native speakers, certified and background-checked. Just select \"Female tutor\" when booking, and if it's not the right fit, switching is free (usually within 24 hours)."
    },
    {
      keys: ["sarf"],
      a: "Great question! 📚 <b>Sarf</b> is Arabic word-morphology — how words are built from 3-letter roots. Example: from ك-ت-ب (k-t-b, \"write\") come كِتَاب (book), كَاتِب (writer), مَكْتَبَة (library). One root unlocks dozens of words! We teach it visually in our advanced levels."
    },
    {
      keys: ["nahw", "nahw", "grammar"],
      a: "📚 <b>Nahw</b> is Arabic grammar — how words join to make correct sentences (like who-does-what-to-whom). We teach it <b>through speaking and examples</b>, not dry theory, so it feels natural from the start."
    },
    {
      keys: ["quranic", "quran", "understand the quran", "classical"],
      a: "🤲 <b>Quranic Arabic</b> is the classical Arabic of the Quran — about 1,400 years old, very precise and rich. <b>Modern Standard Arabic (MSA)</b> is its modern descendant, used for speaking, news and books today.<br><br>We teach both as one connected language: MSA for speaking & writing, with high-frequency Quranic vocabulary woven in from Level 2 — so you speak <i>and</i> understand the Quran. 📖"
    },
    {
      keys: ["msa", "modern standard", "fusha", "fusha"],
      a: "🗣️ <b>Modern Standard Arabic (MSA)</b> is the Arabic of news, books, schools and formal speech across the Arab world. It's the best foundation for <b>speaking</b> and everyday conversation — and we weave Quranic vocabulary into it from Level 2."
    },
    {
      keys: ["course", "courses", "track", "curriculum", "level", "syllabus", "what do you teach", "program"],
      a: "We have <b>4 published levels</b>:<br>1️⃣ <b>Alphabet</b> — 28 letters, pronunciation (1–3 months)<br>2️⃣ <b>Reading & Words</b> — fluent reading, 300+ words (4–6 months)<br>3️⃣ <b>Conversation & Grammar</b> — real speaking (6–12 months)<br>4️⃣ <b>Quranic Arabic</b> — top 1,000 Quranic words (12–18 months)<br><br>All live 1-on-1 with native tutors. Which goal fits you — speaking, or understanding the Quran? 🤲"
    },
    {
      keys: ["kid", "kids", "child", "children", "son", "age", "young", "baby", "toddler"],
      a: "👶 Kids can start from <b>age 4</b>! Ages 4–7 get playful 20–30 minute classes (songs, stories, games); ages 8+ take 30–45 minute structured lessons. 2–3 classes per week is the sweet spot for young learners."
    },
    {
      keys: ["adult", "beginner", "new muslim", "revert", "old", "never too late", "zero"],
      a: "🌱 Absolutely — adults of any age can start as <b>complete beginners</b>. We have a gentle track from absolute zero: alphabet, pronunciation, prayer phrases and everyday duas, at your pace with a patient native tutor."
    },
    {
      keys: ["speak", "speaking", "conversation", "conversational", "talk", "fluent"],
      a: "🗣️ Yes — we teach <b>speaking from lesson one</b>, not just alphabet drills. Our Modern Standard Arabic track builds real conversation: greetings, daily life, real dialogues. With 3 classes/week, basic conversation typically takes 6–12 months."
    },
    {
      keys: ["long", "duration", "minute", "how many classes", "per week", "weekly"],
      a: "⏱️ Standard classes are <b>30 minutes</b> (20–30 min for ages 4–7, 30–45 for ages 8+ and adults). We recommend <b>2–3 classes per week</b> — that's the sweet spot for steady progress."
    },
    {
      keys: ["certificate", "certification", "diploma", "accredited"],
      a: "📜 We can discuss a <b>certificate of completion</b> for your course on WhatsApp. To be fully honest: we don't issue government-accredited diplomas — our certificates recognize the level you completed with us. <a class='cb-wa' target='_blank' rel='noopener' href='" + waLink("Assalam-o-Alaikum! I have a question about certificates for Arabic courses.") + "'>💬 Ask on WhatsApp</a>"
    },
    {
      keys: ["zoom", "whatsapp video", "google meet", "skype", "how are classes", "online how", "platform"],
      a: "💻 Classes are <b>live 1-on-1</b> — just you and your tutor — via <b>Zoom, WhatsApp video, or Google Meet</b> (your choice). Timings are flexible across all timezones: USA, UK, Canada, Australia and the Gulf."
    },
    {
      keys: ["alphabet", "letters", "reading", "read"],
      a: "🔤 Level 1 covers all <b>28 letters</b> — shapes, correct pronunciation (makharij), joining letters and short vowels. Most students read their first Arabic words within weeks! We also send a <b>free alphabet guide</b> on WhatsApp. 📩"
    },
    {
      keys: ["tutor", "teacher", "native", "male"],
      a: "👩‍🏫👨‍🏫 All our tutors are <b>native Arabic speakers</b>, certified and background-checked. You can choose a <b>male or female tutor</b>, and switching is free if it's not the right fit."
    },
    {
      keys: ["book", "schedule", "enroll", "register", "sign up", "join", "start", "contact", "human", "someone", "call"],
      a: "Wonderful! 🌙 The fastest way is WhatsApp — we reply within minutes, 7 days a week:<br><a class='cb-wa' target='_blank' rel='noopener' href='" + waLink("Assalam-o-Alaikum! I want to book a FREE Arabic trial class.") + "'>💬 Chat on WhatsApp</a>"
    },
    {
      keys: ["salam", "hello", "hi", "hey", "assalam", "aoa"],
      a: "Wa Alaikum Assalam! 🌙 Welcome to ArabiPro. How can I help — courses, fees, free trial, or something else? Tap a button below 👇"
    },
    {
      keys: ["thank", "shukriya", "jazak"],
      a: "You're most welcome! 🤍 Anything else I can help with — or shall I connect you on WhatsApp? 🙂"
    }
  ];

  var FALLBACK = "Hmm, I'm not sure about that one 🙂 — let me connect you with our team on WhatsApp and they'll confirm right away:<br><a class='cb-wa' target='_blank' rel='noopener' href='" + waLink("Assalam-o-Alaikum! I have a question about ArabiPro classes.") + "'>💬 Ask on WhatsApp</a>";

  function answer(text) {
    var t = " " + text.toLowerCase() + " ";
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var score = 0;
      for (var j = 0; j < KB[i].keys.length; j++) {
        if (t.indexOf(KB[i].keys[j]) !== -1) score += KB[i].keys[j].length;
      }
      if (score > bestScore) { bestScore = score; best = KB[i]; }
    }
    return best ? best.a : FALLBACK;
  }

  /* ---------------- Widget UI ---------------- */
  function stamp() {
    var d = new Date(), h = d.getHours(), m = d.getMinutes(), ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + (m < 10 ? "0" + m : m) + " " + ap;
  }

  function build() {
    var root = document.createElement("div");
    root.className = "cb-root";
    root.id = "cbRoot";
    root.innerHTML =
      '<div class="cb-panel" id="cbPanel" role="dialog" aria-label="Chat with ArabiPro assistant" aria-hidden="true">' +
        '<div class="cb-head">' +
          '<div class="cb-av">☪</div>' +
          '<div><b>ArabiPro Assistant</b><small>● Online — friendly &amp; here to help</small></div>' +
          '<button class="cb-close" id="cbClose" aria-label="Close chat">✕</button>' +
        '</div>' +
        '<div class="cb-body" id="cbBody"></div>' +
        '<div class="cb-foot">' +
          '<input class="cb-input" id="cbInput" type="text" placeholder="Type your question…" aria-label="Type your question" maxlength="500" />' +
          '<button class="cb-send" id="cbSend" aria-label="Send">➤</button>' +
        '</div>' +
      '</div>' +
      '<button class="cb-fab" id="cbFab" aria-label="Chat with ArabiPro assistant" aria-expanded="false">💬' +
        '<span class="cb-badge" id="cbBadge">1</span>' +
      '</button>';
    document.body.appendChild(root);

    var fab = document.getElementById("cbFab"),
        panel = document.getElementById("cbPanel"),
        closeBtn = document.getElementById("cbClose"),
        badge = document.getElementById("cbBadge"),
        body = document.getElementById("cbBody"),
        input = document.getElementById("cbInput"),
        send = document.getElementById("cbSend");

    function addMsg(html, isUser) {
      var div = document.createElement("div");
      div.className = "cb-msg" + (isUser ? " user" : "");
      div.innerHTML = html + '<span class="cb-time">' + stamp() + "</span>";
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
      return div;
    }

    function addQuick() {
      var q = document.createElement("div");
      q.className = "cb-quick";
      var labels = ["Courses", "Fees", "Free Trial", "Female Teacher", "Contact"];
      labels.forEach(function (l) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = l;
        b.addEventListener("click", function () { ask(l); });
        q.appendChild(b);
      });
      body.appendChild(q);
      body.scrollTop = body.scrollHeight;
    }

    function botReply(userText) {
      var typing = document.createElement("div");
      typing.className = "cb-msg cb-typing";
      typing.textContent = "Typing…";
      body.appendChild(typing);
      body.scrollTop = body.scrollHeight;
      setTimeout(function () {
        typing.remove();
        addMsg(answer(userText), false);
      }, 650);
    }

    function ask(text) {
      text = (text || "").trim();
      if (!text) { input.focus(); return; }
      addMsg(text.replace(/</g, "&lt;"), true);
      botReply(text);
    }

    function openPanel() {
      panel.classList.add("open"); panel.setAttribute("aria-hidden", "false");
      fab.setAttribute("aria-expanded", "true"); badge.style.display = "none";
      if (!body.dataset.greeted) {
        body.dataset.greeted = "1";
        addMsg("Assalam-o-Alaikum! 🌙 I'm the <b>ArabiPro assistant</b> — ask me anything about our Arabic classes, fees, free trial or teachers.", false);
        addQuick();
      }
      setTimeout(function () { input.focus(); }, 350);
    }
    function closePanel() {
      panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true");
      fab.setAttribute("aria-expanded", "false");
    }

    fab.addEventListener("click", function () {
      panel.classList.contains("open") ? closePanel() : openPanel();
    });
    closeBtn.addEventListener("click", closePanel);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });
    send.addEventListener("click", function () { ask(input.value); input.value = ""; });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { ask(input.value); input.value = ""; }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
