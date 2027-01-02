/* Shared State, Navigation & Helpers for TOEIC Practice Multi-Page App
 * Uses the exact same localStorage key ("toeic_multi_v1") as toeic-reading-practice.html
 * so all progress stays 100% synced across every page.
 */
(function () {
  const LS = "toeic_multi_v1";
  const VOICE_ACCENT_KEY = "toeic_voice_accent";
  const SRS_INTERVALS = [1, 3, 7, 14, 30];

  function getVoiceAccent() {
    try {
      const v = localStorage.getItem(VOICE_ACCENT_KEY);
      return v === "uk" ? "uk" : "us";
    } catch (e) { return "us"; }
  }
  function setVoiceAccent(acc) {
    const v = acc === "uk" ? "uk" : "us";
    try { localStorage.setItem(VOICE_ACCENT_KEY, v); } catch (e) { }
    return v;
  }

  function formatIpa(ipa) {
    if (!ipa) return "";
    return String(ipa)
      .replace(/ɫ/g, "l")
      .replace(/ɹ/g, "r")
      .replace(/ɝ/g, "ɜːr")
      .replace(/ɚ/g, "ər")
      .replace(/ɡ/g, "g")
      .replace(/ːː/g, "ː")
      .trim();
  }

  function getWordIpa(word, accent) {
    const k = String(word || "").trim().toLowerCase();
    const acc = accent || getVoiceAccent();
    const aud = (window.ETS2027_AUDIO && window.ETS2027_AUDIO[k]) || null;
    if (aud) {
      if (acc === "uk" && aud.ipaUk) return formatIpa(aud.ipaUk);
      if (aud.ipaUs) return formatIpa(aud.ipaUs);
    }
    const fallback = (window.ETS2027_IPA && window.ETS2027_IPA[k]) || "";
    return formatIpa(fallback);
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function todayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function fmtShortVN(iso) {
    if (!iso) return "";
    const p = String(iso).split("-");
    return p.length === 3 ? (p[2] + "/" + p[1]) : iso;
  }

  function loadRoot() {
    let r = {};
    try { r = JSON.parse(localStorage.getItem(LS) || "{}") || {}; } catch (e) { r = {}; }
    if (!r.decks || typeof r.decks !== "object") r.decks = {};
    if (!r.ets2027Progress || typeof r.ets2027Progress !== "object") r.ets2027Progress = {};
    if (!r.lcProgress || typeof r.lcProgress !== "object") r.lcProgress = { test: {}, cloze: {}, sentence: {}, shadow: {} };
    if (!r.lcProgress.test) r.lcProgress.test = {};
    if (!r.lcProgress.cloze) r.lcProgress.cloze = {};
    if (!r.lcProgress.sentence) r.lcProgress.sentence = {};
    if (!r.lcProgress.shadow) r.lcProgress.shadow = {};
    if (!r.roadmap60 || typeof r.roadmap60 !== "object") r.roadmap60 = { checks: {}, quiz: {} };
    if (!r.roadmap60.checks) r.roadmap60.checks = {};
    if (!r.roadmap60.quiz) r.roadmap60.quiz = {};
    if (!r.studyStreak || typeof r.studyStreak !== "object") r.studyStreak = { count: 0, best: 0, lastDate: "" };
    return r;
  }

  let _diskSaveTimer = null;
  let _diskSynced = false;

  function _countProgressWeight(obj) {
    if (!obj || typeof obj !== "object") return 0;
    let w = Object.keys(obj.mistakes || {}).length
      + Object.keys(obj.vocabProgress || {}).length
      + Object.keys(obj.ets2027Progress || {}).length
      + Object.keys((obj.roadmap60 && obj.roadmap60.checks) || {}).length * 5;
    const lp = obj.lcProgress || {};
    w += Object.keys(lp.cloze || {}).length + Object.keys(lp.sentence || {}).length + Object.keys(lp.shadow || {}).length;
    Object.values(obj.decks || {}).forEach(dk => { w += Object.keys((dk && dk.answers) || {}).length; });
    return w;
  }

  function _postToDisk(r, useBeacon) {
    if (location.protocol !== "http:" && location.protocol !== "https:") return;
    const payload = JSON.stringify({ exportedAt: new Date().toISOString(), data: r });
    try {
      if (useBeacon && navigator.sendBeacon) {
        navigator.sendBeacon("/api/progress", new Blob([payload], { type: "application/json" }));
        return;
      }
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload
      }).catch(() => {});
    } catch (e) { }
  }

  function saveRoot(r) {
    if (r && typeof r === "object") r.savedAt = Date.now();
    try { localStorage.setItem(LS, JSON.stringify(r)); } catch (e) { }
    clearTimeout(_diskSaveTimer);
    _diskSaveTimer = setTimeout(() => _postToDisk(r, false), 350);
  }

  function syncFromDisk() {
    if (_diskSynced || (location.protocol !== "http:" && location.protocol !== "https:")) return;
    _diskSynced = true;
    fetch("/api/progress", { cache: "no-store" })
      .then(res => res.ok ? res.json() : null)
      .then(j => {
        if (!j || !j.ok || !j.exists || !j.payload) return;
        const diskData = (j.payload && typeof j.payload.data === "object") ? j.payload.data : j.payload;
        if (!diskData || typeof diskData !== "object") return;
        const localData = loadRoot();
        const diskW = _countProgressWeight(diskData);
        const localW = _countProgressWeight(localData);
        const diskTs = Number(diskData.savedAt || 0);
        const localTs = Number(localData.savedAt || 0);
        if (diskW > localW || (diskW === localW && diskTs > localTs)) {
          try { localStorage.setItem(LS, JSON.stringify(diskData)); } catch (e) { }
          const guardKey = "toeic_hydrated_" + diskW + "_" + diskTs;
          if (!sessionStorage.getItem(guardKey)) {
            sessionStorage.setItem(guardKey, "1");
            location.reload();
          }
        }
      })
      .catch(() => {});
  }

  window.addEventListener("pagehide", () => {
    if (_diskSaveTimer) {
      clearTimeout(_diskSaveTimer);
      _diskSaveTimer = null;
      _postToDisk(loadRoot(), true);
    }
  });

  function touchStreak(r) {
    const today = todayISO();
    const st = r.studyStreak || (r.studyStreak = { count: 0, best: 0, lastDate: "" });
    if (st.lastDate === today) return st;
    const y = new Date(); y.setDate(y.getDate() - 1);
    const yISO = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
    st.count = (st.lastDate === yISO) ? ((st.count || 0) + 1) : 1;
    st.best = Math.max(st.best || 0, st.count);
    st.lastDate = today;
    return st;
  }

  function isWordDue(prog) {
    return !!(prog && prog.nextReview && prog.nextReview <= Date.now());
  }

  function setVocabProg(r, key, patch) {
    const cur = Object.assign({ status: "new", starred: false, right: 0, wrong: 0, lastSeen: 0, srsLv: 0, nextReview: 0 }, r.ets2027Progress[key]);
    Object.assign(cur, patch, { lastSeen: Date.now() });
    if (patch && patch.status === "mastered") {
      cur.srsLv = Math.min(SRS_INTERVALS.length, (cur.srsLv || 0) + 1);
      cur.nextReview = Date.now() + SRS_INTERVALS[Math.max(0, cur.srsLv - 1)] * 86400000;
      touchStreak(r);
    } else if (patch && patch.status === "learning") {
      cur.srsLv = 0;
      cur.nextReview = Date.now() + 86400000;
      touchStreak(r);
    }
    r.ets2027Progress[key] = cur;
    saveRoot(r);
    return cur;
  }

  // === Explicit Voice Selection & Dictionary-Grade MP3 Audio Engine ===
  let _voicesCache = [];
  let _speakTimer = null;
  let _sharedAudio = null;
  let _activeBtnRestore = null;

  function _refreshVoices() {
    try {
      if ("speechSynthesis" in window) {
        const list = window.speechSynthesis.getVoices();
        if (list && list.length) _voicesCache = list;
      }
    } catch (e) { }
    return _voicesCache;
  }
  _refreshVoices();
  try {
    if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", _refreshVoices);
    }
  } catch (e) { }

  function pickBestVoice(accent) {
    const voices = _refreshVoices();
    if (!voices || !voices.length) return null;
    const acc = accent === "uk" ? "uk" : "us";
    const norm = v => String((v && v.lang) || "").toLowerCase().replace("_", "-");
    const name = v => String((v && v.name) || "").toLowerCase();

    const enUS = voices.filter(v => norm(v).startsWith("en-us"));
    const enGB = voices.filter(v => norm(v).startsWith("en-gb"));
    const enAny = voices.filter(v => norm(v).startsWith("en"));

    const matchName = (arr, patterns) => {
      for (const p of patterns) {
        const found = arr.find(v => name(v).includes(p));
        if (found) return found;
      }
      return null;
    };

    if (acc === "uk") {
      return matchName(enGB, ["google uk english", "microsoft libby", "microsoft sonia", "microsoft hazel", "daniel", "serena"])
        || enGB[0]
        || matchName(enUS, ["google us english", "microsoft aria", "microsoft jenny", "microsoft zira", "samantha"])
        || enUS[0]
        || enAny[0]
        || null;
    }
    return matchName(enUS, ["google us english", "microsoft aria", "microsoft jenny", "microsoft zira", "samantha", "alex"])
      || enUS[0]
      || matchName(enGB, ["google uk english", "microsoft libby", "microsoft sonia", "daniel"])
      || enGB[0]
      || enAny[0]
      || null;
  }

  function _clearActiveBtn() {
    if (typeof _activeBtnRestore === "function") {
      try { _activeBtnRestore(); } catch (e) { }
      _activeBtnRestore = null;
    }
  }

  function _markBtnPlaying(btnEl) {
    _clearActiveBtn();
    if (!btnEl || !(btnEl instanceof HTMLElement)) return () => {};
    const origText = btnEl.textContent;
    const origDisabled = btnEl.disabled;
    btnEl.classList.add("is-speaking");
    btnEl.disabled = true;
    if (origText.trim().length <= 3) btnEl.textContent = "🔊…";
    else if (!origText.includes("Đang đọc")) btnEl.textContent = "🔊 Đang đọc...";
    const restore = () => {
      btnEl.classList.remove("is-speaking");
      btnEl.disabled = origDisabled;
      btnEl.textContent = origText;
      if (_activeBtnRestore === restore) _activeBtnRestore = null;
    };
    _activeBtnRestore = restore;
    return restore;
  }

  function stopAllAudio() {
    clearTimeout(_speakTimer);
    if (_sharedAudio) {
      try { _sharedAudio.pause(); _sharedAudio.currentTime = 0; } catch (e) { }
    }
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) { }
    _clearActiveBtn();
  }

  function speak(text, rate, btnEl, accent) {
    const clean = String(text || "").trim();
    if (!clean) return;
    // Fixed audio files first: sentence map, then human vocab recording.
    const fileSrc = (window.SENTENCE_AUDIO && window.SENTENCE_AUDIO[clean])
      || ((window.ETS2027_AUDIO && window.ETS2027_AUDIO[clean.toLowerCase()]) || {}).us;
    if (fileSrc) {
      stopAllAudio();
      const restore = _markBtnPlaying(btnEl);
      try {
        if (!_sharedAudio) _sharedAudio = new Audio();
        const au = _sharedAudio;
        au.onended = null; au.onerror = null;
        au.src = fileSrc;
        au.currentTime = 0;
        au.playbackRate = Math.max(0.6, Math.min(1.4, Number(rate) || 0.95));
        try { au.preservesPitch = true; } catch (e) { }
        const guard = setTimeout(restore, 30000);
        au.onended = () => { clearTimeout(guard); restore(); };
        au.onerror = () => { clearTimeout(guard); restore(); showToast("⚠️ Không tải được file audio.", "warn"); };
        const pr = au.play();
        if (pr && pr.catch) pr.catch(() => { clearTimeout(guard); restore(); });
      } catch (e) { restore(); }
      return;
    }
    stopAllAudio();
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ đọc phát âm (speechSynthesis).", "warn");
      return;
    }
    const acc = accent || getVoiceAccent();
    const voice = pickBestVoice(acc);
    if (!voice) {
      showToast("⚠️ Máy chưa có giọng tiếng Anh (en-US/en-GB). Hãy kiểm tra cài đặt giọng đọc hệ thống.", "warn");
    }
    const restore = _markBtnPlaying(btnEl);
    _speakTimer = setTimeout(() => {
      try {
        const utt = new SpeechSynthesisUtterance(clean);
        if (voice) {
          utt.voice = voice;
          utt.lang = voice.lang || (acc === "uk" ? "en-GB" : "en-US");
        } else {
          utt.lang = acc === "uk" ? "en-GB" : "en-US";
        }
        utt.rate = Math.max(0.6, Math.min(1.4, Number(rate) || 0.95));
        const guard = setTimeout(restore, Math.max(4000, clean.length * 140));
        utt.onend = () => { clearTimeout(guard); restore(); };
        utt.onerror = () => { clearTimeout(guard); restore(); };
        window.speechSynthesis.speak(utt);
      } catch (e) {
        restore();
      }
    }, 100);
  }

  function playWordAudio(word, opts) {
    const o = opts || {};
    const clean = String(word || "").trim();
    if (!clean) return;
    const k = clean.toLowerCase();
    const acc = o.accent || getVoiceAccent();
    const rate = Math.max(0.6, Math.min(1.4, Number(o.rate) || 1.0));
    const btnEl = o.btnEl || null;
    const entry = (window.ETS2027_AUDIO && window.ETS2027_AUDIO[k]) || null;
    // Default is ALWAYS US; only use UK when user explicitly chose UK and UK recording exists
    const src = entry ? ((acc === "uk" && entry.uk) ? entry.uk : entry.us) : "";

    if (!src) {
      speak(clean, rate < 0.9 ? 0.8 : 0.95, btnEl, acc);
      return;
    }

    stopAllAudio();
    const restore = _markBtnPlaying(btnEl);
    try {
      if (!_sharedAudio) _sharedAudio = new Audio();
      const au = _sharedAudio;
      au.onended = null;
      au.onerror = null;
      au.src = src;
      au.currentTime = 0;
      au.playbackRate = rate;
      try {
        au.preservesPitch = true;
        au.mozPreservesPitch = true;
        au.webkitPreservesPitch = true;
      } catch (e) { }
      const guard = setTimeout(restore, 12000);
      au.onended = () => { clearTimeout(guard); restore(); };
      au.onerror = () => {
        clearTimeout(guard);
        restore();
        showToast("⚠️ Không tải được file audio '" + clean + "' — đang đọc máy thay thế.", "warn");
        speak(clean, rate < 0.9 ? 0.8 : 0.95, btnEl, acc);
      };
      const pr = au.play();
      if (pr && pr.catch) {
        pr.catch(() => {
          clearTimeout(guard);
          restore();
          speak(clean, rate < 0.9 ? 0.8 : 0.95, btnEl, acc);
        });
      }
    } catch (e) {
      restore();
      speak(clean, rate < 0.9 ? 0.8 : 0.95, btnEl, acc);
    }
  }

  let toastTimer = null;
  function showToast(msg, kind) {
    let el = document.getElementById("appToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "appToast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.className = "show" + (kind ? (" " + kind) : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = ""; }, 2600);
  }

  function applyTheme(r) {
    const th = (r && r.theme) || localStorage.getItem("toeic_theme") || "light";
    document.documentElement.setAttribute("data-theme", th);
    return th;
  }

  function toggleTheme() {
    const r = loadRoot();
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    const next = cur === "dark" ? "light" : "dark";
    r.theme = next;
    localStorage.setItem("toeic_theme", next);
    saveRoot(r);
    document.documentElement.setAttribute("data-theme", next);
    const btn = document.getElementById("appThemeBtn");
    if (btn) btn.textContent = next === "dark" ? "☀️" : "🌙";
  }

  function getScoreInfo(r) {
    let right = 0, total = 0;
    // 1) Count ETS 2027 Vocab actual recall checks (right vs wrong)
    Object.values((r && r.ets2027Progress) || {}).forEach(v => {
      if (!v) return;
      right += Number(v.right || 0);
      total += Number(v.right || 0) + Number(v.wrong || 0);
    });
    // 2) Count Roadmap 60-day quiz actual right vs total answered (when roadmap data loaded)
    const rmDays = (window.TOEIC_ROADMAP_60 && window.TOEIC_ROADMAP_60.days) || [];
    const rmQuiz = (r && r.roadmap60 && r.roadmap60.quiz) || {};
    rmDays.forEach(d => {
      const ansMap = rmQuiz[String(d.day)] || {};
      (d.quiz || []).forEach((q, i) => {
        if (ansMap[String(i)] !== undefined) {
          total++;
          if (ansMap[String(i)] === q.ans) right++;
        }
      });
    });
    // 3) Count Listening Cloze/Sentence accuracy scores (actual graded attempts)
    const lp = (r && r.lcProgress) || {};
    ["cloze", "sentence"].forEach(k => {
      Object.values(lp[k] || {}).forEach(rec => {
        if (rec && typeof rec.acc === "number") {
          total += 5;
          right += Math.round((rec.acc / 100) * 5);
        }
      });
    });

    const acc = total > 0 ? (right / total) : 0;
    const lowConfidence = total < 20;
    // Honest accuracy-based TOEIC estimate (100..900 scale), never inflated by mere checkbox ticks
    const score = total === 0 ? 0 : Math.max(100, Math.min(900, Math.round(100 + acc * 750)));
    const label = total === 0
      ? "Chưa có bài chấm"
      : (lowConfidence ? ("~" + score + "đ (mới " + total + " câu · độ tin cậy thấp)") : ("~" + score + "đ (" + Math.round(acc * 100) + "% đúng)"));
    return { score, right, total, accuracy: Math.round(acc * 100), lowConfidence, label };
  }

  function getEstimatedScore(r) {
    return getScoreInfo(r).score;
  }

  function renderShell(activePage) {
    syncFromDisk();
    const r = loadRoot();
    const th = applyTheme(r);
    const navItems = [
      { id: "home", href: "index.html", ic: "🏠", label: "Trang chủ" },
      { id: "roadmap", href: "roadmap.html", ic: "🗺️", label: "Lộ trình" },
      { id: "vocab", href: "vocab.html", ic: "📘", label: "Từ vựng" },
      { id: "listening", href: "listening.html", ic: "🎧", label: "Luyện nghe" },
      { id: "practice", href: "practice.html", ic: "📄", label: "Luyện đề" }
    ];

    // Topbar (slim, single-row)
    const top = document.createElement("header");
    top.className = "app-topbar";
    top.innerHTML =
      '<div class="app-topbar-in">'
      + '<a class="app-brand" href="index.html"><span>🎯 TOEIC 550+</span><span class="app-brand-badge">ETS 2027</span></a>'
      + '<nav class="app-nav" aria-label="Điều hướng chính">'
      + navItems.map(n => '<a href="' + n.href + '" class="' + (n.id === activePage ? 'active' : '') + '">' + n.label + '</a>').join("")
      + '</nav>'
      + '<div class="app-top-acts">'
      + '<button type="button" class="app-theme-btn" id="appThemeBtn" title="Đổi giao diện Sáng/Tối" aria-label="Đổi giao diện Sáng/Tối">' + (th === "dark" ? "☀️" : "🌙") + '</button>'
      + '</div></div>';
    document.body.prepend(top);
    document.getElementById("appThemeBtn").onclick = toggleTheme;

    // Floating Return-to-Roadmap bar when navigated from a Roadmap Ca
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("from") === "roadmap" && activePage !== "roadmap") {
      const day = parseInt(sp.get("day") || "1", 10) || 1;
      const taskId = sp.get("taskId") || "";
      const caIdx = parseInt(sp.get("caIdx") || "0", 10) || 0;
      const block = sp.get("block") || ("Ca " + (caIdx + 1));
      const bar = document.createElement("div");
      bar.className = "rm-return-bar";
      bar.innerHTML =
        '<div><strong>📍 Đang học: Ngày ' + day + ' · ' + escHtml(block) + '</strong></div>'
        + '<div style="display:flex;gap:8px;align-items:center">'
        + '<button type="button" class="btn-done" id="shellDoneCaBtn">✅ Xong Ca này &amp; Về Lộ trình</button>'
        + '<a class="btn-back" href="roadmap.html?day=' + day + '&ca=' + caIdx + '">← Quay lại</a>'
        + '</div>';
      top.insertAdjacentElement("afterend", bar);
      document.getElementById("shellDoneCaBtn").onclick = () => {
        const cur = loadRoot();
        if (taskId) cur.roadmap60.checks[taskId] = true;
        touchStreak(cur);
        saveRoot(cur);
        window.location.href = "roadmap.html?day=" + day + "&ca=" + (caIdx + 1);
      };
    }

    // Mobile Bottom Nav
    const bnav = document.createElement("nav");
    bnav.className = "app-bnav";
    bnav.setAttribute("aria-label", "Điều hướng điện thoại");
    bnav.innerHTML = navItems.map(n =>
      '<a href="' + n.href + '" class="' + (n.id === activePage ? 'active' : '') + '"><span class="ic">' + n.ic + '</span><span>' + n.label + '</span></a>'
    ).join("");
    document.body.appendChild(bnav);
  }

  window.TOEIC_APP = {
    LS, escHtml, todayISO, fmtShortVN,
    loadRoot, saveRoot, touchStreak, isWordDue, setVocabProg,
    getVoiceAccent, setVoiceAccent, formatIpa, getWordIpa,
    pickBestVoice, stopAllAudio, speak, playWordAudio,
    showToast, toggleTheme, getScoreInfo, getEstimatedScore, renderShell
  };
})();
