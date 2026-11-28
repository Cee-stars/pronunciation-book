/* Pronunciation Book — 崩れた英語の音を聞き取る練習アプリ
   手順: 1 カタカナで書く → 2 スクリプト確認 → 3 音の変化を説明 → 4 まねして言う */
(function () {
  "use strict";

  var STORE = "pb.store.v1";
  var PROG = "pb.progress.v1";
  var REPS_TARGET = 3;

  /* ---------- storage ---------- */

  function todayISO() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  // 保存形式: { days: [ {date, rules[], tables[], sentences[]} ] }
  // seed の知識は常に取り込み、ユーザー登録分とマージする。
  function loadStore() {
    var saved = read(STORE, { days: [] });
    var seed = (window.PB_SEED && window.PB_SEED.days) || [];
    var byDate = {};
    function slot(date) {
      if (!byDate[date]) byDate[date] = { date: date, rules: [], tables: [], sentences: [] };
      return byDate[date];
    }
    seed.concat(saved.days || []).forEach(function (day) {
      var d = slot(day.date);
      (day.rules || []).forEach(function (r) { if (d.rules.indexOf(r) === -1) d.rules.push(r); });
      (day.tables || []).forEach(function (t) { d.tables.push(t); });
      (day.sentences || []).forEach(function (s) {
        if (!d.sentences.some(function (x) { return x.id === s.id; })) d.sentences.push(s);
      });
    });
    var days = Object.keys(byDate).sort().reverse().map(function (k) { return byDate[k]; });
    return { days: days };
  }

  function saveUserDay(date, patch) {
    var saved = read(STORE, { days: [] });
    var day = (saved.days || []).filter(function (d) { return d.date === date; })[0];
    if (!day) {
      day = { date: date, rules: [], tables: [], sentences: [] };
      saved.days = (saved.days || []).concat([day]);
    }
    if (patch.sentence) day.sentences.push(patch.sentence);
    (patch.rules || []).forEach(function (r) { if (day.rules.indexOf(r) === -1) day.rules.push(r); });
    write(STORE, saved);
  }

  function deleteSentence(date, id) {
    var saved = read(STORE, { days: [] });
    (saved.days || []).forEach(function (d) {
      if (d.date === date) d.sentences = (d.sentences || []).filter(function (s) { return s.id !== id; });
    });
    write(STORE, saved);
  }

  function isUserSentence(date, id) {
    var saved = read(STORE, { days: [] });
    return (saved.days || []).some(function (d) {
      return d.date === date && (d.sentences || []).some(function (s) { return s.id === id; });
    });
  }

  function progress() { return read(PROG, {}); }

  function markDone(id) {
    var p = progress();
    p[id] = { count: ((p[id] && p[id].count) || 0) + 1, last: todayISO() };
    write(PROG, p);
  }

  /* ---------- speech ----------
     読み上げは瞬間英作文アプリと同じ assets/speech.js（window.SUNKAN_SPEECH）に任せる。
     声の選び方・iOS の解錠・途中で止まる端末の面倒はぜんぶ向こうに入っている。
     ここで渡すのは**英語だけ**。日本語は混ざっても落として読ませない。 */

  var SP = window.SUNKAN_SPEECH || null;
  var AI = window.PB_AIVOICE || null;
  var refreshAiUsage = function () {};   // 設定を開いたときに差し替わる

  /** 英語以外（かな・漢字・全角記号）を落とす。知識に日本語が混ざっても英語だけ鳴らすため */
  function englishOnly(text) {
    return String(text == null ? "" : text)
      .replace(/[\u3000-\u303f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function speechProblem(msg) {
    var box = $("#voice-status");
    if (!box) return;
    box.textContent = msg;
    box.classList.add("bad");
  }

  function speechNote(msg) {
    var box = $("#voice-status");
    if (!box) return;
    box.textContent = msg;
    box.classList.remove("bad");
  }

  /** 端末の声で鳴らす */
  function deviceSay(clean, rate, onend) {
    if (!SP || !SP.supported()) {
      speechProblem("この端末では読み上げが使えません。発音記号とカタカナで練習してください。");
      return;
    }
    SP.speak(clean, {
      lang: "en-US",
      rate: rate,
      onend: typeof onend === "function" ? onend : null,
      onerror: function (info) { speechProblem(info && info.message ? info.message : "音が出ませんでした。"); }
    });
  }

  /**
   * 英語を鳴らす。AI の音声が入っていればそちらを先に試し、
   * 鳴らせなかったときだけ端末の声に戻す（瞬間英作文と同じ戻り方）。
   */
  function say(text, rate, onend) {
    var clean = englishOnly(text);
    if (!clean) return;
    var box = $("#voice-status");
    if (box) { box.textContent = ""; box.classList.remove("bad"); }

    if (AI && AI.enabled() && AI.supported()) {
      if (SP && SP.supported()) SP.cancel();   // 二重に鳴らさない
      AI.wake();
      AI.speak(clean, rate, {
        onend: onend,
        onstatus: function (msg) { speechNote(msg); refreshAiUsage(); }
      }).then(function (played) {
        if (!played) deviceSay(clean, rate, onend);
      }, function () { deviceSay(clean, rate, onend); });
      return;
    }
    if (AI) AI.stop();
    deviceSay(clean, rate, onend);
  }

  /** 瞬間英作文と同じく、普通 → 普通 → ゆっくり を鳴り終わりでつなぐ（重ならない） */
  function sayThrice(text) {
    say(text, 1, function () {
      say(text, 1, function () { say(text, 0.75); });
    });
  }

  function audioRow(text, opts) {
    var wrap = el("div", "audio-row");
    wrap.appendChild(btn("▶ 再生", "audio", function () { say(text, 1); }));
    wrap.appendChild(btn("▶ ゆっくり", "audio", function () { say(text, 0.6); }));
    if (opts && opts.loop) {
      wrap.appendChild(btn("▶▶ 3回続けて", "audio", function () { sayThrice(text); }));
    }
    return wrap;
  }

  /** 声の一覧。端末によっては遅れて届くので、届いたら並べ直す */
  function setupVoicePicker() {
    var sel = $("#voice-select"), status = $("#voice-status");
    if (!sel) return;
    if (!SP || !SP.supported()) {
      sel.disabled = true;
      speechProblem("この端末では読み上げが使えません。");
      return;
    }
    function fill() {
      var list = SP.voices();
      var chosen = SP.chosenVoice();
      sel.innerHTML = "";
      var auto = el("option", null, "おまかせ（自動で良い声を選ぶ）" + (SP.voiceName() ? "：" + SP.voiceName() : ""));
      auto.value = "";
      sel.appendChild(auto);
      list.forEach(function (v) {
        var o = el("option", null, v.name + "（" + v.lang + "）");
        o.value = v.id;
        sel.appendChild(o);
      });
      sel.value = chosen || "";
      if (!list.length && status) status.textContent = "英語の声が見つかりません。端末の設定から英語の声を追加してください。";
    }
    fill();
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (SP.ready() || tries > 10) { fill(); clearInterval(timer); }
    }, 400);
    sel.addEventListener("change", function () {
      SP.setVoice(sel.value);
      fill();
      say("How much does this cost?", 1);
    });
    var test = $("#voice-test");
    if (test) test.addEventListener("click", function () { say("How much does this cost?", 1); });
    SP.onProblem(function (info) { speechProblem(info && info.message ? info.message : "音が出ませんでした。"); });
  }

  /** AI の音声（置き場で作った音）の設定 */
  function setupAiVoice() {
    var chk = $("#opt-ai-voice"), url = $("#cf-url"), room = $("#cf-room"),
        save = $("#cf-save"), clear = $("#cf-clear"), usage = $("#cf-usage");
    if (!chk) return;
    if (!AI || !AI.supported()) {
      chk.disabled = true;
      if (usage) usage.textContent = "この端末では音をためられないので使えません。";
      return;
    }
    function showUsage() {
      AI.usage().then(function (u) {
        usage.textContent = "ためた音：" + u.count + "個 / " + AI.humanBytes(u.bytes);
      });
    }
    refreshAiUsage = showUsage;   // 音が増えたら呼ばれる
    chk.checked = AI.enabled();
    url.value = AI.url();
    room.value = AI.code();
    showUsage();

    chk.addEventListener("change", function () {
      AI.setEnabled(chk.checked);
      if (!chk.checked) { speechNote("端末の声に戻しました。"); return; }
      AI.wake();
      speechNote(AI.url()
        ? "AI の音声を使います。はじめの1回だけ作るのに少しかかります。"
        : "AI の音声を使います（このアドレスの /tts を使います）。はじめの1回だけ作るのに少しかかります。");
    });
    save.addEventListener("click", function () {
      var typed = url.value.trim();
      if (typed && !/^https?:\/\//i.test(typed)) {
        speechProblem("URL が違います。https:// から始まる Worker の URL を入れてください。");
        return;
      }
      AI.setConfig(typed, room.value);
      url.value = AI.url();
      room.value = AI.code();
      speechNote(typed
        ? "置き場を保存しました。「聞いてみる」で確かめてください。"
        : "URL は空のままにしました。このアドレスの /tts を使います。");
    });
    clear.addEventListener("click", function () {
      if (!confirm("ためた音をぜんぶ消しますか？（また作り直せます）")) return;
      AI.clear().then(function () { showUsage(); speechNote("ためた音を消しました。"); });
    });
  }

  /* ---------- dom helpers ---------- */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function btn(label, cls, onClick) {
    var b = el("button", cls, label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  function $(sel) { return document.querySelector(sel); }

  /* ---------- state ---------- */

  var store = loadStore();
  var session = { date: null, queue: [], index: 0, step: 1, answer: "", reps: 0 };

  function dayFor(date) {
    return store.days.filter(function (d) { return d.date === date; })[0] || null;
  }

  /* ---------- views ---------- */

  function showView(name) {
    ["practice", "list", "add"].forEach(function (v) {
      $("#view-" + v).classList.toggle("hidden", v !== name);
    });
    document.querySelectorAll(".tab").forEach(function (t) {
      t.classList.toggle("active", t.dataset.view === name);
    });
    if (name === "list") renderList();
  }

  function initDates() {
    var sel = $("#date-select");
    sel.innerHTML = "";
    store.days.forEach(function (d) {
      var o = el("option", null, d.date + (d.date === todayISO() ? "（今日）" : ""));
      o.value = d.date;
      sel.appendChild(o);
    });
    var today = todayISO();
    sel.value = store.days.some(function (d) { return d.date === today; }) ? today
              : (store.days[0] ? store.days[0].date : "");
    sel.onchange = function () { startSession(sel.value); };
  }

  function startSession(date) {
    var day = dayFor(date);
    session = { date: date, queue: day ? day.sentences.slice() : [], index: 0, step: 1, answer: "", reps: 0 };
    var isToday = date === todayISO();
    $("#session-title").textContent = isToday ? "今日覚える知識" : date + " の知識";
    $("#session-sub").textContent = session.queue.length
      ? session.queue.length + "文 ／ 1文ずつステップ1〜4で進めます"
      : "この日に登録された知識はありません";
    renderRules(day);
    $("#session-done").classList.add("hidden");
    $("#practice-card").classList.remove("hidden");
    render();
  }

  function renderRules(day) {
    var box = $("#rules-box"), body = $("#rules-body");
    body.innerHTML = "";
    if (!day || (!day.rules.length && !day.tables.length)) { box.classList.add("hidden"); return; }
    box.classList.remove("hidden");
    if (day.rules.length) {
      var ul = el("ul");
      day.rules.forEach(function (r) { ul.appendChild(el("li", null, r)); });
      body.appendChild(ul);
    }
    (day.tables || []).forEach(function (t) { body.appendChild(buildTable(t.headers, t.rows, t.title)); });
  }

  function buildTable(headers, rows, title) {
    var wrap = el("div");
    if (title) wrap.appendChild(el("p", "small muted", title));
    var table = el("table"), thead = el("thead"), tr = el("tr");
    headers.forEach(function (h) { tr.appendChild(el("th", null, h)); });
    thead.appendChild(tr);
    var tbody = el("tbody");
    rows.forEach(function (r) {
      var row = el("tr");
      r.forEach(function (c) { row.appendChild(el("td", null, c)); });
      tbody.appendChild(row);
    });
    table.appendChild(thead); table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function renderProgress() {
    var bar = $("#progress-bar");
    bar.innerHTML = "";
    session.queue.forEach(function (_, i) {
      bar.appendChild(el("div", "dot " + (i < session.index ? "done" : i === session.index ? "current" : "")));
    });
  }

  function stepStrip(current) {
    var labels = ["1 カタカナで書く", "2 スクリプト確認", "3 音の変化", "4 まねして言う"];
    var strip = el("div", "steps");
    labels.forEach(function (l, i) {
      var n = i + 1;
      strip.appendChild(el("span", "step " + (n === current ? "on" : n < current ? "past" : ""), l));
    });
    return strip;
  }

  function render() {
    renderProgress();
    var card = $("#practice-card");
    card.innerHTML = "";
    var s = session.queue[session.index];

    if (!s) {
      card.classList.add("hidden");
      if (session.queue.length) $("#session-done").classList.remove("hidden");
      else {
        card.classList.remove("hidden");
        card.appendChild(el("p", "muted", "「知識を登録」タブからこの日の発音知識を追加してください。"));
      }
      return;
    }

    card.appendChild(stepStrip(session.step));
    card.appendChild(el("p", "muted small", "第" + (session.index + 1) + "文 / " + session.queue.length));

    if (session.step === 1) renderStep1(card, s);
    if (session.step === 2) renderStep2(card, s);
    if (session.step === 3) renderStep3(card, s);
    if (session.step === 4) renderStep4(card, s);
  }

  /* --- ステップ1：聞こえたとおりにカタカナで書く --- */
  function renderStep1(card, s) {
    card.appendChild(el("p", "step-title", "聞こえたとおりにカタカナで書く"));
    card.appendChild(el("p", "step-hint",
      "単語の区切りは考えない。ひとかたまりの音として聞く。全部で " + s.words.length + " 語、はっきり残る音は " + (s.keep || []).length + " か所。"));
    card.appendChild(audioRow(s.english, { loop: true }));

    var box = el("div", "answer-box");
    box.appendChild(el("label", null, "聞こえたカタカナ"));
    var ta = el("textarea");
    ta.rows = 2;
    ta.placeholder = "例）エンニュラ...";
    ta.value = session.answer;
    ta.addEventListener("input", function () { session.answer = ta.value; });
    box.appendChild(ta);
    card.appendChild(box);

    var actions = el("div", "actions");
    actions.appendChild(btn("スクリプトを見る →", "primary", function () { session.step = 2; render(); }));
    card.appendChild(actions);
  }

  /* --- ステップ2：英文を見て、どの単語だったか確認 --- */
  function renderStep2(card, s) {
    card.appendChild(el("p", "step-title", "英文を見て、どの単語だったか確認する"));
    card.appendChild(el("p", "step-hint", "自分のカタカナと、実際の音の並びを見比べる。ここで「どこを取り違えたか」が分かる。"));
    card.appendChild(el("p", "english", s.english));
    card.appendChild(el("div", "ipa", "[" + s.ipa + "]"));
    card.appendChild(audioRow(s.english, { loop: true }));

    var cmp = el("div", "compare");
    var mine = el("div");
    mine.appendChild(el("span", "lbl", "あなたのカタカナ"));
    mine.appendChild(el("div", null, session.answer.trim() || "（未入力）"));
    var real = el("div");
    real.appendChild(el("span", "lbl", "聞こえ方の例"));
    real.appendChild(el("div", "kana", s.kana || "—"));
    if (s.mishearing) real.appendChild(el("div", "mishear", "空耳：" + s.mishearing));
    cmp.appendChild(mine); cmp.appendChild(real);
    card.appendChild(cmp);

    card.appendChild(el("p", "small muted", "単語と音の対応"));
    var map = el("div", "wordmap");
    s.words.forEach(function (w) {
      var chip = el("div", "chip");
      chip.appendChild(el("b", null, w.word));
      chip.appendChild(el("span", null, w.kana || w.ipa));
      map.appendChild(chip);
    });
    card.appendChild(map);

    var actions = el("div", "actions");
    actions.appendChild(btn("← もう一度聞く", "ghost", function () { session.step = 1; render(); }));
    actions.appendChild(btn("音の変化を見る →", "primary", function () { session.step = 3; render(); }));
    card.appendChild(actions);
  }

  /* --- ステップ3：どの音が消えたか・変わったかを単語ごとに --- */
  function renderStep3(card, s) {
    card.appendChild(el("p", "step-title", "どの音が消えたか・変わったかを単語ごとに見る"));
    card.appendChild(el("p", "step-hint", "同じ変化はほかの文でも何度も出てくる。パターンとして覚える。"));
    card.appendChild(el("p", "english", s.english));
    card.appendChild(el("div", "ipa", "[" + s.ipa + "]"));

    var ul = el("ul", "wordlist");
    s.words.forEach(function (w) {
      var li = el("li");
      var head = el("div");
      head.appendChild(el("b", null, w.word));
      head.appendChild(el("span", null, " → [" + w.ipa + "]" + (w.kana ? " ／ " + w.kana : "")));
      li.appendChild(head);
      if (w.change) li.appendChild(el("span", "ch", w.change));
      li.appendChild(audioRow(w.word, {}));
      ul.appendChild(li);
    });
    card.appendChild(ul);

    card.appendChild(buildTable(
      ["単語", "変化", "聞こえ方"],
      s.words.map(function (w) { return [w.word + " → [" + w.ipa + "]", w.change || "—", w.kana || "—"]; })
    ));

    if ((s.keep || []).length) {
      var keep = el("div", "keep");
      keep.appendChild(el("b", null, "はっきり残る音："));
      keep.appendChild(el("span", null, s.keep.join(" / ")));
      keep.appendChild(el("div", "small muted", "この音だけ取れれば、残りは文脈で補える。"));
      card.appendChild(keep);
    }
    if ((s.notes || []).length) {
      var notes = el("ul", "notes");
      s.notes.forEach(function (n) { notes.appendChild(el("li", null, n)); });
      card.appendChild(notes);
    }

    var actions = el("div", "actions");
    actions.appendChild(btn("← 単語の対応に戻る", "ghost", function () { session.step = 2; render(); }));
    actions.appendChild(btn("まねして言う →", "primary", function () { session.reps = 0; session.step = 4; render(); }));
    card.appendChild(actions);
  }

  /* --- ステップ4：崩れた音のとおりにまねして言う --- */
  function renderStep4(card, s) {
    card.appendChild(el("p", "step-title", "崩れた音のとおりにまねして言う"));
    card.appendChild(el("p", "step-hint", "ここが一番大事。自分で言える音は聞き取れるようになる。消える音は口の形だけ作って、声は出さない。"));
    card.appendChild(el("div", "ipa big", "[" + s.ipa + "]"));
    if (s.kana) card.appendChild(el("p", "kana", s.kana));
    card.appendChild(audioRow(s.english, { loop: true }));
    card.appendChild(el("p", "small muted", s.english));

    var reps = el("div", "reps");
    reps.appendChild(el("span", "small muted", "声に出した回数："));
    for (var i = 1; i <= REPS_TARGET; i++) {
      reps.appendChild(el("span", "pip " + (i <= session.reps ? "on" : ""), String(i)));
    }
    var sayBtn = btn("言えた（+1）", "ghost", function () {
      if (session.reps < REPS_TARGET) { session.reps++; render(); }
    });
    reps.appendChild(sayBtn);
    card.appendChild(reps);

    var actions = el("div", "actions");
    actions.appendChild(btn("← 変化を見直す", "ghost", function () { session.step = 3; render(); }));
    var last = session.index === session.queue.length - 1;
    var next = btn(last ? "この日の練習を終える" : "次の文へ →", "primary", function () {
      markDone(s.id);
      session.index++;
      session.step = 1;
      session.answer = "";
      session.reps = 0;
      render();
    });
    next.disabled = session.reps < REPS_TARGET;
    if (next.disabled) next.title = REPS_TARGET + "回、崩れた音のとおりに声に出してから進みます";
    actions.appendChild(next);
    card.appendChild(actions);
    if (next.disabled) card.appendChild(el("p", "small muted", REPS_TARGET + "回声に出すと次へ進めます。"));
  }

  /* ---------- 一覧 ---------- */

  function renderList() {
    var body = $("#list-body");
    body.innerHTML = "";
    var p = progress();
    if (!store.days.length) { body.appendChild(el("p", "muted", "まだ知識がありません。")); return; }
    store.days.forEach(function (day) {
      var g = el("div", "day-group");
      var h = el("h3");
      h.appendChild(el("span", null, day.date + (day.date === todayISO() ? "（今日）" : "")));
      h.appendChild(el("span", "badge", day.sentences.length + "文"));
      g.appendChild(h);
      if (day.rules.length) {
        var ul = el("ul", "notes");
        day.rules.forEach(function (r) { ul.appendChild(el("li", null, r)); });
        g.appendChild(ul);
      }
      day.sentences.forEach(function (s) {
        var item = el("div", "item");
        item.appendChild(el("div", "en", s.english));
        item.appendChild(el("div", "ip", "[" + s.ipa + "]"));
        if (s.kana) item.appendChild(el("div", "kana small", s.kana));
        var row = el("div", "row");
        var count = (p[s.id] && p[s.id].count) || 0;
        row.appendChild(el("span", "badge", count ? "練習 " + count + "回（最後：" + p[s.id].last + "）" : "未練習"));
        row.appendChild(btn("▶ 音声", "tiny", function () { say(s.english, 1); }));
        row.appendChild(btn("この文から練習", "tiny", function () {
          startSession(day.date);
          var i = session.queue.findIndex(function (x) { return x.id === s.id; });
          session.index = i < 0 ? 0 : i;
          session.step = 1;
          $("#date-select").value = day.date;
          showView("practice");
          render();
        }));
        if (isUserSentence(day.date, s.id)) {
          row.appendChild(btn("削除", "tiny", function () {
            if (!confirm("この知識を削除しますか？\n" + s.english)) return;
            deleteSentence(day.date, s.id);
            store = loadStore();
            initDates();
            renderList();
          }));
        }
        item.appendChild(row);
        g.appendChild(item);
      });
      var practice = btn("この日を練習する", "ghost", function () {
        $("#date-select").value = day.date;
        startSession(day.date);
        showView("practice");
      });
      g.appendChild(practice);
      body.appendChild(g);
    });
  }

  /* ---------- 登録 ---------- */

  function parseWords(text) {
    return text.split("\n").map(function (line) { return line.trim(); }).filter(Boolean).map(function (line) {
      var parts = line.split("|").map(function (x) { return x.trim(); });
      return { word: parts[0] || "", ipa: parts[1] || "", change: parts[2] || "", kana: parts[3] || "" };
    }).filter(function (w) { return w.word; });
  }

  function setupAddForm() {
    var form = $("#add-form");
    form.date.value = todayISO();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form;
      var words = parseWords(f.words.value);
      if (!words.length) { $("#add-msg").textContent = "単語ごとの変化を1行以上入力してください。"; return; }
      var date = f.date.value;
      var sentence = {
        id: "u" + Date.now(),
        english: f.english.value.trim(),
        ipa: f.ipa.value.trim().replace(/^\[|\]$/g, ""),
        kana: f.kana.value.trim(),
        mishearing: f.mishearing.value.trim(),
        words: words,
        keep: f.keep.value.split(",").map(function (x) { return x.trim(); }).filter(Boolean),
        notes: f.notes.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean)
      };
      var rules = f.rules.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
      saveUserDay(date, { sentence: sentence, rules: rules });
      store = loadStore();
      initDates();
      $("#add-msg").textContent = date + " に保存しました。";
      var keptDate = date;
      f.reset();
      f.date.value = keptDate;
      if (date === $("#date-select").value) startSession(date);
    });
  }

  function setupIO() {
    $("#export").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify({ days: store.days, progress: progress() }, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "pronunciation-book-" + todayISO() + ".json";
      a.click();
      URL.revokeObjectURL(a.href);
    });
    $("#import").addEventListener("change", function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(reader.result);
          (data.days || []).forEach(function (day) {
            (day.sentences || []).forEach(function (s) { saveUserDay(day.date, { sentence: s, rules: day.rules || [] }); });
            if (!(day.sentences || []).length) saveUserDay(day.date, { rules: day.rules || [] });
          });
          if (data.progress) write(PROG, Object.assign(progress(), data.progress));
          store = loadStore();
          initDates();
          renderList();
          alert("読み込みました。");
        } catch (err) { alert("JSONを読み込めませんでした。"); }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
  }

  /* ---------- init ---------- */

  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () { showView(t.dataset.view); });
  });
  $("#rules-toggle").addEventListener("click", function () { $("#rules-box").classList.toggle("collapsed"); });
  $("#voice-toggle").addEventListener("click", function () { $("#voice-box").classList.toggle("collapsed"); });
  $("#restart").addEventListener("click", function () { startSession(session.date); });

  initDates();
  setupVoicePicker();
  setupAiVoice();
  setupAddForm();
  setupIO();
  showView("practice");
  startSession($("#date-select").value || todayISO());
})();
