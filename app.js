/* くずれた英語の音の本 — 本をめくる仕掛け
 *
 * 問題は出さない。点も付けない。ページをめくって読むだけ。
 * どこまで読んだかはしおりに覚えさせる（戻れるようにするためで、進み具合をせかすためではない）。
 */
(function () {
  "use strict";

  var MARK = "pb:bookmark";
  var SP = window.SUNKAN_SPEECH || null;
  var AI = window.PB_AIVOICE || null;
  var refreshAiUsage = function () {};

  /* ---------- 小道具 ---------- */

  function $(sel) { return document.querySelector(sel); }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function btn(label, cls, onClick) {
    var b = el("button", cls, label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  /* ---------- 読み上げ ---------- */

  /** 英語以外（かな・漢字・全角記号）は落とす。読むのは英語だけ */
  function englishOnly(text) {
    return String(text == null ? "" : text)
      .replace(/[　-〿぀-ヿ㐀-䶿一-鿿＀-￯]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function note(msg, bad) {
    var box = $("#voice-status");
    if (!box) return;
    box.textContent = msg || "";
    box.classList.toggle("bad", !!bad);
  }

  function deviceSay(clean, rate, onend) {
    if (!SP || !SP.supported()) { note("この端末では読み上げが使えません。", true); return; }
    SP.speak(clean, {
      lang: "en-US", rate: rate,
      onend: typeof onend === "function" ? onend : null,
      onerror: function (info) { note(info && info.message ? info.message : "音が出ませんでした。", true); }
    });
  }

  /** AI の音声があればそちらを先に。鳴らせなければ端末の声に戻す */
  function say(text, rate, onend) {
    var clean = englishOnly(text);
    if (!clean) return;
    note("");
    if (AI && AI.enabled() && AI.supported()) {
      if (SP && SP.supported()) SP.cancel();
      AI.wake();
      AI.speak(clean, rate, {
        onend: onend,
        onstatus: function (m) { note(m); refreshAiUsage(); }
      }).then(function (played) { if (!played) deviceSay(clean, rate, onend); },
              function () { deviceSay(clean, rate, onend); });
      return;
    }
    if (AI) AI.stop();
    deviceSay(clean, rate, onend);
  }

  function speakButton(text) {
    var wrap = el("div");
    wrap.appendChild(btn("🔊 聞く", "speak", function () { say(text, 1); }));
    wrap.appendChild(btn("🐢 ゆっくり", "speak", function () { say(text, 0.6); }));
    return wrap;
  }


  /** つづりの中の印を読む。~x~ 消える／[x] 止めるだけ／_x_ 弱い／{x} 化ける */
  function markup(text, used) {
    var out = document.createDocumentFragment();
    var re = /~([^~]+)~|\[([^\]]+)\]|_([^_]+)_|\{([^}]+)\}|\^([^^]+)\^/g;
    var last = 0, m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) out.appendChild(document.createTextNode(text.slice(last, m.index)));
      var cls = m[1] ? "gone" : m[2] ? "held" : m[3] ? "weak" : m[4] ? "morph" : "born";
      var val = m[1] || m[2] || m[3] || m[4] || m[5];
      if (used) used[cls] = true;
      out.appendChild(el("span", cls, val));
      last = re.lastIndex;
    }
    if (last < text.length) out.appendChild(document.createTextNode(text.slice(last)));
    return out;
  }

  /** 印を外した、ただのつづり（音声に渡すため） */
  function plain(text) {
    return String(text).replace(/[~\[\]_{}^]/g, "").replace(/\s+/g, " ").trim();
  }

  var MARK_NAMES = {
    gone: "取り消し線　その音は無い",
    held: "四角　口は作るが音は鳴らさない。長さは残る",
    weak: "小さい字　弱い。ぼやけた母音になる",
    morph: "波線　となりの音にまざる・化ける",
    born: "小さく上に出た字　すきまに生まれた音。つづりには無い"
  };

  var beatNoteShown = false;   // 説明と凡例は、1ページに1回だけ
  var pageMarks = {};          // そのページに出てくる印
  var beatCount = 0;           // そのページの棒の本数

  /** 拍の棒。高さ＝強さ、幅＝長さ。棒をおすと、その山だけ鳴る */
  function renderBeat(b) {
    var wrap = el("div", "beat");
    if (!beatNoteShown) {
      beatNoteShown = true;
      wrap.appendChild(el("div", "beat-hint", "棒ひとつが、ひとかたまり。高い棒が山（強いところ）。棒をおすと、そこだけ鳴る。"));
      var keys = Object.keys(pageMarks);
      if (keys.length) {
        var leg = el("div", "beat-legend");
        keys.forEach(function (k) { leg.appendChild(el("div", "lg " + k, MARK_NAMES[k])); });
        wrap.appendChild(leg);
      }
    }
    var single = (b.units || []).length === 1;
    var row = el("div", "beat-row" + (single ? " one" : ""));
    var used = {};
    (b.units || []).forEach(function (u, i) {
      var unit = el("div", "bu" + (u.on ? " on" : "") + (u.tie ? " tie" : ""));
      if (single) unit.style.flex = "0 0 " + Math.min(70, (u.w || 1) * 18) + "%";
      else unit.style.flexGrow = String(u.w || 1);
      var sp = el("div", "bu-sp");
      sp.appendChild(markup(u.s, used));
      unit.appendChild(sp);
      unit.appendChild(el("div", "bu-bar"));
      if (u.ipa) unit.appendChild(el("div", "bu-ipa", u.ipa));
      unit.title = "ここだけ聞く";
      unit.addEventListener("click", function () { say(plain(u.s), 1); });
      row.appendChild(unit);
    });
    wrap.appendChild(row);
    if (b.en) {
      var row2 = el("div", "beat-play");
      if (beatCount > 1) {
        row2.appendChild(btn("▶ この行", "speak tiny-speak", function () { say(b.en, 1); }));
      } else {
        row2.appendChild(btn("🔊 ぜんぶ聞く", "speak", function () { say(b.en, 1); }));
        row2.appendChild(btn("🐢 ゆっくり", "speak", function () { say(b.en, 0.6); }));
      }
      wrap.appendChild(row2);
    }
    return wrap;
  }

  /* ---------- 口の形 ---------- */

  function mouthSvg(shape) {
    var w = 72, h = 56;
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", w); svg.setAttribute("height", h);
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    var e = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    e.setAttribute("cx", 36); e.setAttribute("cy", 28);
    if (shape === "round") { e.setAttribute("rx", 14); e.setAttribute("ry", 16); }
    else if (shape === "wide") { e.setAttribute("rx", 26); e.setAttribute("ry", 8); }
    else { e.setAttribute("rx", 17); e.setAttribute("ry", 22); }   // open
    e.setAttribute("fill", "#f7e4de");
    e.setAttribute("stroke", "#b4542c");
    e.setAttribute("stroke-width", "3");
    svg.appendChild(e);
    return svg;
  }

  /* ---------- ページを紙に起こす ---------- */

  function renderBlock(b) {
    if (b.t === "h") return el("h2", null, b.text);
    if (b.t === "p") return el("p", null, b.text);

    if (b.t === "kana") {
      var k = el("div", "kana-block");
      if (b.en) k.appendChild(el("div", "en", b.en));
      k.appendChild(el("div", "kana", b.kana));
      if (b.ipa) k.appendChild(el("div", "ipa", "[" + b.ipa + "]"));
      if (b.en) k.appendChild(speakButton(b.en));
      return k;
    }

    if (b.t === "word") {
      var w = el("div", "word");
      var head = el("div", "head");
      head.appendChild(el("b", null, b.word));
      head.appendChild(el("span", "k", b.kana));
      if (b.name) head.appendChild(el("span", "nm", b.name));
      w.appendChild(head);
      w.appendChild(el("div", "tx", b.text));
      return w;
    }

    if (b.t === "name") {
      var n = el("div", "box name");
      n.appendChild(el("span", "nm", b.name));
      n.appendChild(el("span", null, b.text));
      return n;
    }

    if (b.t === "soramimi") {
      var s = el("div", "box soramimi");
      s.appendChild(el("span", "label", "空耳"));
      s.appendChild(el("span", null, b.text));
      return s;
    }

    if (b.t === "keep") {
      var kp = el("div", "box keep");
      kp.appendChild(el("span", "label", "のこす音"));
      kp.appendChild(el("span", null, b.text));
      return kp;
    }

    if (b.t === "wrong") {
      var g = el("div", "box wrong");
      g.appendChild(el("span", "label", "よくある勘ちがい"));
      g.appendChild(el("span", "bad", b.bad));
      g.appendChild(el("span", "good", b.good));
      return g;
    }

    if (b.t === "beat") return renderBeat(b);

    if (b.t === "aloud") {
      var a = el("div", "aloud");
      a.appendChild(el("span", "label", "声に出す"));
      a.appendChild(el("span", null, b.text));
      return a;
    }

    if (b.t === "line") {
      var ln = el("div", "box line");
      ln.appendChild(el("span", null, b.text));
      return ln;
    }

    if (b.t === "listen") {
      var ls = el("div", "kana-block");
      if (b.text) ls.appendChild(el("p", null, b.text));
      ls.appendChild(el("div", "en", b.en));
      ls.appendChild(speakButton(b.en));
      return ls;
    }

    if (b.t === "cross") {
      var c = el("div", "cross");
      c.appendChild(el("span", null, b.text));
      return c;
    }

    if (b.t === "mouth") {
      var m = el("div", "mouth");
      m.appendChild(mouthSvg(b.shape));
      m.appendChild(el("div", "cap", b.caption));
      return m;
    }

    if (b.t === "teach") {
      var t = el("div", "teach");
      t.appendChild(el("span", "label", "だれかに教えるときの三行"));
      var ol = el("ol");
      [["何が起きている", b.what], ["なぜ起きる", b.why], ["やってみせる一手", b.show]].forEach(function (pair) {
        var li = el("li");
        li.appendChild(el("b", null, pair[0]));
        li.appendChild(el("span", null, pair[1]));
        ol.appendChild(li);
      });
      t.appendChild(ol);
      if (b.wrong) t.appendChild(el("div", "foot", "よくある勘ちがい　" + b.wrong));
      if (b.keep) t.appendChild(el("div", "foot", "ここだけ守れば通じる　" + b.keep));
      return t;
    }

    if (b.t === "script") {
      var sc = el("div", "script");
      sc.appendChild(el("div", "t", b.title));
      b.lines.forEach(function (line) { sc.appendChild(el("p", null, line)); });
      return sc;
    }

    if (b.t === "end") {
      var e2 = el("div", "end");
      e2.appendChild(el("span", "label", "ひとことで言うと"));
      e2.appendChild(el("span", null, b.text));
      return e2;
    }

    return el("p", null, b.text || "");
  }

  /* ---------- 本 ---------- */

  var pages = [];      // 全ページを1列に並べたもの
  var at = 0;

  /** もくじに出す名前。ページの見出しをそのまま使う（別の名前を持たせない） */
  function headingOf(pg) {
    for (var i = 0; i < pg.blocks.length; i++) {
      if (pg.blocks[i].t === "h") return pg.blocks[i].text;
    }
    return pg.title || "";
  }

  function flatten() {
    pages = [];
    (window.PB_BOOK.chapters || []).forEach(function (chap) {
      chap.pages.forEach(function (pg) {
        pages.push({ chapter: chap, page: pg });
      });
    });
  }

  function saveMark() {
    try { localStorage.setItem(MARK, pages[at].page.id); } catch (e) { /* 入れられなくても読める */ }
  }

  function markedIndex() {
    var id = "";
    try { id = localStorage.getItem(MARK) || ""; } catch (e) { id = ""; }
    for (var i = 0; i < pages.length; i++) if (pages[i].page.id === id) return i;
    return -1;
  }

  function show(view) {
    ["index", "page", "voice"].forEach(function (v) {
      $("#view-" + v).classList.toggle("hidden", v !== view);
    });
    $("#page-count").textContent = view === "page" ? (at + 1) + " / " + pages.length : "";
    window.scrollTo(0, 0);
  }

  /** そのページの英語を、押される前に作ってためておく（順番に、1つずつ） */
  function prefetchPage(page) {
    if (!AI || !AI.enabled() || !AI.supported()) return;
    var list = [];
    page.blocks.forEach(function (b) {
      if ((b.t === "kana" || b.t === "listen" || b.t === "beat") && b.en) list.push(englishOnly(b.en));
    });
    (function next() {
      var text = list.shift();
      if (!text) return;
      AI.prepare(text).then(function (ok) { if (ok) setTimeout(next, 150); });  // 失敗したら、そこで止める
    })();
  }

  function openPage(i) {
    at = Math.max(0, Math.min(pages.length - 1, i));
    var paper = $("#page");
    paper.innerHTML = "";
    beatNoteShown = false;
    pageMarks = {};
    beatCount = 0;
    pages[at].page.blocks.forEach(function (b) {
      if (b.t !== "beat") return;
      beatCount++;
      (b.units || []).forEach(function (u) { markup(u.s, pageMarks); });
    });
    pages[at].page.blocks.forEach(function (b) { paper.appendChild(renderBlock(b)); });
    if (beatCount > 1) {
      var all = pages[at].page.blocks.filter(function (b) { return b.t === "beat" && b.en; })
        .map(function (b) { return b.en; }).join(" ");
      var bar = el("div", "beat-play all");
      bar.appendChild(btn("🔊 ぜんぶ通して聞く", "speak", function () { say(all, 1); }));
      bar.appendChild(btn("🐢 ゆっくり", "speak", function () { say(all, 0.6); }));
      paper.appendChild(bar);
    }
    prefetchPage(pages[at].page);
    $("#prev").disabled = at === 0;
    var last = at === pages.length - 1;
    $("#next").textContent = last ? "もくじへ ▶" : "つぎ ▶";
    saveMark();
    show("page");
  }

  function renderToc() {
    var toc = $("#toc");
    toc.innerHTML = "";
    var here = markedIndex();
    var n = 0;
    (window.PB_BOOK.chapters || []).forEach(function (chap) {
      var h = el("h2", null, chap.title);
      if (chap.date) h.appendChild(el("span", "chap-date", chap.date));
      toc.appendChild(h);
      chap.pages.forEach(function (pg) {
        var i = n++;
        var b = btn("", null, function () { openPage(i); });
        b.appendChild(el("span", "no", String(i + 1)));
        b.appendChild(el("span", null, headingOf(pg)));
        if (i === here) b.classList.add("here");
        toc.appendChild(b);
      });
    });
    var resume = $("#resume");
    resume.textContent = here > 0 ? "つづきから読む（" + (here + 1) + "ページ目）" : "はじめから読む";
  }

  /* ---------- 音の設定 ---------- */

  function setupVoicePicker() {
    var sel = $("#voice-select");
    if (!SP || !SP.supported()) { sel.disabled = true; note("この端末では読み上げが使えません。", true); return; }
    function fill() {
      var list = SP.voices(), chosen = SP.chosenVoice();
      sel.innerHTML = "";
      var auto = el("option", null, "おまかせ" + (SP.voiceName() ? "（いまは " + SP.voiceName() + "）" : ""));
      auto.value = "";
      sel.appendChild(auto);
      list.forEach(function (v) {
        var o = el("option", null, v.name + "（" + v.lang + "）");
        o.value = v.id;
        sel.appendChild(o);
      });
      sel.value = chosen || "";
    }
    fill();
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (SP.ready() || tries > 10) { fill(); clearInterval(timer); }
    }, 400);
    sel.addEventListener("change", function () { SP.setVoice(sel.value); fill(); say("How much does this cost?", 1); });
    $("#voice-test").addEventListener("click", function () { say("How much does this cost?", 1); });
    SP.onProblem(function (info) { note(info && info.message ? info.message : "音が出ませんでした。", true); });
  }

  function setupAiVoice() {
    var chk = $("#opt-ai-voice"), url = $("#cf-url"), room = $("#cf-room"),
        save = $("#cf-save"), clear = $("#cf-clear"), usage = $("#cf-usage");
    if (!AI || !AI.supported()) {
      chk.disabled = true;
      usage.textContent = "この端末では音をためられないので使えません。";
      return;
    }
    function showUsage() {
      AI.usage().then(function (u) { usage.textContent = "ためた音：" + u.count + "個 / " + AI.humanBytes(u.bytes); });
    }
    refreshAiUsage = showUsage;
    chk.checked = AI.enabled();
    url.value = AI.url();
    room.value = AI.code();
    showUsage();

    chk.addEventListener("change", function () {
      AI.setEnabled(chk.checked);
      if (!chk.checked) { note("端末の声に戻しました。"); return; }
      AI.wake();
      note(AI.url() ? "AI の音声を使います。はじめの1回だけ作るのに少しかかります。"
                    : "AI の音声を使います（このアドレスの /tts を使います）。");
    });
    save.addEventListener("click", function () {
      var typed = url.value.trim();
      if (typed && !/^https?:\/\//i.test(typed)) { note("URL が違います。https:// から始まるものを入れてください。", true); return; }
      AI.setConfig(typed, room.value);
      url.value = AI.url();
      room.value = AI.code();
      note(typed ? "置き場を保存しました。「聞いてみる」で確かめてください。"
                 : "URL は空のままにしました。このアドレスの /tts を使います。");
    });
    clear.addEventListener("click", function () {
      if (!confirm("ためた音をぜんぶ消しますか？（また作り直せます）")) return;
      AI.clear().then(function () { showUsage(); note("ためた音を消しました。"); });
    });
  }

  /* ---------- 組み立て ---------- */

  flatten();
  renderToc();

  $("#to-index").addEventListener("click", function () { renderToc(); show("index"); });
  $("#to-voice").addEventListener("click", function () { show("voice"); });
  $("#voice-back").addEventListener("click", function () { renderToc(); show("index"); });
  $("#resume").addEventListener("click", function () { openPage(Math.max(0, markedIndex())); });
  $("#prev").addEventListener("click", function () { openPage(at - 1); });
  $("#next").addEventListener("click", function () {
    if (at === pages.length - 1) { renderToc(); show("index"); return; }
    openPage(at + 1);
  });
  document.addEventListener("keydown", function (e) {
    if ($("#view-page").classList.contains("hidden")) return;
    if (e.key === "ArrowRight") $("#next").click();
    if (e.key === "ArrowLeft" && at > 0) openPage(at - 1);
  });

  setupVoicePicker();
  setupAiVoice();
  show("index");
})();
