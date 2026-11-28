// 初期登録の発音知識（登録日ごと）。
// ユーザーが追加した知識は localStorage に保存され、こちらと統合される。
window.PB_SEED = {
  days: [
    {
      date: "2026-11-28",
      rules: [
        "and → [ən]：a は [ə] になり、d が消える。残った n が次の語とつながる",
        "them → [əm]：th が落ちる（ask them, tell them, give them）",
        "s の直後の th [ð] は [t] に近い音になる（ask them → [æs(k)təm]）",
        "子音が3つ続くと真ん中が消える（ask them の k、next day の t）",
        "語末の t はほぼ聞こえない（口の形だけ作る）",
        "m の後ろの l は弱く埋もれる（them like → [əmaɪk]）",
        "does の母音はいつも [ə] になる。d や z が残るかどうかは前後の音で決まる",
        "　└ does this：z が this の th に飲み込まれる",
        "　└ does it：z が it とつながって [zɪ] になる"
      ],
      tables: [
        {
          title: "比較：does の z の扱い",
          headers: ["does の次の音", "z の扱い", "聞こえ方"],
          rows: [
            ["this（th [ð]）", "飲み込まれる", "マチャ"],
            ["it（母音 [ɪ]）", "it とつながる", "ダズィ"]
          ]
        }
      ],
      sentences: [
        {
          id: "20261128-1",
          english: "and you ask them like",
          ipa: "ənjuˈæs(k)təmaɪk",
          kana: "エンニュラスタマイク",
          mishearing: "anyou last a mike",
          words: [
            { word: "and",  ipa: "ən",     change: "d が消える",                     kana: "エン" },
            { word: "you",  ipa: "ju",     change: "前の n とつながる",              kana: "ニュ" },
            { word: "ask",  ipa: "æs(k)",  change: "k がほぼ消える",                 kana: "アス" },
            { word: "them", ipa: "təm",    change: "s の直後で th が t に近くなる",  kana: "タム" },
            { word: "like", ipa: "aɪk",    change: "l が m に埋もれる",              kana: "アイク" }
          ],
          keep: ["you", "ask の [æs]", "like の [aɪk]"],
          notes: [
            "you から ask へのつなぎ目が、日本人の耳には「ラ」に聞こえやすい",
            "like はここでは「〜みたいな感じで」というつなぎ言葉。後ろに話の再現が続く合図になる"
          ]
        },
        {
          id: "20261128-2",
          english: "How much does this cost?",
          ipa: "haʊˈmʌtʃəðɪsˈkɑs(t)",
          kana: "ハウマッチャディスカス",
          mishearing: "",
          words: [
            { word: "How",  ipa: "haʊ",     change: "そのまま",                                         kana: "ハウ" },
            { word: "much", ipa: "mʌtʃ",    change: "そのまま（強く読む）",                             kana: "マッ" },
            { word: "does", ipa: "ə",       change: "d が [tʃ] に吸収され、z が this に飲み込まれる",   kana: "チャ" },
            { word: "this", ipa: "ðɪs",     change: "ほぼそのまま",                                     kana: "ディス" },
            { word: "cost", ipa: "kɑs(t)",  change: "t がほぼ消える（強く読む）",                       kana: "カス" }
          ],
          keep: ["much", "cost"],
          notes: []
        },
        {
          id: "20261128-3",
          english: "How long does it take me?",
          ipa: "haʊˈlɔŋdəzɪˈteɪk mi",
          kana: "ハウロンダズィテイクミー",
          mishearing: "",
          words: [
            { word: "How",  ipa: "haʊ",   change: "そのまま",                                      kana: "ハウ" },
            { word: "long", ipa: "lɔŋ",    change: "そのまま（強く読む）",                          kana: "ロン" },
            { word: "does", ipa: "dəz",   change: "母音は [ə]。前が [ŋ] なので d は残りやすい",     kana: "ダズ" },
            { word: "it",   ipa: "ɪ",     change: "z が it とつながり、it の t もほぼ消える",       kana: "ィ" },
            { word: "take", ipa: "teɪk",  change: "そのまま（強く読む）",                          kana: "テイク" },
            { word: "me",   ipa: "mi",    change: "そのまま",                                      kana: "ミー" }
          ],
          keep: ["long", "take"],
          notes: [
            "文法メモ：take to me は誤り。正しくは take me か take for me"
          ]
        }
      ]
    }
  ]
};
