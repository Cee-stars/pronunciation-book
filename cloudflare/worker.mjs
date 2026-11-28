/* Pronunciation Book — AI の音声を作る置き場（Cloudflare Worker）
 *
 * **POST /tts** に英文を渡すと、音（mp3）を作って返す。それだけ。
 * 音は預からない（しまうのは端末のほう。同じ文は 2 度作らせない）。
 *
 * アプリ（index.html など）は静的ファイルとして同じ Worker が配る（wrangler.jsonc の assets）。
 * だから /tts は**アプリと同じアドレス**にあり、アプリ側に URL を入れる必要がない。
 *
 * 置き方:
 *   リポジトリと繋がっているので、**main に push すれば勝手にビルドされてデプロイされる**。
 *   画面でコードを貼る必要も、バインディングを足す必要もない（wrangler.jsonc に書いてある）。
 *
 * 別の Worker に手で貼って使うこともできる。そのときは
 *   設定 → バインディング → Workers AI を追加して変数名を AI にし、
 *   出てきた https://〇〇.workers.dev をアプリの「AI の音声 → URL」に入れる。
 *
 * 合言葉（任意）:
 *   設定 → 変数とシークレット に **CODE** を足すと、その合言葉を送ってきた人にしか
 *   使わせない。URL を知られたときに無料枠を使われるのが心配ならこれを入れる。
 *   入れなければ、下の ALLOWED に並べたサイトからの呼び出しだけを受ける
 *   （同じアドレスから呼ぶぶんには、そもそも他所のサイトではないので関係ない）。
 */

/** アプリを置いている場所。ここ以外のサイトからは使わせない */
const ALLOWED = [
  'https://cee-stars.github.io',
  'http://127.0.0.1:8599',   // 手元で確かめるとき
  'http://localhost:8599'
];

/** 1 回に読ませる長さの上限。無料枠は文字数で減るので、長文は受けない */
const MAX_CHARS = 400;

/** 前に通った型番。**次からはこれを最初に試す。**
 *  通らない型番を毎回ひとつずつ試すと、そのぶん押してから鳴るまでが遅い。 */
let lastGood = null;

/**
 * Workers AI の返事から音の中身を取り出す。
 * 型番によって Response だったり、base64 を持った object だったりするので、
 * **ここで形の違いを吸収する**。
 */
async function toAudio(got) {
  if (!got) return null;
  if (typeof got.arrayBuffer === 'function') {
    const type = (got.headers && got.headers.get('content-type')) || '';
    if (/json/i.test(type)) {
      let json = null;
      try { json = await got.json(); } catch (e) { return null; }
      return fromBase64(json && (json.audio || (json.result && json.result.audio)));
    }
    const bytes = await got.arrayBuffer();
    if (!bytes || bytes.byteLength < 256) return null;
    return { bytes, type: type || 'audio/mpeg' };
  }
  if (typeof ReadableStream !== 'undefined' && got instanceof ReadableStream) {
    const bytes = await new Response(got).arrayBuffer();
    if (!bytes || bytes.byteLength < 256) return null;
    return { bytes, type: 'audio/mpeg' };
  }
  return fromBase64(got.audio || (got.result && got.result.audio));
}

function fromBase64(b64) {
  if (!b64) return null;
  const bin = atob(String(b64));
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  if (arr.byteLength < 256) return null;
  return { bytes: arr, type: 'audio/mpeg' };
}

function cors(origin) {
  const allow = ALLOWED.indexOf(origin) >= 0 ? origin : ALLOWED[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function reply(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status: status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors(origin))
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const path = new URL(request.url).pathname.replace(/\/+$/, '') || '/';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors(origin) });
    }
    // 静的ファイルは Cloudflare が先に返すので、ここへ来るのは /tts だけのはず。
    // 手で貼った Worker では / に POST される作りも残しておく。
    if (path !== '/tts' && path !== '/') {
      return reply({ ok: false, error: '知らない道です（POST /tts を使ってください）' }, 404, origin);
    }
    if (request.method !== 'POST') {
      // 人が URL を直接開いたとき用。何なのかが分かるようにしておく
      return new Response('Pronunciation Book の音声の置き場です。アプリから使ってください。', {
        status: 405,
        headers: Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, cors(origin))
      });
    }
    if (!env.AI) {
      return reply({ ok: false,
        error: 'Workers AI がつながっていません（バインディングの変数名を AI にしてください）' }, 500, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return reply({ ok: false, error: '読めない中身でした' }, 400, origin);
    }

    // 合言葉は任意。Worker に CODE を入れたときだけ確かめる
    if (env.CODE) {
      const sent = String((body && (body.code || body.room)) || '');
      if (sent !== String(env.CODE)) {
        return reply({ ok: false, error: '合言葉が違います' }, 403, origin);
      }
    }

    const text = String((body && body.text) || '').trim().slice(0, MAX_CHARS);
    if (!text) return reply({ ok: false, error: '読む文がありません' }, 400, origin);

    // 型番も引数も、Cloudflare の側で増えたり名前が変わったりする。
    // **通るものが見つかるまで順に試す**（1 つ消えただけで音が出なくなるのを防ぐ）。
    const TRY = [
      ['@cf/deepgram/aura-2-en', { text, encoding: 'mp3' }],
      ['@cf/deepgram/aura-2-en', { text }],
      ['@cf/deepgram/aura-1', { text, encoding: 'mp3' }],
      ['@cf/deepgram/aura-1', { text }],
      ['@cf/myshell-ai/melotts', { prompt: text, lang: 'en' }]
    ];
    const order = lastGood
      ? TRY.slice().sort((a, b) => (b[0] === lastGood ? 1 : 0) - (a[0] === lastGood ? 1 : 0))
      : TRY;

    let why = '';
    for (const [model, input] of order) {
      let out = null;
      try {
        out = await toAudio(await env.AI.run(model, input, { returnRawResponse: true }));
      } catch (e) {
        why = model + ' … ' + String((e && e.message) || e);
        continue;
      }
      if (!out) { why = model + ' … 音が返りませんでした'; continue; }
      lastGood = model;
      return new Response(out.bytes, {
        status: 200,
        headers: Object.assign({
          'Content-Type': out.type,
          'Cache-Control': 'no-store',
          'X-Tts-Model': model
        }, cors(origin))
      });
    }
    return reply({ ok: false, error: '音を作れませんでした（' + why + '）' }, 502, origin);
  }
};
