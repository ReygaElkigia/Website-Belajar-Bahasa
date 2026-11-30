import type { PracticePart, Question } from "./types";
import { mc } from "./build";

/** Latihan tambahan JLPT N5, TOPIK I, dan HSK agar minimal 15 soal. */

const tf = (q: { task: string; audio?: string; passage?: string; prompt: string; ok: boolean }): Question => ({
  type: "mc",
  task: q.task,
  audio: q.audio,
  passage: q.passage,
  prompt: q.prompt,
  options: ["Sesuai (✓)", "Tidak sesuai (✗)"],
  answer: q.ok ? 0 : 1,
});

export const EXTRA_2: Record<string, PracticePart[]> = {
  "jlpt-n5": [
    {
      id: "motto",
      section: "文字・語彙 · 文法 · 聴解",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang paling tepat.",
      minutes: 6,
      questions: [
        mc({ task: "漢字読み", prompt: "⟨先生⟩ に 本を かりました。", opts: ["せんせい", "せんせ", "さきせい", "せいせん"], explain: "先生 = せんせい (guru)." }),
        mc({ task: "表記", prompt: "あした ⟨がっこう⟩ へ いきます。", opts: ["学校", "学交", "字校", "学枚"], explain: "がっこう = 学校." }),
        mc({ task: "文法形式", prompt: "この りんごは 一つ 百円 （　） 。", opts: ["です", "でした", "ます", "あります"], explain: "Harga sekarang: 百円です." }),
        mc({
          task: "ポイント理解",
          audio: "女の人と男の人が話しています。男の人はなんじに起きますか。毎朝、何時に起きますか。六時半です。早いですね。ええ、七時の電車に乗りますから。",
          prompt: "男の人は なんじに おきますか。",
          opts: ["六時半", "七時", "六時", "七時半"],
        }),
      ],
    },
  ],

  "topik-1": [
    {
      id: "deo",
      section: "듣기 · 읽기",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang paling tepat.",
      minutes: 8,
      questions: [
        mc({ task: "알맞은 대답", audio: "커피를 좋아해요?", prompt: "Pilih jawaban yang tepat.", opts: ["네, 좋아해요.", "네, 커피예요.", "아니요, 커피가 있어요.", "아니요, 마셔요."] }),
        mc({ task: "이어지는 말", audio: "생일 축하해요!", prompt: "Pilih tanggapan yang tepat.", opts: ["고마워요.", "괜찮아요.", "미안해요.", "어서 오세요."] }),
        mc({ task: "여기는 어디입니까", audio: "어디가 아프세요? 머리가 아프고 열이 나요.", prompt: "Di mana percakapan ini terjadi?", opts: ["병원", "식당", "학교", "우체국"] }),
        mc({ task: "빈칸 채우기", prompt: "저는 매일 아침 (　) 먹어요.", opts: ["빵을", "빵이", "빵은", "빵에"], explain: "Objek ditandai 을/를: 빵을." }),
        mc({ task: "빈칸 채우기", prompt: "친구를 만나러 공원(　) 가요.", opts: ["에", "을", "이", "와"], explain: "Arah tujuan: 에." }),
        mc({ task: "무엇에 대한 내용입니까", passage: "봄에는 꽃이 피고 여름에는 더워요. 가을에는 시원해요.", prompt: "Teks ini tentang apa?", opts: ["계절", "음식", "가족", "운동"] }),
        mc({
          task: "내용 일치",
          passage: "저는 주말에 도서관에 가요. 도서관에서 책을 읽고 숙제를 해요. 도서관은 집에서 가까워요.",
          prompt: "Pernyataan mana yang sesuai dengan teks?",
          opts: ["도서관은 집에서 가까워요.", "저는 평일에 도서관에 가요.", "도서관에서 친구를 만나요.", "도서관은 멀어요."],
        }),
        mc({
          task: "안내문",
          passage: "〈수영장 이용 안내〉\n이용 시간: 06:00~21:00\n월요일 휴무\n수영 모자를 꼭 쓰세요.",
          prompt: "Pernyataan mana yang benar?",
          opts: ["수영 모자를 써야 해요.", "월요일에 수영할 수 있어요.", "밤 10시까지 해요.", "모자는 필요 없어요."],
        }),
      ],
    },
  ],

  "hsk-1": [
    {
      id: "gengduo",
      section: "听力 · 阅读",
      title: "Latihan tambahan",
      instructions: "Dengarkan atau baca, lalu jawab.",
      minutes: 6,
      questions: [
        tf({ task: "判断对错", audio: "我有一个儿子。", prompt: "Pernyataan: 他有一个女儿。", ok: false }),
        tf({ task: "判断对错", audio: "今天星期五。", prompt: "Pernyataan: 今天是星期五。", ok: true }),
        mc({ task: "对话理解", audio: "女：你几点去学校？男：八点。", prompt: "男的几点去学校？", opts: ["八点", "七点", "九点"] }),
        mc({ task: "对话理解", audio: "男：这是谁的书？女：是我老师的。", prompt: "这是谁的书？", opts: ["老师的", "女的", "男的"] }),
        mc({ task: "问答配对", prompt: "你叫什么名字？", opts: ["我叫李月。", "我很好。", "我是学生。"] }),
        mc({ task: "选词填空", prompt: "我（　）北京大学的学生。", opts: ["是", "在", "有"] }),
        mc({ task: "选词填空", prompt: "你（　）中国菜吗？", opts: ["喜欢", "是", "叫"] }),
        mc({ task: "看图选词 (deskripsi)", prompt: "Gambar: seekor kucing. Pilih kata yang tepat.", opts: ["猫", "狗", "鱼"] }),
      ],
    },
  ],

  "hsk-2": [
    {
      id: "buchong",
      section: "阅读",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang tepat.",
      minutes: 3,
      questions: [
        mc({ task: "选词填空", prompt: "我们（　）去看电影吧。", opts: ["一起", "已经", "但是", "因为"] }),
        mc({ task: "句子匹配", prompt: "你怎么了？", opts: ["我感冒了，有点儿发烧。", "我是坐出租车来的。", "我们明天见。", "这本书很好。"] }),
      ],
    },
  ],

  "hsk-3": [
    {
      id: "buchong",
      section: "阅读",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang tepat.",
      minutes: 3,
      questions: [
        mc({ task: "选词填空", prompt: "这个问题太难了，我（　）想不出来。", opts: ["怎么也", "一定", "已经", "马上"] }),
        mc({
          task: "阅读理解",
          passage: "小李每天坐地铁上班，虽然要换两次车，但是比开车快多了，因为路上经常堵车。",
          prompt: "★ 小李为什么坐地铁上班？",
          opts: ["比开车快", "地铁很便宜", "他没有车"],
        }),
      ],
    },
  ],

  "hsk-4": [
    {
      id: "buchong",
      section: "阅读",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang tepat.",
      minutes: 3,
      questions: [
        mc({ task: "选词填空", prompt: "他做事一向很（　），从来没出过错。", opts: ["认真", "随便", "危险", "热闹"] }),
        mc({
          task: "阅读理解",
          passage: "研究发现，每天散步三十分钟，不但能锻炼身体，而且能让人心情变好，减轻压力。",
          prompt: "根据这段话，散步可以：",
          opts: ["让人心情变好", "让人更累", "代替睡觉", "提高工资"],
        }),
      ],
    },
  ],

  "hsk-5": [
    {
      id: "buchong",
      section: "听力 · 阅读",
      title: "Latihan tambahan",
      instructions: "Kerjakan soal berikut.",
      minutes: 5,
      questions: [
        mc({ task: "对话", audio: "男：你最近怎么总是加班？女：公司新开了一个项目，人手不够，大家都在帮忙。", prompt: "女的为什么总是加班？", opts: ["人手不够", "她想多赚钱", "她不喜欢回家", "工作太简单"] }),
        mc({ task: "选词填空", prompt: "经过反复（　），他们终于找到了问题的原因。", opts: ["试验", "试卷", "实习", "事实"] }),
        mc({
          task: "阅读理解",
          passage: "很多人以为失眠只是小问题，其实长期睡眠不足会影响记忆力和免疫力。专家建议，睡前一小时最好不要看手机。",
          prompt: "专家的建议是什么？",
          opts: ["睡前一小时不看手机", "多喝咖啡", "晚上多运动", "白天多睡觉"],
        }),
      ],
    },
  ],

  "hsk-6": [
    {
      id: "buchong",
      section: "阅读",
      title: "Latihan tambahan",
      instructions: "Kerjakan soal berikut.",
      minutes: 6,
      questions: [
        mc({
          task: "找出病句",
          prompt: "Kalimat mana yang mengandung kesalahan?",
          opts: ["我们要尽量避免不再发生类似的事故。", "这本书深受年轻读者的喜爱。", "他终于实现了多年的梦想。", "会议决定下周召开总结大会。"],
          explain: "避免 + 不再 menimbulkan makna ganda negatif. Benar: 尽量避免再发生类似的事故。",
        }),
        mc({ task: "选词填空", prompt: "面对困难，他始终保持着（　）的态度。", opts: ["乐观", "悲观", "客观", "外观"] }),
        mc({
          task: "阅读理解",
          passage: "“守株待兔”讲的是一个农夫偶然捡到一只撞死在树桩上的兔子，从此便放下农活，天天守在树旁等兔子。这个成语比喻死守狭隘经验，不知变通。",
          prompt: "“守株待兔”比喻什么？",
          opts: ["死守经验，不知变通", "努力工作就有回报", "农夫很聪明", "兔子跑得很快"],
        }),
      ],
    },
  ],

  "hsk-7-9": [
    {
      id: "buchong",
      section: "阅读 · 听力 · 翻译",
      title: "Latihan tambahan",
      instructions: "Kerjakan soal berikut.",
      minutes: 12,
      questions: [
        mc({ task: "成语", prompt: "“他的话总是言简意赅。”中“言简意赅”的意思是：", opts: ["话不多但意思完整", "说话很啰嗦", "说话很难听", "不爱说话"] }),
        mc({ task: "词语辨析", prompt: "新政策（　）了中小企业的发展。", opts: ["推动", "推测", "推辞", "推迟"] }),
        mc({
          task: "阅读理解",
          passage: "数字鸿沟不仅存在于城乡之间，也存在于代际之间。许多老年人在移动支付普及后，反而在日常生活中遇到了更多不便。",
          prompt: "作者想说明什么？",
          opts: ["技术普及也可能给部分人群带来不便", "老年人不需要手机", "城市里没有数字鸿沟", "移动支付应该取消"],
        }),
        mc({
          task: "听力",
          audio: "主持人：您觉得人工智能会取代翻译吗？嘉宾：机器可以处理大量标准文本，但文学和外交场合需要对语境和文化的深刻理解，这正是人的优势。",
          prompt: "嘉宾认为人的优势在哪里？",
          opts: ["对语境和文化的理解", "翻译速度", "处理大量文本", "成本更低"],
        }),
        {
          type: "write",
          task: "翻译（笔译）",
          prompt: "Terjemahkan ke dalam bahasa Mandarin: \"Pendidikan adalah kunci untuk mengurangi kemiskinan dalam jangka panjang.\"",
          unit: "karakter",
          minWords: 12,
          minutes: 5,
          checklist: ["教育 sebagai subjek.", "长期 / 从长远来看.", "减少贫困 atau 摆脱贫困."],
          model: "从长远来看，教育是减少贫困的关键。",
        },
        {
          type: "speak",
          task: "口译",
          prompt: "Terjemahkan secara lisan ke bahasa Mandarin: \"Kami berharap kerja sama ini dapat memberi manfaat bagi kedua belah pihak.\"",
          prepSeconds: 15,
          speakSeconds: 30,
          checklist: ["希望 di awal.", "这次合作.", "双方 / 互利共赢."],
          model: "我们希望这次合作能够为双方带来利益。",
        },
      ],
    },
  ],
};
