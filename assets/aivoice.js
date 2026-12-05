/* AI の音声（Cloudflare Workers AI で作った音を鳴らす）
 *
 * 置き場（Cloudflare Worker。このリポジトリの cloudflare/worker.mjs）に音を作らせて、
 * **端末（IndexedDB）にしまう**。同じ文は 2 度作らせないので、2 回目からはすぐ鳴るし、
 * オフラインでも鳴るし、無料枠も減らない。
 *
 *  - このアプリだけで完結する。**設定はこのアプリのもの**（pb:cfUrl / pb:cfCode / pb:aiVoice）。
 *    要るのは置き場の URL ひとつだけ。合言葉は、置き場に CODE を入れたときだけ要る。
 *  - 置き場が無い・つながらない・枠切れのときは **黙って端末の声に戻る**（speak は false を返す）。
 *  - iOS は「タップの中で play() した <audio>」でないと、あとから src を替えて鳴らせない。
 *    だから要素は 1 つだけ使い回し、最初のタップで無音を流して解錠しておく。
 */
(function () {
  'use strict';

  var LS_URL = 'pb:cfUrl';     // 置き場の URL
  var LS_CODE = 'pb:cfCode';   // 合言葉（置き場に CODE を入れたときだけ要る）
  var LS_ON = 'pb:aiVoice';    // AI の音声を使うか

  var TAG = 'ai';              // 鍵に混ぜる印
  var MAX_CHARS = 400;                 // 置き場の上限と同じ
  var SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=';

  var el = null;          // 鳴らすための <audio>。1 つだけ使い回す
  var awake = false;      // 一度でもタップの中で play() したか
  var making = {};        // いま作らせている文（二重に作らせない）

  function lsGet(k) { try { return window.localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lsSet(k, v) {
    try {
      if (v) window.localStorage.setItem(k, v);
      else window.localStorage.removeItem(k);
    } catch (e) { /* 保存できなくてもその場では効かせる */ }
  }

  function store() {
    var a = window.SUNKAN_AUDIO;
    return (a && typeof a.supported === 'function' && a.supported()) ? a : null;
  }

  function url() { return String(lsGet(LS_URL)).trim().replace(/\/+$/, ''); }
  function code() { return String(lsGet(LS_CODE)).trim(); }

  /** 音を作らせに行く先。URL を入れていなければ、**同じアドレスの /tts**（Worker で配っている場合） */
  function endpoint() { return url() ? url() : '/tts'; }
  /** 同じアドレスの置き場をあてにしているか（うまくいかなかったときの言い方を変えるため） */
  function usingSameSite() { return !url(); }
  /** URL を入れていなくても、同じアドレスに置き場があるかもしれないので試す */
  function ready() { return true; }
  /** AI の音声を使うか。**既定は入**。切ったときだけ覚える */
  function enabled() { return lsGet(LS_ON) !== '0'; }

  function setConfig(u, c) {
    lsSet(LS_URL, String(u || '').trim().replace(/\/+$/, ''));
    lsSet(LS_CODE, String(c || '').trim());
    return ready();
  }

  function setEnabled(on) {
    lsSet(LS_ON, on ? '1' : '0');
    if (!on) stop();
    return enabled();
  }

  /** 最初のタップの中から呼ぶ。無音を流して、あとから src を替えても鳴るようにしておく */
  function wake() {
    if (!window.Audio) return null;
    if (!el) { el = new window.Audio(); el.preload = 'auto'; }
    if (!awake) {
      awake = true;
      try {
        el.src = SILENT;
        var pr = el.play();
        if (pr && typeof pr.catch === 'function') pr.catch(function () { });
      } catch (e) { /* 使えない端末ではこのあと端末の声に戻る */ }
    }
    return el;
  }

  function stop() {
    if (!el) return;
    try { el.pause(); } catch (e) { /* 無視 */ }
  }

  function playing() {
    return !!(el && !el.paused && !el.ended && el.currentTime > 0);
  }

  function play(src, rate, onend) {
    var a = wake();
    if (!a || !src) return false;
    try {
      a.onended = null;
      a.pause();
      a.src = src;
      a.currentTime = 0;
      a.playbackRate = (typeof rate === 'number' && rate > 0) ? rate : 1;
      a.onended = function () {
        a.onended = null;
        if (typeof onend === 'function') onend();
      };
      var pr = a.play();
      if (pr && typeof pr.catch === 'function') {
        return pr.then(function () { return true; }, function () { a.onended = null; return false; });
      }
      return true;
    } catch (e) { return false; }
  }

  /** 置き場に音を作らせる。うまくいけば {ok:true, blob}、だめなら {ok:false, message} */
  function fetchClip(text) {
    if (!window.fetch) return Promise.resolve({ ok: false, message: 'この端末では取りに行けません' });
    return window.fetch(endpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // op と room も入れておく。同じ形で受ける置き場（瞬間英作文のものなど）でもそのまま通る
      body: JSON.stringify({ op: 'tts', text: text, code: code(), room: code() }),
      cache: 'no-store'
    }).then(function (res) {
      var type = res.headers.get('content-type') || '';
      // うまくいったときだけ音が返る。だめなときは JSON で理由が返る
      if (!res.ok || /json/i.test(type)) {
        // 置き場からの返事なら理由が入っている。入っていなければ、そもそも置き場が無い
        var noPlace = usingSameSite()
          ? 'この場所には置き場がありません。Worker のアドレスで開くか、URL を入れてください'
          : '置き場が ' + res.status + ' を返しました';
        return res.json().then(function (j) {
          return { ok: false, message: (j && j.error) ? j.error : noPlace };
        }, function () {
          return { ok: false, message: noPlace };
        });
      }
      return res.blob().then(function (b) {
        if (!b || b.size < 256) return { ok: false, message: '音が空で返りました' };
        return { ok: true, blob: b };
      });
    }, function () {
      return { ok: false, message: '置き場につながりませんでした' };
    });
  }

  /**
   * AI の音声で鳴らす。鳴らせたら true、だめなら false を返す（呼ぶ側は端末の声に戻す）。
   * opts.onend   … 最後まで鳴り終わったとき
   * opts.onstatus … 「作っています」などの知らせ
   */
  function speak(text, rate, opts) {
    opts = opts || {};
    var clean = String(text == null ? '' : text).replace(/\s+/g, ' ').trim().slice(0, MAX_CHARS);
    var s = store();
    if (!clean) return Promise.resolve(false);
    if (!enabled()) return Promise.resolve(false);
    if (!s) return Promise.resolve(false);

    var key = s.keyFor(clean, TAG);
    return s.url(key).then(function (src) {
      if (src) return play(src, rate, opts.onend);            // ためてある。すぐ鳴る
      if (making[key]) return false;                          // いま作っている最中
      making[key] = true;
      if (opts.onstatus) opts.onstatus('AI の音声を作っています…（できたら鳴ります。次からはすぐです）');
      return fetchClip(clean).then(function (res) {
        delete making[key];
        if (!res.ok) {
          if (opts.onstatus) opts.onstatus('AI の音声: ' + res.message + '。端末の声で鳴らします。');
          return false;
        }
        return s.put(key, res.blob).then(function () {
          return s.url(key);
        }).then(function (made) {
          if (!made) return false;
          if (opts.onstatus) opts.onstatus('AI の音声ができました。次からはすぐ鳴ります。');
          return play(made, rate, opts.onend);
        }, function () { return false; });
      }, function (e) {
        delete making[key];
        if (opts.onstatus) opts.onstatus('AI の音声: ' + ((e && e.message) || '作れませんでした') + '。端末の声で鳴らします。');
        return false;
      });
    }, function () { return false; });
  }

  /**
   * 鳴らさずに、作ってためておくだけ。ページを開いたときに先回りで呼ぶ。
   * すでにためてあれば何もしない。だめでも黙って false を返す。
   */
  var prefetchOff = false;   // 一度失敗したら、このページを開いている間はもう試さない

  function prepare(text) {
    var s = store();
    if (prefetchOff) return Promise.resolve(false);
    var clean = String(text == null ? '' : text).replace(/\s+/g, ' ').trim().slice(0, MAX_CHARS);
    if (!clean || !enabled() || !s) return Promise.resolve(false);
    var key = s.keyFor(clean, TAG);
    if (making[key]) return Promise.resolve(false);
    return s.get(key).then(function (rec) {
      if (rec) return true;                       // もうある
      making[key] = true;
      return fetchClip(clean).then(function (res) {
        delete making[key];
        if (!res.ok) { prefetchOff = true; return false; }
        return s.put(key, res.blob).then(function () { return true; }, function () { return false; });
      }, function () { delete making[key]; prefetchOff = true; return false; });
    }, function () { return false; });
  }

  /** ためてある音の数と大きさ */
  function usage() {
    var s = store();
    return s ? s.usage() : Promise.resolve({ count: 0, bytes: 0 });
  }

  /** ためてある音をぜんぶ捨てる（作り直せる） */
  function clear() {
    var s = store();
    return s ? s.clear() : Promise.resolve();
  }

  /* 最初のタップで解錠しておく。speech.js と同じ考え方 */
  if (document.addEventListener) {
    var names = ['pointerdown', 'touchend', 'mousedown', 'keydown'];
    for (var i = 0; i < names.length; i++) {
      try { document.addEventListener(names[i], function () { if (enabled()) wake(); }, true); } catch (e) { /* 無視 */ }
    }
  }

  window.PB_AIVOICE = {
    /** この端末で音をしまえるか（しまえないと毎回作り直しになるので使わない） */
    supported: function () { return !!store(); },
    /** 置き場を試せるか（URL 未設定でも同じアドレスを試す） */
    ready: ready,
    /** 実際に呼びに行く先 */
    endpoint: endpoint,
    url: url,
    code: code,
    setConfig: setConfig,
    enabled: enabled,
    setEnabled: setEnabled,
    /** AI の音声で鳴らす。鳴らせたら true */
    speak: speak,
    /** 鳴らさずに作ってためておく */
    prepare: prepare,
    /** 鳴っているものを止める */
    stop: stop,
    playing: playing,
    wake: wake,
    usage: usage,
    clear: clear,
    humanBytes: function (n) {
      var a = window.SUNKAN_AUDIO;
      return a ? a.humanBytes(n) : String(n);
    }
  };
})();
