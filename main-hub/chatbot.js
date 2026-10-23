/* ==========================================================================
   QuranPro hub — assistant chatbot (static, zero backend).
   Answers come from a fixed hub-wide knowledge base. The bot NEVER invents
   facts: anything it cannot answer (exact schedules, payment details, etc.)
   routes to WhatsApp with a prefilled message.
   ========================================================================== */
(function () {
  "use strict";

  var WA_NUM = "923065015322";
  function waLink(text) {
    return "https://wa.me/" + WA_NUM + "?text=" + encodeURIComponent(text);
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---- Knowledge base: [keywords..., answer HTML, optional WhatsApp prefill] ---- */
  var RULES = [
    {
      k: ["assalam", "salam", "hello", "hi", "hey", "aoa", "good morning", "good evening", "good afternoon"],
      a: "Walaikum Assalam! \u{1F319} I can help with <b>courses</b>, <b>fees</b>, the <b>free trial</b> or <b>teachers</b>. What would you like to know?"
    },
    {
      k: ["female", "lady", "ladies", "daughter", "girl", "sister", "wife", "women"],
      a: "Yes! We have qualified <b>female teachers</b> for kids and adults. Just mention \u201Cfemale teacher\u201D when you book your free trial \u2014 there is <b>no extra charge</b>. \u{1F449} <a href=\"female-quran-teacher-online-for-kids.html\">Read our guide: female Quran teacher online for kids</a>",
      w: "Assalam-o-Alaikum! I want a FEMALE Quran teacher for my child. Please book my free trial."
    },
    {
      k: ["trial", "free", "book", "enroll", "enrol", "join", "admission", "register", "sign up", "signup"],
      a: "You get a <b>3-day free trial</b> \u2014 three full live 1-on-1 classes with a qualified tutor. No card, no obligation. \u{1F381}",
      w: "Assalam-o-Alaikum! I want to book a FREE trial class."
    },
    {
      k: ["fee", "fees", "price", "cost", "charges", "$", "plan", "discount", "payment", "pay", "much"],
      a: "Monthly plans: <b>$30</b> (2 classes/week) \u00B7 <b>$45</b> (3 classes/week) \u00B7 <b>$70</b> (5 classes/week). Sibling discount 10\u201320%. Billed monthly, cancel anytime. Exact plan details on WhatsApp \u{1F60A}",
      w: "Assalam-o-Alaikum! I want fee details for online Quran classes."
    },
    {
      k: ["contact", "whatsapp", "number", "phone", "email", "human", "agent", "person", "call", "talk", "speak", "reach"],
      a: "Reach our team 24/7 on WhatsApp: <b>+92 306 5015322</b> \u2014 a real person replies, usually within minutes. \u{1F60A} You can also use our <a href=\"contact.html\">contact page</a>.",
      w: "Assalam-o-Alaikum! I have a question about QuranPro."
    },
    {
      k: ["how", "process", "work", "steps"],
      a: "Simple 3 steps: 1\uFE0F\u20E3 Book a free trial on WhatsApp \u00B7 2\uFE0F\u20E3 Get matched with a qualified male or female tutor \u00B7 3\uFE0F\u20E3 Attend live 1-on-1 classes (Zoom / WhatsApp / Google Meet) and receive monthly progress reports. \u{1F4C8}"
    },
    {
      k: ["hifz", "hafiz", "hafiza", "memoriz", "memoris"],
      a: "For Quran memorization, visit our specialized academy \u{1F449} <a href=\"https://hifz-academy-9cq.pages.dev/\" target=\"_blank\" rel=\"noopener\">HifzPro</a> \u2014 proven Sabaq, Sabqi &amp; Manzil revision system, 1-on-1 with qualified tutors."
    },
    {
      k: ["tajweed", "recit", "qaida", "noorani", "nazra", "qiraat", "qirat", "tilawat", "makhraj", "pronunciation", "read quran", "learn to read", "reading"],
      a: "For recitation &amp; Tajweed (Noorani Qaida \u2192 Nazra \u2192 advanced Tajweed), see our specialized academy \u{1F449} <a href=\"https://quran-recitation-5z5.pages.dev/\" target=\"_blank\" rel=\"noopener\">TajweedPro</a>."
    },
    {
      k: ["arabic"],
      a: "For the Arabic language (read, write &amp; speak), see our specialized academy \u{1F449} <a href=\"https://arabic-language.pages.dev/\" target=\"_blank\" rel=\"noopener\">ArabiPro</a>."
    },
    {
      k: ["alim", "alimah", "darse", "nizami", "scholar", "fiqh", "hadith", "tafseer", "tafsir", "sarf", "nahw", "islamic studies"],
      a: "For classical Islamic scholarship (Sarf, Nahw, Fiqh, Hadith), see our specialized academy \u{1F449} <a href=\"https://darse-nizami.pages.dev/\" target=\"_blank\" rel=\"noopener\">AlimPro</a>."
    },
    {
      k: ["translation", "translate", "meaning", "understand quran"],
      a: "We teach <b>Quran Translation</b> 1-on-1 right from this hub. Message us on WhatsApp and our team will share the course details and book your free trial. \u{1F60A}",
      w: "Assalam-o-Alaikum! I want details about the Quran Translation course."
    },
    {
      k: ["course", "courses", "subject", "program", "programme", "what do you offer", "offer"],
      a: "We offer <b>6 courses</b>, all live 1-on-1: \u{1F4D6} Noorani Qaida \u00B7 \u{1F4D7} Nazra \u00B7 \u{1F524} Arabic Language \u00B7 \u{1F9E0} Hifz \u00B7 \u{1F4D8} Translation \u00B7 \u{1F4DC} Tafseer. For kids &amp; adults, male &amp; female teachers. Which one interests you?"
    },
    {
      k: ["class", "classes", "lesson", "lessons"],
      a: "Classes are <b>live 1-on-1</b> (one teacher, one student) on video \u2014 30 minutes each. You choose the days and time; we teach across all timezones, including weekends. Want the 3-day free trial? \u{1F381}",
      w: "Assalam-o-Alaikum! I want to book a FREE trial class."
    },
    {
      k: ["timing", "time", "schedule", "slot", "when", "weekend", "weekday", "morning", "evening", "night"],
      a: "Timings are fully flexible \u2014 we teach across <b>all timezones</b> (USA, UK, Canada, Australia, Gulf, Pakistan), including <b>weekends</b>. Pick any slot that suits your family. \u{1F60A}",
      w: "Assalam-o-Alaikum! I want to know the available class timings."
    },
    {
      k: ["age", "kid", "child", "children", "son", "old", "baby", "toddler", "teen", "teenager", "adult", "beginner", "new muslim", "revert", "myself", "mother", "father", "parent"],
      a: "Kids can start at <b>age 4+</b> (short 30-min classes for little ones). <b>Adults</b> and <b>new Muslims</b> are warmly welcome too \u2014 complete beginners start with Noorani Qaida."
    },
    {
      k: ["device", "phone", "mobile", "laptop", "tablet", "computer", "ipad", "internet", "zoom", "meet", "skype", "app", "whatsapp video", "need"],
      a: "You only need a <b>phone, tablet or laptop</b> with internet. Classes run live on <b>Zoom, WhatsApp video or Google Meet</b> \u2014 whichever is easiest for your family."
    },
    {
      k: ["progress", "report", "track", "improve", "update", "result"],
      a: "You get <b>monthly written progress reports</b> (lessons, milestones, next goals) plus quick WhatsApp updates after classes. You always know how your child is doing. \u{1F4CA}"
    },
    {
      k: ["usa", "uk", "canada", "australia", "dubai", "uae", "qatar", "saudi", "country", "countries", "pakistan", "abroad", "timezone", "malaysia", "europe", "america"],
      a: "We teach families <b>worldwide</b> \u2014 USA, UK, Canada, Australia, Gulf, Pakistan &amp; beyond \u2014 with class timings set to your timezone. \u{1F30D}"
    },
    {
      k: ["thank", "shukriya", "jazak", "great", "nice", "awesome", "perfect", "ok"],
      a: "You\u2019re most welcome! \u{1F90D} Anything else \u2014 courses, fees or the free trial?"
    }
  ];

  var FALLBACK = {
    a: "I want to give you the right answer \u{1F60A} \u2014 let me connect you with our team on WhatsApp. They reply within minutes.",
    w: "Assalam-o-Alaikum! I have a question about QuranPro."
  };

  function kwHit(t, kw) {
    // Short words ("hi", "uk") must match on word boundaries so they don't
    // fire inside longer words ("hifz", "dukan").
    if (/^[a-z0-9]+$/.test(kw) && kw.length <= 3) {
      return new RegExp("\\b" + kw + "\\b").test(t);
    }
    return t.indexOf(kw) !== -1;
  }

  function findAnswer(text) {
    var t = " " + text.toLowerCase() + " ";
    var best = null, bestScore = 0;
    for (var i = 0; i < RULES.length; i++) {
      var score = 0, r = RULES[i];
      for (var j = 0; j < r.k.length; j++) {
        if (kwHit(t, r.k[j])) score++;
      }
      if (score > bestScore) { bestScore = score; best = r; }
    }
    return bestScore > 0 ? best : FALLBACK;
  }

  var fab, panel, body, input, send, closeBtn, badge, quick, greeted = false;

  function addMsg(html, isUser) {
    var d = document.createElement("div");
    d.className = "cb-msg" + (isUser ? " user" : "");
    d.innerHTML = html;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }

  function botSay(rule) {
    var html = rule.a;
    if (rule.w) {
      html += "<br><a class=\"cb-wa-btn\" href=\"" + waLink(rule.w) + "\" target=\"_blank\" rel=\"noopener\">\u{1F4AC} Continue on WhatsApp</a>";
    }
    // Typing feel, then the real answer
    var typing = document.createElement("div");
    typing.className = "cb-msg";
    typing.textContent = "\u2022\u2022\u2022";
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
    setTimeout(function () {
      typing.remove();
      addMsg(html, false);
    }, 450);
  }

  function handleUser(text) {
    text = (text || "").trim();
    if (!text) { input.focus(); return; }
    addMsg(esc(text), true);
    input.value = "";
    botSay(findAnswer(text));
  }

  function openPanel() {
    var qwp = document.getElementById("qwPanel");
    if (qwp) qwp.classList.remove("open"); // avoid overlapping the WhatsApp panel
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    fab.setAttribute("aria-expanded", "true");
    if (badge) badge.style.display = "none";
    if (!greeted) {
      greeted = true;
      botSay({ a: "Assalam-o-Alaikum! \u{1F319} I\u2019m the <b>QuranPro assistant</b>. Ask me about our courses, fees, free trial or teachers \u2014 or tap a button below." });
    }
    setTimeout(function () { input.focus(); }, 350);
  }

  function closePanel() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    fab.setAttribute("aria-expanded", "false");
  }

  function init() {
    fab = document.getElementById("cbFab");
    panel = document.getElementById("cbPanel");
    if (!fab || !panel) return; // widget markup not on this page
    body = document.getElementById("cbBody");
    input = document.getElementById("cbInput");
    send = document.getElementById("cbSend");
    closeBtn = document.getElementById("cbClose");
    badge = document.getElementById("cbBadge");
    quick = document.getElementById("cbQuick");

    fab.addEventListener("click", function () {
      panel.classList.contains("open") ? closePanel() : openPanel();
    });
    closeBtn.addEventListener("click", closePanel);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });
    send.addEventListener("click", function () { handleUser(input.value); });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") handleUser(input.value); });
    var chips = quick ? quick.querySelectorAll("button[data-cb]") : [];
    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener("click", function () { handleUser(chip.getAttribute("data-cb")); });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
