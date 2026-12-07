/* 本の中身。
 * ページは「かたまり（ブロック）」の並びでできている。app.js がこれを紙に起こす。
 * ブロックの種類:
 *   h       見出し（問いかけの形にする）
 *   p       段落（3〜4行で切る。一文は短く）
 *   kana    大きいカタカナ＋英文＋小さい発音記号＋音声
 *   word    単語ごとの話（単語・カタカナ・崩れ方の名前・説明）
 *   name    崩れ方の名前の箱
 *   soramimi 空耳の箱
 *   wrong   よくある勘違いの箱
 *   keep    のこす音の箱
 *   teach   だれかに教えるときの三行
 *   mouth   口の形
 *   end     ひとことで言うと（ページの終わりの印）
 */
window.PB_BOOK = {
  title: "くずれた英語の音の本",
  chapters: [
    {
      id: "intro",
      date: "",
      title: "はじめに",
      pages: [
        {
          id: "intro-1",
          title: "英語は、ぜんぶ言わない",
          blocks: [
            { t: "h", text: "英語は、ぜんぶ言わない" },
            { t: "p", text: "アメリカの人が話すのを録音して、ゆっくり聞きなおすと、おどろくことが起きている。" },
            { t: "p", text: "and you ask them like。五つの単語。文字は十八個もある。" },
            { t: "p", text: "なのに、口はほとんど動いていない。" },
            { t: "p", text: "英語は、すべての音をならべる言葉ではない。どこを捨てるかを決める言葉だ。" },
            { t: "p", text: "この本は、その捨て方を、ひとつずつ見ていく本だ。覚えなくていい。何度でも読みかえせばいい。" },
            { t: "end", text: "英語は、捨てる言葉。" }
          ]
        },
        {
          id: "intro-2",
          title: "カタカナのやくそく",
          blocks: [
            { t: "h", text: "この本は、カタカナで発音を書かない" },
            { t: "p", text: "この本は、発音をカタカナで書かない。" },
            { t: "p", text: "カタカナで書くと、日本語の音に化けてしまうからだ。子音にいらない母音が付き、英語にしかない母音が、ぜんぶ「ア」になる。" },
            { t: "p", text: "そのかわり、音を棒で見せる。棒ひとつが、ひとかたまり。高い棒が山（強いところ）。" },
            { t: "p", text: "棒の中に英語のつづり、棒の下に小さく発音記号。棒をおすと、そこだけ鳴る。" },
            { t: "p", text: "そのかわり、口の中で何が起きているかは、毎回ことばで書く。そこが本当の中身だ。" },
                        { t: "cross", text: "カタカナが出てくるのは、空耳の箱だけ。あれは笑うためのもので、発音の書き方ではない。" },
            { t: "end", text: "音は、棒で見る。" }
          ]
        },
        {
          id: "intro-3",
          title: "崩れ方には、名前がある",
          blocks: [
            { t: "h", text: "崩れ方には、名前がある" },
            { t: "p", text: "英語の崩れ方は、でたらめではない。同じことが何度も起きる。" },
            { t: "p", text: "だから、名前をつけておく。名前があると、人に言える。" },
            { t: "name", name: "おなじ席の音", text: "舌が同じ場所にいるので、わざわざ動かずにすませる音。and の d がこれ。" },
            { t: "name", name: "みじかい弟", text: "速く話すときだけ出てくる、短い形。them には 'em という弟がいる。日本語の「言っている」と「言ってる」と同じ。" },
            { t: "name", name: "音のない「っ」", text: "止めるだけで、音は鳴らさない。でも、長さは残る。「あっ」の「っ」と同じ。止める場所は、舌のときと、のどのときがある。" },
            { t: "name", name: "くっつく音", text: "前の単語のおしりと、次の単語の頭がつながって、一つの音になる。" },
            { t: "p", text: "名前は、このさきの章でもう増える。でも、先に四つ覚えれば足りる。" },
            { t: "end", text: "この四つで、半分は読める。" }
          ]
        }
      ]
    },

    {
      id: "d20261128",
      date: "2026-11-28",
      title: "アスカムの日",
      pages: [
        {
          id: "c1-1",
          title: "アスカム",
          blocks: [
            { t: "h", text: "ask them が、ひとかたまりになる" },
            { t: "p", text: "and you ask them like。五つの単語だ。" },
            { t: "listen", en: "and you ask them like", text: "まず、聞いてみてほしい。" },
            { t: "p", text: "まず and。辞書には [ænd] と書いてある。でも、だれも字のとおりには言わない。" },
            { t: "p", text: "やってみてほしい。n を出すとき、舌の先は、前歯のうらの、歯ぐきのふくらんだところについている。" },
            { t: "p", text: "そして d も、まったく同じ場所だ。" },
            { t: "p", text: "だから舌は、いったん離れてもう一度つける、ということをしない。そのまま次へ行ってしまう。" },
            { t: "p", text: "d は消えたのではない。おなじ席にすわっていて、立つ番が来なかっただけだ。" },
            { t: "p", text: "のこるのは n だけ。そこへ you がくっついて、ひとかたまりになる。" },
            { t: "aloud", text: "まず1回聞く。and you。d を言わずに、n から you へ。3回。" },
            { t: "end", text: "and の d は、席から立たない。" }
          ]
        },
        {
          id: "c1-2",
          title: "them には、弟がいる",
          blocks: [
            { t: "h", text: "them には、弟がいる" },
            { t: "p", text: "つぎは ask them。ここが、この文のいちばん面白いところだ。" },
            { t: "p", text: "them という単語には、速く話すときだけ出てくる短い形がある。'em。" },
            { t: "p", text: "これは崩れではない。もう一つの正しい形だ。" },
            { t: "p", text: "日本語の「言っている」が「言ってる」になるのと、まったく同じ。" },
            { t: "p", text: "ask のおしりの k と、この 'em がくっつく。すると、こうなる。" },
            { t: "beat", en: "ask them", units: [ { s: "ask ~th~em", ipa: "ˈæskəm", w: 3, on: true } ] },
            { t: "soramimi", text: "「あすかむ」。聞くときは、これでいい。「あ」を高く長く。「す」は息だけ、「む」は口を閉じて終わり。u の音は入れない。" },
            { t: "aloud", text: "棒をおして1回聞く。ask them。th を言わずに、ひとかたまりで3回。" },
            { t: "end", text: "ask them は、ひとかたまり。" }
          ]
        },
        {
          id: "c1-3",
          title: "五つの単語が、三つになる",
          blocks: [
            { t: "h", text: "五つの単語が、三つになる" },
            { t: "beat", en: "and you ask them like", units: [ { s: "an~d~", ipa: "ən", w: 1, tie: true }, { s: "you", ipa: "ju", w: 1 }, { s: "ask ~th~em", ipa: "ˈæskəm", w: 3, on: true }, { s: "like", ipa: "laɪk", w: 2, on: true } ] },
            { t: "word", word: "and", kana: "ən", name: "おなじ席の音", text: "d は、n と同じ場所にいて立たない。" },
            { t: "word", word: "you", kana: "ju", name: "くっつく音", text: "前の n とつながる。" },
            { t: "word", word: "ask", kana: "ˈæsk", name: "", text: "この文で、ここだけ強い。いちばん高くて、いちばん長い。" },
            { t: "word", word: "them", kana: "əm", name: "みじかい弟", text: "'em が ask の k とくっついて、ひとつになる。" },
            { t: "word", word: "like", kana: "laɪk", name: "", text: "l は消えない。短いだけ。頭の l はちゃんと言う。" },
            { t: "mouth", shape: "wide", caption: "ask の「ア」。「エ」を言う口のまま、あごだけ下げる。たてには開けすぎない。ここだけ大きく、長く。" },
            { t: "cross", text: "もっと長く「アース」と言う国もある。くわしくは「同じもの、ちがうもの」のページ。" },
            { t: "keep", text: "のこす音は、ask と like。この二つが聞ければ、意味が分かる。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。言えるところだけでいい。" },
            { t: "end", text: "強いのは ask ひとつだけ。" }
          ]
        },
        {
          id: "c1-4",
          title: "アスカムと、アスタム",
          blocks: [
            { t: "h", text: "ask them と、asked them" },
            { t: "p", text: "よく似た音が、もうひとつある。ならべて聞いてみてほしい。" },
            { t: "beat", en: "ask them", units: [ { s: "ask ~th~em", ipa: "ˈæskəm", w: 3, on: true } ] },
            { t: "beat", en: "asked them", units: [ { s: "as~k~ed ~th~em", ipa: "ˈæstəm", w: 3, on: true } ] },
            { t: "p", text: "「カ」か「タ」か。音がひとつ変わるだけで、今の話か、過ぎた話かが変わる。" },
            { t: "wrong", bad: "them の th が t に変わる", good: "それは asked them のほう。asked はおしりに t が付く形だから、本当に t がある。" },
            { t: "aloud", text: "棒を1本ずつ押して聞く。ask them と asked them。ならべて3回。" },
            { t: "end", text: "カなら今。タなら過去。" }
          ]
        },
        {
          id: "c1-4b",
          title: "「ラ」は、どこから来たのか",
          blocks: [
            { t: "h", text: "「ラ」は、どこから来たのか" },
            { t: "p", text: "この文を、こう聞いた人がいる。「エンニュラスタマイク」。" },
            { t: "p", text: "英語が、ぜんぶ日本語に化けている。" },
            { t: "p", text: "聞こえ方としては、それでいい。耳が勝手にそう聞くのは止められない。" },
            { t: "p", text: "でも、まねするときは気をつけてほしい。口の中に「ラ」は作っていないからだ。" },
            { t: "wrong", bad: "like の l は、m にうもれて消える", good: "消えない。短いだけ。消して言うと、別の言葉に聞こえる。" },
            { t: "end", text: "聞こえ方と、口の作り方は、べつのもの。" }
          ]
        },
        {
          id: "c1-5",
          title: "教える三行：アスカム",
          blocks: [
            { t: "h", text: "ask them を、人に教える" },
            { t: "teach",
              what: "and you ask them like は、三つのかたまりにしか聞こえない。",
              why: "d が消えたんじゃなくて、n と d が舌の同じ場所だから、舌が動かないだけ。them は 'em っていう短い形になる。",
              show: "ほら、n って言ったまま舌を離さないで次を言ってみて。それが and。",
              wrong: "「th が k に変わる」ではない。'em という別の形がある、というだけ。",
              keep: "ask を強く。like の l は省かない。" },
            { t: "end", text: "この三行が言えたら、もう説明できる人だ。" }
          ]
        },

        {
          id: "c2-1",
          title: "消えた does をさがせ",
          blocks: [
            { t: "h", text: "消えた does をさがせ" },
            { t: "p", text: "お店で、ねだんを聞きたい。How much does this cost?" },
            { t: "p", text: "五つの単語。ぜんぶ、知っている単語だ。" },
            { t: "listen", en: "How much does this cost?", text: "まず、聞いてみてほしい。" },
            { t: "p", text: "聞こえた音を、そのまま書きうつしてみる。すると、おかしなことに気づく。" },
            { t: "beat", en: "How much cost", units: [ { s: "How", ipa: "haʊ", w: 1 }, { s: "much", ipa: "ˈmʌtʃ", w: 2, on: true, tie: true }, { s: "□□", ipa: "□□", w: 2 }, { s: "cos[t]", ipa: "ˈkɑs", w: 2, on: true } ] },
            { t: "p", text: "does が、どこにもない。どこへ行ってしまったのだろう。" },
            { t: "p", text: "じつは does は、逃げたのではない。つぶされたのだ。" },
            { t: "end", text: "does は、まだそこにいる。" }
          ]
        },
        {
          id: "c2-2",
          title: "大事な単語だけ、大きく言う",
          blocks: [
            { t: "h", text: "大事な単語だけ、大きく言う" },
            { t: "p", text: "英語を話す人は、文の中の大事な単語だけを大きく言う。" },
            { t: "p", text: "この文で大事なのは、「どれくらい」と「かかる」の二つだけ。much と cost だ。" },
            { t: "p", text: "does は、その二つにはさまれた通り道に立っていた。" },
            { t: "p", text: "通り道にいるものは、ふまれて平たくなる。does も、どんどん小さくなった。" },
            { t: "end", text: "弱い場所に立っていると、つぶされる。" }
          ]
        },
        {
          id: "c2-2b",
          title: "抹茶のなかに、かくれている",
          blocks: [
            { t: "h", text: "抹茶のなかに、かくれている" },
            { t: "p", text: "つぶされた does に、のこったのは「ズ」ひとつ。" },
            { t: "p", text: "そこへ、前にいる much のおしりの「チ」が手をのばす。そして、いっしょに飲みこむ。" },
            { t: "beat", en: "much does", units: [ { s: "much", ipa: "ˈmʌtʃ", w: 2, on: true, tie: true }, { s: "~d~oes", ipa: "əz", w: 1 } ] },
            { t: "soramimi", text: "「まっちゃず」。抹茶の中に does がかくれている。「まっ」を高く。「ず」は切り離さず、抹茶に貼りつける。" },
            { t: "aloud", text: "棒をおして1回聞く。much does。ひとかたまりで、3回。" },
            { t: "wrong", bad: "does は丸ごと消えるから、言わなくていい", good: "だめ。「ズ」まで消すと、別の言葉に聞こえる。とても速いときは聞こえないこともあるが、自分が言うときは残す。" },
            { t: "end", text: "does は「ズ」だけになって、much にくっつく。" }
          ]
        },
        {
          id: "c2-3",
          title: "弱い音は、負ける",
          blocks: [
            { t: "h", text: "弱い音は、負ける" },
            { t: "p", text: "では、そのうしろの this はどうなるか。" },
            { t: "p", text: "this の頭の th は、舌を歯のあいだに出して作る、とても弱い音だ。" },
            { t: "p", text: "その直前にいるのは「ズ」。舌は前歯のうらで、すでにズーッと鳴っている。" },
            { t: "p", text: "そこからわざわざ舌を外に出すのは、めんどうだ。だから出さない。ズーッのまま先へ行く。" },
            { t: "p", text: "こうして th は負けて、z のまま this へ流れこむ。" },
            { t: "aloud", text: "棒をおして1回聞く。much does this。z を残して、3回。" },
            { t: "end", text: "弱い音と強い音がぶつかると、弱いほうが負ける。" }
          ]
        },
        {
          id: "c2-3b",
          title: "cost の t は、止めるだけ",
          blocks: [
            { t: "h", text: "最後の t は、どこへ行ったか" },
            { t: "p", text: "のこるは cost。おしりの t が、聞こえない。" },
            { t: "p", text: "でも、これも消えたのではない。舌を上につけて、そのまま離さなかっただけだ。" },
            { t: "p", text: "文のおわりでは、舌を上につけたまま止める。軽く「ト」が出ることもあるが、たいていは出ない。" },
            { t: "p", text: "うしろに母音でない音（m や b など）が来るときは、t は本当になくなる。cost me なら、s から m へそのまま行く。" },
            { t: "listen", en: "cost me", text: "聞いてみてほしい。" },
            { t: "word", word: "cost", kana: "ˈkɑs(t)", name: "音のない「っ」", text: "舌の先を上につけて、そのまま離さない。音は鳴らないが、長さは残る。" },
            { t: "mouth", shape: "open", caption: "cost の「ア」。医者に「あーん」と言われるときの口。たてに大きく開ける。唇は丸めない。" },
            { t: "cross", text: "ask の「ア」とは別の「ア」。あちらは「エ」の口のまま、こちらは大きく開ける。" },
            { t: "cross", text: "ここで唇を丸める国もある（イギリス・オーストラリア）。" },
            { t: "aloud", text: "まず1回聞く。cost。t は舌をつけたまま、音は出さない。3回。" },
            { t: "end", text: "止めた音にも、長さは残る。" }
          ]
        },
        {
          id: "c2-3c",
          title: "つなげてみる",
          blocks: [
            { t: "h", text: "つなげてみる" },
            { t: "p", text: "ここまでの三つを、ひとつにつなげると、こうなる。" },
            { t: "beat", en: "How much does this cost?", units: [ { s: "How", ipa: "haʊ", w: 1 }, { s: "much", ipa: "ˈmʌtʃ", w: 2, on: true, tie: true }, { s: "~d~oes", ipa: "əz", w: 1, tie: true }, { s: "~th~is", ipa: "ɪs", w: 1 }, { s: "cos[t]", ipa: "ˈkɑs", w: 2, on: true } ] },
            { t: "keep", text: "のこす音は much と cost。この二つだけ聞ければ、「いくら？」だと分かる。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。言えるところだけでいい。" },
            { t: "end", text: "五つの単語が、三つの音になった。" }
          ]
        },
        {
          id: "c2-4",
          title: "教える三行：抹茶",
          blocks: [
            { t: "h", text: "抹茶の話を、人に教える" },
            { t: "teach",
              what: "How much does this cost? は、三つのかたまりにしか聞こえない。",
              why: "does が弱くなって「ズ」だけになって、much にくっつく。そのあとの th は「ズ」に飲みこまれる。",
              show: "much のあとに z を貼りつけて、そのまま this へ。それでもう通じる。",
              wrong: "「does は消える」ではない。「ズ」は残る。消すと、別の言葉に聞こえる。",
              keep: "much と cost を強く。" },
            { t: "end", text: "この三行が言えたら、もう説明できる人だ。" }
          ]
        },

        {
          id: "c3-1",
          title: "ロングズィッ",
          blocks: [
            { t: "h", text: "時間はどれくらい、と聞くとき" },
            { t: "p", text: "How long does it take me?" },
            { t: "p", text: "ここにも does がいる。さっきと同じで、「ズ」だけになる。" },
            { t: "p", text: "こんどは long のおしりにくっついて、ひとつになる。" },
            { t: "p", text: "そのうしろの it は、「ィ」ひと息。t は、のどで止める。音は鳴らないが、長さは残る。" },
            { t: "beat", en: "How long does it take me?", units: [ { s: "How", ipa: "haʊ", w: 1 }, { s: "long", ipa: "ˈlɔŋ", w: 2, on: true, tie: true }, { s: "~d~oes", ipa: "z", w: 1, tie: true }, { s: "i[t]", ipa: "ɪ", w: 1 }, { s: "take", ipa: "ˈteɪk", w: 2, on: true }, { s: "me", ipa: "mi", w: 1 } ] },
            { t: "cross", text: "この take の母音が ai に寄る国もある（オーストラリア・ニュージーランド）。" },
            { t: "p", text: "この「ッ」が大事だ。音は鳴らないのに、長さは残っている。" },
            { t: "p", text: "ここをつめて言うと、早口すぎて別の言葉に聞こえる。" },
            { t: "aloud", text: "棒をおして1回聞く。long does it。最後で一回止めて、3回。" },
            { t: "end", text: "消えた音にも、長さは残る。" }
          ]
        },
        {
          id: "c3-2",
          title: "does は、いつも「ズ」なのか",
          blocks: [
            { t: "h", text: "does は、いつも「ズ」なのか" },
            { t: "p", text: "ちがう。弱く言うときだけだ。" },
            { t: "p", text: "強く言えば、does はちゃんと元の形にもどる。「本当にそうなんだってば」と、もう一度強く言いたいときだ。" },
            { t: "p", text: "崩れるのは、速いからではない。弱く言う場所だからだ。" },
            { t: "p", text: "だから、この本に出てくる崩れ方は、どれも「弱く言うとき」の話だと思っていい。" },
            { t: "word", word: "much does", kana: "ˈmʌtʃəz", name: "", text: "much のおしりに貼りつく。" },
            { t: "word", word: "long does", kana: "ˈlɔŋz", name: "", text: "long のおしりに貼りつく。" },
            { t: "word", word: "does（弱いとき）", kana: "z", name: "", text: "前に単語があるときは、z だけになって、その単語にくっつく。" },
            { t: "word", word: "does（文の頭）", kana: "dʌz", name: "", text: "Does this cost much? のように文の頭に来るときは、元の形のまま残る。" },
            { t: "end", text: "崩れるのは、弱く言う場所だけ。" }
          ]
        },
        {
          id: "c3-3",
          title: "言い方のはなし",
          blocks: [
            { t: "h", text: "take me か、take for me か" },
            { t: "p", text: "ここで一つ、音ではなく言い方の話をしておく。" },
            { t: "p", text: "take to me は誤り。これは言わない。" },
            { t: "p", text: "take for me も、ふつうは言わない。for me を使うのは、そのあとに「〜するのに」と続くときだけだ。" },
            { t: "p", text: "書くときの形は、こちら。" },
            { t: "beat", en: "How long will it take?", units: [ { s: "How", ipa: "haʊ", w: 1 }, { s: "long", ipa: "ˈlɔŋ", w: 2, on: true, tie: true }, { s: "will", ipa: "wɪl", w: 1, tie: true }, { s: "i[t]", ipa: "ɪ", w: 1 }, { s: "take", ipa: "ˈteɪk", w: 2, on: true } ] },
            { t: "p", text: "will を使うと、これから先の話になる。" },
            { t: "p", text: "そして話すときは、will が縮んでこうなることのほうが多い。" },
            { t: "beat", en: "How long will it take?", units: [ { s: "How", ipa: "haʊ", w: 1 }, { s: "long", ipa: "ˈlɔŋ", w: 2, on: true, tie: true }, { s: "~wi~ll", ipa: "əl", w: 1, tie: true }, { s: "i[t]", ipa: "ɪ", w: 1 }, { s: "take", ipa: "ˈteɪk", w: 2, on: true } ] },
            { t: "p", text: "この縮んだ形は、覚えなくていい。そういう言い方がある、と知っておくだけでいい。" },
            { t: "end", text: "take me はよい。take to me は言わない。" }
          ]
        },
        {
          id: "c3-4",
          title: "教える三行：ロングズィッ",
          blocks: [
            { t: "h", text: "long does it を、人に教える" },
            { t: "teach",
              what: "How long does it take me? の does は、z ひとつになって long にくっついてる。",
              why: "does が「ズ」だけになって long にくっつく。it の t は、のどで止めるだけで音にならない。",
              show: "long のおしりに z を貼りつけて、そのまま it へ。最後で一回止めるのがコツ。",
              wrong: "「t が消える」ではない。止めているだけ。長さは残る。",
              keep: "long と take を強く。" },
            { t: "end", text: "この三行が言えたら、もう説明できる人だ。" }
          ]
        }
      ]
    },

    {
      id: "d20261130",
      date: "2026-11-30",
      title: "ワチャの日",
      pages: [
        {
          id: "e1",
          title: "知らない単語が、ひとつもない",
          blocks: [
            { t: "h", text: "知らない単語が、ひとつもない" },
            { t: "p", text: "こんどの文は長い。でも、むずかしい単語はひとつもない。" },
            { t: "listen", en: "And they'll give you all the details, which is normally what you would do over WhatsApp, but you could just get it real quick.", text: "まず、聞いてみてほしい。長いので、ボタンだけ置いておく。" },
            { t: "p", text: "息つぎは三回。この文は、三つのかたまりでできている。" },
            { t: "p", text: "単語は24個。ところが、強く言うところは7か所しかない。" },
            { t: "p", text: "この強く言うところを、これから「山」と呼ぶことにする。" },
            { t: "p", text: "山は、give / details / normally / do / WhatsApp / get / quick。のこりの17語は、ぜんぶつぶれる。" },
            { t: "end", text: "24の単語が、7つの山になる。" }
          ]
        },
        {
          id: "e2",
          title: "エンネイル",
          blocks: [
            { t: "h", text: "and they'll が、ひとかたまりになる" },
            { t: "p", text: "まず and they'll。字のとおりには言わない。" },
            { t: "beat", en: "and they'll", units: [ { s: "an~d~", ipa: "ən", w: 1, tie: true }, { s: "{th}ey'll", ipa: "ˈneɪl", w: 2, on: true } ] },
            { t: "p", text: "and の d が落ちるのは、前の章で見たとおり。のこるのは n だけだ。" },
            { t: "p", text: "そのあとに they の th が来る。th は舌を歯のあいだに出す、弱い音だった。" },
            { t: "p", text: "弱いから、ここでも負ける。負けて、前の n のまねをする。" },
            { t: "p", text: "n が二つぶんの長さになって、ひとかたまりになる。" },
            { t: "name", name: "まねする音", text: "n や l のあとの th は、前の音のまねをして消える。in the、on the、and then。どれも th が前の音に化ける。" },
            { t: "soramimi", text: "「あんネイル」。爪の話をしているみたいに聞こえたら、それで合っている。" },
            { t: "aloud", text: "棒をおして1回聞く。and they'll。th を言わずに、n を長く。3回。" },
            { t: "end", text: "th は、となりの音のまねをする。" }
          ]
        },
        {
          id: "e3",
          title: "オーラ",
          blocks: [
            { t: "h", text: "オーラが出てくる" },
            { t: "p", text: "つぎは all the。頭の中では「オール・ザ」だ。" },
            { t: "p", text: "でも、ここでも同じことが起きる。l のあとの th が、l のまねをする。" },
            { t: "beat", en: "all the", units: [ { s: "al{l the}", ipa: "ˈɔlə", w: 2, on: true } ] },
            { t: "soramimi", text: "「オーラ」。あの、人から出ているというオーラと同じ音。" },
            { t: "aloud", text: "「オーラ」。これだけ、3回。" },
            { t: "end", text: "and they'll も all the も、同じ「まねする音」。" }
          ]
        },
        {
          id: "e4",
          title: "ディーテイオズ",
          blocks: [
            { t: "h", text: "details は、前が高い" },
            { t: "p", text: "details。この文で、いちばん大事な単語だ。" },
            { t: "p", text: "日本の辞書は、うしろを強く読むと教えることが多い。" },
            { t: "p", text: "でも、この人の口から出てくるのは、こうだ。" },
            { t: "beat", en: "details", units: [ { s: "de", ipa: "ˈdi", w: 2, on: true, tie: true }, { s: "tai{l}s", ipa: "teɪlz", w: 2 } ] },
            { t: "p", text: "強いのは、前。そして、おしりの l がとける。" },
            { t: "p", text: "日本語の「ディテール」を思い出すと、まちがえる。あれは後ろが高い。英語は前が高い。de で山を作る。" },
            { t: "name", name: "とける音", text: "単語のおしりの l は、母音のような音に変わる。消えるのではない。real、people、well。どれも舌先は上につけたまま。" },
            { t: "cross", text: "前の章で「like の l は消えない」と書いた。あれは単語の頭の l。頭の l はちゃんと言う。おしりの l はとける。" },
            { t: "keep", text: "おしりの「ズ」は落とさない。落とすと、何個あるのか分からなくなる。" },
            { t: "aloud", text: "棒をおして1回聞く。details。前を高く、3回。" },
            { t: "end", text: "強いのは前。おしりの l は「オ」。" }
          ]
        },
        {
          id: "e4b",
          title: "五つが、二つになる",
          blocks: [
            { t: "h", text: "五つが、二つになる" },
            { t: "p", text: "ここで、all the details をつなげてみる。" },
            { t: "p", text: "頭の中では、字の数だけ音があって五つ。" },
            { t: "p", text: "でも、実際に口が動くのは二回だけだ。" },
            { t: "beat", en: "all the details", units: [ { s: "al{l the}", ipa: "ˈɔlə", w: 2, tie: true }, { s: "de", ipa: "ˈdi", w: 2, on: true, tie: true }, { s: "tai{l}s", ipa: "teɪlz", w: 2 } ] },
            { t: "keep", text: "のこす音は details の頭。ここだけ高くて長い。あとは全部、その助走と余韻。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。" },
            { t: "end", text: "五つの字が、二つの動きになる。" }
          ]
        },
        {
          id: "e5",
          title: "ワチャ",
          blocks: [
            { t: "h", text: "その音は、どこから来たのか" },
            { t: "p", text: "what you。この二つが、ひとかたまりになる。" },
            { t: "beat", en: "what you", units: [ { s: "wha{t you}", ipa: "ˈwʌtʃə", w: 3, on: true } ] },
            { t: "p", text: "ここを見てほしい。t も y も、消えていない。" },
            { t: "p", text: "t の口のまま y を言おうとすると、どちらでもない音が生まれる。それが、棒の中の波線のところだ。" },
            { t: "name", name: "生まれる音", text: "二つの音がまざって、三つめの別の音が生まれる。t と you、d と you。did you、don't you、about you も同じ。" },
            { t: "p", text: "この文には、もう一回出てくる。but you だ。" },
            { t: "beat", en: "but you", units: [ { s: "bu{t you}", ipa: "bətʃə", w: 3, on: true } ] },
            { t: "aloud", text: "棒を1本ずつ押して聞く。what you と but you。ならべて3回。" },
            { t: "end", text: "消えたのではない。新しい音が生まれた。" }
          ]
        },
        {
          id: "e6",
          title: "二回言わない音",
          blocks: [
            { t: "h", text: "同じ音が、となりあうと" },
            { t: "p", text: "would do。d が二つならんでいる。" },
            { t: "p", text: "でも、二回は言わない。舌を上につけたまま、離さずに do へ行く。" },
            { t: "beat", en: "what you would do", units: [ { s: "wha{t you}", ipa: "ˈwʌtʃə", w: 3, on: true, tie: true }, { s: "woul~d~ do", ipa: "wəˈduː", w: 3, on: true } ] },
            { t: "name", name: "二回言わない音", text: "同じ音がとなりあうと、一回だけ言って、そのぶん長くする。want to、hot tea、big game も同じ。" },
            { t: "aloud", text: "棒をおして1回聞く。what you would do。切らずに、3回。" },
            { t: "end", text: "同じ音は、二回言わない。" }
          ]
        },
        {
          id: "e7",
          title: "ノームリ",
          blocks: [
            { t: "h", text: "真ん中が、つぶれる" },
            { t: "p", text: "normally。ノー・マ・リーと、三つで待っていると、通りすぎてしまう。" },
            { t: "beat", en: "normally", units: [ { s: "nor", ipa: "ˈnɔɹ", w: 2, on: true, tie: true }, { s: "m~a~lly", ipa: "mli", w: 1 } ] },
            { t: "p", text: "真ん中の「マ」が、つぶれてなくなる。残るのは二つだけ。" },
            { t: "name", name: "つぶれた真ん中", text: "長い単語は、真ん中が落ちる。every、family、chocolate。音が三つならんだときも、真ん中が落ちる。" },
            { t: "aloud", text: "まず1回聞く。normally。真ん中を抜いて、二つで言う。3回。" },
            { t: "end", text: "長い単語ほど、真ん中が消える。" }
          ]
        },
        {
          id: "e7b",
          title: "ウィチズ",
          blocks: [
            { t: "h", text: "魔女が出てくる" },
            { t: "p", text: "normally の前には、which is がいる。" },
            { t: "p", text: "これは、前の章で見た much does とまったく同じ形だ。おしりに z が貼りつく。" },
            { t: "beat", en: "which is", units: [ { s: "which", ipa: "wɪtʃ", w: 2, on: true, tie: true }, { s: "is", ipa: "ɪz", w: 1 } ] },
            { t: "soramimi", text: "witches（魔女たち）と同じ音になる。魔女が出てきたと思っていい。" },
            { t: "keep", text: "「ズ」は落とさない。前の章の does と同じで、落とすと文がこわれて聞こえる。" },
            { t: "aloud", text: "棒を1本ずつ押して聞く。which is と normally。続けて3回。" },
            { t: "end", text: "同じ崩れ方が、別の文でまた出てきた。" }
          ]
        },
        {
          id: "e8",
          title: "ゲリッ・リオクイック",
          blocks: [
            { t: "h", text: "could just が、ひとつになる" },
            { t: "p", text: "but you のつぎは、could just。" },
            { t: "p", text: "could の d が、just の頭にとけて、ひとつになる。これも「生まれる音」だ。" },
            { t: "beat", en: "could just", units: [ { s: "coul{d j}us~t~", ipa: "kəˈdʒʌs", w: 3, on: true } ] },
            { t: "p", text: "そして just の t は落ちる。うしろに get の g が来て、母音でない音が三つならぶからだ。" },
            { t: "p", text: "三つならぶと、真ん中が落ちる。前の章の ask them の k と同じだ。" },
            { t: "aloud", text: "棒を1本ずつ押して聞く。but you could just。続けて3回。" },
            { t: "end", text: "三つならぶと、真ん中が落ちる。" }
          ]
        },
        {
          id: "e8b",
          title: "ゲリッ・リオクイック",
          blocks: [
            { t: "h", text: "最後のふたつ" },
            { t: "p", text: "get it。母音にはさまれた t だから、d のように濁る。" },
            { t: "beat", en: "get it", units: [ { s: "ge{t} i[t]", ipa: "ˈɡɛɾɪ", w: 3, on: true } ] },
            { t: "name", name: "d に化ける t", text: "母音にはさまれた t は、d のように濁る。water、get it、better。どれも t が d に寄る。" },
            { t: "p", text: "そして it のおしりの t は、のどで止める。音は鳴らないが、長さは残る。" },
            { t: "p", text: "この「ッ」の長さをつめてしまうと、get it なのか get なのか、聞き分けられなくなる。" },
            { t: "p", text: "real quick の real は、字のとおりではない。おしりの l がとける。" },
            { t: "beat", en: "real quick", units: [ { s: "rea{l}", ipa: "ɹil", w: 2, tie: true }, { s: "quick", ipa: "ˈkwɪk", w: 2, on: true } ] },
            { t: "p", text: "意味も覚えておきたい。real quick は「本物の」ではなく、「さっと」「すぐに」。" },
            { t: "aloud", text: "棒を1本ずつ押して聞く。get it real quick。it のあとで一回止めて、3回。" },
            { t: "end", text: "real quick は「さっと」。" }
          ]
        },
        {
          id: "e9",
          title: "つなげてみる（ワチャの文）",
          blocks: [
            { t: "h", text: "ぜんぶ、つなげてみる" },
            { t: "p", text: "息つぎは三回。三つのかたまりでできている。" },
            { t: "beat", en: "And they'll give you all the details,", units: [ { s: "an~d~", ipa: "ən", w: 1, tie: true }, { s: "{th}ey'll", ipa: "ˈneɪl", w: 2, on: true }, { s: "give you", ipa: "ˈɡɪvjə", w: 2, on: true }, { s: "al{l the}", ipa: "ˈɔlə", w: 2, tie: true }, { s: "de", ipa: "ˈdi", w: 2, on: true, tie: true }, { s: "tai{l}s", ipa: "teɪlz", w: 2 } ] },
            { t: "beat", en: "which is normally what you would do over WhatsApp,", units: [ { s: "which is", ipa: "wɪtʃɪz", w: 2 }, { s: "nor", ipa: "ˈnɔɹ", w: 2, on: true, tie: true }, { s: "m~a~lly", ipa: "mli", w: 1 }, { s: "wha{t you}", ipa: "wʌtʃə", w: 2, tie: true }, { s: "woul~d~ do", ipa: "wəˈduː", w: 2, on: true }, { s: "over", ipa: "oʊvɚ", w: 2, tie: true }, { s: "Wha[t]sApp", ipa: "ˈwʌtsæp", w: 3, on: true } ] },
            { t: "beat", en: "but you could just get it real quick.", units: [ { s: "bu{t you}", ipa: "bətʃə", w: 2 }, { s: "coul{d j}us~t~", ipa: "kəˈdʒʌs", w: 2 }, { s: "ge{t} i[t]", ipa: "ˈɡɛɾɪ", w: 2, on: true }, { s: "rea{l}", ipa: "ɹil", w: 1, tie: true }, { s: "quick", ipa: "ˈkwɪk", w: 2, on: true } ] },
            { t: "keep", text: "のこす音は七つ。give / details / normally / do / WhatsApp / get / quick。ここだけ拾えば、意味は分かる。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。言えるところだけでいい。" },
            { t: "end", text: "24の単語が、7つの山になった。" }
          ]
        },
        {
          id: "e10",
          title: "ワチャの文を、人に教える",
          blocks: [
            { t: "h", text: "この文を、人に教える" },
            { t: "p", text: "この文には、崩れ方が11個も入っている。人の前で、11個は出せない。" },
            { t: "p", text: "だから、まず言うのは、これ一つだけでいい。" },
            { t: "line", text: "「what you は、二つで一つの音になる。t も you も消えてない。」" },
            { t: "p", text: "これが言えたら、あとは「ほかにも、こんなのがある」で足りる。" },
            { t: "teach",
              what: "what you も but you も、二つで一つの音になる。",
              why: "t も you も消えてない。まざって、三つめの別の音が生まれてる。",
              show: "what you を切って言ってから、だんだん速くしてみて。勝手に一つの音になるから。",
              wrong: "「t が消える」ではない。消えたんじゃなくて、生まれてる。",
              keep: "details のおしりの z と、what you のまざった音は、はっきり。" },
            { t: "p", text: "ほかにも、and they'll、all the、which is がある。聞かれたら、そのとき見ればいい。" },
            { t: "end", text: "まず what you。それだけでいい。" }
          ]
        }
      ]
    },

    {
      id: "d20261205",
      date: "2026-12-05",
      title: "ちぢむ単語の日",
      pages: [
        {
          id: "f1",
          title: "小さい単語ほど、小さくなる",
          blocks: [
            { t: "h", text: "小さい単語ほど、小さくなる" },
            { t: "p", text: "ここまで、音がとなりの音にくっついたり、化けたりする話を見てきた。" },
            { t: "p", text: "こんどは、単語そのものが小さくなる話だ。" },
            { t: "p", text: "英語には、文の中でいつも小さくなる単語がある。for、can、to、of、you。どれも短い単語だ。" },
            { t: "name", name: "ちぢむ単語", text: "大事でない小さい単語は、文の中でちぢむ。母音はあいまいになり、拍が立たなくなる。for、can、to、of。どれも一瞬で通りすぎる。" },
            { t: "cross", text: "「みじかい弟」（them → 'em）とはちがう。あちらは別の形に替わる話。こちらは同じ単語が小さくなる話。" },
            { t: "p", text: "この章で見ていくのは、四つの言葉だ。for、can、that'll、do you。" },
            { t: "end", text: "強く読まない単語は、ちぢむ。" }
          ]
        },
        {
          id: "f2",
          title: "ファ",
          blocks: [
            { t: "h", text: "for は、のばさない" },
            { t: "p", text: "This is for you! 「これ、あなたにだよ」。" },
            { t: "listen", en: "This is for you!", text: "聞いてみてほしい。" },
            { t: "beat", en: "This is for you!", units: [ { s: "This is", ipa: "ˈðɪsɪz", w: 3, on: true }, { s: "_for_", ipa: "fɚ", w: 1 }, { s: "you!", ipa: "ˈjuː", w: 2, on: true } ] },
            { t: "p", text: "for のところを耳をすまして探しても、のばした音は出てこない。まん中の、低くて短い棒がそれだ。" },
            { t: "p", text: "fur（毛皮）という別の単語と、まったく同じ音になる。のばさない。力の抜けた母音が、ひと息だけ。" },
            { t: "p", text: "この文で大きいのは you。for ではない。" },
            { t: "wrong", bad: "for をのばして、はっきり言う", good: "for が強くなると、「ほかの誰でもなく、あなたに」という意味になってしまう。ふつうは一瞬で通りすぎる。" },
            { t: "aloud", text: "まず1回聞く。This is for you!　for は力を抜いて、一瞬で。3回。" },
            { t: "end", text: "for はのばさない。fur と同じ音。" }
          ]
        },
        {
          id: "f2b",
          title: "for の三つの顔",
          blocks: [
            { t: "h", text: "for の三つの顔" },
            { t: "p", text: "for は、場所によって顔を変える。ここは覚えなくていい。そういうものがある、と見ておくだけでいい。" },
            { t: "word", word: "for（ふつう）", kana: "fɚ", name: "", text: "for you、for me。のばさず、一瞬で次へ行く。" },
            { t: "word", word: "for（うしろが母音）", kana: "fɚɹə", name: "くっつく音", text: "for a moment。r が顔を出して、次の母音とつながる。" },
            { t: "word", word: "for（強いとき）", kana: "ˈfoɹ", name: "", text: "What's that for? のように、for そのものを聞きたいとき。ここだけのばす。" },
            { t: "aloud", text: "まず1回ずつ聞く。for you と for a moment。for はどちらも一瞬で。3回ずつ。" },
            { t: "end", text: "ふつうはのばさない。母音の前だけ、r が出る。" }
          ]
        },
        {
          id: "f3",
          title: "クン",
          blocks: [
            { t: "h", text: "can は、はっきり言わない" },
            { t: "p", text: "can も、ちぢむ単語だ。文の中では、こうなる。" },
            { t: "beat", en: "I can go.", units: [ { s: "I", ipa: "aɪ", w: 1 }, { s: "_can_", ipa: "kən", w: 1 }, { s: "go", ipa: "ˈɡoʊ", w: 2, on: true } ] },
            { t: "p", text: "教材によって書き方はちがう。でも中身は同じで、はっきりしない、短い音だ。" },
            { t: "p", text: "大事なのは、母音の種類ではない。短くて、弱くて、拍が立たないことだ。" },
            { t: "p", text: "強く言いたいときだけ、はっきりした母音にもどる。" },
            { t: "wrong", bad: "I can go の can を、はっきり大きく言う", good: "弱い can を強く言うと、can't（できない）に聞こえる。意味が反対になる。can は小さく、go を大きく。" },
            { t: "cross", text: "弱い can の母音は、アメリカでは i に近く、イギリスとオーストラリアでは a に近い。どちらも正しい。×ではない。" },
            { t: "aloud", text: "まず1回聞く。I can go。can は力を抜いて、一瞬で。3回。" },
            { t: "end", text: "can は小さく。強いのは、そのあとの動詞。" }
          ]
        },
        {
          id: "f4",
          title: "できる、できない",
          blocks: [
            { t: "h", text: "can と can't を、どう見分けるか" },
            { t: "p", text: "ここは、まちがえると意味が反対になる。いちばん大事なページだ。" },
            { t: "p", text: "まず、やってはいけないこと。t を探すこと。" },
            { t: "p", text: "can't の t は、うしろに母音でない音が来ると聞こえない。I can't go の t は鳴らない。" },
            { t: "name", name: "手がかりは、大きさ", text: "can't は大きくて長い。can はつぶれて短い。はっきり強く聞こえたら can't。潜っていたら can。" },
            { t: "p", text: "もうひとつ。どこが強いかを聞く。I can GO は動詞が強い。I CAN'T go は can't 自身が強い。" },
            { t: "aloud", text: "まず1回ずつ聞く。I can go と I can't go。can't だけ大きく長く。ならべて3回。" },
            { t: "end", text: "t を探さない。大きさを聞く。" }
          ]
        },
        {
          id: "f4b",
          title: "それでも迷ったら",
          blocks: [
            { t: "h", text: "それでも迷ったら" },
            { t: "p", text: "前のページの「大きさ」が、手がかりの本体だ。ここから先は、おまけだと思っていい。" },
            { t: "p", text: "ひとつだけ、大きさが使えない場面がある。文のおわりだ。" },
            { t: "p", text: "Yes, I can. では can も強く言う。つぶれない。だから大きさでは決められない。" },
            { t: "p", text: "この場面でだけ、おしりの t を聞く。No, I can't. なら、最後に t が顔を出す。" },
            { t: "cross", text: "t が役に立つのは、ここだけ。文のとちゅうでは、t を探してはいけない。" },
            { t: "name", name: "母音が i に近ければ、できる", text: "相手がアメリカの人だと分かっているとき。can の母音が i に近く聞こえたら、それは can。can't の母音は、いつも a に近い。" },
            { t: "p", text: "相手がイギリスかオーストラリアの人なら、もっと楽だ。can't の母音が長くのびる。別の単語に聞こえるので、迷わない。" },
            { t: "p", text: "それでも分からないことはある。そのときは、聞き返していい。" },
            { t: "p", text: "ここはネイティブどうしでも聞き返している場所だ。聞き返すのは、失敗ではない。" },
            { t: "line", text: "「Can or can't?（できる? できない?）」" },
            { t: "end", text: "聞き返すのは、失敗ではない。" }
          ]
        },
        {
          id: "f5",
          title: "ザロゥ",
          blocks: [
            { t: "h", text: "三つ重なった、ひと山" },
            { t: "p", text: "that'll。that will の短い形だ。" },
            { t: "beat", en: "that'll", units: [ { s: "tha{t}'ll", ipa: "ˈðæɾl̩", w: 2, on: true } ] },
            { t: "p", text: "ここには、知っている崩れ方が三つ重なっている。" },
            { t: "word", word: "that'll の t", kana: "ɾ", name: "d に化ける t", text: "母音にはさまれているので、d のように濁る。" },
            { t: "word", word: "that'll の 'll", kana: "l̩", name: "みじかい弟＋とける音", text: "will が 'll という短い形になり（みじかい弟）、その l が母音のような音にとける（とける音）。舌先は上につけたまま。I'll、they'll、it'll も同じ。" },
            { t: "p", text: "三つ重なって、ぜんぶで1拍。棒は一本しか立たない。" },
            { t: "aloud", text: "棒をおして1回聞く。That'll work。ひと息で言いきる。3回。" },
            { t: "end", text: "知っている崩れ方が、三つ重なっただけ。" }
          ]
        },
        {
          id: "f6",
          title: "ザロゥと、ザドーゥ",
          blocks: [
            { t: "h", text: "that'll と that all" },
            { t: "p", text: "この二つは、よく混ざる。並べてみる。" },
            { t: "beat", en: "that'll", units: [ { s: "tha{t}'ll", ipa: "ˈðæɾl̩", w: 2, on: true } ] },
            { t: "beat", en: "that all", units: [ { s: "tha{t}", ipa: "ðæɾ", w: 2, tie: true }, { s: "all", ipa: "ˈɔːɫ", w: 2, on: true } ] },
            { t: "p", text: "t がラ行に化けるのは、どちらも同じ。ちがうのは、うしろだ。" },
            { t: "p", text: "that'll のおしりは l だけ。母音がない。だから短くて、弱い。1拍。" },
            { t: "p", text: "that all の all には、はっきりした長い母音がある。そこに拍が立つ。2拍。" },
            { t: "keep", text: "長い母音が聞こえたら that all。聞こえなかったら that'll。それだけ。" },
            { t: "aloud", text: "棒をおして、1本ずつ聞く。That'll work と Is that all? ならべて3回。" },
            { t: "end", text: "長い母音が、あるか、ないか。" }
          ]
        },
        {
          id: "f7",
          title: "ヂュ",
          blocks: [
            { t: "h", text: "また会った、d と you" },
            { t: "p", text: "Do you usually wake up early? 「ふだん早起きする?」" },
            { t: "listen", en: "Do you usually wake up early?", text: "聞いてみてほしい。" },
            { t: "p", text: "Do you は、二つで1拍。二つに分けては言わない。" },
            { t: "beat", en: "do you", units: [ { s: "{d}o _you_", ipa: "dʒu", w: 2 } ] },
            { t: "p", text: "これは、前の章の what you と同じだ。d と you がまざって、別の音が生まれる。" },
            { t: "cross", text: "「生まれる音」。t と you、d と you。どちらも、二つがまざって三つめの音になる。同じ仕組みが、また出てきた。" },
            { t: "aloud", text: "棒をおして1回聞く。do you。ひとかたまりで、3回。" },
            { t: "end", text: "d と you がまざる。前の章と同じ。" }
          ]
        },
        {
          id: "f7b",
          title: "ユージュリ",
          blocks: [
            { t: "h", text: "のこりも、ちぢむ" },
            { t: "p", text: "usually は、ちぢむ単語ではない。大事な長い単語だ。" },
            { t: "p", text: "でも、長い単語には長い単語の崩れ方がある。四つに分けては言わない。三つだ。" },
            { t: "word", word: "usually", kana: "ˈjuːʒəli", name: "つぶれた真ん中", text: "真ん中がつぶれて、三つになる。" },
            { t: "word", word: "wake up", kana: "ˈweɪkʌp", name: "くっつく音", text: "wake のおしりと up の頭がつながって、ひとかたまりになる。" },
            { t: "beat", en: "Do you usually wake up early?", units: [ { s: "{D}o _you_", ipa: "dʒu", w: 2 }, { s: "usu_a_lly", ipa: "ˈjuːʒəli", w: 3, on: true }, { s: "wake up", ipa: "ˈweɪkʌp", w: 3, on: true }, { s: "early", ipa: "ˈɚli", w: 2, on: true } ] },
            { t: "cross", text: "オーストラリアでは wake の母音が ai に寄る。おまけの章にその話がある。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。言えるところだけでいい。" },
            { t: "end", text: "同じ崩れ方が、別の文でまた出てきた。" }
          ]
        },
        {
          id: "f8",
          title: "ちぢむ単語を、人に教える",
          blocks: [
            { t: "h", text: "ちぢむ単語を、人に教える" },
            { t: "p", text: "この章で、人に言う価値がいちばん高いのは can だ。まちがえると、意味が反対になるからだ。" },
            { t: "line", text: "「can は、ほとんど聞こえないくらい小さい。はっきり強く聞こえたら、それは can't のほう。」" },
            { t: "teach",
              what: "I can go の can は、つぶれて、ほとんど聞こえない。",
              why: "強く読まない単語は、文の中でちぢむから。can't のほうは自分の拍を持っていて、大きくて長い。",
              show: "can をはっきり大きく言ってみて。ネイティブには can't に聞こえるから。",
              wrong: "「t が聞こえたら can't」ではない。can't の t は、うしろに子音が来ると鳴らない。",
              keep: "can は小さく。そのあとの動詞を大きく。" },
            { t: "p", text: "ほかにも、for、that'll、do you がある。聞かれたら、そのとき見ればいい。" },
            { t: "end", text: "まず can。それだけでいい。" }
          ]
        }
      ]
    },

    {
      id: "d20261205b",
      date: "2026-12-05",
      title: "あったやの日",
      pages: [
        {
          id: "g1",
          title: "あの白鳥は、どこから来た",
          blocks: [
            { t: "h", text: "あの白鳥は、どこから来た" },
            { t: "p", text: "英語には、こういう双子がいる。" },
            { t: "beat", en: "that's one", units: [ { s: "that's", ipa: "ðæts", w: 2, tie: true }, { s: "one", ipa: "wʌn", w: 2, on: true } ] },
            { t: "beat", en: "that swan", units: [ { s: "that", ipa: "ðæt", w: 2, tie: true }, { s: "swan", ipa: "swʌn", w: 2, on: true } ] },
            { t: "p", text: "上が「それがひとつ」。下が「あの白鳥」。" },
            { t: "p", text: "英語はちがう。カタカナは同じ。書きまちがいではない。" },
            { t: "p", text: "音はまったく同じで、ちがうのは、どこで切るかだけだ。" },
            { t: "p", text: "だから英語は、切れ目のない一本の音として入ってくる。単語の数だけ切れ目があるわけではない。" },
            { t: "soramimi", text: "この音が聞こえたとき、白鳥の話かもしれない。文脈で決めるしかない。" },
            { t: "end", text: "音に、切れ目はない。" }
          ]
        },
        {
          id: "g2",
          title: "ヤー、ナー",
          blocks: [
            { t: "h", text: "yeah は、答えではない" },
            { t: "p", text: "こんどの文は、And yeah で始まる。" },
            { t: "listen", en: "And yeah, that's one way you can find a supplier.", text: "聞いてみてほしい。" },
            { t: "p", text: "この yeah は、「はい」ではない。" },
            { t: "p", text: "相手の話を受け止めただけの音だ。日本語の「うんうん」に近い。" },
            { t: "p", text: "だから、ここを「はい」と訳すと、話が合わなくなる。答えは、そのあとに来る。" },
            { t: "cross", text: "オーストラリアでは、この yeah が平たくのびる。Yeah, nah という返事の話が、おまけの章にある。" },
            { t: "end", text: "yeah は、いつも「はい」ではない。" }
          ]
        },
        {
          id: "g3",
          title: "ファインダ・サプライア",
          blocks: [
            { t: "h", text: "英語を崩すと、日本語に戻る" },
            { t: "p", text: "find a supplier。「仕入れ先を見つける」。" },
            { t: "beat", en: "find a supplier", units: [ { s: "find", ipa: "ˈfaɪn", w: 2, on: true, tie: true }, { s: "a", ipa: "də", w: 1 }, { s: "supplier", ipa: "səˈplaɪɚ", w: 3, on: true } ] },
            { t: "p", text: "find と a がくっついて、ひとかたまりになる。カメラのファインダーと、ほとんど同じ音だ。" },
            { t: "p", text: "そのうしろの supplier も、日本語のサプライヤーと、ほとんど同じ。" },
            { t: "soramimi", text: "「さ、プライヤー」。工具が出てきたように聞こえる。布を買いに行く話なのに。" },
            { t: "p", text: "英語をくずすと、日本語になっているカタカナ語に戻る。おかしな話だが、よく起きる。" },
            { t: "aloud", text: "棒をおして1回聞く。find a supplier。find と a は切らない。3回。" },
            { t: "end", text: "くずれた英語は、カタカナ語に近づく。" }
          ]
        },
        {
          id: "g4",
          title: "10の単語が、4つの山に",
          blocks: [
            { t: "h", text: "10の単語が、4つの山に" },
            { t: "beat", en: "And yeah,", units: [ { s: "An~d~", ipa: "ən", w: 1, tie: true }, { s: "yeah", ipa: "ˈjɛə", w: 2, on: true } ] },
            { t: "beat", en: "that's one way", units: [ { s: "that's", ipa: "ðæts", w: 2, tie: true }, { s: "one", ipa: "ˈwʌn", w: 2, on: true, tie: true }, { s: "way", ipa: "weɪ", w: 2 } ] },
            { t: "beat", en: "you can find a supplier.", units: [ { s: "_you_ _can_", ipa: "jəkən", w: 2, tie: true }, { s: "find", ipa: "ˈfaɪn", w: 2, on: true, tie: true }, { s: "a", ipa: "də", w: 1 }, { s: "supplier", ipa: "səˈplaɪɚ", w: 3, on: true } ] },
            { t: "p", text: "山は四つ。yeah、one、find a、supplier。" },
            { t: "p", text: "とくに大きいのは二つ。one と supplier。" },
            { t: "p", text: "one が強いのには理由がある。「ひとつのやり方」。つまり「ほかにもある」と言っている。" },
            { t: "cross", text: "道路標識の「ワンウェイ」。オーストラリアでは way の母音が ai に寄る。日本語になっている言葉ほど、崩れると詰まりやすい。" },
            { t: "word", word: "you can", kana: "jəkən", name: "ちぢむ単語", text: "前の章そのまま。can ははっきり言わない。" },
            { t: "keep", text: "that's の「ツ」は落とさない。これが「〜である」の印だ。落とすと文がこわれる。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。" },
            { t: "end", text: "10の単語が、4つの山になった。" }
          ]
        },
        {
          id: "g5",
          title: "いちばん丁寧な音が、まっさきに捨てられる",
          blocks: [
            { t: "h", text: "いちばん丁寧な音が、先に消える" },
            { t: "p", text: "most importantly。日本人は、字のとおりに七つの音で言おうとする。" },
            { t: "p", text: "ところが、ネイティブの口から出てくるのは、これだ。" },
            { t: "beat", en: "most importantly", units: [ { s: "most", ipa: "ˈmoʊst", w: 2, on: true, tie: true }, { s: "im", ipa: "ɪm", w: 1 }, { s: "por", ipa: "ˈpɔɹ", w: 2, on: true, tie: true }, { s: "tan[t]_ly_", ipa: "nli", w: 2 } ] },
            { t: "p", text: "important のまん中の t が、どこにもない。" },
            { t: "p", text: "いちばん丁寧に言っているつもりの音が、ネイティブがまっさきに捨てる音だった。" },
            { t: "name", name: "n に飲まれる音", text: "n のとなりの t や d は、n に飲まれて消える。twenty、winter、internet、didn't。どれも t が無くなって、n だけが残る。" },
            { t: "beat", en: "twenty", units: [ { s: "twen", ipa: "ˈtwɛ", w: 2, on: true, tie: true }, { s: "~t~y", ipa: "ni", w: 1 } ] },
            { t: "cross", text: "「おなじ席の音」（and の d）の、いちばん強い形だと思えばいい。あちらは d が立たないだけ。こちらは t が丸ごと無くなって、n だけが残る。" },
            { t: "aloud", text: "まず1回聞く。twenty。t を抜いて、n から母音へ直接つなぐ。3回。" },
            { t: "end", text: "n のとなりの t は、消える。" }
          ]
        },
        {
          id: "g6",
          title: "スィーイフ",
          blocks: [
            { t: "h", text: "すきまに、小さい音が生える" },
            { t: "p", text: "see if。見てみる、という意味だ。" },
            { t: "p", text: "see と if を、そのまま二つ並べて言おうとすると、口が止まる。母音のあとに母音が来るからだ。" },
            { t: "p", text: "そこで、英語はすきまに小さい音を生やす。" },
            { t: "beat", en: "see if", units: [ { s: "see", ipa: "ˈsiː", w: 2, on: true, tie: true }, { s: "^y^if", ipa: "jɪf", w: 2 } ] },
            { t: "name", name: "つなぎのイ・ウ", text: "母音と母音のあいだに、小さい y や w の音が生える。be able、go on、do it。どれも、つなぎ目に音がひとつ増える。" },
            { t: "cross", text: "「生まれる音」（what you）とは別もの。あちらは二つがまざって別の音になる話。こちらは、何もないすきまに生える話。" },
            { t: "aloud", text: "棒をおして1回聞く。see if。つなぎ目を切らずに、3回。" },
            { t: "end", text: "すきまは、埋められる。" }
          ]
        },
        {
          id: "g7",
          title: "フィーラ・ファブリック",
          blocks: [
            { t: "h", text: "また出てきた、まねする音" },
            { t: "p", text: "feel the fabric。布をさわってみる。" },
            { t: "beat", en: "feel the fabric", units: [ { s: "fee{l the}", ipa: "ˈfiːlə", w: 3, on: true }, { s: "fabric", ipa: "ˈfæbɹɪk", w: 3, on: true } ] },
            { t: "p", text: "the が、どこにもない。「ザ」が消えている。" },
            { t: "p", text: "これは、もう知っている崩れ方だ。all the のときと、まったく同じ。" },
            { t: "cross", text: "l のあとの th は、l のまねをする。「まねする音」。in the や and they'll も同じ仲間。" },
            { t: "keep", text: "feel の l は、無くしてはいけない。無くすと fee（料金）に聞こえる。「ウ」でいいが、言うこと。" },
            { t: "aloud", text: "棒をおして1回聞く。feel the fabric。the を探さずに、3回。" },
            { t: "end", text: "同じ崩れ方が、また出てきた。" }
          ]
        },
        {
          id: "g8",
          title: "クワラリズ",
          blocks: [
            { t: "h", text: "ネイティブにも分からない" },
            { t: "p", text: "the quality is。品質が、という意味だ。" },
            { t: "beat", en: "the quality is", units: [ { s: "the", ipa: "ðə", w: 1, tie: true }, { s: "quali{t}y", ipa: "ˈkwɑləɾi", w: 3, on: true, tie: true }, { s: "is", ipa: "z", w: 1 } ] },
            { t: "p", text: "quality の t が、d のように濁っている。「d に化ける t」。water と同じだ。" },
            { t: "cross", text: "イギリスとオーストラリアは、ここで唇を丸める。cost のときと同じ事情。" },
            { t: "p", text: "もうひとつ、同じ音になるものがある。" },
            { t: "beat", en: "the qualities", units: [ { s: "the", ipa: "ðə", w: 1, tie: true }, { s: "quali{t}ies", ipa: "ˈkwɑləɾiz", w: 4, on: true } ] },
            { t: "p", text: "the quality is（品質が）と、the qualities（品質たち）。アメリカ人の口では、この二つは同じ音になる。" },
            { t: "p", text: "どちらなのかは、前後の話でしか分からない。ネイティブも、そうしている。" },
            { t: "end", text: "聞き分けられない音は、ネイティブも聞き分けていない。" }
          ]
        },
        {
          id: "g9",
          title: "あったや",
          blocks: [
            { t: "h", text: "あったや" },
            { t: "p", text: "up to your。あなたの基準に、届いている。" },
            { t: "beat", en: "up to your", units: [ { s: "u[p]", ipa: "ˈʌp", w: 2, on: true, tie: true }, { s: "_to_", ipa: "tə", w: 1 }, { s: "_your_", ipa: "jɚ", w: 1 } ] },
            { t: "soramimi", text: "「あったや」。関西弁に聞こえる。しかも、この文は「品質が基準に届いていた」という話だ。意味まで合ってしまう。" },
            { t: "p", text: "up の p は、音にしない。でも、唇はちゃんと閉じる。閉じないと別の音になる。" },
            { t: "cross", text: "音のない「っ」は、t だけではない。p や k でも起きる。口はその形を作るが、音は鳴らさない。" },
            { t: "p", text: "to と your は、どちらもちぢむ単語。どちらも一瞬で通りすぎる。" },
            { t: "aloud", text: "まず1回聞く。up to your。p は唇を閉じるだけで、音は出さない。3回。" },
            { t: "end", text: "空耳が、意味まで当たることがある。" }
          ]
        },
        {
          id: "g10",
          title: "スタンダーズ",
          blocks: [
            { t: "h", text: "standards" },
            { t: "p", text: "最後は standards。基準、という意味だ。" },
            { t: "beat", en: "standards", units: [ { s: "stan", ipa: "ˈstæn", w: 2, on: true, tie: true }, { s: "dards", ipa: "dɚdz", w: 2 } ] },
            { t: "p", text: "まん中の d は、軽く残る。" },
            { t: "p", text: "ここから先は覚えなくていい。くだけた速い場面でだけ、この d も n に飲まれて、n だけになることがある。" },
            { t: "keep", text: "おしりの「ズ」は落とさない。これが「いくつもある」という印だ。quality is の「ズ」も同じ。" },
            { t: "aloud", text: "まず1回聞く。standards。おしりの z まで言う。3回。" },
            { t: "end", text: "おしりのズは、いつも大事。" }
          ]
        },
        {
          id: "g11",
          title: "18の単語が、8つの山に",
          blocks: [
            { t: "h", text: "18の単語が、8つの山に" },
            { t: "beat", en: "And most importantly,", units: [ { s: "An~d~", ipa: "ən", w: 1, tie: true }, { s: "most", ipa: "ˈmoʊst", w: 2, on: true, tie: true }, { s: "im", ipa: "ɪm", w: 1 }, { s: "por", ipa: "ˈpɔɹ", w: 2, on: true, tie: true }, { s: "tan[t]_ly_", ipa: "nli", w: 2 } ] },
            { t: "beat", en: "you can actually feel the fabric,", units: [ { s: "_you_ _can_", ipa: "jəkən", w: 2, tie: true }, { s: "actu_a_lly", ipa: "ˈækʃəli", w: 3, on: true }, { s: "fee{l the}", ipa: "ˈfiːlə", w: 3, on: true }, { s: "fabric", ipa: "ˈfæbɹɪk", w: 3, on: true } ] },
            { t: "beat", en: "see if the quality is", units: [ { s: "see", ipa: "ˈsiː", w: 2, on: true, tie: true }, { s: "^y^if", ipa: "jɪf", w: 1 }, { s: "the", ipa: "ðə", w: 1, tie: true }, { s: "quali{t}y is", ipa: "ˈkwɑləɾiz", w: 4, on: true } ] },
            { t: "beat", en: "up to your standards.", units: [ { s: "u[p]", ipa: "ˈʌp", w: 2, on: true, tie: true }, { s: "_to_ _your_", ipa: "təjɚ", w: 2 }, { s: "stan", ipa: "ˈstæn", w: 2, on: true, tie: true }, { s: "dards", ipa: "dɚdz", w: 2 } ] },
            { t: "cross", text: "この二行は、ひと息。長いので、二つに分けて書いてある。" },
            { t: "keep", text: "かたまりの最後が、いつも大きい。importantly、fabric、standards。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。言えるところだけでいい。" },
            { t: "end", text: "18の単語が、8つの山になった。" }
          ]
        },
        {
          id: "g12",
          title: "あったやの文を、人に教える",
          blocks: [
            { t: "h", text: "あったやの文を、人に教える" },
            { t: "p", text: "この章で、人に言っていちばんおどろかれるのは、これだ。" },
            { t: "line", text: "「twenty の t は、言わない。n のとなりの t は、n に飲まれて消える。」" },
            { t: "teach",
              what: "most importantly を聞くと、important のまん中の t が、どこにもない。",
              why: "n のとなりの t は、n に飲まれて消えるから。twenty も winter も internet も、同じことが起きてる。",
              show: "twenty を字のとおりに言ってみて。そのあと、t を抜いて言ってみて。後のほうが、ネイティブの言い方。",
              wrong: "「速いから省略してる」ではない。t が n に飲まれて、n だけが残ってる。",
              keep: "that's の「ツ」と、standards の「ズ」は落とさない。" },
            { t: "p", text: "ほかにも、up to your、see if、feel the がある。聞かれたら、そのとき見ればいい。" },
            { t: "end", text: "まず twenty の t。それだけでいい。" }
          ]
        }
      ]
    },

    {
      id: "d20261206",
      date: "2026-12-06",
      title: "あららの日",
      pages: [
        {
          id: "h1",
          title: "八つのかたまり",
          blocks: [
            { t: "h", text: "知っているものしか出てこない" },
            { t: "p", text: "こんどは長い。43の単語がある。" },
            { t: "listen", en: "I've been to like licensing conventions where they're just selling licenses to different IP, and I don't know, they're always super interesting because a lot of business gets done here, and if you didn't know this existed then you would just never know.", text: "まず、聞いてみてほしい。" },
            { t: "p", text: "でも、安心していい。この章に、新しい崩れ方は出てこない。" },
            { t: "p", text: "ぜんぶ、ここまでに名前を付けたものばかりだ。つぶれた真ん中。二回言わない音。n に飲まれる音。" },
            { t: "p", text: "43の単語が、17の山になる。長い文ほど、崩れ方は同じものの繰り返しになる。" },
            { t: "end", text: "長い文は、知っているものの寄せ集め。" }
          ]
        },
        {
          id: "h2",
          title: "ビンか、ビーンか",
          blocks: [
            { t: "h", text: "been は「ビーン」ではない" },
            { t: "p", text: "出だしは I've been to。「行ったことがある」。" },
            { t: "beat", en: "I've been to", units: [ { s: "I've", ipa: "aɪv", w: 1, tie: true }, { s: "been", ipa: "bɪn", w: 1, tie: true }, { s: "to", ipa: "tə", w: 1 } ] },
            { t: "p", text: "been は、のばさない。アメリカでは短く、i の音になる。" },
            { t: "soramimi", text: "アメリカ人の been は bin（ゴミ箱）と同じ音。イギリスとオーストラリアの been は bean（豆）と同じ音。つづりはどちらも been。" },

            { t: "p", text: "to もちぢむ単語。三つで一かたまりになる。" },
            { t: "aloud", text: "棒をおして1回聞く。I've been to。三つを切らずに、3回。" },
            { t: "end", text: "been は、のばさない。" }
          ]
        },
        {
          id: "h3",
          title: "ライ・ライスンスィン・ライスンスィズ",
          blocks: [
            { t: "h", text: "早口言葉のようなところ" },
            { t: "p", text: "そのあとに、l で始まる単語が三つ続く。like、licensing、licenses。" },
            { t: "word", word: "like", kana: "laɪ(k)", name: "音のない「っ」", text: "k は鳴らない。うしろが l なので、舌を離さずにそのまま次へ行く。" },
            { t: "word", word: "licensing", kana: "ˈlaɪsnsɪŋ", name: "つぶれた真ん中", text: "三拍。日本語の「ライセンシング」は六拍ある。半分だ。" },
            { t: "word", word: "licenses", kana: "ˈlaɪsnsɪz", name: "つぶれた真ん中", text: "こちらも三拍。おしりは z。" },
            { t: "p", text: "文の中では、この三つは離れている。それでも、l の音が三回出てくる。" },
                                    { t: "keep", text: "licenses のおしりの「ズ」は落とさない。たくさん売っている、という話がここに乗っている。" },
            { t: "aloud", text: "like、licensing、licenses。l を三回。早口言葉だと思って、3回。" },
            { t: "end", text: "日本語になった英語は、たいてい倍の長さになっている。" }
          ]
        },
        {
          id: "h4",
          title: "天気を売っている店",
          blocks: [
            { t: "h", text: "where they're が、ひとかたまりに" },
            { t: "p", text: "where they're just selling licenses。" },
            { t: "beat", en: "where they're", units: [ { s: "where", ipa: "wɛɹ", w: 2, on: true, tie: true }, { s: "they're", ipa: "ðɚ", w: 1 } ] },
            { t: "cross", text: "weather（天気）と、ほとんど同じ音になる。" },
            { t: "p", text: "they're は、うしろに子音が来ると「ザ」になる。ちぢむ単語だ。" },
            { t: "word", word: "just selling", kana: "dʒəsˈsɛlɪŋ", name: "二回言わない音", text: "just の t は落ちる。そして s が二つならぶので、一回だけ、少し長く言う。" },
            { t: "aloud", text: "棒を1本ずつ押して聞く。where they're just selling。続けて3回。" },
            { t: "end", text: "切れ目は、単語の切れ目と合っていない。" }
          ]
        },
        {
          id: "h5",
          title: "ディフルナイピー",
          blocks: [
            { t: "h", text: "そんな単語は、ない" },
            { t: "p", text: "to different IP。「いろんな IP の」。" },
            { t: "beat", en: "to different IP", units: [ { s: "to", ipa: "tə", w: 1 }, { s: "diff~e~ren~t~", ipa: "ˈdɪfɹn", w: 3, on: true, tie: true }, { s: "IP", ipa: "aɪˈpi", w: 2, on: true } ] },
            { t: "p", text: "different は二拍。字のとおり三つには言わない。真ん中がつぶれる。" },
            { t: "p", text: "おしりの t は、n に飲まれて消える。そして、そのまま IP の頭にくっつく。" },
            { t: "p", text: "耳には、different と IP のあいだではなく、別のところに切れ目があるように届く。そこで知らない単語を探しにいって、止まる。" },
            { t: "cross", text: "ちなみに、この音は different type（ちがう種類）ともほとんど同じ。どちらで聞いても意味が通ってしまう。ネイティブも文脈で決めている。" },
            { t: "end", text: "聞こえた切れ目で、単語を探してはいけない。" }
          ]
        },
        {
          id: "h6",
          title: "ダノウ",
          blocks: [
            { t: "h", text: "don't know が、ひとつに" },
            { t: "p", text: "and I don't know。「なんというか」。考えながら話すときの、つなぎの言葉だ。" },
            { t: "beat", en: "and I don't know", units: [ { s: "an~d~ I", ipa: "ənaɪ", w: 2 }, { s: "do~n't~ know", ipa: "dəˈnoʊ", w: 3, on: true } ] },
            { t: "p", text: "don't know の t は無くなる。n も一つにまとまる。残るのは、短い二拍だけだ。" },
            { t: "p", text: "アメリカ人は、これを dunno と書くことがある。書き言葉になってしまうくらい、崩れた形が定着している。" },
            { t: "word", word: "and I", kana: "ənaɪ", name: "くっつく音", text: "and の d は落ち（おなじ席の音）、残った n が I とつながる。" },
            { t: "aloud", text: "棒を1本ずつ押して聞く。and I don't know。続けて3回。" },
            { t: "end", text: "崩れた形が、書き言葉になることもある。" }
          ]
        },
        {
          id: "h7",
          title: "r は、母音の前で起き上がる",
          blocks: [
            { t: "h", text: "消えた r が、起き上がる" },
            { t: "p", text: "さっき they're は「ザ」だった。ところが、ここでは形が変わる。" },
            { t: "beat", en: "they're always", units: [ { s: "they're", ipa: "ðɚɹ", w: 1, tie: true }, { s: "always", ipa: "ˈɔːlweɪz", w: 3, on: true } ] },
            { t: "p", text: "うしろに always の「オー」が来た。母音だ。すると、眠っていた r が起き上がって、次の頭にくっつく。" },
            { t: "cross", text: "オーストラリアでは always の l がとけて、まん中の母音も ai に寄る。おまけの章にその話がある。" },
            { t: "p", text: "同じことが、すぐ先でも起きる。" },
            { t: "word", word: "super（単体）", kana: "スーパ", name: "", text: "うしろが子音なら、r は出てこない。" },
            { t: "word", word: "super interesting", kana: "ˈsupɚɹˈɪntɹəstɪŋ", name: "くっつく音", text: "うしろが母音なら、r が起き上がってつながる。" },
            { t: "p", text: "この一続きに出てくる r は、ほかも全部、この規則で決まっている。" },
            { t: "aloud", text: "棒を1本ずつ押して聞く。they're always と super interesting。3回ずつ。" },
            { t: "end", text: "r は死んでいない。母音の前でだけ起きる。" }
          ]
        },
        {
          id: "h8",
          title: "あらら",
          blocks: [
            { t: "h", text: "あらら" },
            { t: "p", text: "because a lot of。「たくさんの〜だから」。" },
            { t: "p", text: "まず because。つづりは七文字ある。口から出るのは、二つの音だけだ。" },
            { t: "beat", en: "because", units: [ { s: "~be~cause", ipa: "kəz", w: 2 } ] },
            { t: "p", text: "字のとおり three 音で言うのは、強調しているときだけ。" },
            { t: "p", text: "つぎに a lot of。t はラ行に化け、of は v まで無くなって「ラ」だけになる。" },
            { t: "beat", en: "a lot of", units: [ { s: "a", ipa: "ə", w: 1, tie: true }, { s: "lo{t}", ipa: "ˈlɑɾ", w: 2, on: true, tie: true }, { s: "o~f~", ipa: "ə", w: 1 } ] },
            { t: "soramimi", text: "「あらら」。この文は、ここでどれだけ商売が動いているかに驚いている場面だ。" },
            { t: "cross", text: "イギリスとオーストラリアは、ここで唇を丸める。cost のときと同じ事情。" },
            { t: "cross", text: "どちらも「ちぢむ単語」。前の章の for や can と同じ仲間で、ここまで縮んだものが、この二つ。" },
            { t: "beat", en: "because a lot of", units: [ { s: "~be~cause", ipa: "kəz", w: 2, tie: true }, { s: "a", ipa: "ə", w: 1, tie: true }, { s: "lo{t}", ipa: "ˈlɑɾ", w: 2, on: true, tie: true }, { s: "o~f~", ipa: "ə", w: 1 } ] },
            { t: "aloud", text: "棒をおして1回聞く。because a lot of。切らずに、3回。" },
            { t: "end", text: "七文字が、二つの音になる。" }
          ]
        },
        {
          id: "h9",
          title: "ゲッツ・ダン・ヒア",
          blocks: [
            { t: "h", text: "gets は、あの音" },
            { t: "p", text: "business gets done here。「ここで商談が成立する」。" },
            { t: "beat", en: "business gets done here", units: [ { s: "busi~ne~ss", ipa: "ˈbɪznəs", w: 3, on: true }, { s: "gets", ipa: "ɡɛts", w: 2 }, { s: "done", ipa: "ˈdʌn", w: 2, on: true }, { s: "here", ipa: "hɪɹ", w: 2 } ] },
            { t: "p", text: "business は二拍。日本語の「ビジネス」より短い。ここも真ん中がつぶれている。" },
            { t: "p", text: "gets は、日本語で聞き慣れた、あの「ゲッツ」とまったく同じ音になる。" },
            { t: "keep", text: "いちばん強いのは done。get done で「成立する」という意味の芯が、ここに乗っている。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。" },
            { t: "end", text: "強いところに、意味の芯がある。" }
          ]
        },
        {
          id: "h10",
          title: "ディンノウ",
          blocks: [
            { t: "h", text: "「ない」は、どこにあるか" },
            { t: "p", text: "and if you didn't know this existed。「これがあると知らなかったら」。" },
            { t: "beat", en: "and if you didn't know", units: [ { s: "an~d~ if you", ipa: "ənɪfjə", w: 3 }, { s: "did~n't~ know", ipa: "ˈdɪnnoʊ", w: 3, on: true } ] },
            { t: "p", text: "didn't know。d は n に飲まれ、残った n と know の n が、ひとつの長い n になる。" },
            { t: "p", text: "ここが、この一続きでいちばん危ないところだ。" },
            { t: "wrong", bad: "n を短く、一回だけ鳴らす", good: "それは did know（知っていた）。意味が逆になる。n を一拍ぶん、長く持つ。" },
            { t: "p", text: "英語は、「ない」という大事な意味を、n が長いか短いか、それだけに乗せている。" },
            { t: "aloud", text: "棒をおして1回聞く。didn't know。n を長く持って、3回。" },
            { t: "end", text: "「ない」は、n の長さに乗っている。" }
          ]
        },
        {
          id: "h11",
          title: "イグズィステッド",
          blocks: [
            { t: "h", text: "x は、濁る" },
            { t: "p", text: "this existed。「これがあった」。" },
            { t: "beat", en: "this existed", units: [ { s: "this", ipa: "ðɪs", w: 1, tie: true }, { s: "exis", ipa: "ɪɡˈzɪs", w: 3, on: true, tie: true }, { s: "ted", ipa: "təd", w: 1 } ] },
            { t: "p", text: "this の s が、existed の頭にくっついて、ひとかたまりになる。" },
            { t: "p", text: "そして x。濁らせずに読むと、通じない。gz の音になる。" },
            { t: "cross", text: "exist、exam、example、exact。どれも x は gz と濁る。" },
            { t: "keep", text: "おしりの ed は落とさない。過去形がここに乗っている。落とすと「今ある」話になる。" },
            { t: "aloud", text: "棒をおして1回聞く。this existed。おしりの ed まで、3回。" },
            { t: "end", text: "x は、濁る。" }
          ]
        },
        {
          id: "h11b",
          title: "ワジャス・ネヴァ・ノウ",
          blocks: [
            { t: "h", text: "最後のかたまり" },
            { t: "p", text: "then you would just never know。「ずっと知らないままだろう」。" },
            { t: "word", word: "then you", kana: "ðɛnjə", name: "くっつく音", text: "then のおしりの n に、you がつながる。" },
            { t: "word", word: "would just", kana: "wəˈdʒʌs", name: "生まれる音", text: "d と j がまざって、別の音になる。just の t は落ちる。" },
            { t: "cross", text: "前の章の could just と、まったく同じ形。また出てきた。" },
            { t: "word", word: "never know", kana: "ˈnɛvɚ ˈnoʊ", name: "", text: "うしろが子音なので、never の r は起き上がらない。" },
            { t: "keep", text: "いちばん強いのは、最後の know。知らないまま、という話の芯がここにある。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。" },
            { t: "end", text: "最後の山は、いちばん大きい。" }
          ]
        },
        {
          id: "h12",
          title: "つなげてみる（前半）",
          blocks: [
            { t: "h", text: "つなげてみる（前半）" },
            { t: "beat", en: "I've been to like licensing conventions", units: [ { s: "I've", ipa: "aɪv", w: 1, tie: true }, { s: "been", ipa: "bɪn", w: 1, tie: true }, { s: "to", ipa: "tə", w: 1 }, { s: "li[k]e", ipa: "laɪ", w: 1, tie: true }, { s: "licensing", ipa: "ˈlaɪsnsɪŋ", w: 3, on: true }, { s: "conventions", ipa: "kənˈvɛnʃnz", w: 3, on: true } ] },
            { t: "beat", en: "where they're just selling licenses to different IP,", units: [ { s: "where", ipa: "wɛɹ", w: 2, on: true, tie: true }, { s: "they're", ipa: "ðɚ", w: 1 }, { s: "jus~t~ selling", ipa: "dʒəsˈsɛlɪŋ", w: 3, on: true }, { s: "licenses", ipa: "ˈlaɪsnsɪz", w: 3, on: true }, { s: "to", ipa: "tə", w: 1 }, { s: "diff~e~ren~t~", ipa: "ˈdɪfɹn", w: 3, on: true, tie: true }, { s: "IP", ipa: "aɪˈpi", w: 2, on: true } ] },
            { t: "beat", en: "and I don't know, they're always super interesting", units: [ { s: "an~d~ I", ipa: "ənaɪ", w: 2 }, { s: "do~n't~ know", ipa: "dəˈnoʊ", w: 3, on: true }, { s: "they're", ipa: "ðɚɹ", w: 1, tie: true }, { s: "always", ipa: "ˈɔːlweɪz", w: 3, on: true }, { s: "super", ipa: "ˈsupɚɹ", w: 2, on: true, tie: true }, { s: "int~e~resting", ipa: "ˈɪntɹəstɪŋ", w: 3, on: true } ] },
            { t: "aloud", text: "ここまでを、一つずつ3回。言えるところだけでいい。" },
            { t: "end", text: "ここまでが前半。" }
          ]
        },
        {
          id: "h12b",
          title: "43の単語が、17の山に",
          blocks: [
            { t: "h", text: "43の単語が、17の山に" },
            { t: "beat", en: "because a lot of business gets done here,", units: [ { s: "~be~cause", ipa: "kəz", w: 2, tie: true }, { s: "a", ipa: "ə", w: 1, tie: true }, { s: "lo{t}", ipa: "ˈlɑɾ", w: 2, on: true, tie: true }, { s: "o~f~", ipa: "ə", w: 1 }, { s: "busi~ne~ss", ipa: "ˈbɪznəs", w: 3, on: true }, { s: "gets", ipa: "ɡɛts", w: 2 }, { s: "done", ipa: "ˈdʌn", w: 2, on: true }, { s: "here", ipa: "hɪɹ", w: 2 } ] },
            { t: "beat", en: "and if you didn't know this existed", units: [ { s: "an~d~ if you", ipa: "ənɪfjə", w: 3 }, { s: "did~n't~ know", ipa: "ˈdɪnnoʊ", w: 3, on: true }, { s: "this", ipa: "ðɪs", w: 1, tie: true }, { s: "exis", ipa: "ɪɡˈzɪs", w: 3, on: true, tie: true }, { s: "ted", ipa: "təd", w: 1 } ] },
            { t: "beat", en: "then you would just never know.", units: [ { s: "then you", ipa: "ðɛnjə", w: 2 }, { s: "woul{d j}us~t~", ipa: "wəˈdʒʌs", w: 2 }, { s: "never", ipa: "ˈnɛvɚ", w: 2, on: true }, { s: "know", ipa: "ˈnoʊ", w: 2, on: true } ] },
            { t: "keep", text: "とくに大きいのは三つ。interesting、done、know。面白い／成立する／知らないまま。話の芯が、ちょうどこの三つに乗っている。" },
            { t: "aloud", text: "棒をひとつずつ押して、聞いて、3回。最後に、ぜんぶつなげて1回。言えるところだけでいい。" },
            { t: "end", text: "43の単語が、17の山になった。" }
          ]
        },
        {
          id: "h13",
          title: "あららの文を、人に教える",
          blocks: [
            { t: "h", text: "あららの文を、人に教える" },
            { t: "p", text: "この一続きで、人に言っていちばん役に立つのは、これだ。" },
            { t: "line", text: "「didn't know は、n ひとつを長く鳴らすだけ。短く言うと did know（知っていた）になって、意味が逆になる。」" },
            { t: "teach",
              what: "didn't know は、t が消えて、n がひとつ、長く鳴るだけ。",
              why: "d が n に飲まれて、残った n と know の n がひとつにまとまるから。",
              show: "n を短く言ってから、長く言ってみて。前が「知ってた」、後が「知らなかった」。",
              wrong: "「t が聞こえないから分からない」ではない。t はもともと鳴らない。長さだけが手がかり。",
              keep: "n を一拍ぶん持つ。existed のおしりの ed も落とさない。" },
            { t: "p", text: "ほかにも、a lot of、because、where they're がある。聞かれたら、そのとき見ればいい。" },
            { t: "end", text: "まず didn't know。それだけでいい。" }
          ]
        }
      ]
    },

    {
      id: "world",
      date: "",
      title: "国がちがうと、音もちがう",
      pages: [
        {
          id: "w-1",
          title: "国がちがうと、音もちがう",
          blocks: [
            { t: "h", text: "習ったのと、ちがう音が聞こえたら" },
            { t: "p", text: "この本の音は、アメリカの話し方で書いてある。" },
            { t: "p", text: "でも、あなたが聞く英語は、アメリカだけではない。イギリスも、オーストラリアも、カナダもある。" },
            { t: "p", text: "心配しなくていい。弱い単語が小さくなること、単語どうしがくっつくこと。この大きな仕組みは、どこでも同じだ。" },
            { t: "p", text: "ちがうのは、どの音をどう崩すか。そこだけ、少しずつちがう。" },
            { t: "p", text: "それに、あまり崩さずに話す人もいる。音を一つずつならべて話す人だ。国というより、人によってちがう。" },
            { t: "p", text: "そういう英語に当たったら、あなたには聞きやすいはずだ。得をしたと思っていい。" },
            { t: "p", text: "手書きの字を思い出してほしい。同じ「あ」でも、人によって形がちがう。丸い「あ」も、とがった「あ」もある。" },
            { t: "p", text: "でも、どれも「あ」と読める。書き方がちがうだけで、字そのものは同じだからだ。" },
            { t: "end", text: "英語も、これと同じ。" }
          ]
        },
        {
          id: "w-2",
          title: "同じもの、ちがうもの",
          blocks: [
            { t: "h", text: "同じもの、ちがうもの" },
            { t: "name", name: "崩す英語なら、どこでも同じ", text: "弱い単語が小さくなる。単語のおしりと次の頭がくっつく。and の d は落ち、them は 'em になる。" },
            { t: "name", name: "国によってちがう", text: "ask の母音は、アメリカでは短く、イギリスとオーストラリアではのびる。cost の母音は、丸める国と丸めない国がある。のばすか、唇を丸めるか、それだけのちがい。" },
            { t: "cross", text: "のびた ask の母音に、r の音は入らない。のばしているだけ。" },
            { t: "name", name: "can は国で形がちがう", text: "弱い can の母音は、アメリカでは i に近く、イギリスとオーストラリアでは a に近い。どちらも正しい。can't は、アメリカでは can とそっくり。イギリスとオーストラリアでは母音が長いので、むしろ聞き分けやすい。" },
            { t: "name", name: "強く言う場所が動く語", text: "details は、アメリカでもイギリスでもオーストラリアでも前が強い。ちがうのは母音のほうで、国によって動く。日本の辞書は、後ろを強く教えることが多い。" },
            { t: "p", text: "ちがう音が聞こえたときは、自分にこう言えばいい。" },
            { t: "line", text: "「ルールは合っている。この人のしゃべりかたのくせが、ちがうだけ。」" },
            { t: "end", text: "だから、こわがらなくていい。" }
          ]
        },
      ]
    },

    {
      id: "extra",
      date: "",
      title: "おまけ（読まなくてもいい）",
      pages: [
        {
          id: "w-3",
          title: "タイクと、トゥダイ",
          blocks: [
            { t: "h", text: "take が、別の単語に聞こえる" },
            { t: "p", text: "オーストラリアとニュージーランドでは、ei の母音が ai に近くなる。" },
            { t: "p", text: "take、today、name。どれも、まん中の母音がずれて聞こえる。" },
            { t: "p", text: "だから、空港で Have a good day と言われると、day が die という単語に聞こえて、ぎょっとすることがある。" },
            { t: "p", text: "でも、言っているのは「よい一日を」だ。安心していい。" },
            { t: "end", text: "die と聞こえても、たいてい day。" }
          ]
        },
        {
          id: "w-5",
          title: "ヤー、ナー",
          blocks: [
            { t: "h", text: "あとに来たほうが、本当の答え" },
            { t: "p", text: "オーストラリアには、こういう返事がある。" },
            { t: "beat", en: "Yeah, nah", units: [ { s: "Yeah", ipa: "jæː", w: 2, on: true }, { s: "nah", ipa: "naː", w: 2, on: true } ] },
            { t: "p", text: "これは「いや、ちがう」。断っている。" },
            { t: "beat", en: "Nah, yeah", units: [ { s: "Nah", ipa: "naː", w: 2, on: true }, { s: "yeah", ipa: "jæː", w: 2, on: true } ] },
            { t: "p", text: "こちらは「うん、そう」。同意している。" },
            { t: "p", text: "あとに来たほうが、本当の答えだ。前に置いたほうは、相手の話を受け止めた音でしかない。" },
            { t: "p", text: "冗談ではなく、毎日ふつうに使われている。" },
            { t: "end", text: "最後まで聞かないと、逆になる。" }
          ]
        },
        {
          id: "w-4",
          title: "r と t も、国でちがう",
          blocks: [
            { t: "h", text: "r と t も、国でちがう" },
            { t: "name", name: "語末の r", text: "アメリカは言う。イギリスとオーストラリアは言わない。car は「カー」、more は「モー」。" },
            { t: "p", text: "ただし、つなぐ r が出るのは、次が母音のときだけ。子音の前では出ない。over WhatsApp では出てこない。" },
            { t: "p", text: "ここから先だ。r を言わない国の人は、r が無い単語なのに、r の音でつなぐことがある。" },
            { t: "p", text: "law and order や idea of では、つづりに無い r が顔を出してつなぐ。くっつく音の、その国なりのやり方だ。" },
            { t: "name", name: "とける l、消える l", text: "単語のおしりの l は、アメリカでは母音のような音になる（real）。イギリスとオーストラリアでは、さらに消えることがある（all the、real）。" },
            { t: "name", name: "d に化ける t", text: "母音にはさまれた t は、アメリカとオーストラリアでは d のように濁る。water、get it。イギリスは濁らせず、のどで止めることが多い。" },
            { t: "p", text: "大事なのは、これが「母音にはさまれたとき」だけの話だということ。" },
            { t: "p", text: "うしろに子音が来るときと、文のおわりは、どの国でも止める。だから cost の t は、どの国でも鳴らない。" },
            { t: "end", text: "どちらも、音を楽にするための工夫。" }
          ]
        }
      ]
    },

    {
      id: "scripts",
      date: "",
      title: "教える台本いちらん",
      pages: [
        {
          id: "s-1",
          title: "教える台本いちらん",
          blocks: [
            { t: "h", text: "これだけ言えれば、大丈夫" },
            { t: "p", text: "だれかに話すときは、このページを開いて、そのまま読めばいい。" },
            { t: "script", title: "and you ask them like", lines: [
              "and you ask them like は、三つのかたまりにしか聞こえない。",
              "d が消えたんじゃなくて、n と d が舌の同じ場所だから、動かないだけ。",
              "them は 'em っていう短い形になる。",
              "ほら、n って言ったまま舌を離さないで次を言ってみて。それが and。" ] },
            { t: "script", title: "How much does this cost?", lines: [
              "How much does this cost? は、三つのかたまりにしか聞こえない。",
              "does が「ズ」だけになって much にくっつく。",
              "そのあとの th は「ズ」に飲みこまれる。",
              "much のおしりに z を貼りつけて、そのまま this へ。それでもう通じる。" ] },
            { t: "script", title: "How long does it take me?", lines: [
              "How long does it take me? の does は、z ひとつになって long にくっついてる。",
              "does が「ズ」だけになって long にくっつく。",
              "it の t は、のどで止めるだけ。音は鳴らないけど、長さは残る。",
              "long のおしりに z を貼りつけて、そのまま it へ。最後で一回止めるのがコツ。" ] },
            { t: "script", title: "And they'll give you all the details...", lines: [
              "And they'll give you all the details は、三つのかたまりにしか聞こえない。",
              "n や l のあとの th は、前の音のまねをして消える。in the も同じ。",
              "what you は、t と you がまざって、別の音が生まれてる。",
              "in the を、th を言わずに n だけで言ってみて。それと同じことが起きてる。" ] },
            { t: "script", title: "can と can't", lines: [
              "I can go の can は、つぶれて、ほとんど聞こえない。",
              "強く読まない単語は、文の中でちぢむから。can't は自分の拍を持っていて、大きくて長い。",
              "t を探しちゃだめ。can't の t は、うしろに子音が来ると鳴らない。",
              "can をはっきり大きく言ってみて。ネイティブには can't に聞こえるから。",
              "どの国でも効く手がかりはこれ。はっきり強く聞こえたら「できない」。つぶれていたら「できる」。" ] },
            { t: "script", title: "n のとなりの t", lines: [
              "twenty の t は言わない。winter も同じ。",
              "n のとなりの t は、n に飲まれて消える。舌が同じ場所にいるから、動かないだけ。",
              "most importantly も、important のまん中の t が無い。",
              "twenty を字のとおりに言ってから、t を抜いて言ってみて。後のほうがネイティブ。" ] },
            { t: "script", title: "didn't know と did know", lines: [
              "didn't know は、t が消えて、n を長く一回だけ鳴らす。",
              "n を短く言うと did know（知っていた）になって、意味が逆になる。",
              "t はもともと鳴らない。だから長さだけが手がかり。",
              "n を短く言ってから、長く言ってみて。前が知ってた、後が知らなかった。" ] },
            { t: "script", title: "崩れ方の名前", lines: [
              "おなじ席の音。みじかい弟。音のない「っ」。くっつく音。この四つが土台。",
              "まねする音（in the）。生まれる音（what you）。とける音（real）。",
              "つぶれた真ん中（normally）。二回言わない音（would do）。d に化ける t（water）。",
              "ちぢむ単語（for、can）。小さい単語は、文の中で小さくなる。",
              "つなぎのイ・ウ（see if）。n に飲まれる音（twenty）。",
              "ぜんぶで十三。でも、はじめの四つだけで半分は読める。" ] },
            { t: "script", title: "国がちがうとき", lines: [
              "弱い単語が小さくなる、単語どうしがくっつく。この仕組みはどの国でも同じ。",
              "ちがうのは、のばすか短いか、唇を丸めるかどうか。",
              "ルールは合っている。しゃべりかたのくせがちがうだけ。" ] },
            { t: "end", text: "読めれば、説明できている。" }
          ]
        }
      ]
    }
  ]
};
