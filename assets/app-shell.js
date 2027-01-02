/* Shared State, Navigation & Helpers for TOEIC Practice Multi-Page App
 * Uses the exact same localStorage key ("toeic_multi_v1") as toeic-reading-practice.html
 * so all progress stays 100% synced across every page.
 */
(function () {
  const LS = "toeic_multi_v1";
  const SRS_INTERVALS = [1, 3, 7, 14, 30];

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

  function speak(text, rate) {
    try {
      if (!("speechSynthesis" in window)) {
        showToast("Trình duyệt không hỗ trợ đọc phát âm offline.", "warn");
        return;
      }
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(String(text || ""));
      utt.lang = "en-US";
      utt.rate = Math.max(0.5, Math.min(1.4, Number(rate) || 0.92));
      window.speechSynthesis.speak(utt);
    } catch (e) { }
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

  function getEstimatedScore(r) {
    const checks = (r.roadmap60 && r.roadmap60.checks) || {};
    const doneTasks = Object.values(checks).filter(Boolean).length;
    const mastered = Object.values(r.ets2027Progress || {}).filter(v => v && v.status === "mastered").length;
    const lp = r.lcProgress || {};
    const lcDone = Object.values(lp.cloze || {}).filter(v => v && v.done).length
      + Object.values(lp.sentence || {}).filter(v => v && v.done).length
      + Object.values(lp.shadow || {}).filter(v => v && v.done).length;
    const rmBoost = Math.min(200, Math.round((doneTasks / 420) * 200));
    const vBoost = Math.min(90, Math.round(mastered / 10));
    const lBoost = Math.min(60, Math.round(lcDone / 3));
    return Math.min(750, 200 + rmBoost + vBoost + lBoost);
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
    speak, showToast, toggleTheme, getEstimatedScore, renderShell
  };
})();
