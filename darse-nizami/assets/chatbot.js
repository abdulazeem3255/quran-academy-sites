/* ============================================================================
   AlimPro Chatbot — static FAQ assistant for Darse Nizami.
   HARD RULE: never invents facts. Anything not in the knowledge base
   (exact schedules, personal assessments, unconfirmed details)
   -> falls back to WhatsApp with the team.
   ============================================================================ */
(function () {
  "use strict";

  var WA_NUMBER = "923065015322";
  var waLink = function (text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  };

  var WA_FALLBACK = "Let me connect you on WhatsApp and our team will confirm 🙂 " +
    '<a class="cb-wa-btn" href="' + waLink("Assalam-o-Alaikum! I have a question about AlimPro.") +
    '" target="_blank" rel="noopener">💬 Chat on WhatsApp</a>';

  /* ---------------- Knowledge base ---------------- */
  var KB = [
    {
      id: "greeting",
      keys: ["salam", "assalam", "hello", "hi", "hey", "aoa", "ao a"],
      reply: "Wa Alaikum Assalam! 🌙 Welcome to AlimPro. I can help with our courses, fees, free trial, and timings. What would you like to know?"
    },
    {
      id: "what",
      keys: ["what is darse", "darse nizami", "what is alim", "alim course", "alimah course", "about course", "course detail", "program"],
      reply: "Darse Nizami is the classical Islamic scholarship course — the traditional path to becoming an Alim or Alimah. At AlimPro we teach it <b>live and 1-on-1 online</b>, covering Sarf, Nahw, Fiqh, Tafseer, Hadith and Aqeedah. You can read more on our <a href='faqs.html'>FAQs page</a> or <a href='darse-nizami-online-for-sisters.html'>sisters' guide</a>."
    },
    {
      id: "duration",
      keys: ["how long", "duration", "years", "take how", "finish", "complete", "timeline"],
      reply: "Honestly: the traditional full Darse Nizami takes <b>6–8 years</b>. Our structured online program condenses it to about <b>4–6 years part-time</b>, depending on your plan (2, 3 or 5 classes per week). The classical books stay the same — only the pace adapts to you."
    },
    {
      id: "courses",
      keys: ["course", "subject", "sarf", "nahw", "grammar", "fiqh", "hadith", "tafseer", "seerah", "aqeedah", "study", "intensive", "what do you teach", "offer"],
      reply: "We offer three plans:<br>📗 <b>Grammar Foundation</b> — 12-week Sarf & Nahw intensive<br>📘 <b>Scholar Track</b> — full Darse Nizami (Sarf, Nahw, Fiqh, Tafseer, Hadith, Aqeedah)<br>📕 <b>Intensive Alim Path</b> — accelerated full course<br>All are <b>1-on-1, live on Zoom / WhatsApp video / Google Meet</b>, in Urdu or English. <a href='index.html#pricing'>See full plans →</a>"
    },
    {
      id: "fees",
      keys: ["fee", "price", "cost", "charges", "payment", "monthly", "dollar", "usd", "discount"],
      reply: "Our published plans:<br>💰 <b>$50/mo</b> — Grammar Foundation (2 classes/week)<br>💰 <b>$65/mo</b> — Scholar Track (3 classes/week)<br>💰 <b>$80/mo</b> — Intensive Alim Path (5 classes/week)<br>Plus <b>10% sibling discount</b>. Billed monthly, cancel anytime. PKR & GBP equivalents and exact payment options are confirmed on WhatsApp — our team will help you right away. 🙂 <a class='cb-wa-btn' href='" + waLink("Assalam-o-Alaikum! Please share the fee details for the Darse Nizami course.") + "' target='_blank' rel='noopener'>💬 Ask About Fees</a>"
    },
    {
      id: "trial",
      keys: ["trial", "free", "demo", "sample", "try", "test class"],
      reply: "Yes! We offer a <b>3-day free trial</b> — 3 full live 1-on-1 classes, no card required, no obligation. 🙂 <a class='cb-wa-btn' href='" + waLink("Assalam-o-Alaikum! I want to book a FREE Darse Nizami trial class.") + "' target='_blank' rel='noopener'>🎁 Book Free Trial</a>"
    },
    {
      id: "female",
      keys: ["female", "sister", "women", "lady", "ladies", "girl", "daughter", "wife", "alimah", "madam", "teacher for sisters"],
      reply: "Yes — sisters are warmly welcome. 🧕 We have <b>qualified female scholar-tutors (Alimahs)</b> for our online Alimah course: 1-on-1 classes, complete privacy, Urdu or English medium, flexible timings for housewives and working women. Many of our students are sisters in the UK, Gulf and Australia."
    },
    {
      id: "beginner",
      keys: ["beginner", "new", "zero", "start from scratch", "basic", "no arabic", "prerequisite", "sanatayn", "foundation"],
      reply: "Beginners are welcome! There is <b>no Sarf/Nahw prerequisite</b> — we start with a foundation stage (basic Arabic reading, essential Sarf and Nahw, short Surahs with meaning). Your free trial includes a level assessment, so we place you exactly where you belong."
    },
    {
      id: "timings",
      keys: ["timing", "time", "schedule", "when", "slot", "morning", "evening", "weekend", "gmt", "timezone"],
      reply: "Classes are <b>flexible — you choose the time</b>. We teach across the USA, UK, Canada, Australia, Gulf and Pakistan timezones: early morning, evening or weekend slots. <a class='cb-wa-btn' href='" + waLink("Assalam-o-Alaikum! I want to know available class timings.") + "' target='_blank' rel='noopener'>💬 Check Timings on WhatsApp</a>"
    },
    {
      id: "how",
      keys: ["how", "zoom", "online", "video", "whatsapp", "meet", "class work", "1-on-1", "one on one", "platform"],
      reply: "Every class is <b>live 1-on-1 with your own scholar-tutor</b> — on Zoom, WhatsApp video or Google Meet (your choice). Texts are screen-shared, with digital whiteboard explanations and regular oral and written tests. Classes are 45–60 minutes each."
    },
    {
      id: "medium",
      keys: ["urdu", "english", "language", "medium", "roman"],
      reply: "You can choose <b>Urdu medium</b> (traditional style, ideal for South-Asian families), <b>English medium</b> (ideal for US/UK-born students), or a mix. Key Arabic terms are always taught in Arabic with full explanation."
    },
    {
      id: "certificate",
      keys: ["certificate", "certification", "sanad", "ijazah", "ijaza", "degree", "dawra"],
      reply: "Students who complete levels receive <b>certificates of completion</b>. Advanced students on the Intensive path can work toward Ijazah with qualified scholars holding authentic Sanad chains. We never sell certificates without genuine study — details are discussed personally on WhatsApp."
    },
    {
      id: "books",
      keys: ["book", "tasreef", "tasrif", "hidayatun", "nahw mir", "kafiya", "quduri", "kanz", "jalalayn", "mishkat", "bukhari", "muslim", "text"],
      reply: "We teach from the <b>standard classical Darse Nizami texts</b>: Sarf — <i>Tasreef</i>; Nahw — <i>Nahw Mir</i>, <i>Hidayatun Nahw</i>, <i>Kafiya</i>; Fiqh — <i>Quduri</i>; Tafseer — <i>Jalalayn</i>; Hadith — <i>Mishkat</i>, <i>Bukhari</i>, <i>Muslim</i>. Your tutor designs a year-by-year book plan for your level."
    },
    {
      id: "admission",
      keys: ["admission", "enroll", "join", "register", "apply", "sign up", "admit"],
      reply: "Joining is simple:<br>1️⃣ Message us on WhatsApp<br>2️⃣ Free level assessment with a scholar-tutor<br>3️⃣ Start your 3-day free trial<br><a class='cb-wa-btn' href='" + waLink("Assalam-o-Alaikum! I want to enroll in the online Darse Nizami course.") + "' target='_blank' rel='noopener'>💬 Start on WhatsApp</a>"
    },
    {
      id: "contact",
      keys: ["contact", "number", "phone", "email", "talk", "human", "person", "call", "reach"],
      reply: "You can reach us anytime: 📱 <b>WhatsApp +92 306 5015322</b> — a real person replies, usually within minutes (24/7, all timezones). <a class='cb-wa-btn' href='" + waLink("Assalam-o-Alaikum! I have a question about AlimPro.") + "' target='_blank' rel='noopener'>💬 Chat Now</a> Or visit our <a href='contact.html'>contact page</a>."
    },
    {
      id: "who",
      keys: ["who are you", "alimpro", "academy", "about you", "yourself"],
      reply: "AlimPro is a small online academy focused on one thing: teaching <b>Darse Nizami properly, one student at a time</b> — live 1-on-1 classes with qualified male and female scholar-tutors, for students worldwide. <a href='about.html'>More about us →</a>"
    },
    {
      id: "thanks",
      keys: ["thank", "shukriya", "jazak", "great", "awesome"],
      reply: "You're most welcome! 🌙 Anything else I can help with — courses, fees, trial, timings?"
    },
    {
      id: "bye",
      keys: ["bye", "allah hafiz", "khuda hafiz", "see you"],
      reply: "Allah Hafiz! 🌙 Remember — your 3-day free trial is waiting whenever you're ready. <a href='index.html#trial'>Book it here →</a>"
    }
  ];

  var QUICK = ["Courses", "Fees", "Free Trial", "Female Teacher", "Contact"];

  function normalize(s) {
    return (" " + (s || "").toLowerCase() + " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ");
  }

  function findReply(text) {
    var n = normalize(text);
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var score = 0;
      for (var j = 0; j < KB[i].keys.length; j++) {
        var key = KB[i].keys[j];
        /* multi-word keys: all words must appear */
        var words = key.split(" ");
        var all = true;
        for (var k = 0; k < words.length; k++) {
          if (n.indexOf(words[k]) === -1) { all = false; break; }
        }
        if (all) score += words.length * 2;
      }
      if (score > bestScore) { bestScore = score; best = KB[i]; }
    }
    return bestScore > 0 ? best.reply : null;
  }

  /* ---------------- Widget DOM ---------------- */
  var NS = "cb";
  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html) d.innerHTML = html;
    return d;
  }

  var root = el("div", "cb-root"),
      fab = el("button", "cb-fab", "💬"),
      panel = el("div", "cb-panel"),
      head = el("div", "cb-head"),
      body = el("div", "cb-body"),
      quick = el("div", "cb-quick"),
      foot = el("div", "cb-foot"),
      input = el("input", "cb-input"),
      send = el("button", "cb-send", "➤");

  fab.setAttribute("aria-label", "Chat with AlimPro assistant");
  fab.setAttribute("aria-expanded", "false");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "AlimPro chat assistant");
  panel.setAttribute("aria-hidden", "true");
  head.innerHTML = '<div class="cb-av">☪</div><div><b>AlimPro Assistant</b><small>● Online — instant answers</small></div>';
  var closeBtn = el("button", "cb-close", "✕");
  closeBtn.setAttribute("aria-label", "Close chat");
  head.appendChild(closeBtn);
  input.setAttribute("type", "text");
  input.setAttribute("placeholder", "Ask about courses, fees, trial…");
  input.setAttribute("aria-label", "Type your question");
  input.setAttribute("maxlength", "500");
  send.setAttribute("aria-label", "Send question");

  QUICK.forEach(function (q) {
    var b = el("button", null, q);
    b.setAttribute("type", "button");
    b.addEventListener("click", function () { ask(q); });
    quick.appendChild(b);
  });

  foot.appendChild(input);
  foot.appendChild(send);
  panel.appendChild(head);
  panel.appendChild(body);
  panel.appendChild(quick);
  panel.appendChild(foot);
  root.appendChild(panel);
  root.appendChild(fab);
  document.body.appendChild(root);

  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addMsg(html, who) {
    var m = el("div", "cb-msg" + (who === "user" ? " user" : ""), html);
    body.appendChild(m);
    scrollDown();
    return m;
  }

  function showTyping() {
    var m = el("div", "cb-msg", '<span class="cb-typing"><span></span><span></span><span></span></span>');
    body.appendChild(m);
    scrollDown();
    return m;
  }

  var greeted = false;
  function greet() {
    if (greeted) return;
    greeted = true;
    addMsg("Assalam-o-Alaikum! 🌙 I'm the AlimPro assistant. Ask me anything about Darse Nizami, fees, the free trial, or timings — or tap a quick question below.");
  }

  function ask(text) {
    text = (text || "").trim();
    if (!text) return;
    addMsg(text.replace(/</g, "&lt;"), "user");
    input.value = "";
    var t = showTyping();
    setTimeout(function () {
      t.parentNode.removeChild(t);
      var reply = findReply(text);
      if (!reply) {
        /* HONESTY: unknown -> WhatsApp fallback, never invent */
        reply = WA_FALLBACK;
      }
      addMsg(reply);
    }, 650);
  }

  function openPanel() {
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    fab.setAttribute("aria-expanded", "true");
    greet();
    setTimeout(function () { input.focus(); }, 350);
  }
  function closePanel() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    fab.setAttribute("aria-expanded", "false");
  }

  fab.addEventListener("click", function () {
    panel.classList.contains("open") ? closePanel() : openPanel();
  });
  closeBtn.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });
  send.addEventListener("click", function () { ask(input.value); });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") ask(input.value); });

  /* Expose for testing/verification */
  window.AliproChatbot = { findReply: findReply, kbTopics: KB.map(function (k) { return k.id; }) };
})();
