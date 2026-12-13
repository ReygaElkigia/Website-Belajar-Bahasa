import type { PracticePart, Question } from "./types";
import { mc } from "./build";

/**
 * Latihan lanjutan untuk level tertinggi tiap ujian, supaya jumlah soalnya lebih
 * dekat ke ujian asli. Dua bagian per ujian: kosakata, tata bahasa, dan membaca;
 * lalu menyimak, menulis, dan berbicara.
 */

const part = (id: string, section: string, title: string, minutes: number, instructions: string, questions: Question[]): PracticePart => ({
  id,
  section,
  title,
  instructions,
  minutes,
  questions,
});

export const EXTRA_5: Record<string, PracticePart[]> = {
  "jlpt-n1": [
    part("lanjut-a", "言語知識・読解", "Latihan lanjutan: kosakata, tata bahasa, membaca", 25, "Pilih jawaban yang paling tepat.", [
      mc({ task: "漢字読み", prompt: "彼の⟨潔い⟩態度に、皆が感心した。", opts: ["いさぎよい", "きよい", "いさましい", "こころよい"] }),
      mc({ task: "漢字読み", prompt: "事件の⟨発端⟩を詳しく調べる。", opts: ["ほったん", "はつたん", "はったん", "ほつたん"] }),
      mc({ task: "文脈規定", prompt: "新製品の発売を（　）、各社が宣伝に力を入れている。", opts: ["控え", "備え", "構え", "抑え"], explain: "〜を控え: menjelang sesuatu yang sudah dekat." }),
      mc({ task: "言い換え類義", prompt: "彼の説明は⟨あやふやだった⟩。", opts: ["はっきりしなかった", "長すぎた", "間違っていた", "面白かった"] }),
      mc({
        task: "用法",
        prompt: "「おろそか」の使い方として最もよいものはどれか。",
        opts: ["忙しくても、基本の練習をおろそかにしてはいけない。", "彼はおろそかな性格で、友達が多い。", "この部屋はおろそかで、とても広い。", "朝から雨がおろそかに降っている。"],
      }),
      mc({ task: "文法形式", prompt: "彼の努力（　）、このプロジェクトは成功しなかっただろう。", opts: ["なくしては", "をもって", "にひきかえ", "ともなると"], explain: "〜なくしては…ない: tanpa X, Y tidak akan terjadi." }),
      mc({ task: "文法形式", prompt: "子供の頃に見た景色は、今思い出しても懐かしい（　）。", opts: ["限りだ", "次第だ", "始末だ", "所存だ"], explain: "〜限りだ menekankan perasaan: sungguh sangat …" }),
      mc({ task: "文法形式", prompt: "一度引き受けた（　）、最後までやり遂げるべきだ。", opts: ["以上", "ものの", "ところで", "かたわら"], explain: "〜以上: karena sudah …, maka seharusnya …" }),
      mc({ task: "文法形式", prompt: "雨が降ろう（　）、試合は予定どおり行われる。", opts: ["が降るまいが", "と降らないと", "か降らないか", "のに降らないのに"], explain: "〜ようが〜まいが: entah … atau tidak." }),
      mc({
        task: "内容理解（短文）",
        passage:
          "便利さは、しばしば考える機会を奪う。地図アプリに頼れば道に迷うことはないが、街の構造を自分の頭で理解することもなくなる。もちろん、技術を拒む必要はない。問題は、何を機械に任せ、何を自分に残すかを意識的に選んでいるかどうかである。",
        prompt: "筆者の考えに最も近いものはどれか。",
        opts: ["何を技術に任せるかを意識して選ぶべきだ。", "地図アプリは使うべきではない。", "便利な技術は考える力を育てる。", "道に迷うことは何としても避けるべきだ。"],
      }),
    ]),
    part("lanjut-b", "読解・聴解", "Latihan lanjutan: informasi, menyimak, menjawab", 15, "Baca atau dengarkan, lalu jawab.", [
      mc({
        task: "内容理解（短文）",
        passage:
          "便利さは、しばしば考える機会を奪う。地図アプリに頼れば道に迷うことはないが、街の構造を自分の頭で理解することもなくなる。",
        prompt: "「考える機会を奪う」の例として挙げられているのは何か。",
        opts: ["街の構造を自分で理解しなくなること", "地図アプリが道を間違えること", "技術を拒むこと", "道に迷うこと"],
      }),
      mc({
        task: "情報検索",
        passage: "〈市民講座のご案内〉\n対象：市内在住・在勤の方\n受講料：無料（教材費1,000円は各自負担）\n申込：5月10日（必着）までに往復はがきで。応募多数の場合は抽選。",
        prompt: "内容と合っているものはどれか。",
        opts: ["申込者が多い場合は抽選になる。", "教材費も無料である。", "市外に住んでいる人は誰でも受講できる。", "5月10日に投函すれば間に合う。"],
        explain: "必着 berarti harus sudah tiba paling lambat tanggal itu, bukan dikirim pada tanggal itu.",
      }),
      mc({
        task: "課題理解",
        audio: "男：来週のセミナー、会場は本館の三階でしたよね。女：それが、参加者が増えたので、新館の大ホールに変わったんです。資料も追加で五十部印刷しておいてもらえますか。男：わかりました。すぐやります。",
        prompt: "男の人はこのあとまず何をしますか。",
        opts: ["資料を追加で印刷する", "会場を予約する", "参加者に連絡する", "本館の三階へ行く"],
      }),
      mc({
        task: "即時応答",
        audio: "この件、課長に一言断っておいたほうがいいんじゃない？",
        prompt: "Pilih tanggapan yang paling tepat.",
        opts: ["そうだね、あとで伝えておくよ。", "うん、断られちゃったんだ。", "課長は一言も話さなかったよ。", "じゃあ、その件は断ろうか。"],
        explain: "断っておく di sini berarti memberi tahu atau meminta izin lebih dulu, bukan menolak.",
      }),
      mc({
        task: "概要理解",
        audio: "最近、週休三日制を導入する企業が増えています。ただ、休みが増えても一日の労働時間が長くなれば、かえって疲れがたまるという声もあります。制度の名前より、実際の働き方を見直すことが大切だと言えるでしょう。",
        prompt: "話の内容として最も適当なものはどれか。",
        opts: ["制度より実際の働き方の見直しが大切だ。", "週休三日制はすぐに廃止すべきだ。", "労働時間は長いほうがいい。", "週休三日制を導入する企業は減っている。"],
      }),
    ]),
  ],

  "hsk-7-9": [
    part("lanjut-a", "阅读 · 词汇语法", "Latihan lanjutan: kosakata, tata bahasa, membaca", 25, "Pilih jawaban yang paling tepat.", [
      mc({ task: "成语", prompt: "“他对工作总是精益求精。”中“精益求精”的意思是：", opts: ["已经很好了还要求更好", "只追求速度", "总是要求别人做好", "工作非常轻松"] }),
      mc({ task: "词语辨析", prompt: "这项研究为解决城市交通问题（　）了新的思路。", opts: ["提供", "提倡", "提拔", "提醒"] }),
      mc({ task: "词语辨析", prompt: "面对质疑，他并没有（　），而是拿出了充分的证据。", opts: ["回避", "回顾", "回报", "回收"] }),
      mc({
        task: "病句",
        prompt: "选出没有语病的一句：",
        opts: ["通过这次活动，同学们的环保意识明显增强了。", "通过这次活动，使同学们的环保意识明显增强了。", "他的写作水平有了很大的提高和进步程度。", "我们必须认真克服并发现工作中的问题。"],
        explain: "“通过……使……” tanpa subjek dan urutan “克服并发现” yang terbalik adalah kesalahan klasik.",
      }),
      mc({ task: "关联词", prompt: "（　）条件多么艰苦，他们（　）坚持完成了任务。", opts: ["无论……都", "虽然……都", "只要……就", "因为……所以"] }),
      mc({ task: "选词填空", prompt: "他学识渊博，（　）为人谦和，深受学生敬重。", opts: ["而且", "但是", "所以", "否则"] }),
      mc({
        task: "阅读理解",
        passage: "近年来，“慢生活”逐渐成为都市人的追求。然而，所谓“慢”并不是消极懈怠，而是在快节奏中有意识地为自己留出思考与感受的空间。真正的“慢生活”，关键不在于做事的速度，而在于对生活的主动选择。",
        prompt: "作者认为“慢生活”的关键是什么？",
        opts: ["对生活的主动选择", "放慢做事的速度", "离开城市生活", "减少工作时间"],
      }),
      mc({
        task: "阅读理解",
        passage: "近年来，“慢生活”逐渐成为都市人的追求。然而，所谓“慢”并不是消极懈怠，而是在快节奏中有意识地为自己留出思考与感受的空间。",
        prompt: "根据上文，“慢生活”不是：",
        opts: ["消极懈怠", "有意识地留出空间", "在快节奏中思考", "一种生活追求"],
      }),
      mc({
        task: "阅读理解",
        passage: "某博物馆推出“夜间开放”服务，每周五、六开放至晚上九点。数据显示，夜间参观者中七成为二十至三十五岁的上班族。馆方表示，此举旨在让更多无法在工作日白天参观的人走进博物馆。",
        prompt: "博物馆推出夜间开放的目的是什么？",
        opts: ["方便工作日白天没空的人参观", "增加门票收入", "吸引外国游客", "举办夜间演出"],
      }),
      mc({
        task: "阅读理解",
        passage: "某博物馆推出“夜间开放”服务，每周五、六开放至晚上九点。数据显示，夜间参观者中七成为二十至三十五岁的上班族。",
        prompt: "夜间参观者中占比最大的是：",
        opts: ["二十至三十五岁的上班族", "大学生", "退休老人", "外国游客"],
      }),
    ]),
    part("lanjut-b", "听力 · 翻译", "Latihan lanjutan: menyimak dan menerjemahkan", 15, "Dengarkan atau kerjakan tugas terjemahan.", [
      mc({ task: "听力", audio: "女：听说你们公司要搬到郊区了？男：是啊，虽然房租便宜了不少，但很多员工担心通勤时间太长。公司正在考虑提供班车。", prompt: "员工担心什么？", opts: ["通勤时间太长", "房租上涨", "工资减少", "工作太多"] }),
      mc({ task: "听力", audio: "很多人以为多喝水总是好的，其实过量饮水也会给肾脏带来负担。关键是根据身体的需要适量饮水。", prompt: "说话人的观点是什么？", opts: ["应该根据需要适量饮水", "喝水越多越好", "应该尽量少喝水", "肾脏不需要水"] }),
      mc({ task: "听力", audio: "男：这份报告下周一能交吗？女：数据还在核对，恐怕要到周三了。男：那最晚周三上午吧，客户周三下午就要。", prompt: "报告最晚什么时候交？", opts: ["周三上午", "下周一", "周三下午", "下周五"] }),
      {
        type: "write",
        task: "翻译（笔译）",
        prompt: "Terjemahkan ke dalam bahasa Mandarin: \"Kemajuan teknologi seharusnya membuat hidup lebih mudah, bukan membuat orang semakin terasing satu sama lain.\"",
        unit: "karakter",
        minWords: 20,
        minutes: 5,
        checklist: ["本应 / 应该 untuk 'seharusnya'", "而不是 untuk 'bukan'", "疏远 atau 隔阂 untuk 'terasing'"],
        model: "科技进步本应让生活更加便利，而不是让人与人之间越来越疏远。",
      },
      {
        type: "speak",
        task: "口译",
        prompt: "Terjemahkan secara lisan ke bahasa Mandarin: \"Kami akan terus meningkatkan kualitas layanan untuk memenuhi kebutuhan pelanggan.\"",
        prepSeconds: 15,
        speakSeconds: 30,
        checklist: ["不断 untuk 'terus'", "提高服务质量", "以满足客户的需求"],
        model: "我们将不断提高服务质量，以满足客户的需求。",
      },
    ]),
  ],

  "topik-2": [
    part("lanjut-a", "읽기", "Latihan lanjutan: tata bahasa, ungkapan, membaca", 20, "Pilih jawaban yang paling tepat.", [
      mc({ task: "빈칸 채우기", prompt: "비가 많이 (　) 경기가 취소되었다.", opts: ["오는 바람에", "오도록", "오더라도", "오려고"], explain: "-는 바람에: sebab yang tak terduga dengan akibat negatif." }),
      mc({ task: "빈칸 채우기", prompt: "회의에 늦지 (　) 일찍 출발했다.", opts: ["않도록", "않아서", "않으면", "않거나"] }),
      mc({ task: "의미가 비슷한 것", prompt: "열심히 준비한 ⟨덕분에⟩ 발표를 잘 마쳤다.", opts: ["준비해서", "준비했지만", "준비하더라도", "준비하려고"] }),
      mc({ task: "관용 표현", prompt: "'발이 넓다'의 뜻으로 알맞은 것은?", opts: ["아는 사람이 많다", "발이 크다", "걸음이 빠르다", "여행을 자주 간다"] }),
      mc({ task: "관용 표현", prompt: "'귀가 얇다'의 뜻으로 알맞은 것은?", opts: ["남의 말을 쉽게 믿는다", "소리를 잘 못 듣는다", "귀가 작다", "음악을 좋아한다"] }),
      mc({ task: "격식", prompt: "상사에게 보내는 이메일에 가장 알맞은 표현은?", opts: ["검토해 주시면 감사하겠습니다.", "검토해 줘.", "이거 좀 봐 줄래?", "빨리 확인해."] }),
      mc({ task: "어휘", prompt: "정부는 일자리를 늘리기 위한 대책을 (　).", opts: ["마련했다", "마주쳤다", "맞이했다", "마셨다"] }),
      mc({
        task: "내용 일치",
        passage: "최근 1인 가구가 빠르게 늘면서 소포장 식품과 소형 가전의 판매가 증가하고 있다. 기업들은 혼자 사는 소비자의 생활 방식에 맞춘 상품을 잇따라 내놓고 있다. 전문가들은 이러한 변화가 앞으로 주거와 금융 분야로도 확대될 것으로 보고 있다.",
        prompt: "이 글의 내용과 같은 것은?",
        opts: ["1인 가구가 늘면서 소포장 식품 판매가 증가하고 있다.", "1인 가구가 줄어들고 있다.", "기업들은 대가족을 위한 상품을 내놓고 있다.", "이러한 변화는 식품 분야에만 그칠 것이다."],
      }),
      mc({
        task: "주제",
        passage: "최근 1인 가구가 빠르게 늘면서 소포장 식품과 소형 가전의 판매가 증가하고 있다. 기업들은 혼자 사는 소비자의 생활 방식에 맞춘 상품을 잇따라 내놓고 있다.",
        prompt: "이 글의 주제로 가장 알맞은 것은?",
        opts: ["1인 가구 증가에 따른 소비 변화", "가전제품이 고장 나는 원인", "금융 상품의 위험성", "대가족의 장점"],
      }),
      mc({
        task: "추론",
        passage: "전문가들은 1인 가구의 증가가 앞으로 주거와 금융 분야로도 확대될 것으로 보고 있다.",
        prompt: "앞으로 나타날 수 있는 변화로 알맞은 것은?",
        opts: ["혼자 사는 사람을 위한 소형 주택이 늘어난다.", "대형 아파트만 지어진다.", "은행이 문을 닫는다.", "1인 가구가 사라진다."],
      }),
    ]),
    part("lanjut-b", "듣기 · 쓰기", "Latihan lanjutan: menyimak dan menulis", 25, "Dengarkan, lalu kerjakan tugas menulis.", [
      mc({ task: "듣기", audio: "남자: 이번 주말 등산 모임에 갈 거예요? 여자: 가고 싶은데 토요일에 출근해야 해서요. 일요일에 하면 갈 수 있어요.", prompt: "여자가 등산 모임에 가려면 어떻게 되어야 합니까?", opts: ["모임이 일요일에 열려야 한다", "토요일에 출근해야 한다", "회사를 그만두어야 한다", "혼자 등산해야 한다"] }),
      mc({ task: "듣기", audio: "승객 여러분께 알려 드립니다. 선로 점검으로 인해 2호선 열차가 10분 정도 지연 운행되고 있습니다. 이용에 불편을 드려 죄송합니다.", prompt: "열차가 늦어지는 이유는 무엇입니까?", opts: ["선로 점검", "교통사고", "폭설", "파업"] }),
      mc({ task: "듣기", audio: "여자: 재택근무가 계속되니까 편하긴 한데, 동료들과 이야기할 기회가 줄어서 아쉬워요. 남자: 맞아요. 그래서 우리 팀은 일주일에 한 번은 사무실에서 만나기로 했어요.", prompt: "남자의 팀은 어떻게 하기로 했습니까?", opts: ["일주일에 한 번 사무실에서 만난다", "재택근무를 그만둔다", "매일 출근한다", "회의를 하지 않는다"] }),
      {
        type: "write",
        task: "쓰기 (53번 유형)",
        prompt: "Jelaskan grafik berikut dalam 200–300 karakter bahasa Korea: jumlah pengguna transportasi umum di Kota A naik dari 300 ribu (2015) menjadi 450 ribu (2025). Penyebab: jalur kereta bawah tanah baru dan tarif yang turun.",
        unit: "karakter",
        minWords: 200,
        maxWords: 300,
        minutes: 15,
        checklist: ["Angka awal dan akhir disebut", "Kenaikan diringkas (50%)", "Dua penyebab", "Gaya tulis -ㄴ다/-았다, bukan -요"],
        model: "A시의 대중교통 이용자 수는 2015년 30만 명에서 2025년 45만 명으로 10년 동안 50% 증가하였다. 이러한 증가의 원인으로는 먼저 새로운 지하철 노선이 개통되어 이동이 편리해진 점을 들 수 있다. 또한 요금이 인하되면서 시민들의 경제적 부담이 줄어든 것도 영향을 미친 것으로 보인다.",
      },
      {
        type: "speak",
        task: "말하기",
        prompt: "Jawab dalam bahasa Korea (60 detik): Apa kelebihan dan kekurangan kerja dari rumah? Sampaikan pendapat Anda dengan alasan.",
        prepSeconds: 30,
        speakSeconds: 60,
        checklist: ["Satu kelebihan dengan contoh", "Satu kekurangan dengan contoh", "Pendapat pribadi yang jelas", "Penutup"],
        model: "재택근무의 가장 큰 장점은 출퇴근 시간을 아낄 수 있다는 것입니다. 그 시간에 운동을 하거나 가족과 시간을 보낼 수 있습니다. 하지만 동료와 직접 소통할 기회가 줄어든다는 단점도 있습니다. 그래서 저는 일주일에 두세 번은 재택근무를 하고, 나머지는 사무실에서 일하는 방식이 가장 좋다고 생각합니다.",
      },
    ]),
  ],

  "goethe-c2": [
    part("lanjut-a", "Lesen · Wortschatz und Strukturen", "Latihan lanjutan: struktur, ungkapan, membaca", 25, "Wählen Sie die passende Lösung.", [
      mc({ task: "Strukturen", prompt: "Die Verhandlungen sind ins Stocken geraten, ___ beide Seiten auf ihren Positionen beharren.", opts: ["da", "obwohl", "sodass", "damit"] }),
      mc({ task: "Strukturen", prompt: "Er hat die Entscheidung ___ der Kritik seiner Kollegen getroffen.", opts: ["ungeachtet", "anstatt", "mangels", "zwecks"], explain: "ungeachtet + Genitiv: tanpa memedulikan." }),
      mc({ task: "Strukturen", prompt: "Er tat so, als ___ er nichts davon gewusst.", opts: ["hätte", "hat", "würde", "wäre"], explain: "als + Konjunktiv II dengan verba di posisi kedua: als hätte er …" }),
      mc({ task: "Nominalstil", prompt: "„Weil die Nachfrage gestiegen ist, …“ → „___ der gestiegenen Nachfrage …“", opts: ["Aufgrund", "Trotz", "Statt", "Während"] }),
      mc({ task: "Wortschatz", prompt: "Die Firma sah sich gezwungen, die Produktion vorübergehend ___.", opts: ["einzustellen", "anzustellen", "herzustellen", "vorzustellen"] }),
      mc({ task: "Redewendungen", prompt: "„Das ist mir nicht ganz geheuer.“ bedeutet:", opts: ["Das kommt mir verdächtig vor.", "Das ist mir zu teuer.", "Das gefällt mir sehr.", "Das verstehe ich nicht."] }),
      mc({ task: "Redewendungen", prompt: "„Jemandem reinen Wein einschenken“ bedeutet:", opts: ["jemandem die Wahrheit sagen", "jemanden zum Essen einladen", "jemanden betrunken machen", "jemandem schmeicheln"] }),
      mc({
        task: "Leseverstehen",
        passage:
          "Die Digitalisierung, so heißt es oft, demokratisiere das Wissen. Tatsächlich war der Zugang zu Informationen nie so leicht wie heute. Doch Zugang ist nicht gleich Verständnis: Wer in einer Flut widersprüchlicher Quellen keine Orientierung findet, ist kaum besser informiert als jemand ohne Zugang. Bildung muss daher weniger Wissen vermitteln als die Fähigkeit, Wissen zu bewerten.",
        prompt: "Welche Position vertritt der Autor?",
        opts: ["Bildung sollte vor allem lehren, Wissen zu bewerten.", "Die Digitalisierung hat das Wissen vollständig demokratisiert.", "Zugang zu Informationen ist überflüssig.", "Man sollte keine digitalen Quellen nutzen."],
      }),
      mc({
        task: "Leseverstehen",
        passage: "Doch Zugang ist nicht gleich Verständnis: Wer in einer Flut widersprüchlicher Quellen keine Orientierung findet, ist kaum besser informiert als jemand ohne Zugang.",
        prompt: "Was meint der Autor mit „Zugang ist nicht gleich Verständnis“?",
        opts: ["Wer Informationen findet, versteht sie nicht automatisch.", "Der Internetzugang ist zu teuer.", "Verständnis entsteht nur durch Bücher.", "Informationen sind meistens falsch."],
      }),
      mc({
        task: "Stil",
        prompt: "Welcher Satz passt am besten in einen formellen Beschwerdebrief?",
        opts: ["Ich ersuche Sie daher, den Betrag bis zum 15. März zu erstatten.", "Gebt mir mein Geld zurück, aber zackig!", "Das war echt mies von euch.", "Na ja, kann ja mal passieren."],
      }),
    ]),
    part("lanjut-b", "Hören · Schreiben · Sprechen", "Latihan lanjutan: menyimak, menulis, berbicara", 30, "Hören Sie zu und bearbeiten Sie die Aufgaben.", [
      mc({ task: "Hören", audio: "Moderatorin: Frau Dr. Keller, wird die Viertagewoche die Produktivität steigern? Keller: Studien zeigen durchaus positive Effekte, allerdings vor allem in Wissensberufen. In der Pflege oder im Handwerk lässt sich die Arbeitszeit nicht ohne Weiteres verdichten.", prompt: "Was sagt Dr. Keller?", opts: ["Die positiven Effekte gelten nicht für alle Berufe gleichermaßen.", "Die Viertagewoche schadet der Produktivität.", "Handwerker profitieren am meisten.", "Es gibt keine Studien dazu."] }),
      mc({ task: "Hören", audio: "Aufgrund einer Signalstörung verkehrt die S3 heute nur zwischen Hauptbahnhof und Ostkreuz. Fahrgäste in Richtung Flughafen nutzen bitte den Ersatzverkehr mit Bussen ab Ostkreuz.", prompt: "Wie kommen Fahrgäste heute zum Flughafen?", opts: ["Mit Ersatzbussen ab Ostkreuz", "Mit der S3 direkt", "Mit dem Taxi ab Hauptbahnhof", "Gar nicht"] }),
      mc({ task: "Hören", audio: "Mann: Hast du den Artikel über die Mietpreisbremse gelesen? Frau: Ja, aber ich finde, er greift zu kurz. Solange nicht mehr gebaut wird, bekämpft man nur die Symptome.", prompt: "Was kritisiert die Frau?", opts: ["Der Artikel vernachlässigt die Ursache: zu wenig Wohnungsbau.", "Der Artikel ist zu lang.", "Die Mieten sinken zu stark.", "Es wird zu viel gebaut."] }),
      {
        type: "write",
        task: "Schreiben: Stellungnahme",
        prompt: "Tulis pendapat (±150 kata) dalam bahasa Jerman: Haruskah mobil pribadi dilarang di pusat kota? Bahas argumen pro dan kontra, lalu sampaikan posisi Anda.",
        minWords: 150,
        minutes: 20,
        checklist: ["Einleitung mit Problemstellung", "Mindestens ein Pro-Argument", "Mindestens ein Contra-Argument", "Eigene, begründete Position", "Konnektoren: zwar … aber, einerseits … andererseits"],
        model:
          "Immer mehr Städte erwägen, private Autos aus der Innenstadt zu verbannen. Doch ist ein solches Verbot tatsächlich der richtige Weg, oder schießt es über das Ziel hinaus?\nEinerseits würde ein Verbot die Luftqualität deutlich verbessern und den Lärm reduzieren. Zudem entstünde Platz für Fußgänger, Radwege und Grünflächen, was die Aufenthaltsqualität im Zentrum erheblich steigern dürfte. Städte wie Oslo oder Pontevedra zeigen, dass weitgehend autofreie Zonen das Stadtleben beleben können. Auch die Zahl der Verkehrsunfälle würde vermutlich sinken.\nAndererseits befürchten viele Einzelhändler Umsatzeinbußen, weil Kundschaft aus dem Umland ausbleiben könnte. Für Menschen mit eingeschränkter Mobilität wäre der Zugang zudem erschwert, und Handwerker oder Pflegedienste sind auf das Auto schlicht angewiesen. Zudem könnte sich der Verkehr lediglich in die angrenzenden Wohngebiete verlagern.\nMeiner Ansicht nach ist ein vollständiges Verbot zwar ein starkes Signal, aber nur dann sinnvoll, wenn zugleich der öffentliche Nahverkehr ausgebaut wird und Ausnahmen für Lieferverkehr, Pflegedienste und Menschen mit Behinderung geschaffen werden. Ein schrittweises Vorgehen, etwa mit autofreien Sonntagen und höheren Parkgebühren, erscheint mir daher klüger als ein abruptes Verbot.",
      },
      {
        type: "speak",
        task: "Sprechen: Vortrag",
        prompt: "Bicara 90 detik dalam bahasa Jerman: Jelaskan satu perubahan sosial di negara Anda dalam sepuluh tahun terakhir, penyebabnya, dan penilaian Anda.",
        prepSeconds: 60,
        speakSeconds: 90,
        checklist: ["Klare Einleitung", "Ursachen", "Folgen", "Eigene Bewertung", "Schluss"],
        model:
          "In den letzten zehn Jahren hat sich in Indonesien vor allem das Einkaufsverhalten stark verändert. Dank Smartphones und digitaler Zahlungsmittel bestellen viele Menschen heute fast alles online. Das hat kleinen Händlern neue Märkte eröffnet, gleichzeitig aber den Druck auf traditionelle Märkte erhöht. Ich halte diese Entwicklung grundsätzlich für positiv, solange …",
      },
    ]),
  ],

  "dalf-c2": [
    part("lanjut-a", "Compréhension écrite · Langue", "Latihan lanjutan: struktur, ungkapan, membaca", 25, "Choisissez la bonne réponse.", [
      mc({ task: "Grammaire", prompt: "Il a pris cette décision ___ l'avis de ses collaborateurs.", opts: ["au mépris de", "à l'égard de", "grâce à", "en vue de"], explain: "au mépris de: tanpa menghiraukan." }),
      mc({ task: "Grammaire", prompt: "Quoi qu'il ___, il ne changera pas d'avis.", opts: ["arrive", "arrivera", "arrivait", "est arrivé"], explain: "quoi que + subjonctif." }),
      mc({ task: "Connecteurs", prompt: "Le projet est ambitieux ; ___, son financement reste incertain.", opts: ["toutefois", "ainsi", "par conséquent", "de surcroît"] }),
      mc({ task: "Nominalisation", prompt: "« Les prix ont augmenté brutalement » → « ___ des prix »", opts: ["La flambée", "La baisse", "La stagnation", "La stabilité"] }),
      mc({ task: "Expressions", prompt: "« Il ne faut pas vendre la peau de l'ours avant de l'avoir tué » signifie :", opts: ["Il ne faut pas se réjouir trop tôt d'un succès incertain.", "Il faut éviter de chasser.", "Il faut vendre rapidement.", "Il faut être courageux."] }),
      mc({ task: "Expressions", prompt: "« Avoir maille à partir avec quelqu'un » signifie :", opts: ["avoir un différend avec quelqu'un", "partir en voyage avec quelqu'un", "tricoter avec quelqu'un", "partager ses biens avec quelqu'un"] }),
      mc({ task: "Registre", prompt: "Quelle phrase relève du registre le plus soutenu ?", opts: ["Je vous saurais gré de bien vouloir me faire parvenir ces documents.", "Envoyez-moi ces papiers.", "Tu peux m'envoyer les docs ?", "Faut m'envoyer ça."] }),
      mc({
        task: "Compréhension",
        passage:
          "On oppose volontiers la ville et la campagne comme deux modes de vie irréconciliables. Pourtant, l'essor du télétravail brouille cette frontière : nombre de citadins s'installent en zone rurale sans renoncer à leur emploi urbain. Reste à savoir si ces nouveaux habitants participeront à la vie locale ou s'ils ne feront qu'y dormir.",
        prompt: "Quelle question l'auteur soulève-t-il ?",
        opts: ["Les nouveaux venus s'intégreront-ils réellement à la vie locale ?", "Faut-il interdire le télétravail ?", "La campagne est-elle plus chère que la ville ?", "Les citadins vont-ils perdre leur emploi ?"],
      }),
      mc({
        task: "Compréhension",
        passage: "Pourtant, l'essor du télétravail brouille cette frontière : nombre de citadins s'installent en zone rurale sans renoncer à leur emploi urbain.",
        prompt: "Selon le texte, le télétravail :",
        opts: ["brouille la frontière entre ville et campagne", "renforce l'opposition entre ville et campagne", "oblige à quitter son emploi", "ne concerne que les ruraux"],
      }),
      mc({
        task: "Compréhension",
        passage: "Reste à savoir si ces nouveaux habitants participeront à la vie locale ou s'ils ne feront qu'y dormir.",
        prompt: "Quel titre convient le mieux au texte ?",
        opts: ["Télétravail : la campagne, nouveau dortoir des villes ?", "La fin du travail en ville", "Les agriculteurs face à la crise", "Comment trouver un emploi rural"],
      }),
    ]),
    part("lanjut-b", "Compréhension orale · Production", "Latihan lanjutan: menyimak, menulis, berbicara", 30, "Écoutez puis réalisez les tâches.", [
      mc({ task: "Compréhension orale", audio: "Journaliste : Le gouvernement a annoncé une taxe sur les billets d'avion. Économiste : L'intention est louable, mais si les recettes ne sont pas affectées au rail, la mesure risque d'être perçue comme purement punitive.", prompt: "Que pense l'économiste ?", opts: ["La mesure n'a de sens que si les recettes financent le train.", "La taxe est inutile dans tous les cas.", "Il faut supprimer le train.", "Les billets d'avion sont trop bon marché."] }),
      mc({ task: "Compréhension orale", audio: "En raison d'un mouvement social, la ligne 4 fonctionnera de 7 h à 10 h et de 16 h à 19 h. En dehors de ces horaires, aucun train ne circulera.", prompt: "Que se passe-t-il à 13 h ?", opts: ["Aucun train ne circule sur la ligne 4.", "Les trains circulent normalement.", "Les trains sont gratuits.", "La ligne 4 ferme définitivement."] }),
      mc({ task: "Compréhension orale", audio: "Femme : Tu as vu, l'entreprise passe à la semaine de quatre jours. Homme : Oui, mais à salaire égal, il faudra faire en quatre jours ce qu'on faisait en cinq. Je crains que la pression n'augmente.", prompt: "Qu'est-ce qui inquiète l'homme ?", opts: ["Une hausse de la pression au travail", "Une baisse de salaire", "La perte de son emploi", "Le manque de vacances"] }),
      {
        type: "write",
        task: "Production écrite : essai argumenté",
        prompt: "Tulis teks argumentatif (±180 kata) dalam bahasa Prancis: Apakah media sosial memperkuat atau melemahkan demokrasi?",
        minWords: 180,
        minutes: 30,
        checklist: ["Introduction avec problématique", "Arguments nuancés pour et contre", "Exemples précis", "Connecteurs logiques variés", "Conclusion avec prise de position"],
        model:
          "Les réseaux sociaux ont longtemps été présentés comme un formidable outil de démocratisation de la parole. Mais renforcent-ils réellement la démocratie, ou contribuent-ils au contraire à la fragiliser ?\nIl est vrai qu'ils permettent à des citoyens jusque-là inaudibles de s'exprimer et de se mobiliser rapidement. Les printemps arabes ou, plus récemment, les marches pour le climat ont montré qu'un simple message pouvait rassembler des milliers de personnes en quelques heures. De surcroît, les élus sont désormais directement interpellés par leurs électeurs, ce qui accroît, du moins en apparence, la transparence de la vie publique.\nToutefois, leurs algorithmes privilégient les contenus les plus clivants, enfermant les utilisateurs dans des bulles où le débat contradictoire n'a plus sa place. Par ailleurs, la désinformation s'y propage bien plus vite que les démentis, comme l'ont illustré plusieurs campagnes électorales récentes, marquées par des soupçons d'ingérence étrangère.\nDès lors, la question n'est pas tant de savoir s'il faut s'en passer que de déterminer comment les réguler. À mon sens, seule une combinaison de transparence imposée aux plateformes et d'éducation aux médias dès l'école permettra de faire des réseaux sociaux un véritable atout démocratique plutôt qu'une menace. Il ne s'agit pas de censurer, mais de rendre aux citoyens la maîtrise de l'information qu'ils consomment.",
      },
      {
        type: "speak",
        task: "Production orale : exposé",
        prompt: "Bicara 90 detik dalam bahasa Prancis: Haruskah pendidikan universitas gratis untuk semua? Sampaikan posisi yang bernuansa.",
        prepSeconds: 60,
        speakSeconds: 90,
        checklist: ["Problématique claire", "Arguments pour", "Arguments contre", "Position nuancée", "Conclusion"],
        model:
          "La gratuité de l'université est souvent défendue au nom de l'égalité des chances. En effet, des frais élevés dissuadent les étudiants issus de milieux modestes. Cependant, la gratuité a un coût pour l'État, et elle profite aussi aux familles aisées. À mon sens, la solution la plus juste serait une gratuité ciblée, accompagnée de bourses généreuses …",
      },
    ]),
  ],

  "dele-c2": [
    part("lanjut-a", "Uso de la lengua · Comprensión de lectura", "Latihan lanjutan: struktur, ungkapan, membaca", 25, "Elija la opción correcta.", [
      mc({ task: "Gramática", prompt: "De ___ sabido que venías, te habría esperado.", opts: ["haber", "habiendo", "hubiera", "había"], explain: "De + infinitivo compuesto = si lo hubiera sabido." }),
      mc({ task: "Gramática", prompt: "Como no ___ antes de las ocho, perderemos el tren.", opts: ["salgamos", "salimos", "saldremos", "saliéramos"], explain: "Como + subjuntivo expresa una condición o advertencia." }),
      mc({ task: "Gramática", prompt: "Ojalá ___ más tiempo el año pasado para viajar.", opts: ["hubiera tenido", "tuviera", "tenga", "he tenido"] }),
      mc({ task: "Conectores", prompt: "El proyecto salió adelante, ___ las dificultades económicas.", opts: ["pese a", "gracias a", "a fin de", "en cuanto a"] }),
      mc({ task: "Expresiones", prompt: "«No tener pelos en la lengua» significa:", opts: ["hablar con total franqueza", "no saber expresarse", "estar enfermo", "hablar en voz baja"] }),
      mc({ task: "Expresiones", prompt: "«Estar en las nubes» significa:", opts: ["estar distraído", "ser muy alto", "viajar en avión", "tener mucho éxito"] }),
      mc({ task: "Registro", prompt: "¿Qué frase corresponde a un registro formal escrito?", opts: ["Le agradecería que me remitiera la documentación a la mayor brevedad.", "Mándame los papeles ya.", "¿Me pasas los papeles?", "Papeles, porfa."] }),
      mc({
        task: "Comprensión de lectura",
        passage:
          "Durante décadas se creyó que el turismo masivo era sinónimo de prosperidad. Hoy, varias ciudades europeas limitan la llegada de cruceros y los pisos turísticos. No se trata de rechazar al visitante, sino de evitar que el centro histórico se convierta en un decorado sin vecinos.",
        prompt: "¿Cuál es el objetivo de las medidas, según el texto?",
        opts: ["Evitar que el centro histórico pierda a sus residentes", "Prohibir el turismo", "Construir más hoteles", "Atraer más cruceros"],
      }),
      mc({
        task: "Comprensión de lectura",
        passage: "No se trata de rechazar al visitante, sino de evitar que el centro histórico se convierta en un decorado sin vecinos.",
        prompt: "La expresión «un decorado sin vecinos» sugiere:",
        opts: ["un lugar bonito pero sin vida local", "un teatro abandonado", "un barrio lleno de vecinos", "una ciudad en obras"],
      }),
      mc({
        task: "Comprensión de lectura",
        passage: "Durante décadas se creyó que el turismo masivo era sinónimo de prosperidad. Hoy, varias ciudades europeas limitan la llegada de cruceros y los pisos turísticos.",
        prompt: "¿Qué título resume mejor el texto?",
        opts: ["Turismo: de la prosperidad a la saturación", "Cómo organizar un crucero", "Europa construye más hoteles", "El fin de los viajes en avión"],
      }),
    ]),
    part("lanjut-b", "Comprensión auditiva · Expresión", "Latihan lanjutan: menyimak, menulis, berbicara", 30, "Escuche y realice las tareas.", [
      mc({ task: "Comprensión auditiva", audio: "Entrevistadora: ¿Cree que la inteligencia artificial sustituirá a los traductores? Traductora: Sustituirá ciertas tareas mecánicas, sin duda. Pero la traducción literaria o jurídica exige criterio, y eso no se automatiza fácilmente.", prompt: "¿Qué opina la traductora?", opts: ["La IA asumirá tareas mecánicas, pero no las que exigen criterio.", "La IA sustituirá a todos los traductores.", "La traducción jurídica es mecánica.", "La IA no servirá para nada."] }),
      mc({ task: "Comprensión auditiva", audio: "Por obras en la vía, los trenes con destino a Valencia saldrán del andén 12 en lugar del andén 3. Se ruega a los viajeros que consulten las pantallas.", prompt: "¿De qué andén salen hoy los trenes a Valencia?", opts: ["Del andén 12", "Del andén 3", "Del andén 2", "No salen hoy"] }),
      mc({ task: "Comprensión auditiva", audio: "Hombre: ¿Has leído que van a peatonalizar el centro? Mujer: Me parece bien, siempre que mejoren el transporte público; si no, los comercios lo van a notar.", prompt: "¿Qué condición pone la mujer?", opts: ["Que se mejore el transporte público", "Que se cierren los comercios", "Que se permita aparcar en el centro", "Que no se haga nada"] }),
      {
        type: "write",
        task: "Expresión escrita: artículo de opinión",
        prompt: "Tulis artikel opini (±180 kata) dalam bahasa Spanyol: Haruskah kota membatasi jumlah wisatawan?",
        minWords: 180,
        minutes: 30,
        checklist: ["Título y tesis clara", "Argumentos a favor y en contra", "Ejemplos concretos", "Conectores variados", "Conclusión con propuesta"],
        model:
          "Turismo sí, pero no a cualquier precio\nNadie discute que el turismo genera empleo y riqueza. En ciudades como Barcelona o Venecia, miles de familias viven directa o indirectamente de los visitantes, y sería ingenuo ignorarlo. Sin embargo, cuando los alquileres se disparan, los comercios tradicionales se convierten en tiendas de recuerdos y los vecinos abandonan el centro, cabe preguntarse a quién beneficia realmente este modelo.\nLos detractores de los límites alegan que restringir la llegada de turistas ahuyentaría la inversión y perjudicaría a los pequeños negocios. No les falta parte de razón: una medida mal diseñada podría trasladar el problema a otros barrios o encarecer los viajes hasta convertirlos en un lujo. Además, los ingresos del turismo ayudan a conservar el patrimonio histórico de muchas ciudades.\nAun así, limitar el número de visitantes no equivale a cerrar las puertas, sino a garantizar que la ciudad siga siendo habitable para quienes viven en ella. A mi juicio, medidas como regular los pisos turísticos, fijar cupos para cruceros o aplicar una tasa que se reinvierta en los barrios más afectados son, más que una opción, una necesidad. Solo así el turismo seguirá siendo una oportunidad y no una amenaza.",
      },
      {
        type: "speak",
        task: "Expresión oral: exposición",
        prompt: "Bicara 90 detik dalam bahasa Spanyol: Apakah kecerdasan buatan akan mengubah cara kita belajar bahasa?",
        prepSeconds: 60,
        speakSeconds: 90,
        checklist: ["Introducción", "Ventajas", "Riesgos o límites", "Opinión personal matizada", "Cierre"],
        model:
          "La inteligencia artificial ya está transformando el aprendizaje de idiomas: permite practicar a cualquier hora y recibir correcciones al instante. No obstante, una lengua no es solo un sistema de reglas, sino también una forma de relacionarse con los demás. Por eso, creo que la IA será una aliada excelente, siempre que no sustituya el contacto con hablantes reales …",
      },
    ]),
  ],

  "cils-tre-quattro": [
    part("lanjut-a", "Analisi delle strutture · Comprensione della lettura", "Latihan lanjutan: struktur, ungkapan, membaca", 25, "Scegli la risposta corretta.", [
      mc({ task: "Strutture", prompt: "Qualora ___ problemi, contattateci subito.", opts: ["sorgessero", "sorgono", "sorgeranno", "sorsero"], explain: "qualora + congiuntivo." }),
      mc({ task: "Strutture", prompt: "Se l'avessi saputo prima, ___ diversamente.", opts: ["avrei agito", "agirei", "avevo agito", "agissi"] }),
      mc({ task: "Connettivi", prompt: "Il progetto è stato approvato, ___ le numerose critiche.", opts: ["nonostante", "grazie a", "affinché", "purché"] }),
      mc({ task: "Connettivi", prompt: "Le vendite sono calate; ___, l'azienda ha deciso di ridurre i costi.", opts: ["di conseguenza", "tuttavia", "benché", "anzi"] }),
      mc({ task: "Espressioni", prompt: "«Prendere lucciole per lanterne» significa:", opts: ["prendere un grosso abbaglio", "andare a caccia di notte", "accendere la luce", "essere molto attento"] }),
      mc({ task: "Espressioni", prompt: "«Non vedere l'ora» significa:", opts: ["aspettare con impazienza", "non avere un orologio", "essere in ritardo", "dormire troppo"] }),
      mc({ task: "Registro", prompt: "Quale frase è più adatta a una lettera formale?", opts: ["Le sarei grato se volesse inviarmi la documentazione.", "Mandami i documenti.", "Mi passi le carte?", "Documenti, grazie eh."] }),
      mc({
        task: "Comprensione",
        passage:
          "Il cosiddetto smart working ha cambiato il rapporto tra casa e lavoro. Molti apprezzano la flessibilità, ma non mancano i rischi: il confine tra tempo libero e orario lavorativo tende a sfumare, e c'è chi finisce per lavorare più di prima. Per questo alcuni Paesi hanno introdotto il diritto alla disconnessione.",
        prompt: "Qual è lo scopo del «diritto alla disconnessione»?",
        opts: ["Proteggere il tempo libero dei lavoratori", "Vietare lo smart working", "Aumentare l'orario di lavoro", "Ridurre gli stipendi"],
      }),
      mc({
        task: "Comprensione",
        passage: "Molti apprezzano la flessibilità, ma non mancano i rischi: il confine tra tempo libero e orario lavorativo tende a sfumare, e c'è chi finisce per lavorare più di prima.",
        prompt: "Secondo il testo, un rischio dello smart working è:",
        opts: ["lavorare più di prima", "perdere la flessibilità", "dover tornare in ufficio", "guadagnare di più"],
      }),
      mc({
        task: "Comprensione",
        passage: "Il cosiddetto smart working ha cambiato il rapporto tra casa e lavoro.",
        prompt: "Quale titolo è più adatto al testo completo?",
        opts: ["Lavorare da casa: libertà o trappola?", "Come arredare l'ufficio", "La fine del lavoro", "Viaggiare per lavoro"],
      }),
    ]),
    part("lanjut-b", "Ascolto · Produzione", "Latihan lanjutan: menyimak, menulis, berbicara", 30, "Ascolta e svolgi i compiti.", [
      mc({ task: "Ascolto", audio: "Giornalista: Il centro storico diventerà zona a traffico limitato. Commerciante: Sono d'accordo, purché si potenzino i parcheggi in periferia e i mezzi pubblici.", prompt: "A quale condizione il commerciante è d'accordo?", opts: ["Che si potenzino parcheggi e mezzi pubblici", "Che il centro chiuda ai pedoni", "Che si eliminino i parcheggi", "Che non cambi nulla"] }),
      mc({ task: "Ascolto", audio: "Il treno regionale per Firenze delle 14:20 partirà con un ritardo stimato di 25 minuti per un guasto tecnico.", prompt: "A che ora partirà, più o meno, il treno?", opts: ["Alle 14:45", "Alle 14:20", "Alle 14:25", "Alle 15:20"] }),
      mc({ task: "Ascolto", audio: "Donna: Hai sentito che il museo sarà gratuito la prima domenica del mese? Uomo: Sì, ottima idea, anche se temo code lunghissime.", prompt: "Che cosa teme l'uomo?", opts: ["Code molto lunghe", "Che il museo chiuda", "Che il biglietto aumenti", "Che piova"] }),
      {
        type: "write",
        task: "Produzione scritta: testo argomentativo",
        prompt: "Tulis teks argumentatif (±160 kata) dalam bahasa Italia: Apakah kerja jarak jauh sebaiknya menjadi hak semua pekerja?",
        minWords: 160,
        minutes: 30,
        checklist: ["Introduzione chiara", "Argomenti a favore", "Argomenti contrari", "Connettivi (tuttavia, inoltre, pertanto)", "Conclusione con opinione"],
        model:
          "Negli ultimi anni lo smart working è passato da eccezione a pratica diffusa, soprattutto dopo la pandemia. Ci si chiede ora se debba diventare un diritto garantito a tutti i lavoratori.\nI vantaggi sono evidenti: si risparmia tempo negli spostamenti, si riducono il traffico e l'inquinamento e si concilia meglio la vita privata con quella professionale. Inoltre, molte aziende hanno constatato che la produttività non cala, anzi in alcuni casi aumenta, e possono risparmiare sui costi degli uffici.\nTuttavia, non tutti i lavori si possono svolgere a distanza: un infermiere, un cuoco o un operaio non possono certo lavorare da casa. Riconoscere questo diritto solo ad alcune categorie rischierebbe quindi di creare nuove disuguaglianze. Va considerato, poi, che l'isolamento può pesare sul benessere dei dipendenti e che il confine tra lavoro e tempo libero tende a sfumare.\nPertanto, ritengo che più che di un diritto universale si debba parlare di una possibilità da regolare con buon senso, attraverso accordi tra aziende e sindacati che tutelino anche il diritto alla disconnessione.",
      },
      {
        type: "speak",
        task: "Produzione orale: monologo",
        prompt: "Bicara 90 detik dalam bahasa Italia: Ceritakan tradisi dari negara Anda yang menurut Anda layak dilestarikan, dan alasannya.",
        prepSeconds: 60,
        speakSeconds: 90,
        checklist: ["Presentazione della tradizione", "Descrizione", "Perché è importante", "Rischi di scomparsa", "Conclusione"],
        model:
          "Vorrei parlare del gotong royong, una tradizione indonesiana di aiuto reciproco. Quando una famiglia costruisce una casa o organizza una festa, i vicini contribuiscono con il proprio lavoro senza chiedere nulla in cambio. Secondo me è importante preservarla perché rafforza i legami nella comunità, soprattutto oggi che la vita in città rende le persone più isolate …",
      },
    ]),
  ],

  "trki-3-4": [
    part("lanjut-a", "Лексика. Грамматика · Чтение", "Latihan lanjutan: struktur, ungkapan, membaca", 25, "Выберите правильный вариант.", [
      mc({ task: "Грамматика", prompt: "Несмотря на ___, мы продолжили работу.", opts: ["трудности", "трудностей", "трудностям", "трудностями"], explain: "несмотря на + винительный падеж." }),
      mc({ task: "Грамматика", prompt: "Если бы я знал об этом раньше, я ___ иначе.", opts: ["поступил бы", "поступлю", "поступаю", "поступил"] }),
      mc({ task: "Грамматика", prompt: "Мы обсудили вопрос о ___ цен.", opts: ["повышении", "повышение", "повышения", "повышением"], explain: "о + предложный падеж." }),
      mc({ task: "Грамматика", prompt: "Проект был одобрен ___ возражениям некоторых членов комиссии.", opts: ["вопреки", "благодаря", "ради", "согласно"] }),
      mc({ task: "Фразеология", prompt: "Выражение «водить за нос» означает:", opts: ["обманывать", "лечить", "гулять", "помогать"] }),
      mc({ task: "Фразеология", prompt: "«Ни пуха ни пера!» обычно говорят:", opts: ["перед экзаменом или трудным делом", "на день рождения", "при знакомстве", "за обедом"] }),
      mc({ task: "Стиль", prompt: "Какая фраза соответствует официально-деловому стилю?", opts: ["Прошу Вас рассмотреть возможность предоставления мне отпуска.", "Дайте мне отпуск.", "Можно я отдохну?", "Отпуск давай."] }),
      mc({
        task: "Чтение",
        passage:
          "Принято считать, что чтение бумажных книг уходит в прошлое. Однако продажи печатных изданий в последние годы стабильны, а среди молодёжи даже растут. Исследователи объясняют это усталостью от экранов: бумажная книга становится способом отдохнуть от постоянного потока уведомлений.",
        prompt: "Как исследователи объясняют интерес к бумажным книгам?",
        opts: ["Усталостью от экранов", "Низкими ценами", "Отсутствием электронных книг", "Требованиями школ"],
      }),
      mc({
        task: "Чтение",
        passage: "Однако продажи печатных изданий в последние годы стабильны, а среди молодёжи даже растут.",
        prompt: "Что говорится о продажах печатных книг?",
        opts: ["Они стабильны, а среди молодёжи растут.", "Они резко падают.", "Они выросли только среди пожилых.", "Их больше не продают."],
      }),
      mc({
        task: "Чтение",
        passage: "Бумажная книга становится способом отдохнуть от постоянного потока уведомлений.",
        prompt: "Какое название лучше всего подходит к тексту?",
        opts: ["Бумажная книга как отдых от экрана", "Конец печатной книги", "Как выбрать смартфон", "Молодёжь не читает"],
      }),
    ]),
    part("lanjut-b", "Аудирование · Письмо · Говорение", "Latihan lanjutan: menyimak, menulis, berbicara", 30, "Прослушайте и выполните задания.", [
      mc({ task: "Аудирование", audio: "Ведущий: Стоит ли запрещать смартфоны в школах? Педагог: Полный запрет вряд ли решит проблему. Важнее научить детей пользоваться ими осознанно.", prompt: "Что считает педагог?", opts: ["Важнее научить детей осознанно пользоваться смартфонами.", "Смартфоны нужно полностью запретить.", "Смартфоны не влияют на детей.", "Учителям не нужны смартфоны."] }),
      mc({ task: "Аудирование", audio: "Уважаемые пассажиры! В связи с ремонтом станция «Театральная» закрыта до первого июня. Пересадка возможна на станции «Охотный Ряд».", prompt: "Где можно сделать пересадку?", opts: ["На станции «Охотный Ряд»", "На станции «Театральная»", "На станции «Китай-город»", "На станции «Лубянка»"] }),
      mc({ task: "Аудирование", audio: "Женщина: Ты слышал, что офис переезжает за город? Мужчина: Да. Аренда там дешевле, но мне придётся тратить на дорогу на час больше.", prompt: "Что не нравится мужчине?", opts: ["Дорога будет занимать больше времени.", "Аренда станет дороже.", "Новый офис слишком маленький.", "Он потеряет работу."] }),
      {
        type: "write",
        task: "Письмо: эссе",
        prompt: "Tulis esai (±150 kata) dalam bahasa Rusia: Apakah buku cetak akan bertahan di era digital?",
        minWords: 150,
        minutes: 30,
        checklist: ["Вступление с тезисом", "Аргументы «за»", "Аргументы «против»", "Связки: во-первых, однако, таким образом", "Вывод"],
        model:
          "Многие уверены, что цифровая эпоха вытеснит печатную книгу. Так ли это на самом деле?\nДействительно, у электронных книг немало преимуществ. Они лёгкие, занимают мало места и доступны в любой момент: в одном планшете может поместиться целая библиотека. Кроме того, электронные издания, как правило, дешевле, а многие классические произведения можно скачать бесплатно. К тому же в электронной книге можно изменить размер шрифта, что удобно для людей со слабым зрением. Для студентов и людей, которые много путешествуют, это особенно важно.\nОднако у бумажной книги есть свои сильные стороны. Во-первых, она даёт то, чего не может дать экран, — возможность сосредоточиться без уведомлений и отвлечений. Ряд исследований показывает, что текст, прочитанный на бумаге, понимается и запоминается лучше. Во-вторых, для многих читателей книга остаётся вещью, которую приятно держать в руках, ставить на полку и дарить близким. Не случайно во многих странах спрос на бумажные книги остаётся стабильным.\nТаким образом, я считаю, что печатная книга не исчезнет. Скорее всего, она займёт своё особое место рядом с электронной, и каждый читатель будет выбирать формат в зависимости от ситуации.",
      },
      {
        type: "speak",
        task: "Говорение: монолог",
        prompt: "Bicara 90 detik dalam bahasa Rusia: Menurut Anda, haruskah ponsel dilarang di sekolah? Beri alasan dan contoh.",
        prepSeconds: 60,
        speakSeconds: 90,
        checklist: ["Чёткая позиция", "Два аргумента", "Пример", "Контраргумент", "Вывод"],
        model:
          "На мой взгляд, полный запрет смартфонов в школах — не лучшее решение. Во-первых, телефон может быть полезен на уроке: например, для поиска информации или работы со словарём. Во-вторых, запрет не учит детей самоконтролю. Конечно, во время урока телефоны отвлекают, поэтому правила нужны. Но главная задача школы — научить детей пользоваться технологиями разумно …",
      },
    ]),
  ],
};
