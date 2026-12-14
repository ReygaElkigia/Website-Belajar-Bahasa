import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal TOPIK I: 9 soal per jenis tugas dan 12 untuk teks panjang,
 * bertahap dari Dasar (≈ level 1: 이에요/예요, -아요/어요, angka, waktu) ke
 * Menengah (level 2 umum) dan Mahir (soal level 2 tersulit: -는데, -아서/어서,
 * -(으)면, -기 때문에, isi yang tersirat). Semua soal ditulis tim Tutur meniru
 * jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
/** [naskah audio atau bacaan, opsi (pertama benar), penjelasan, perintah khusus?] */
type Item = [ctx: string, opts: string[], explain: string, prompt?: string];
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const L_ANSWER = "듣기: 알맞은 대답 고르기";
const L_NEXT = "듣기: 이어지는 말 고르기";
const L_PLACE = "듣기: 장소 고르기";
const L_TOPIC = "듣기: 화제 고르기";
const L_PICTURE = "듣기: 그림 고르기";
const L_MATCH = "듣기: 내용과 같은 것 고르기";
const L_MAIN = "듣기: 중심 생각 고르기";
const L_LONG = "듣기: 긴 대화·담화 이해";

const R_TOPIC = "읽기: 화제 고르기";
const R_BLANK = "읽기: 빈칸에 알맞은 것 고르기";
const R_NOTICE = "읽기: 안내문·광고 이해";
const R_MATCH = "읽기: 내용과 같은 것 고르기";
const R_ORDER = "읽기: 순서 배열";
const R_MAIN = "읽기: 중심 생각 고르기";
const R_LONG = "읽기: 긴 글 이해";

// ---------- Pembuat soal ----------

/** Satu rekaman per soal; opsi pertama benar, letaknya diputar oleh mc(). */
const listen = (task: string, prompt: string) => (level: Lv, list: Item[]) =>
  list.map(([audio, opts, explain, p]) => mc({ task, level, audio, prompt: p ?? prompt, opts, explain }));

/** Satu bacaan per soal. */
const read = (task: string, prompt: string) => (level: Lv, list: Item[]) =>
  list.map(([passage, opts, explain, p]) => mc({ task, level, passage, prompt: p ?? prompt, opts, explain }));

/** Satu rekaman atau bacaan untuk beberapa soal. */
const shared = (task: string, key: "audio" | "passage") => (level: Lv, ctx: string, asks: Ask[]) =>
  asks.map(([prompt, opts, explain]) => mc({ task, level, [key]: ctx, prompt, opts, explain }));

/** Pilihan ganda dengan urutan opsi tetap (㉠ ㉡ ㉢ ㉣). */
const fixed = (task: string, level: Lv, passage: string, prompt: string, options: string[], answer: number, explain: string): Question => ({
  type: "mc",
  task,
  level,
  passage,
  prompt,
  options,
  answer,
  explain,
});

const order = (level: Lv, items: string[], explain: string): Question => ({
  type: "order",
  task: R_ORDER,
  level,
  prompt: "다음을 순서대로 맞게 배열하십시오.",
  items,
  joiner: " ",
  explain,
});

// ---------- 듣기: 알맞은 대답 고르기 ----------

const answer = listen(L_ANSWER, "알맞은 대답을 고르십시오.");

const answers: Question[] = [
  ...answer(1, [
    [
      "학생이에요?",
      ["네, 학생이에요.", "네, 학생이 없어요.", "아니요, 학생이 많아요.", "아니요, 학생을 좋아해요."],
      "학생이에요? = apakah (Anda) pelajar? Pertanyaan dengan 이에요 dijawab 네, ~이에요 atau 아니요, ~이/가 아니에요.",
    ],
    [
      "동생이 있어요?",
      ["아니요, 동생이 없어요.", "아니요, 동생이 아니에요.", "네, 동생이 작아요.", "네, 동생을 만나요."],
      "있어요? = ada/punya? Jawabannya 있어요 atau 없어요 (tidak punya). 아니에요 berarti 'bukan', jadi tidak cocok.",
    ],
    [
      "수업이 몇 시에 시작해요?",
      ["아홉 시에 시작해요.", "한 시간 공부해요.", "학교에서 시작해요.", "월요일에 시작해요."],
      "몇 시 = jam berapa; 시작해요 = mulai. Jawaban harus menyebut jam: 아홉 시 (jam sembilan). 월요일 adalah hari, bukan jam.",
    ],
  ]),
  ...answer(2, [
    [
      "주말에 뭐 했어요?",
      ["친구하고 영화를 봤어요.", "주말에 갈 거예요.", "영화관이 커요.", "네, 주말이에요."],
      "뭐 했어요? = melakukan apa (lampau)? Jawaban juga bentuk lampau: 봤어요 (sudah menonton). 갈 거예요 bentuk akan datang.",
    ],
    [
      "이 가방 얼마예요?",
      ["삼만 원이에요.", "세 개 있어요.", "가방이 예뻐요.", "백화점에서 샀어요."],
      "얼마예요? = berapa harganya? Jawaban menyebut harga: 삼만 원 (30.000 won). 세 개 = tiga buah (jumlah, bukan harga).",
    ],
    [
      "학교에 어떻게 와요?",
      ["지하철로 와요.", "아침에 와요.", "친구하고 와요.", "학교가 멀어요."],
      "어떻게 = bagaimana/dengan apa. Partikel (으)로 menandai alat: 지하철로 = dengan kereta bawah tanah. 아침에 menjawab 'kapan', 친구하고 menjawab 'dengan siapa'.",
    ],
  ]),
  ...answer(3, [
    [
      "내일 같이 점심 먹을까요?",
      ["좋아요. 어디에서 만날까요?", "네, 점심을 먹었어요.", "아니요, 점심이 맛있어요.", "어제 같이 먹었어요."],
      "-(으)ㄹ까요? = ajakan 'bagaimana kalau kita…?'. Tanggapan yang tepat menerima ajakan: 좋아요 (boleh) lalu bertanya tempat bertemu.",
    ],
    [
      "어제 왜 모임에 안 왔어요?",
      ["감기에 걸려서 못 갔어요.", "모임이 재미있었어요.", "내일 갈 거예요.", "친구가 많이 왔어요."],
      "왜 = mengapa; 모임 = pertemuan. Jawaban berisi alasan dengan -아서/어서: 감기에 걸려서 (karena masuk angin) 못 갔어요 (tidak bisa datang).",
    ],
    [
      "이 옷 입어 봐도 돼요?",
      ["네, 저쪽에서 입어 보세요.", "네, 옷을 입었어요.", "아니요, 옷이 비싸요.", "아니요, 제가 입을게요."],
      "-아/어 봐도 돼요? = bolehkah saya mencoba…? (입다 = memakai baju). Penjual mengizinkan: 저쪽에서 입어 보세요 = silakan coba di sebelah sana.",
    ],
  ]),
];

// ---------- 듣기: 이어지는 말 고르기 ----------

const next = listen(L_NEXT, "이어지는 말을 고르십시오.");

const nexts: Question[] = [
  ...next(1, [
    [
      "안녕히 가세요.",
      ["안녕히 계세요.", "어서 오세요.", "잘 먹겠습니다.", "축하합니다."],
      "안녕히 가세요 diucapkan kepada orang yang pergi. Orang yang pergi menjawab 안녕히 계세요 (selamat tinggal, kepada yang tetap tinggal).",
    ],
    [
      "도와주셔서 감사합니다.",
      ["아니에요.", "미안합니다.", "실례합니다.", "안녕히 주무세요."],
      "감사합니다 = terima kasih. Jawaban sopan: 아니에요 (sama-sama, tidak apa-apa). 미안합니다 = maaf.",
    ],
    [
      "많이 드세요.",
      ["잘 먹겠습니다.", "잘 먹었습니다.", "어서 오세요.", "처음 뵙겠습니다."],
      "많이 드세요 = silakan makan yang banyak (sebelum makan). Jawabannya 잘 먹겠습니다 (saya akan makan dengan senang). 잘 먹었습니다 diucapkan sesudah makan.",
    ],
  ]),
  ...next(2, [
    [
      "늦어서 죄송합니다.",
      ["괜찮아요. 저도 방금 왔어요.", "천만에요. 또 오세요.", "네, 반갑습니다.", "축하해요. 정말 잘됐어요."],
      "늦어서 죄송합니다 = maaf terlambat. Tanggapan: 괜찮아요 (tidak apa-apa), 저도 방금 왔어요 (saya juga baru datang). 천만에요 menjawab ucapan terima kasih.",
    ],
    [
      "처음 뵙겠습니다. 김수진입니다.",
      ["반갑습니다. 저는 이민호입니다.", "오랜만이에요. 잘 지냈어요?", "다녀오겠습니다.", "괜찮습니다. 걱정하지 마세요."],
      "처음 뵙겠습니다 = salam saat pertama kali bertemu. Tanggapan: 반갑습니다 (senang bertemu) lalu memperkenalkan diri. 오랜만이에요 untuk orang yang lama tidak bertemu.",
    ],
    [
      "여보세요. 거기 민수 씨 집이지요?",
      ["네, 그런데요. 누구세요?", "네, 민수 씨를 만났어요.", "아니요, 집이 커요.", "네, 전화를 했어요."],
      "여보세요 = halo (di telepon); -지요? = meminta konfirmasi 'benar, kan?'. Jawaban 네, 그런데요 (ya, betul) lalu bertanya siapa yang menelepon.",
    ],
  ]),
  ...next(3, [
    [
      "오늘 저녁은 제가 살게요.",
      ["고마워요. 다음에는 제가 살게요.", "미안해요. 제가 늦었어요.", "축하해요. 정말 잘됐네요.", "괜찮아요. 걱정하지 마세요."],
      "사다 = membeli/mentraktir; -(으)ㄹ게요 = janji 'saya akan'. Orang yang ditraktir berterima kasih dan berjanji gantian mentraktir lain kali (다음에는).",
    ],
    [
      "할머니께서 편찮으셔서 병원에 입원하셨어요.",
      ["걱정되겠어요. 빨리 나으시면 좋겠네요.", "정말 잘됐네요. 축하드려요.", "괜찮아요. 저도 방금 왔어요.", "고마워요. 잘 먹을게요."],
      "편찮으시다 = sakit (bentuk hormat); 입원하다 = dirawat di rumah sakit. Tanggapan yang tepat menunjukkan simpati: 걱정되겠어요 (pasti khawatir), 빨리 나으시면 = semoga cepat sembuh.",
    ],
    [
      "짐이 무거워 보이네요. 제가 들어 드릴까요?",
      ["괜찮아요. 생각보다 가벼워요.", "네, 들어 보세요.", "아니요, 잘 들려요.", "네, 들어가세요."],
      "들어 드릴까요? = bolehkah saya bawakan? (들다 = mengangkat). Penolakan sopan: 괜찮아요, 생각보다 가벼워요 (lebih ringan dari dugaan). 잘 들려요 (terdengar jelas) berasal dari 듣다, pengecoh bunyi.",
    ],
  ]),
];

// ---------- 듣기: 장소 고르기 ----------

const place = listen(L_PLACE, "여기는 어디입니까?");

const places: Question[] = [
  ...place(1, [
    [
      "남자: 이 바지 얼마예요? 여자: 이만 원이에요. 남자: 그럼 이거 주세요.",
      ["옷 가게", "빵집", "꽃집", "서점"],
      "바지 = celana; 얼마예요 = berapa harganya. Membeli celana terjadi di 옷 가게 (toko pakaian).",
    ],
    [
      "여자: 어떤 책을 찾으세요? 남자: 한국어 사전 있어요? 여자: 네, 저쪽에 있어요.",
      ["서점", "약국", "식당", "우체국"],
      "책 = buku; 사전 = kamus; 찾으세요 = mencari. Tempatnya 서점 (toko buku).",
    ],
    [
      "남자: 뭐 드릴까요? 여자: 비빔밥 하나하고 물 좀 주세요.",
      ["식당", "은행", "학교", "병원"],
      "뭐 드릴까요? = mau pesan apa? Memesan 비빔밥 (nasi campur) terjadi di 식당 (rumah makan).",
    ],
  ]),
  ...place(2, [
    [
      "여자: 이 상자를 일본에 보내고 싶어요. 남자: 저울 위에 올려 주세요. 비행기로 보내실 거예요?",
      ["우체국", "공항", "편의점", "도서관"],
      "상자 = kotak/paket; 보내다 = mengirim; 저울 = timbangan. Mengirim paket ke luar negeri dilakukan di 우체국 (kantor pos). 비행기로 = lewat pos udara, bukan berarti di bandara.",
    ],
    [
      "남자: 손님, 어디까지 가세요? 여자: 서울역으로 가 주세요. 남자: 네, 안전벨트 매 주세요.",
      ["택시", "호텔", "공항", "주차장"],
      "손님 = penumpang/tamu; 어디까지 가세요? = mau ke mana?; 안전벨트 = sabuk pengaman. Sopir bertanya tujuan di dalam 택시.",
    ],
    [
      "여자: 머리를 어떻게 해 드릴까요? 남자: 너무 길어서요. 짧게 잘라 주세요.",
      ["미용실", "세탁소", "사진관", "옷 가게"],
      "머리 = rambut; 짧게 잘라 주세요 = tolong potong pendek. Tempatnya 미용실 (salon).",
    ],
  ]),
  ...place(3, [
    [
      "남자: 여권하고 비행기 표를 보여 주세요. 여자: 여기 있어요. 창가 자리로 주실 수 있어요? 남자: 네, 가방은 여기에 올려 주세요.",
      ["공항", "여행사", "기차역", "은행"],
      "여권 = paspor; 비행기 표 = tiket pesawat; 창가 자리 = kursi dekat jendela. Menunjukkan paspor, memilih kursi, dan menaruh koper adalah check-in di 공항 (bandara). Di 여행사 tiket dibeli, bukan diperiksa.",
    ],
    [
      "여자: 이 약은 하루에 세 번, 식사 후에 드세요. 남자: 네, 알겠습니다. 모두 얼마예요?",
      ["약국", "병원", "식당", "편의점"],
      "약 = obat; 하루에 세 번 = tiga kali sehari; 식사 후에 = sesudah makan. Menjelaskan cara minum obat lalu membayar terjadi di 약국 (apotek), bukan di ruang dokter.",
    ],
    [
      "남자: 이 양복 좀 깨끗하게 해 주세요. 언제 찾으러 오면 돼요? 여자: 내일 오후에 오시면 돼요.",
      ["세탁소", "옷 가게", "미용실", "사진관"],
      "양복 = jas; 깨끗하게 해 주세요 = tolong dibersihkan; 찾으러 오다 = datang mengambil. Pakaian dibersihkan lalu diambil besok: 세탁소 (binatu).",
    ],
  ]),
];

// ---------- 듣기: 화제 고르기 ----------

const topicL = listen(L_TOPIC, "무엇에 대해 말하고 있습니까?");

const topicsL: Question[] = [
  ...topicL(1, [
    [
      "여자: 누나가 있어요? 남자: 아니요, 형하고 동생이 있어요.",
      ["가족", "친구", "나이", "직업"],
      "누나 = kakak perempuan (bagi laki-laki), 형 = kakak laki-laki (bagi laki-laki), 동생 = adik. Semuanya anggota 가족 (keluarga).",
    ],
    [
      "남자: 오늘 몇 월 며칠이에요? 여자: 삼월 십오 일이에요.",
      ["날짜", "시간", "주소", "요일"],
      "몇 월 며칠 = bulan apa tanggal berapa. Topiknya 날짜 (tanggal). 요일 adalah nama hari (Senin, Selasa…).",
    ],
    [
      "여자: 무슨 운동을 좋아해요? 남자: 저는 축구를 좋아해요. 여자: 저는 수영을 좋아해요.",
      ["운동", "음식", "계절", "쇼핑"],
      "운동 = olahraga; 축구 = sepak bola; 수영 = renang. Topiknya 운동.",
    ],
  ]),
  ...topicL(2, [
    [
      "남자: 지금 밖에 비가 와요? 여자: 아니요, 그런데 바람이 많이 불고 추워요.",
      ["날씨", "계절", "옷", "장소"],
      "비가 오다 = hujan; 바람이 불다 = angin bertiup; 춥다 = dingin. Semuanya tentang 날씨 (cuaca) saat ini, bukan 계절 (musim).",
    ],
    [
      "여자: 시간이 있을 때 뭐 해요? 남자: 저는 사진 찍는 걸 좋아해서 자주 공원에 가요.",
      ["취미", "운동", "약속", "여행"],
      "시간이 있을 때 = saat ada waktu luang; 사진을 찍다 = memotret. Kegiatan waktu luang = 취미 (hobi).",
    ],
    [
      "남자: 무슨 일을 하세요? 여자: 저는 병원에서 일해요. 간호사예요.",
      ["직업", "건강", "고향", "주말"],
      "무슨 일을 하세요? = apa pekerjaan Anda?; 간호사 = perawat. Topiknya 직업 (pekerjaan).",
    ],
  ]),
  ...topicL(3, [
    [
      "여자: 이번 방학에 어디에 갈 거예요? 남자: 제주도에 가서 바다를 보고 싶어요. 비행기 표도 벌써 샀어요.",
      ["여행", "숙제", "고향", "교통"],
      "방학 = liburan sekolah; 바다 = laut; 비행기 표 = tiket pesawat. Mereka membicarakan rencana 여행 (perjalanan wisata).",
    ],
    [
      "남자: 이 아파트는 지하철역에서 가까워서 좋아요. 여자: 그런데 방이 좀 좁지 않아요? 남자: 네, 그래서 다른 곳도 보려고 해요.",
      ["집", "교통", "가구", "회사"],
      "아파트 = apartemen; 가까워서 = karena dekat; 방이 좁다 = kamarnya sempit. Stasiun disebut hanya sebagai kelebihan apartemen, jadi topik utamanya 집 (rumah/tempat tinggal).",
    ],
    [
      "여자: 저는 매일 아침 채소하고 과일을 먹어요. 그리고 밤에는 일찍 자요. 남자: 그래서 감기에 잘 안 걸리는군요.",
      ["건강", "음식", "시간", "날씨"],
      "채소 = sayur; 일찍 자다 = tidur cepat; 감기에 안 걸리다 = tidak masuk angin. Makanan dan tidur disebut sebagai cara menjaga 건강 (kesehatan).",
    ],
  ]),
];

// ---------- 듣기: 그림 고르기 ----------

const picture = listen(L_PICTURE, "대화를 듣고 알맞은 그림을 고르십시오. (Isi gambar dijelaskan dengan kata-kata.)");

const pictures: Question[] = [
  ...picture(1, [
    [
      "남자: 사과 좀 주세요. 여자: 몇 개 드릴까요? 남자: 세 개 주세요.",
      ["Seorang pria membeli apel dari penjual wanita.", "Seorang wanita membeli apel dari penjual pria.", "Pria dan wanita makan apel bersama di meja.", "Seorang pria memetik apel di kebun."],
      "Pria berkata 사과 좀 주세요 (tolong beri saya apel) dan wanita bertanya 몇 개 드릴까요? (mau berapa buah?). Jadi pria pembeli, wanita penjual.",
    ],
    [
      "여자: 좀 더워요. 창문 좀 열어 주세요. 남자: 네, 열게요.",
      ["Pria membuka jendela untuk wanita.", "Wanita membuka jendela sendiri.", "Pria menutup jendela.", "Pria membuka pintu untuk wanita."],
      "창문 = jendela; 열어 주세요 = tolong bukakan; 열게요 = akan saya buka. Pria yang membuka jendela.",
    ],
    [
      "남자: 지금 뭐 해요? 여자: 책을 읽어요. 아주 재미있어요.",
      ["Wanita sedang membaca buku.", "Wanita sedang menulis surat.", "Pria sedang membaca buku.", "Wanita sedang membeli buku di toko."],
      "책을 읽어요 = sedang membaca buku, diucapkan oleh wanita.",
    ],
  ]),
  ...picture(2, [
    [
      "여자: 이 우산 누구 거예요? 남자: 아, 제 거예요. 감사합니다.",
      ["Wanita menyerahkan payung kepada pria.", "Pria menyerahkan payung kepada wanita.", "Pria dan wanita memakai satu payung saat hujan.", "Wanita membeli payung di toko."],
      "우산 = payung; 누구 거예요? = milik siapa?; 제 거예요 = milik saya. Wanita memegang payung dan mengembalikannya kepada pria pemiliknya.",
    ],
    [
      "남자: 손님, 이 구두 어떠세요? 여자: 좀 작아요. 더 큰 거 있어요?",
      ["Wanita mencoba sepatu di toko, dilayani pegawai pria.", "Pria mencoba sepatu, dilayani pegawai wanita.", "Wanita memilih tas di toko.", "Wanita membayar sepatu di kasir."],
      "구두 = sepatu; 좀 작아요 = agak kecil; 더 큰 거 = yang lebih besar. Wanita sedang mencoba sepatu, pria pegawai toko (memanggilnya 손님).",
    ],
    [
      "여자: 저, 사진 좀 찍어 주시겠어요? 남자: 네, 좋아요. 하나, 둘, 셋!",
      ["Pria memotret wanita.", "Wanita memotret pria.", "Pria dan wanita berswafoto bersama.", "Pria memperbaiki kamera wanita."],
      "사진 좀 찍어 주시겠어요? = maukah Anda memotret saya? Pria setuju dan menghitung 하나, 둘, 셋 (satu, dua, tiga) sambil memotret.",
    ],
  ]),
  ...picture(3, [
    [
      "남자: 짐이 많네요. 제가 하나 들어 드릴까요? 여자: 고마워요. 그럼 이 상자 좀 부탁해요.",
      ["Pria membawakan sebuah kotak, wanita membawa tas lainnya.", "Wanita membawakan kotak untuk pria.", "Pria dan wanita membuka kotak bersama.", "Pria mengirim kotak di kantor pos."],
      "짐 = barang bawaan; 들어 드릴까요? = boleh saya bawakan?; 상자 좀 부탁해요 = tolong (bawakan) kotak ini. Pria membawa kotak milik wanita.",
    ],
    [
      "여자: 여기에 자전거를 세우면 안 돼요. 남자: 아, 죄송합니다. 그럼 어디에 세워요? 여자: 저기 자전거 주차장에 세우세요.",
      ["Wanita menunjuk tempat parkir, pria memegang sepedanya.", "Pria menunjuk tempat parkir, wanita memegang sepedanya.", "Pria dan wanita bersepeda bersama di taman.", "Pria sedang memperbaiki sepeda di bengkel."],
      "세우다 = memarkir; -(으)면 안 돼요 = tidak boleh; 저기 … 세우세요 = parkir di sana. Pria pemilik sepeda, wanita menunjukkan tempat parkir.",
    ],
    [
      "남자: 혹시 강아지 못 보셨어요? 하얀색이고 작아요. 여자: 아까 저 공원 앞에서 봤어요.",
      ["Pria mencari anjingnya, wanita menunjuk ke arah taman.", "Wanita mencari anjingnya, pria menunjuk ke arah taman.", "Pria dan wanita bermain dengan anjing putih di taman.", "Pria membeli anak anjing di toko hewan."],
      "강아지 = anak anjing; 못 보셨어요? = apakah Anda melihat?; 아까 = tadi; 저 공원 앞 = di depan taman itu. Pria kehilangan anjing, wanita menunjukkan arah taman.",
    ],
  ]),
];

// ---------- 듣기: 내용과 같은 것 고르기 ----------

const matchL = listen(L_MATCH, "들은 내용과 같은 것을 고르십시오.");

const matchesL: Question[] = [
  ...matchL(1, [
    [
      "남자: 수미 씨, 어디에 가요? 여자: 시장에 가요. 과일을 사요. 남자: 그래요? 저도 같이 가요.",
      ["두 사람은 같이 시장에 가요.", "여자는 과일을 팔아요.", "남자는 혼자 시장에 가요.", "여자는 시장에서 옷을 사요."],
      "시장 = pasar; 과일을 사요 = membeli buah; 저도 같이 가요 = saya juga ikut. Jadi keduanya pergi ke pasar bersama.",
    ],
    [
      "여자: 민수 씨는 몇 살이에요? 남자: 스물두 살이에요. 여자: 저도 스물두 살이에요.",
      ["두 사람은 나이가 같아요.", "남자는 스물세 살이에요.", "여자가 남자보다 나이가 많아요.", "여자는 스물한 살이에요."],
      "몇 살 = umur berapa; 스물두 살 = 22 tahun; 저도 = saya juga. Umur keduanya sama (나이가 같아요).",
    ],
    [
      "남자: 아침에 뭐 먹었어요? 여자: 빵하고 우유를 먹었어요. 민수 씨는요? 남자: 저는 아무것도 안 먹었어요.",
      ["남자는 아침을 안 먹었어요.", "여자는 밥을 먹었어요.", "두 사람은 같이 아침을 먹었어요.", "여자는 우유를 안 마셨어요."],
      "아무것도 안 먹었어요 = tidak makan apa pun. Wanita makan 빵 (roti) dan 우유 (susu), bukan nasi.",
    ],
  ]),
  ...matchL(2, [
    [
      "여자: 이번 주 토요일에 우리 집에서 파티를 해요. 올 수 있어요? 남자: 미안해요. 토요일에는 아르바이트가 있어요. 여자: 그럼 다음에 같이 놀아요.",
      ["남자는 토요일에 일을 해요.", "파티는 일요일에 해요.", "남자는 파티에 갈 거예요.", "여자는 토요일에 아르바이트를 해요."],
      "아르바이트 = kerja paruh waktu; 올 수 있어요? = bisa datang? Pria tidak bisa datang karena hari Sabtu ia bekerja.",
    ],
    [
      "남자: 이 근처에 은행이 있어요? 여자: 네, 저 편의점 옆에 있어요. 걸어서 오 분쯤 걸려요. 남자: 감사합니다.",
      ["은행은 편의점 옆에 있어요.", "은행까지 버스를 타야 해요.", "여자는 은행에서 일해요.", "은행까지 걸어서 십오 분 걸려요."],
      "근처 = sekitar; 옆 = sebelah; 걸어서 오 분쯤 = sekitar lima menit jalan kaki. Bank ada di sebelah minimarket (편의점).",
    ],
    [
      "여자: 어제 산 바지가 좀 커요. 바꿀 수 있어요? 남자: 네, 영수증 있으세요? 여자: 네, 여기 있어요. 작은 걸로 주세요.",
      ["여자는 작은 바지로 바꾸려고 해요.", "여자는 오늘 바지를 샀어요.", "여자는 영수증이 없어요.", "바지가 너무 작아요."],
      "바꾸다 = menukar; 영수증 = struk; 작은 걸로 = dengan yang kecil. Celananya kebesaran, jadi wanita ingin menukarnya dengan ukuran kecil. Ia membelinya 어제 (kemarin).",
    ],
  ]),
  ...matchL(3, [
    [
      "남자: 다음 주 금요일에 회의가 있지요? 여자: 아니요, 사장님이 출장을 가셔서 목요일로 바뀌었어요. 남자: 그래요? 그럼 자료를 수요일까지 준비해야겠네요.",
      ["회의 날짜가 목요일로 바뀌었어요.", "회의는 원래 수요일이었어요.", "남자는 출장을 가요.", "여자가 자료를 준비할 거예요."],
      "회의 = rapat; 출장 = perjalanan dinas; -로 바뀌었어요 = berubah menjadi. Rapat yang semula Jumat dipindah ke Kamis karena direktur (사장님) dinas. Prianya yang akan menyiapkan bahan.",
    ],
    [
      "여자: 요즘 퇴근 후에 요리를 배우고 있어요. 남자: 어디에서 배워요? 여자: 회사 근처 문화 센터에서요. 일주일에 두 번 가는데 정말 재미있어요. 남자: 저도 배우고 싶네요.",
      ["여자는 일주일에 두 번 요리를 배워요.", "여자는 출근 전에 요리를 배워요.", "남자는 문화 센터에서 일해요.", "남자는 요리를 가르쳐요."],
      "퇴근 후 = sesudah pulang kerja; 일주일에 두 번 = dua kali seminggu; -는데 menghubungkan keterangan latar. Pengecoh 출근 전에 (sebelum berangkat kerja) bertentangan dengan 퇴근 후에.",
    ],
    [
      "남자: 이 책 언제까지 돌려줘야 해요? 여자: 이 주일 후에 돌려주시면 돼요. 그런데 다른 사람이 기다리고 있어서 더 빌릴 수는 없어요. 남자: 네, 알겠습니다.",
      ["남자는 책을 더 오래 빌릴 수 없어요.", "남자는 책을 돌려주러 왔어요.", "책은 일주일 후에 돌려줘야 해요.", "여자는 그 책을 기다리고 있어요."],
      "돌려주다 = mengembalikan; 이 주일 = dua minggu; 더 빌릴 수 없어요 = tidak bisa diperpanjang. Peminjaman tidak bisa diperpanjang karena ada orang lain yang menunggu buku itu.",
    ],
  ]),
];

// ---------- 듣기: 중심 생각 고르기 ----------

const mainL = listen(L_MAIN, "여자의 중심 생각을 고르십시오.");
const MAN = "남자의 중심 생각을 고르십시오.";

const mainsL: Question[] = [
  ...mainL(1, [
    [
      "남자: 우리 버스 타고 갈까요? 여자: 오늘은 날씨가 좋아요. 걸어서 가요. 걸으면 기분이 좋아요.",
      ["날씨가 좋아서 걸어가고 싶어요.", "버스를 타고 가고 싶어요.", "오늘은 날씨가 나빠요.", "집에 있고 싶어요."],
      "걸어서 가요 = ayo jalan kaki; 기분이 좋다 = perasaan senang. Wanita ingin berjalan kaki karena cuacanya bagus.",
    ],
    [
      "여자: 민수 씨, 점심 먹었어요? 남자: 아니요, 바빠서 못 먹었어요. 여자: 바빠도 밥은 꼭 먹어야 해요.",
      ["바빠도 식사를 해야 해요.", "바쁘면 밥을 안 먹어도 돼요.", "같이 점심을 먹고 싶어요.", "남자는 일을 더 해야 해요."],
      "-아도/어도 = walaupun; 꼭 = pasti/harus; -아야/어야 해요 = harus. Pendapat wanita: walaupun sibuk, harus tetap makan.",
    ],
    [
      "남자: 그 영화 봤어요? 여자: 네, 봤어요. 그런데 너무 길어서 재미없었어요. 저는 짧은 영화가 좋아요.",
      ["짧은 영화가 더 좋아요.", "긴 영화가 재미있어요.", "그 영화를 다시 보고 싶어요.", "남자와 영화를 보고 싶어요."],
      "너무 길어서 = karena terlalu panjang; 짧다 = pendek. Wanita lebih suka film yang pendek.",
    ],
  ]),
  ...mainL(2, [
    [
      "남자: 휴대폰으로 책을 읽으니까 편해요. 여자: 그래도 저는 종이책이 더 좋아요. 눈도 덜 아프고 내용도 잘 기억나요.",
      ["종이책으로 읽는 것이 더 좋아요.", "휴대폰으로 책을 읽으면 편해요.", "책을 많이 읽어야 해요.", "눈이 아프면 병원에 가야 해요."],
      "종이책 = buku cetak; 덜 아프다 = tidak begitu sakit; 기억나다 = teringat. Pilihan '휴대폰으로… 편해요' adalah pendapat pria, bukan wanita.",
    ],
    [
      "여자: 주말에 뭐 할 거예요? 남자: 피곤해서 집에서 쉬려고요. 여자: 피곤할 때는 가까운 공원에서 산책하는 게 더 좋아요. 기분도 좋아지고요.",
      ["피곤할 때 산책을 하면 좋아요.", "주말에는 집에서 쉬어야 해요.", "공원은 집에서 멀어요.", "주말에 같이 운동하고 싶어요."],
      "산책하다 = berjalan-jalan santai; 피곤할 때 = saat lelah; 기분이 좋아지다 = perasaan menjadi lebih baik. Menurut wanita, saat lelah lebih baik jalan-jalan di taman daripada di rumah saja.",
    ],
    [
      "남자: 한국어 단어가 너무 많아서 외우기 힘들어요. 여자: 한 번에 많이 외우지 말고 매일 조금씩 외워 보세요. 그게 더 오래 기억나요.",
      ["단어는 매일 조금씩 외우는 것이 좋아요.", "단어를 한 번에 많이 외워야 해요.", "한국어 단어는 쉬워요.", "단어보다 문법이 더 중요해요."],
      "외우다 = menghafal; 한 번에 = sekaligus; 조금씩 = sedikit demi sedikit; -지 말고 = jangan …, tetapi. Saran wanita: hafalkan sedikit setiap hari.",
    ],
  ]),
  ...mainL(3, [
    [
      "남자: 친구 생일에 뭘 선물할지 모르겠어요. 여자: 친구한테 필요한 걸 직접 물어보는 게 어때요? 비싼 선물보다 필요한 걸 받는 게 더 기쁠 거예요.",
      ["친구에게 필요한 것을 선물하는 것이 좋아요.", "생일 선물은 비싸야 해요.", "선물은 직접 만드는 게 좋아요.", "생일에는 선물을 안 줘도 돼요."],
      "필요하다 = perlu/butuh; 물어보다 = menanyakan; 비싼 선물보다 = daripada hadiah mahal. Inti pendapat wanita: hadiah yang dibutuhkan lebih menyenangkan.",
    ],
    [
      "여자: 아이가 매일 게임만 해서 걱정이에요. 남자: 무조건 못 하게 하면 더 하고 싶어할 거예요. 하루에 한 시간 정도로 게임 시간을 정해 주는 게 좋아요.",
      ["게임 시간을 정해 주는 것이 좋아요.", "아이가 게임을 못 하게 해야 해요.", "게임은 아이에게 좋아요.", "아이와 같이 게임을 해야 해요."],
      "무조건 = sama sekali/tanpa syarat; 못 하게 하다 = melarang; 시간을 정하다 = menentukan waktu. Pria menyarankan membatasi waktu, bukan melarang.",
      MAN,
    ],
    [
      "남자: 회사가 너무 멀어서 이사를 할까 생각 중이에요. 여자: 이사하면 돈이 많이 들잖아요. 지하철에서 책을 읽거나 공부하면 출퇴근 시간도 아깝지 않을 거예요.",
      ["출퇴근 시간을 잘 이용하면 이사하지 않아도 돼요.", "회사 근처로 빨리 이사해야 해요.", "지하철보다 버스가 더 편해요.", "이사할 때 돈이 많이 들지 않아요."],
      "이사하다 = pindah rumah; 돈이 들다 = memakan biaya; 출퇴근 = berangkat dan pulang kerja; 아깝지 않다 = tidak sia-sia. Wanita berpendapat pindah mahal, lebih baik memanfaatkan waktu perjalanan.",
    ],
  ]),
];

// ---------- 듣기: 긴 대화·담화 이해 ----------

const longL = shared(L_LONG, "audio");

const CALL_LIBRARY =
  "여자: 여보세요, 민준 씨. 저 지영이에요. 남자: 아, 지영 씨. 무슨 일이에요? 여자: 내일 오후에 같이 도서관에 갈 수 있어요? 다음 주에 시험이 있어서 같이 공부하고 싶어요. 남자: 좋아요. 그럼 두 시에 도서관 앞에서 만나요.";

const CAFETERIA =
  "학생 여러분, 안녕하십니까. 오늘 오후 세 시부터 학교 식당 공사가 있습니다. 그래서 오늘 저녁에는 학교 식당을 이용할 수 없습니다. 내일 아침부터는 다시 이용할 수 있습니다. 감사합니다.";

const LOST_BAG =
  "남자: 저, 실례합니다. 어제 지하철에 가방을 놓고 내렸어요. 여자: 어떤 가방이에요? 남자: 검은색 가방이고, 안에 노트북하고 지갑이 있어요. 여자: 잠깐만요. 이 가방이에요? 남자: 네, 맞아요! 정말 감사합니다.";

const HIKING =
  "저는 주말마다 집 근처에 있는 산에 올라갑니다. 처음에는 너무 힘들어서 중간에 자주 쉬었습니다. 그런데 몇 달 동안 계속 다니니까 이제는 한 시간이면 올라갈 수 있습니다. 산 위에서 마시는 커피는 정말 맛있습니다. 다음 달에는 친구들과 같이 더 높은 산에 가 보려고 합니다.";

const RESERVATION =
  "여자: 네, 한강 식당입니다. 남자: 안녕하세요. 내일 저녁 여섯 시에 네 명 예약한 김민수인데요. 친구 두 명이 더 와서 여섯 명으로 바꾸고 싶어요. 여자: 잠시만요. 여섯 시에는 자리가 없는데, 일곱 시는 괜찮으세요? 남자: 네, 그럼 일곱 시로 해 주세요.";

const NEIGHBOR =
  "제가 처음 한국에 왔을 때는 한국어를 잘 못해서 많이 힘들었습니다. 그때 옆집 할머니께서 매일 저에게 한국어를 가르쳐 주셨습니다. 시장에 같이 가서 물건 사는 방법도 알려 주셨습니다. 할머니 덕분에 지금은 한국 생활이 아주 즐겁습니다. 그래서 이번 주말에는 고마운 마음을 전하려고 직접 만든 음식을 가지고 할머니 댁에 갈 생각입니다.";

const longsL: Question[] = [
  ...longL(1, CALL_LIBRARY, [
    [
      "여자가 왜 전화했는지 고르십시오.",
      ["같이 공부하려고", "시험이 끝나서", "책을 빌리려고", "약속을 취소하려고"],
      "-(으)려고 = untuk/dengan maksud. Wanita menelepon karena 같이 공부하고 싶어요 (ingin belajar bersama) untuk ujian minggu depan.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["두 사람은 내일 두 시에 만나요.", "남자가 여자에게 전화했어요.", "두 사람은 오늘 도서관에 가요.", "여자는 시험이 끝났어요."],
      "내일 오후 = besok sore; 두 시에 도서관 앞에서 = jam dua di depan perpustakaan. Yang menelepon adalah wanita, dan ujiannya 다음 주 (minggu depan).",
    ],
  ]),
  ...longL(1, CAFETERIA, [
    [
      "무엇에 대한 안내인지 고르십시오.",
      ["식당을 이용할 수 없는 시간", "수업 시간이 바뀐 것", "시험 날짜", "도서관 공사"],
      "안내 = pengumuman; 공사 = pekerjaan perbaikan/konstruksi; 이용할 수 없습니다 = tidak dapat digunakan. Pengumuman tentang kantin sekolah yang tutup karena perbaikan.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["내일 아침에는 식당을 이용할 수 있어요.", "공사는 오전에 시작해요.", "오늘 저녁에 식당이 문을 열어요.", "공사는 일주일 동안 해요."],
      "내일 아침부터 다시 = mulai besok pagi lagi. Perbaikan mulai 오후 세 시 (jam tiga sore), jadi malam ini kantin tutup.",
    ],
  ]),
  ...longL(2, LOST_BAG, [
    [
      "남자가 여기에 온 이유를 고르십시오.",
      ["잃어버린 가방을 찾으려고", "새 가방을 사려고", "지하철 표를 사려고", "노트북을 고치려고"],
      "놓고 내렸어요 = tertinggal saat turun. Pria datang untuk mencari tasnya yang tertinggal di kereta.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["남자는 가방을 찾았어요.", "가방은 하얀색이에요.", "가방 안에 휴대폰이 있어요.", "남자는 오늘 가방을 잃어버렸어요."],
      "네, 맞아요! = ya, betul! Tasnya ditemukan. Tasnya 검은색 (hitam), isinya 노트북 dan 지갑 (dompet), dan tertinggal 어제 (kemarin).",
    ],
  ]),
  ...longL(2, HIKING, [
    [
      "무엇에 대해 이야기하고 있는지 고르십시오.",
      ["주말에 하는 등산", "좋아하는 커피", "친구와 한 여행", "건강에 좋은 음식"],
      "산에 올라가다 = mendaki gunung (등산). Seluruh cerita tentang kebiasaan mendaki setiap akhir pekan; kopi hanya detail.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["지금은 한 시간이면 산에 올라갈 수 있어요.", "처음부터 산에 쉽게 올라갔어요.", "평일마다 산에 가요.", "다음 달에 혼자 높은 산에 갈 거예요."],
      "한 시간이면 = cukup satu jam; 처음에는 힘들어서 = awalnya berat. Ia naik gunung 주말마다 (setiap akhir pekan) dan bulan depan pergi 친구들과 (dengan teman-teman).",
    ],
  ]),
  ...longL(3, RESERVATION, [
    [
      "남자가 전화한 이유를 고르십시오.",
      ["예약을 바꾸려고", "예약을 취소하려고", "식당 위치를 물어보려고", "음식을 주문하려고"],
      "예약하다 = memesan tempat; 여섯 명으로 바꾸고 싶어요 = ingin mengubah menjadi enam orang. Pria ingin mengubah reservasi, bukan membatalkan.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["남자는 내일 일곱 시에 식당에 갈 거예요.", "식당에 여섯 시 자리가 있어요.", "처음 예약은 여섯 명이었어요.", "남자는 오늘 저녁에 식당에 가요."],
      "-는데 menunjukkan latar: 여섯 시에는 자리가 없는데 = jam enam tidak ada tempat, (jadi) bagaimana jam tujuh? Pria setuju 일곱 시로 해 주세요. Reservasi awal 네 명 (empat orang).",
    ],
  ]),
  ...longL(3, NEIGHBOR, [
    [
      "이 사람이 왜 이 이야기를 하고 있는지 고르십시오.",
      ["도와준 할머니에게 고마운 마음을 이야기하려고", "한국어 공부 방법을 소개하려고", "시장에서 물건 사는 방법을 알려 주려고", "한국 음식 만드는 방법을 설명하려고"],
      "덕분에 = berkat; 고마운 마음 = rasa terima kasih. Inti cerita adalah rasa terima kasih kepada nenek tetangga yang membantunya, bukan cara belajar atau berbelanja.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["할머니께서 이 사람에게 한국어를 가르쳐 주셨어요.", "이 사람은 처음부터 한국어를 잘했어요.", "할머니는 이 사람과 같은 집에 살아요.", "이 사람은 지난 주말에 할머니께 음식을 드렸어요."],
      "옆집 = rumah sebelah (bukan serumah); 가르쳐 주셨습니다 = telah mengajari. Ia akan membawa makanan 이번 주말 (akhir pekan ini), bukan minggu lalu.",
    ],
  ]),
];

// ---------- 읽기: 화제 고르기 ----------

const topicR = read(R_TOPIC, "무엇에 대한 이야기입니까?");

const topicsR: Question[] = [
  ...topicR(1, [
    ["저는 스무 살입니다. 동생은 열여덟 살입니다.", ["나이", "주말", "이름", "생일"], "스무 살 = 20 tahun; 열여덟 살 = 18 tahun. Keduanya menyebut 나이 (umur)."],
    ["오늘은 월요일입니다. 내일은 화요일입니다.", ["요일", "날씨", "시간", "계절"], "월요일 = Senin; 화요일 = Selasa. Nama hari dalam seminggu = 요일."],
    ["사과는 천 원입니다. 바나나는 이천 원입니다.", ["가격", "맛", "장소", "취미"], "천 원 = 1.000 won; 이천 원 = 2.000 won. Teks menyebut harga = 가격."],
  ]),
  ...topicR(2, [
    ["저는 아침마다 수영을 합니다. 주말에는 테니스를 칩니다.", ["운동", "직업", "여행", "음식"], "수영 = renang; 테니스를 치다 = bermain tenis. Topiknya 운동 (olahraga)."],
    ["제 방에는 침대가 있습니다. 창문 옆에는 책상이 있습니다.", ["방", "공부", "학교", "선물"], "방 = kamar; 침대 = ranjang; 책상 = meja belajar. Teks menggambarkan isi kamar."],
    ["지난 주말에 부산에 갔습니다. 바다도 보고 생선회도 먹었습니다.", ["여행", "운동", "계절", "약속"], "바다 = laut; 생선회 = sashimi ikan. Pergi ke kota lain, melihat laut, dan mencicipi makanan khas = 여행 (wisata)."],
  ]),
  ...topicR(3, [
    ["저는 한국 회사에 다닙니다. 매일 외국 손님에게 이메일을 씁니다.", ["직업", "공부", "고향", "취미"], "회사에 다니다 = bekerja di perusahaan; 손님 = klien/tamu. Teks tentang pekerjaan = 직업."],
    ["기차는 빠르지만 비쌉니다. 버스는 느리지만 싸서 자주 탑니다.", ["교통", "여행", "계절", "주말"], "-지만 = tetapi; 느리다 = lambat; 타다 = naik. Membandingkan kereta dan bus = 교통 (transportasi). Harga hanya salah satu perbandingan."],
    ["어제부터 목이 아프고 기침이 납니다. 그래서 오늘은 회사에 가지 않고 쉬었습니다.", ["건강", "회사", "주말", "날씨"], "목이 아프다 = sakit tenggorokan; 기침이 나다 = batuk. Inti teks adalah kondisi tubuh = 건강 (kesehatan); kantor hanya akibatnya."],
  ]),
];

// ---------- 읽기: 빈칸에 알맞은 것 고르기 ----------

const blank = read(R_BLANK, "(　)에 들어갈 가장 알맞은 것을 고르십시오.");

const blanks: Question[] = [
  ...blank(1, [
    ["저는 학생입니다. 한국어(　) 공부합니다.", ["를", "가", "에", "와"], "Objek kata kerja 공부하다 ditandai 을/를. 한국어 berakhir vokal, jadi 를."],
    ["날씨가 덥습니다. 그래서 물을 (　).", ["마십니다", "읽습니다", "입습니다", "만납니다"], "덥다 = panas; 물 = air. Air diminum: 마시다 → 마십니다. 읽다 = membaca, 입다 = memakai, 만나다 = bertemu."],
    ["오늘은 제 생일입니다. 친구에게 (　)을 받았습니다.", ["선물", "학교", "주소", "시간"], "생일 = ulang tahun; 받다 = menerima. Saat ulang tahun menerima 선물 (hadiah)."],
  ]),
  ...blank(2, [
    ["공원에 갔습니다. 공원(　) 산책을 했습니다.", ["에서", "에", "을", "로"], "Tempat melakukan kegiatan ditandai 에서 (di). 에 dipakai untuk tujuan atau keberadaan (있다), bukan tempat kegiatan."],
    ["방이 너무 (　). 그래서 불을 켰습니다.", ["어둡습니다", "밝습니다", "넓습니다", "깨끗합니다"], "불을 켜다 = menyalakan lampu. Lampu dinyalakan karena kamar 어둡다 (gelap). 밝다 = terang."],
    ["주말에 시간이 (　) 같이 영화를 볼까요?", ["있으면", "있어서", "없지만", "없어서"], "-(으)면 = kalau. Ajakan -(으)ㄹ까요 tidak bisa didahului -아서/어서, dan 없지만/없어서 tidak logis untuk mengajak."],
  ]),
  ...blank(3, [
    ["비가 많이 (　) 우산을 샀습니다.", ["와서", "오면", "오지만", "오려고"], "-아서/어서 = karena (sebab di masa lampau). Hujan deras, karena itu membeli payung. -(으)면 (kalau) tidak cocok dengan kejadian lampau 샀습니다."],
    ["어제는 너무 (　) 일찍 잤습니다.", ["피곤했기 때문에", "피곤하면", "피곤하지만", "피곤하려고"], "-기 때문에 = karena. 피곤하다 = lelah; 일찍 자다 = tidur cepat. Karena lelah, tidur cepat."],
    ["이 식당은 음식은 (　) 너무 비싸서 자주 못 와요.", ["맛있는데", "맛있어서", "맛있으면", "맛있으니까"], "-는데 di sini menyatakan kontras (enak, tetapi…). Partikel 은 pada 음식은 juga memberi nuansa pertentangan dengan 비싸서 (karena mahal)."],
  ]),
];

// ---------- 읽기: 안내문·광고 이해 ----------

const notice = read(R_NOTICE, "다음을 읽고 맞지 않는 것을 고르십시오.");
const NOTICE_OK = "다음을 읽고 맞는 것을 고르십시오.";

const notices: Question[] = [
  ...notice(1, [
    [
      "지수 씨, 내일 학교 앞 카페에서 만나요.\n오후 두 시에 기다릴게요.\n— 민호",
      ["지수 씨가 민호 씨에게 문자를 보냈습니다.", "두 사람은 내일 만납니다.", "두 사람은 카페에서 만납니다.", "민호 씨는 오후 두 시에 카페에 갑니다."],
      "Soal meminta yang TIDAK sesuai. Pesan ditulis oleh 민호 (namanya di akhir) untuk 지수, jadi pengirimnya bukan 지수. 기다릴게요 = saya akan menunggu.",
    ],
    [
      "〈하나 빵집〉\n월요일~토요일 08:00~20:00\n일요일은 쉽니다.\n모든 빵 1,000원",
      ["일요일에도 빵을 살 수 있습니다.", "빵집은 아침 여덟 시에 엽니다.", "빵은 모두 천 원입니다.", "토요일에도 빵을 팝니다."],
      "Soal meminta yang TIDAK sesuai. 일요일은 쉽니다 = hari Minggu libur, jadi tidak bisa membeli roti hari Minggu. 모든 = semua.",
    ],
    [
      "〈영화표〉\n영화: 우리 집 고양이\n날짜: 5월 3일 (토)\n시간: 오후 3시\n자리: H열 12번\n가격: 12,000원",
      ["영화는 일요일에 봅니다.", "영화는 오후에 시작합니다.", "표는 만이천 원입니다.", "자리는 H열 12번입니다."],
      "Soal meminta yang TIDAK sesuai. (토) = 토요일 (Sabtu), bukan 일요일 (Minggu). 12,000원 = 만이천 원.",
    ],
  ]),
  ...notice(2, [
    [
      "〈엘리베이터 점검 안내〉\n3월 10일(수) 오전 10시~오후 2시\n엘리베이터를 이용할 수 없습니다.\n계단을 이용해 주십시오.\n— 행복아파트 관리사무소",
      ["점검은 오후 두 시에 시작합니다.", "점검하는 동안 계단을 이용해야 합니다.", "점검은 수요일에 합니다.", "관리사무소에서 이 안내문을 썼습니다."],
      "Soal meminta yang TIDAK sesuai. 점검 = pemeriksaan; 계단 = tangga. Pemeriksaan mulai 오전 10시 dan berakhir 오후 2시.",
    ],
    [
      "〈외국인 한국어 교실〉\n외국인이면 누구나 신청할 수 있습니다.\n매주 화요일, 목요일 저녁 7시\n장소: 시민 문화 센터 2층\n수업료: 무료 (책값 5,000원)",
      ["책도 돈을 내지 않고 받을 수 있습니다.", "일주일에 두 번 수업이 있습니다.", "수업은 문화 센터 2층에서 합니다.", "외국인은 누구나 신청할 수 있습니다."],
      "Soal meminta yang TIDAK sesuai. 수업료 무료 = biaya kelas gratis, tetapi 책값 5,000원 = buku harus dibayar 5.000 won.",
    ],
    [
      "〈메모〉\n수진 씨, 김 과장님께서 전화하셨어요.\n내일 회의가 오후 3시에서 4시로 바뀌었대요.\n회의 자료는 오늘까지 보내 달라고 하셨어요.\n— 민우",
      ["회의는 내일 오후 네 시에 합니다.", "수진 씨가 김 과장님께 전화했습니다.", "회의 자료는 내일까지 보내면 됩니다.", "민우 씨가 회의 시간을 바꿨습니다."],
      "Soal ini meminta yang SESUAI. -에서 -로 바뀌었대요 = katanya berubah dari … menjadi …. Rapat pindah ke jam 4. Yang menelepon adalah 김 과장님, dan bahan dikirim 오늘까지 (paling lambat hari ini).",
      NOTICE_OK,
    ],
  ]),
  ...notice(3, [
    [
      "〈분실물 안내〉\n어제 오후 3층 휴게실에서 검은색 지갑을 찾았습니다.\n지갑 주인은 1층 안내 데스크로 오십시오.\n신분증을 꼭 가지고 오셔야 합니다.\n찾아가는 시간: 평일 09:00~18:00",
      ["주말에도 지갑을 찾아갈 수 있습니다.", "지갑은 3층에서 발견되었습니다.", "지갑을 찾으려면 신분증이 필요합니다.", "지갑 주인은 1층으로 가야 합니다."],
      "Soal meminta yang TIDAK sesuai. 분실물 = barang hilang; 신분증 = kartu identitas; 평일 = hari kerja (Senin–Jumat). Dompet hanya bisa diambil pada hari kerja, bukan akhir pekan.",
    ],
    [
      "〈봄맞이 할인〉\n3월 한 달 동안 모든 운동화 30% 할인!\n두 켤레 이상 사시면 양말을 선물로 드립니다.\n※ 인터넷 주문은 할인되지 않습니다.",
      ["인터넷으로 사도 30% 할인을 받습니다.", "할인은 3월 한 달 동안만 합니다.", "운동화를 두 켤레 사면 양말을 받습니다.", "모든 운동화가 할인됩니다."],
      "Soal meminta yang TIDAK sesuai. 할인 = diskon; 켤레 = pasang (sepatu); 인터넷 주문은 할인되지 않습니다 = pesanan online tidak mendapat diskon.",
    ],
    [
      "〈사진 동아리 '찰칵' 회원 모집〉\n사진을 좋아하는 분이면 누구나 환영합니다.\n카메라가 없어도 휴대폰으로 참여할 수 있습니다.\n모임: 매달 첫째, 셋째 토요일\n신청: 3월 15일까지 이메일로",
      ["휴대폰만 있어도 동아리에 들어갈 수 있습니다.", "한 달에 네 번 모입니다.", "카메라가 꼭 있어야 합니다.", "직접 찾아가서 신청해야 합니다."],
      "Soal ini meminta yang SESUAI. 동아리 = klub; -아도/어도 = walaupun; 첫째, 셋째 토요일 = Sabtu pertama dan ketiga (dua kali sebulan). Pendaftaran lewat 이메일, bukan datang langsung.",
      NOTICE_OK,
    ],
  ]),
];

// ---------- 읽기: 내용과 같은 것 고르기 ----------

const matchR = read(R_MATCH, "다음의 내용과 같은 것을 고르십시오.");

const matchesR: Question[] = [
  ...matchR(1, [
    [
      "저는 매일 아침 일곱 시에 일어납니다. 그리고 버스를 타고 학교에 갑니다.",
      ["저는 버스로 학교에 갑니다.", "저는 아홉 시에 일어납니다.", "저는 걸어서 학교에 갑니다.", "저는 저녁에 학교에 갑니다."],
      "일곱 시 = jam tujuh; 버스를 타고 = naik bus. 버스로 = dengan bus, jadi sesuai.",
    ],
    [
      "제 친구는 일본 사람입니다. 친구는 한국 음식을 아주 좋아합니다.",
      ["친구는 한국 음식을 좋아합니다.", "친구는 한국 사람입니다.", "저는 일본 음식을 좋아합니다.", "친구는 한국 음식을 싫어합니다."],
      "일본 사람 = orang Jepang; 좋아하다 = suka, 싫어하다 = tidak suka. Teman suka makanan Korea.",
    ],
    [
      "오늘은 비가 옵니다. 그래서 집에서 영화를 봤습니다.",
      ["저는 오늘 집에 있었습니다.", "오늘은 날씨가 맑습니다.", "저는 극장에서 영화를 봤습니다.", "저는 오늘 밖에서 운동했습니다."],
      "비가 오다 = hujan; 그래서 = karena itu; 집에서 = di rumah. Karena hujan, ia menonton film di rumah, jadi ia ada di rumah.",
    ],
  ]),
  ...matchR(2, [
    [
      "저는 지난달에 새 아파트로 이사했습니다. 전에 살던 집보다 좁지만 회사에서 가까워서 좋습니다. 이제 걸어서 출근합니다.",
      ["새 집은 회사에서 가깝습니다.", "새 집은 전에 살던 집보다 넓습니다.", "저는 버스를 타고 출근합니다.", "저는 다음 달에 이사할 겁니다."],
      "이사하다 = pindah rumah; -보다 좁다 = lebih sempit dari; 출근하다 = berangkat kerja. Rumah baru dekat kantor sehingga ia berjalan kaki.",
    ],
    [
      "우리 동네에는 작은 서점이 하나 있습니다. 주인 아주머니가 친절하셔서 손님이 많습니다. 저도 한 달에 두세 번 그 서점에 갑니다.",
      ["서점 주인은 친절합니다.", "동네에 큰 서점이 있습니다.", "서점에는 손님이 별로 없습니다.", "저는 매일 서점에 갑니다."],
      "주인 = pemilik; 친절하다 = ramah; 한 달에 두세 번 = dua tiga kali sebulan. Tokonya kecil dan pelanggannya banyak.",
    ],
    [
      "저는 주말에 식당에서 아르바이트를 합니다. 일이 조금 힘들지만 맛있는 음식을 먹을 수 있어서 좋습니다. 돈을 모아서 여름에 여행을 갈 겁니다.",
      ["저는 여름에 여행을 가려고 돈을 모읍니다.", "저는 평일에 아르바이트를 합니다.", "식당 일은 아주 쉽습니다.", "저는 작년 여름에 여행을 갔습니다."],
      "돈을 모으다 = menabung; 여행을 갈 겁니다 = akan berwisata. Ia bekerja 주말 (akhir pekan), pekerjaannya 조금 힘들다 (agak berat).",
    ],
  ]),
  ...matchR(3, [
    [
      "제 동생은 어렸을 때부터 그림 그리기를 좋아했습니다. 그래서 지금 미술 대학에서 공부하고 있습니다. 다음 달에는 동생의 그림이 처음으로 전시회에 나갑니다. 가족 모두 전시회에 가기로 했습니다.",
      ["동생의 그림이 처음으로 전시회에 나갑니다.", "동생은 대학교에서 음악을 공부합니다.", "동생은 최근에 그림을 시작했습니다.", "가족들은 전시회에 가지 않을 겁니다."],
      "어렸을 때부터 = sejak kecil; 미술 = seni rupa; 전시회 = pameran; 처음으로 = untuk pertama kali; -기로 했습니다 = memutuskan untuk.",
    ],
    [
      "요즘 저는 출근할 때 한 정거장 전에 버스에서 내려서 회사까지 걸어갑니다. 처음에는 귀찮았지만 지금은 아침 공기가 상쾌해서 기분이 좋습니다. 걷기 시작한 후로 몸무게도 2킬로그램 줄었습니다.",
      ["걷기 시작한 후에 몸무게가 줄었습니다.", "저는 버스를 타지 않고 회사까지 걸어갑니다.", "처음부터 걷는 것이 즐거웠습니다.", "저는 퇴근할 때 한 정거장을 걷습니다."],
      "정거장 = halte; 귀찮다 = merepotkan/malas; 상쾌하다 = segar; 몸무게가 줄다 = berat badan turun. Ia tetap naik bus, hanya turun satu halte lebih awal saat berangkat kerja.",
    ],
    [
      "이 박물관은 월요일마다 문을 닫습니다. 다른 날에는 오전 9시부터 오후 6시까지 볼 수 있는데, 금요일에는 밤 9시까지 엽니다. 입장료는 없지만 특별 전시를 보려면 표를 사야 합니다.",
      ["금요일에는 밤에도 박물관에 갈 수 있습니다.", "박물관은 매일 문을 엽니다.", "특별 전시는 돈을 내지 않고 볼 수 있습니다.", "박물관에 들어가려면 입장료를 내야 합니다."],
      "문을 닫다 = tutup; 입장료 = tiket masuk; 특별 전시 = pameran khusus; -(으)려면 = kalau ingin. Hari Jumat buka sampai jam 9 malam. Masuk gratis, tetapi pameran khusus berbayar.",
    ],
  ]),
];

// ---------- 읽기: 순서 배열 ----------

const orders: Question[] = [
  order(
    1,
    ["저는 어제 시장에 갔습니다.", "시장에서 사과와 배를 샀습니다.", "그리고 집에 와서 가족과 같이 먹었습니다.", "사과가 아주 달고 맛있었습니다."],
    "Urutan kejadian: pergi ke pasar → membeli apel dan pir (배) → 그리고 (lalu) pulang dan makan bersama keluarga → kesan rasanya (달다 = manis).",
  ),
  order(
    1,
    ["저에게는 강아지가 한 마리 있습니다.", "이름은 초코입니다.", "초코는 산책을 아주 좋아합니다.", "그래서 저는 매일 저녁 초코와 공원에 갑니다."],
    "Mulai dari memperkenalkan anjing (한 마리 = seekor), lalu namanya, lalu kesukaannya. 그래서 (karena itu) menjadi akibat: setiap sore berjalan ke taman.",
  ),
  order(
    1,
    ["오늘은 친구의 생일입니다.", "저는 아침에 꽃집에 갔습니다.", "거기에서 예쁜 꽃을 샀습니다.", "저녁에 친구에게 그 꽃을 주었습니다."],
    "거기에서 (di sana) merujuk ke 꽃집 (toko bunga), dan 그 꽃 (bunga itu) merujuk ke bunga yang dibeli. Urutan waktu: 아침 (pagi) → 저녁 (malam).",
  ),
  order(
    2,
    ["저는 지난주에 감기에 걸렸습니다.", "열이 나고 목도 많이 아팠습니다.", "그래서 병원에 가서 약을 받았습니다.", "약을 먹고 푹 쉬니까 이제 괜찮습니다."],
    "감기에 걸리다 = masuk angin → gejala (열이 나다 = demam) → 그래서 ke rumah sakit → sesudah minum obat dan istirahat (푹 쉬다), sekarang sudah sehat.",
  ),
  order(
    2,
    ["저는 요즘 요리를 배우고 있습니다.", "처음에는 라면밖에 못 끓였습니다.", "하지만 지금은 김치찌개도 만들 수 있습니다.", "다음에는 친구들을 초대해서 음식을 대접할 겁니다."],
    "Topik dulu (belajar memasak). 처음에는 (awalnya) → 하지만 지금은 (tetapi sekarang) → 다음에는 (lain kali). -밖에 못 = hanya bisa; 대접하다 = menjamu.",
  ),
  order(
    2,
    ["우리 집 근처에 새 도서관이 생겼습니다.", "그 도서관에는 책이 아주 많습니다.", "또 조용한 공부방도 있습니다.", "그래서 저는 주말마다 거기에서 공부합니다."],
    "생기다 = muncul/dibuka. 그 도서관 (perpustakaan itu) merujuk ke kalimat pertama, 또 (selain itu) menambah kelebihan kedua, dan 그래서 menutup dengan akibatnya.",
  ),
  order(
    3,
    ["한국에서는 이사를 하면 이웃에게 떡을 나누어 줍니다.", "새 이웃과 인사를 하고 친해지기 위해서입니다.", "저도 지난달에 이사를 해서 떡을 준비했습니다.", "떡을 받은 이웃들이 반갑게 인사해 주어서 기뻤습니다."],
    "Mulai dari kebiasaan umum, lalu alasannya (-기 위해서입니다 = itu untuk…). 저도 (saya juga) menghubungkan ke pengalaman pribadi, dan kalimat terakhir menceritakan hasilnya.",
  ),
  order(
    3,
    ["저는 매일 아침 지하철을 타고 회사에 갑니다.", "그런데 오늘은 지하철이 고장 나서 한 시간이나 기다렸습니다.", "회사에 늦을 것 같아서 팀장님께 전화를 드렸습니다.", "팀장님께서는 걱정하지 말고 천천히 오라고 하셨습니다."],
    "Kebiasaan → 그런데 오늘은 (tetapi hari ini) ada masalah (고장 나다 = rusak) → karena akan terlambat (늦을 것 같아서) menelepon → jawaban ketua tim (-라고 하셨습니다 = berkata agar…).",
  ),
  order(
    3,
    ["사람들은 보통 물을 하루에 여덟 잔쯤 마시는 것이 좋다고 합니다.", "하지만 저는 물을 잘 안 마셔서 피부가 건조했습니다.", "그래서 책상 위에 물병을 놓고 자주 마시기 시작했습니다.", "그랬더니 한 달 후에 피부가 훨씬 좋아졌습니다."],
    "Pendapat umum (-다고 합니다 = katanya) → 하지만 keadaan saya (피부가 건조하다 = kulit kering) → 그래서 tindakan → 그랬더니 (setelah melakukan itu, ternyata) hasilnya.",
  ),
];

// ---------- 읽기: 중심 생각 고르기 ----------

const mainR = read(R_MAIN, "다음을 읽고 중심 생각을 고르십시오.");

const mainsR: Question[] = [
  ...mainR(1, [
    [
      "저는 아침밥을 꼭 먹습니다. 아침밥을 먹으면 힘이 납니다. 그래서 공부도 잘됩니다.",
      ["아침밥을 먹는 것이 좋습니다.", "아침밥은 맛이 없습니다.", "공부를 많이 하고 싶습니다.", "저녁밥을 일찍 먹어야 합니다."],
      "아침밥 = sarapan; 힘이 나다 = bertenaga; 잘되다 = berjalan lancar. Inti teks: sarapan itu baik.",
    ],
    [
      "저는 우리 동네 공원을 좋아합니다. 공원에는 나무와 꽃이 많습니다. 공원에서 걸으면 기분이 좋습니다.",
      ["동네 공원에 가는 것이 좋습니다.", "공원에 나무를 심고 싶습니다.", "꽃을 사고 싶습니다.", "공원은 집에서 멉니다."],
      "동네 = lingkungan rumah; 나무 = pohon; 걸으면 = kalau berjalan. Penulis senang pergi ke taman di dekat rumahnya.",
    ],
    [
      "저는 한국 친구가 많지 않습니다. 한국 친구를 사귀고 싶습니다. 그러면 한국어로 더 많이 말할 수 있습니다.",
      ["한국 친구를 사귀고 싶습니다.", "한국 친구가 아주 많습니다.", "한국어는 말하기가 쉽습니다.", "고향 친구가 보고 싶습니다."],
      "사귀다 = berteman/menjalin pertemanan; 그러면 = kalau begitu. Keinginan utama penulis: punya teman Korea.",
    ],
  ]),
  ...mainR(2, [
    [
      "저는 물건을 살 때 꼭 필요한지 한 번 더 생각합니다. 싸서 많이 사면 쓰지 않는 물건이 많아집니다. 필요한 것만 사면 돈도 아끼고 집도 깨끗해집니다.",
      ["필요한 물건만 사는 것이 좋습니다.", "싼 물건을 많이 사야 합니다.", "집을 자주 청소해야 합니다.", "물건을 살 때 돈을 많이 씁니다."],
      "필요하다 = perlu; -만 = hanya; 돈을 아끼다 = menghemat uang. Kalimat terakhir adalah intinya: beli yang perlu saja.",
    ],
    [
      "저는 여행을 갈 때 유명한 곳보다 작은 마을에 가는 것을 좋아합니다. 사람이 많지 않아서 조용히 쉴 수 있습니다. 그리고 마을 사람들과 이야기도 할 수 있어서 좋습니다.",
      ["작은 마을로 여행 가는 것이 좋습니다.", "유명한 곳에 꼭 가 봐야 합니다.", "여행할 때는 조용히 해야 합니다.", "마을 사람들은 이야기를 좋아합니다."],
      "유명하다 = terkenal; 마을 = desa; -보다 = daripada. Penulis lebih suka berwisata ke desa kecil, lalu memberi dua alasannya.",
    ],
    [
      "저녁에 휴대폰을 오래 보면 잠이 잘 안 옵니다. 그래서 저는 자기 한 시간 전부터 휴대폰을 보지 않습니다. 그 후로 아침에 일어날 때 훨씬 개운합니다.",
      ["자기 전에는 휴대폰을 보지 않는 것이 좋습니다.", "휴대폰으로 영화를 보면 재미있습니다.", "아침에 일찍 일어나야 합니다.", "새 휴대폰을 사고 싶습니다."],
      "잠이 안 오다 = sulit tidur; 자기 전 = sebelum tidur; 개운하다 = segar. Inti teks: jangan melihat ponsel sebelum tidur.",
    ],
  ]),
  ...mainR(3, [
    [
      "외국어를 배울 때 많은 사람들이 실수가 무서워서 말을 하지 않습니다. 하지만 실수를 하면서 배우는 것이 더 많습니다. 틀려도 괜찮으니까 자신 있게 말해 보는 것이 중요합니다.",
      ["틀려도 자신 있게 말해 보는 것이 중요합니다.", "외국어를 배울 때 실수하면 안 됩니다.", "외국어는 혼자 공부하는 것이 좋습니다.", "말하기보다 쓰기가 더 중요합니다."],
      "실수 = kesalahan; 틀리다 = salah; 자신 있게 = dengan percaya diri. Kalimat sesudah 하지만 (tetapi) dan kalimat penutup memuat pendapat utama penulis.",
    ],
    [
      "요즘은 인터넷으로 무엇이든 쉽게 살 수 있습니다. 그런데 저는 가끔 시장에 직접 갑니다. 물건을 직접 보고 고를 수 있고, 가게 주인과 이야기하는 것도 재미있기 때문입니다.",
      ["시장에 직접 가서 물건을 사는 것도 좋습니다.", "인터넷 쇼핑은 위험합니다.", "시장은 인터넷보다 물건이 쌉니다.", "가게 주인과 이야기를 하면 안 됩니다."],
      "직접 = langsung; 고르다 = memilih; -기 때문입니다 = karena. Penulis tidak menolak belanja online, tetapi menunjukkan kelebihan belanja langsung di pasar.",
    ],
    [
      "아이들은 부모의 행동을 보고 배웁니다. 부모가 책을 읽으면 아이도 자연스럽게 책을 읽습니다. 그러니까 아이에게 책을 읽으라고 말하기 전에 부모가 먼저 책을 읽어야 합니다.",
      ["부모가 먼저 책을 읽는 모습을 보여 주어야 합니다.", "아이에게 책을 많이 사 주어야 합니다.", "아이들은 책 읽기를 싫어합니다.", "부모와 아이는 같이 놀아야 합니다."],
      "행동 = perilaku; 자연스럽게 = dengan sendirinya; 그러니까 = jadi/oleh karena itu. Kesimpulan sesudah 그러니까 adalah pendapat utama: orang tua harus membaca lebih dulu.",
    ],
  ]),
];

// ---------- 읽기: 긴 글 이해 ----------

const longR = shared(R_LONG, "passage");

const PARK =
  "저는 주말에 보통 집에서 쉽니다. 그런데 지난 주말에는 친구와 같이 한강 공원에 갔습니다. 공원에서 자전거를 (㉠). 그리고 치킨도 먹었습니다. 정말 재미있었습니다. 다음 주말에도 또 가고 싶습니다.";

const LETTER =
  "선생님, 안녕하세요? 저는 마리아입니다. 저는 지금 고향 멕시코에 있습니다. 한국에서 선생님께 한국어를 배워서 정말 즐거웠습니다. 요즘도 매일 한국 드라마를 보면서 (㉠) 공부합니다. 내년에 다시 한국에 가서 선생님을 만나고 싶습니다. 건강하세요.\n마리아 올림";

const VOLUNTEER =
  "저는 한 달에 두 번 동네 도서관에서 봉사 활동을 합니다. 아이들에게 동화책을 읽어 주는 일입니다. 처음에는 아이들이 제 이야기를 잘 듣지 않았습니다. 그래서 목소리를 바꾸고 그림도 보여 주면서 (㉠) 읽었습니다. 지금은 아이들이 제가 오는 날을 기다립니다.";

const CAFE =
  "우리 회사 근처에 작은 카페가 문을 열었습니다. (㉠) 이 카페는 커피 값이 싸고 맛도 좋습니다. (㉡) 점심시간에는 줄을 오래 서야 합니다. (㉢) 그래서 저는 사람이 적은 아침에 커피를 사러 갑니다. (㉣)";

const SEAWEED =
  "한국 사람들은 생일 아침에 미역국을 먹습니다. 미역국은 원래 아기를 낳은 엄마들이 먹는 음식입니다. 미역에는 몸에 좋은 것이 많아서 아기를 낳은 후 힘이 없는 엄마들에게 좋습니다. 그래서 생일에 미역국을 먹으면서 나를 낳아 주신 어머니께 (㉠) 마음을 가집니다. 하지만 시험 보는 날에는 미역국을 먹지 않습니다. 미역이 미끄러워서 시험에서 떨어진다고 생각하기 때문입니다.";

const NOISE =
  "이웃 여러분께\n안녕하세요. 저는 502호에 사는 김지훈입니다. 다음 주 토요일에 저희 집 부엌 공사를 하게 되었습니다. 공사는 오전 아홉 시부터 오후 다섯 시까지인데 소리가 많이 날 것 같습니다. 주말에 쉬셔야 하는데 (㉠) 정말 죄송합니다. 공사 때문에 불편한 일이 있으면 언제든지 502호로 연락해 주십시오.\n502호 김지훈 드림";

const POS = ["㉠", "㉡", "㉢", "㉣"];

const longsR: Question[] = [
  ...longR(1, PARK, [
    [
      "㉠에 들어갈 알맞은 말을 고르십시오.",
      ["탔습니다", "샀습니다", "만들었습니다", "보냈습니다"],
      "자전거를 타다 = naik/mengendarai sepeda. Di taman ia bersepeda bersama teman; 샀습니다 (membeli) tidak cocok dengan suasana bermain di taman.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["저는 지난 주말에 공원에 갔습니다.", "저는 주말마다 공원에 갑니다.", "저는 혼자 공원에 갔습니다.", "저는 공원에서 피자를 먹었습니다."],
      "지난 주말 = akhir pekan lalu. Biasanya ia beristirahat di rumah (보통 집에서 쉽니다), pergi 친구와 같이 (bersama teman), dan makan 치킨 (ayam goreng).",
    ],
  ]),
  ...longR(1, LETTER, [
    [
      "㉠에 들어갈 알맞은 말을 고르십시오.",
      ["한국어를", "수학을", "요리를", "운동을"],
      "Menonton drama Korea sambil (-(으)면서) belajar 한국어 (bahasa Korea), sesuai dengan isi surat tentang pelajaran bahasa Korea.",
    ],
    [
      "왜 이 글을 썼는지 고르십시오.",
      ["선생님께 안부를 전하려고", "한국어 수업을 신청하려고", "드라마를 소개하려고", "멕시코 여행을 계획하려고"],
      "안부를 전하다 = menyampaikan kabar/salam. Maria memberi kabar kepada gurunya dan menutup dengan 건강하세요 (semoga sehat selalu).",
    ],
  ]),
  ...longR(2, VOLUNTEER, [
    [
      "㉠에 들어갈 알맞은 말을 고르십시오.",
      ["재미있게", "조용하게", "빠르게", "짧게"],
      "Anak-anak awalnya tidak mendengarkan, jadi ia mengubah suara dan menunjukkan gambar agar bacaannya 재미있게 (menarik/menyenangkan). Hasilnya anak-anak kini menunggu kedatangannya.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["지금은 아이들이 이 사람이 오는 날을 기다립니다.", "이 사람은 매주 도서관에 갑니다.", "처음부터 아이들이 이야기를 잘 들었습니다.", "이 사람은 아이들에게 그림을 가르칩니다."],
      "봉사 활동 = kegiatan sukarela; 동화책 = buku dongeng. Ia datang 한 달에 두 번 (dua kali sebulan), bukan setiap minggu, dan awalnya anak-anak tidak mendengarkan.",
    ],
  ]),
  fixed(
    R_LONG,
    2,
    CAFE,
    "다음 문장이 들어갈 곳으로 가장 알맞은 것을 고르십시오. 「그래서 손님이 아주 많습니다.」",
    POS,
    1,
    "그래서 (karena itu) butuh sebab di depannya: kopinya murah dan enak (㉡ sesudah kalimat itu). Banyaknya pelanggan lalu menjelaskan mengapa saat makan siang harus antre lama (줄을 서다 = mengantre).",
  ),
  ...longR(2, CAFE, [
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["이 사람은 아침에 카페에 갑니다.", "카페는 회사에서 멉니다.", "카페의 커피는 비쌉니다.", "점심시간에는 카페가 조용합니다."],
      "사람이 적은 아침에 = pada pagi hari saat orang sedikit. Kafe ada 회사 근처 (dekat kantor), kopinya 싸다 (murah), dan ramai saat makan siang.",
    ],
  ]),
  ...longR(3, SEAWEED, [
    [
      "㉠에 들어갈 알맞은 말을 고르십시오.",
      ["감사하는", "미안해하는", "걱정하는", "화가 나는"],
      "낳아 주신 어머니 = ibu yang telah melahirkan saya. Makan sup rumput laut mengingat ibu yang melahirkan, jadi yang tepat adalah perasaan 감사하는 (berterima kasih).",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["시험 보는 날에는 미역국을 먹지 않습니다.", "미역국은 원래 아이들이 먹는 음식입니다.", "생일 저녁에 미역국을 먹습니다.", "미역국을 먹으면 시험에 붙는다고 생각합니다."],
      "미역국 = sup rumput laut; 원래 = asalnya; 미끄럽다 = licin; 떨어지다 = gagal (ujian), lawannya 붙다 = lulus. Sup dimakan pagi hari ulang tahun dan asalnya untuk ibu yang baru melahirkan.",
    ],
  ]),
  ...longR(3, NOISE, [
    [
      "왜 이 글을 썼는지 고르십시오.",
      ["공사 때문에 시끄러울 것을 미리 알리려고", "부엌 공사를 할 사람을 찾으려고", "이웃을 집에 초대하려고", "이웃이 시끄럽다고 말하려고"],
      "공사 = renovasi; 소리가 나다 = timbul suara; 미리 알리다 = memberi tahu lebih dulu. Penulis meminta maaf lebih dulu atas kebisingan renovasi hari Sabtu.",
    ],
    [
      "㉠에 들어갈 알맞은 말을 고르십시오.",
      ["시끄럽게 해서", "조용히 해서", "도와주셔서", "초대해서"],
      "-는데 menyatakan latar: tetangga perlu beristirahat di akhir pekan, tetapi… -아서/어서 죄송합니다 = maaf karena…. Yang dimintai maaf adalah membuat bising (시끄럽게 하다).",
    ],
  ]),
];

// ---------- Tambahan: minimal 15 soal dan 5 per tahap untuk tiap tugas ----------

const answers2: Question[] = [
  ...answer(1, [
    [
      "고향이 어디예요?",
      ["베트남이에요.", "학생이에요.", "스무 살이에요.", "네, 고향이에요."],
      "어디 = di mana; 고향 = kampung halaman. Jawaban harus menyebut tempat: 베트남이에요. 학생이에요 menjawab pekerjaan, 스무 살이에요 menjawab umur, dan 네 (ya) tidak dipakai untuk menjawab pertanyaan 어디.",
    ],
    [
      "누구하고 살아요?",
      ["부모님하고 살아요.", "서울에 살아요.", "작년부터 살아요.", "아니요, 안 살아요."],
      "누구하고 = dengan siapa. Jawaban menyebut orang: 부모님하고 (dengan orang tua). 서울에 menjawab 'di mana', 작년부터 menjawab 'sejak kapan', dan 아니요 tidak menjawab pertanyaan 누구.",
    ],
  ]),
  ...answer(3, [
    [
      "혹시 이 근처에 약국이 어디 있는지 아세요?",
      ["네, 저 은행 건너편에 있어요.", "네, 약을 먹었어요.", "아니요, 머리가 아파요.", "약국에서 일하고 싶어요."],
      "-는지 아세요? = apakah Anda tahu …?; 약국 = apotek. Jawaban menunjukkan letak: 은행 건너편 (seberang bank). 약을 먹었어요 hanya mengulang kata 약, 머리가 아파요 menyebut keluhan, dan 일하고 싶어요 menyatakan keinginan bekerja.",
    ],
    [
      "제가 보낸 이메일 받았어요?",
      ["아직 못 받았어요. 다시 보내 주시겠어요?", "네, 이메일을 보낼게요.", "아니요, 이메일 주소가 길어요.", "어제 보냈어요."],
      "보낸 이메일 = e-mail yang (saya) kirim; 받다 = menerima. Jawaban tentang menerima: 아직 못 받았어요 (belum menerima). 보낼게요 (akan saya kirim) dan 어제 보냈어요 (kemarin sudah mengirim) adalah peran pengirim, sedangkan panjang alamat e-mail tidak menjawab pertanyaan.",
    ],
  ]),
];

const nexts2: Question[] = [
  ...next(1, [
    [
      "미안해요.",
      ["괜찮아요.", "고마워요.", "반가워요.", "잘 먹겠습니다."],
      "미안해요 = maaf. Orang yang dimintai maaf menjawab 괜찮아요 (tidak apa-apa). 고마워요 = terima kasih, 반가워요 = senang bertemu, 잘 먹겠습니다 diucapkan sebelum makan.",
    ],
    [
      "다녀오겠습니다.",
      ["잘 다녀오세요.", "어서 오세요.", "잘 먹겠습니다.", "처음 뵙겠습니다."],
      "다녀오겠습니다 = saya berangkat (dan akan kembali), diucapkan saat keluar rumah. Jawabannya 잘 다녀오세요 (hati-hati di jalan). 어서 오세요 menyambut tamu yang datang, 잘 먹겠습니다 sebelum makan, 처음 뵙겠습니다 saat pertama bertemu.",
    ],
  ]),
  ...next(2, [
    [
      "오랜만이에요. 그동안 잘 지냈어요?",
      ["네, 덕분에 잘 지냈어요.", "네, 처음 뵙겠습니다.", "네, 다녀오겠습니다.", "네, 잘 먹었어요."],
      "오랜만이에요 = lama tidak bertemu; 잘 지냈어요? = apa kabar selama ini? Jawabannya 덕분에 잘 지냈어요 (berkat Anda, saya baik). 처음 뵙겠습니다 untuk orang yang baru pertama ditemui, 다녀오겠습니다 saat berangkat, 잘 먹었어요 sesudah makan.",
    ],
  ]),
  ...next(3, [
    [
      "시험에 떨어져서 너무 속상해요.",
      ["힘내세요. 다음에는 꼭 붙을 거예요.", "축하해요. 정말 잘됐네요.", "천만에요. 별거 아니에요.", "고마워요. 다음에 또 올게요."],
      "떨어지다 = gagal (ujian); 속상하다 = sedih/kesal. Tanggapan yang tepat menghibur: 힘내세요 (semangat), 다음에는 꼭 붙을 거예요 (lain kali pasti lulus). 축하해요 untuk kabar baik, 천만에요 menjawab ucapan terima kasih, 고마워요 tidak ada yang perlu disyukuri.",
    ],
    [
      "회의가 길어져서 그러는데 약속 시간을 좀 늦춰도 될까요?",
      ["그럼요. 몇 시쯤 끝날 것 같아요?", "네, 회의에 늦었어요.", "아니요, 약속이 없어요.", "축하해요. 회의가 끝났네요."],
      "길어지다 = menjadi lama; 늦추다 = mengundurkan; -아도/어도 될까요? = bolehkah …? Tanggapan menyetujui lalu menanyakan kapan rapat selesai. 회의에 늦었어요 (terlambat rapat) tidak menjawab izin, 약속이 없어요 bertentangan dengan janji yang ada, dan rapatnya justru belum selesai.",
    ],
  ]),
];

const places2: Question[] = [
  ...place(1, [
    [
      "여자: 돈을 찾고 싶어요. 남자: 통장하고 신분증 주세요.",
      ["은행", "서점", "식당", "꽃집"],
      "돈을 찾다 = mengambil uang; 통장 = buku tabungan; 신분증 = kartu identitas. Mengambil uang dengan buku tabungan dilakukan di 은행 (bank). Di 서점, 식당, dan 꽃집 tidak ada buku tabungan.",
    ],
    [
      "남자: 이 꽃 얼마예요? 여자: 한 송이에 삼천 원이에요. 남자: 그럼 다섯 송이 주세요.",
      ["꽃집", "빵집", "약국", "도서관"],
      "꽃 = bunga; 송이 = kuntum (penghitung bunga). Membeli lima kuntum bunga terjadi di 꽃집 (toko bunga). 빵집 menjual roti, 약국 menjual obat, dan di 도서관 tidak ada jual beli.",
    ],
  ]),
  ...place(3, [
    [
      "남자: 여기에서는 조용히 해 주세요. 다른 사람들이 책을 읽고 있어요. 여자: 죄송합니다. 그런데 이 잡지도 빌릴 수 있어요? 남자: 아니요, 잡지는 여기에서만 읽을 수 있어요.",
      ["도서관", "서점", "교실", "카페"],
      "조용히 = dengan tenang; 잡지 = majalah; 빌리다 = meminjam; 여기에서만 = hanya di sini. Tempat yang meminjamkan bacaan dan meminta pengunjung tenang adalah 도서관 (perpustakaan). Di 서점 bacaan dibeli, bukan dipinjam; 교실 dan 카페 tidak meminjamkan majalah.",
    ],
    [
      "남자: 손님, 이 기차는 대전까지만 갑니다. 부산에 가시려면 다음 기차를 타세요. 여자: 다음 기차는 몇 번 타는 곳에서 출발해요? 남자: 오 번 타는 곳이에요.",
      ["기차역", "공항", "버스 정류장", "여행사"],
      "기차 = kereta api; 타는 곳 = peron/tempat naik; -까지만 = hanya sampai. Membicarakan kereta dan peronnya terjadi di 기차역 (stasiun kereta). 공항 untuk pesawat, 버스 정류장 untuk bus, dan di 여행사 orang memesan perjalanan, bukan naik kereta.",
    ],
  ]),
];

const topicsL2: Question[] = [
  ...topicL(1, [
    [
      "여자: 이 김밥 맛있어요? 남자: 네, 아주 맛있어요. 여자: 저도 하나 먹을게요.",
      ["음식", "가격", "장소", "취미"],
      "김밥 = nasi gulung; 맛있어요 = enak; 먹을게요 = akan saya makan. Topiknya 음식 (makanan). Tidak ada yang membahas harga (가격), tempat (장소), atau hobi (취미).",
    ],
    [
      "남자: 봄을 좋아해요? 여자: 아니요, 저는 가을이 좋아요. 시원해요.",
      ["계절", "날씨", "시간", "여행"],
      "봄 = musim semi; 가을 = musim gugur. Mereka membicarakan musim kesukaan = 계절. 시원해요 (sejuk) hanya alasan, bukan topik 날씨 (cuaca hari ini); 시간 dan 여행 tidak disebut.",
    ],
  ]),
  ...topicL(2, [
    [
      "여자: 이번 주 토요일에 시간 있어요? 남자: 네, 왜요? 여자: 연극 표가 두 장 있어요. 같이 보러 가요. 남자: 좋아요. 몇 시에 만날까요?",
      ["약속", "가족", "직업", "쇼핑"],
      "시간 있어요? = ada waktu?; 연극 = teater; 몇 시에 만날까요? = jam berapa kita bertemu? Mereka membuat janji bertemu = 약속. Tidak ada pembicaraan tentang keluarga (가족), pekerjaan (직업), atau belanja (쇼핑); tiketnya sudah ada.",
    ],
  ]),
  ...topicL(3, [
    [
      "남자: 한국어를 배우는데 발음이 제일 어려워요. 여자: 저는 한국 노래를 따라 부르면서 연습했어요. 남자: 좋은 방법이네요. 저도 해 봐야겠어요.",
      ["공부", "노래", "가수", "약속"],
      "발음 = pelafalan; 따라 부르다 = ikut menyanyikan; 방법 = cara. Mereka membicarakan cara belajar bahasa Korea = 공부. 노래 hanya alat latihan, 가수 (penyanyi) tidak dibahas, dan tidak ada janji (약속).",
    ],
    [
      "남자: 아까 버스를 잘못 타서 한참 돌아왔어요. 여자: 휴대폰 지도를 보면 몇 번 버스를 타야 하는지 나와요. 남자: 그래요? 다음부터는 그걸 써야겠네요.",
      ["교통", "휴대폰", "여행", "시간"],
      "잘못 타다 = salah naik; 한참 돌아오다 = memutar jauh; 몇 번 버스 = bus nomor berapa. Inti percakapan adalah cara naik bus yang benar = 교통 (transportasi). 휴대폰 hanya alat bantu, bukan topik; 여행 dan 시간 tidak dibahas.",
    ],
  ]),
];

const pictures2: Question[] = [
  ...picture(1, [
    [
      "여자: 민수 씨, 커피 마실래요? 남자: 네, 고마워요.",
      ["Wanita menawarkan kopi kepada pria.", "Pria menawarkan kopi kepada wanita.", "Pria dan wanita mengantre kopi di kasir kafe.", "Wanita sedang menyeduh teh sendirian."],
      "마실래요? = mau minum?; 고마워요 = terima kasih. Wanita yang menawarkan, pria yang menerima. Tidak ada kasir atau teh dalam percakapan.",
    ],
    [
      "여자: 지금 뭐 써요? 남자: 친구에게 편지를 써요.",
      ["Pria sedang menulis surat.", "Wanita sedang menulis surat.", "Pria sedang membaca surat.", "Pria sedang mengirim surat di kantor pos."],
      "쓰다 = menulis; 편지 = surat. Pria menjawab 편지를 써요, jadi pria yang menulis. Ia tidak membaca (읽다) atau mengirim (보내다) surat.",
    ],
  ]),
  ...picture(2, [
    [
      "남자: 실례합니다. 서울역에 어떻게 가요? 여자: 저기 보이는 지하철역에서 사 호선을 타세요.",
      ["Pria bertanya arah, wanita menunjuk ke stasiun kereta bawah tanah.", "Wanita bertanya arah, pria menunjuk ke stasiun.", "Pria dan wanita duduk bersama di dalam kereta.", "Pria membeli tiket kereta di loket."],
      "어떻게 가요? = bagaimana cara ke sana?; 저기 보이는 = yang terlihat di sana; 사 호선 = jalur 4. Pria bertanya, wanita menunjukkan stasiun. Mereka belum naik kereta dan tidak membeli tiket.",
    ],
    [
      "여자: 이거 생일 선물이에요. 남자: 와, 고마워요. 지금 열어 봐도 돼요?",
      ["Wanita memberikan hadiah kepada pria.", "Pria memberikan hadiah kepada wanita.", "Pria dan wanita memilih hadiah di toko.", "Wanita sedang membuka hadiahnya sendiri."],
      "생일 선물 = hadiah ulang tahun; 열어 봐도 돼요? = boleh saya buka sekarang? Wanita memberi, pria menerima dan ingin membukanya. Wanita tidak membuka hadiah, dan mereka tidak sedang di toko.",
    ],
  ]),
  ...picture(3, [
    [
      "남자: 비가 오는데 우산이 없어요? 여자: 네, 아침에는 날씨가 맑아서 안 가지고 왔어요. 남자: 그럼 제 우산을 같이 써요. 역까지 같이 가요.",
      ["Pria dan wanita berjalan bersama di bawah payung pria.", "Wanita memberikan payungnya kepada pria.", "Pria membeli payung untuk wanita di toko.", "Pria dan wanita menunggu hujan reda di dalam stasiun."],
      "우산을 같이 쓰다 = berbagi payung; 역까지 같이 가요 = ayo jalan bersama sampai stasiun. Payungnya milik pria (제 우산), wanita tidak membawa payung. Tidak ada yang membeli payung, dan mereka berjalan menuju stasiun, bukan menunggu di dalamnya.",
    ],
    [
      "여자: 손님, 여기에서는 사진을 찍으시면 안 됩니다. 남자: 아, 몰랐어요. 죄송합니다. 그럼 저 그림 앞에서는 괜찮아요? 여자: 아니요, 이 미술관 안에서는 모두 안 돼요.",
      ["Petugas wanita melarang pria memotret di dalam galeri.", "Pria memotret wanita di depan lukisan.", "Wanita memotret lukisan dan pria melarangnya.", "Pria dan wanita melukis bersama di galeri."],
      "-(으)면 안 됩니다 = tidak boleh; 미술관 = galeri seni; 그림 = lukisan. Wanita petugas melarang pria yang hendak memotret. Yang dilarang adalah pria, bukan wanita; pria tidak memotret wanita itu, dan tidak ada yang melukis di galeri.",
    ],
  ]),
];

const matchesL2: Question[] = [
  ...matchL(1, [
    [
      "남자: 지금 몇 시예요? 여자: 열두 시예요. 남자: 아, 배고파요. 같이 점심 먹어요. 여자: 좋아요.",
      ["두 사람은 같이 점심을 먹을 거예요.", "지금은 한 시예요.", "여자는 점심을 안 먹어요.", "남자는 점심을 먹었어요."],
      "열두 시 = jam dua belas; 같이 점심 먹어요 = ayo makan siang bersama; 좋아요 = boleh. Jadi keduanya akan makan siang. Sekarang jam dua belas, bukan jam satu, dan pria belum makan karena ia lapar.",
    ],
    [
      "여자: 이 사진 속 사람은 누구예요? 남자: 제 형이에요. 지금 미국에 살아요. 여자: 키가 크네요.",
      ["남자의 형은 미국에 살아요.", "사진 속 사람은 남자의 동생이에요.", "남자는 미국에 살아요.", "남자의 형은 키가 작아요."],
      "형 = kakak laki-laki (bagi laki-laki); 키가 크다 = tinggi badan. Yang tinggal di Amerika adalah kakaknya, bukan pria itu. Orang di foto adalah 형, bukan 동생 (adik), dan ia tinggi, bukan pendek.",
    ],
  ]),
  ...matchL(3, [
    [
      "여자: 다음 달에 고향에 가는데 비행기 표가 너무 비싸요. 남자: 화요일이나 수요일에 출발하면 좀 싸요. 주말에는 비싸고요. 여자: 그래요? 그럼 휴가를 내고 수요일에 가야겠어요.",
      ["여자는 수요일에 출발하려고 해요.", "주말에 출발하는 표가 더 싸요.", "남자는 다음 달에 고향에 가요.", "여자는 비행기 표를 벌써 샀어요."],
      "출발하다 = berangkat; 휴가를 내다 = mengambil cuti; -아야겠어요 = sebaiknya saya …. Wanita memutuskan berangkat Rabu. Tiket akhir pekan justru mahal, yang pulang kampung adalah wanita, dan ia belum membeli tiket karena masih mengeluhkan harganya.",
    ],
    [
      "남자: 수미 씨, 회사 앞에 새로 생긴 헬스장에 가 봤어요? 여자: 네, 지난주부터 다니고 있어요. 아침 여섯 시에 문을 열어서 출근 전에 운동할 수 있어요. 남자: 한 달에 얼마예요? 여자: 오만 원인데 이번 달까지는 반값이에요.",
      ["이번 달에는 헬스장을 반값에 다닐 수 있어요.", "헬스장은 아침 일곱 시에 문을 열어요.", "남자는 지난주부터 헬스장에 다녀요.", "헬스장은 회사에서 멀어요."],
      "헬스장 = pusat kebugaran; 반값 = setengah harga; -까지는 = sampai (batas waktu). Bulan ini harganya setengah. Tempat itu buka jam enam, yang rutin datang sejak minggu lalu adalah wanita, dan letaknya 회사 앞 (di depan kantor).",
    ],
  ]),
];

const mainsL2: Question[] = [
  ...mainL(1, [
    [
      "남자: 이 옷 어때요? 여자: 색깔이 예뻐요. 그런데 좀 커요. 작은 옷을 사세요.",
      ["작은 옷을 사는 게 좋아요.", "이 옷은 색깔이 안 예뻐요.", "큰 옷을 사고 싶어요.", "옷을 사지 마세요."],
      "색깔 = warna; 좀 커요 = agak besar; 작은 옷을 사세요 = belilah baju yang kecil. Wanita justru memuji warnanya, tidak ingin membeli baju besar, dan tidak melarang membeli baju.",
    ],
    [
      "여자: 오늘 숙제가 너무 많아요. 남자: 그럼 지금 같이 해요. 같이 하면 빨리 끝나요.",
      ["숙제를 같이 하면 좋아요.", "숙제가 너무 많아요.", "숙제는 내일 해요.", "혼자 공부하는 게 좋아요."],
      "같이 하면 = kalau dikerjakan bersama; 빨리 끝나요 = cepat selesai. Pendapat pria: mengerjakan PR bersama itu baik. 숙제가 너무 많아요 adalah keluhan wanita, pria mengajak mengerjakannya sekarang (bukan besok), dan ia tidak menyarankan belajar sendiri.",
      MAN,
    ],
  ]),
  ...mainL(2, [
    [
      "남자: 저는 아침마다 택시를 타요. 여자: 택시는 비싸잖아요. 조금 일찍 일어나서 버스를 타면 돈을 많이 아낄 수 있어요.",
      ["택시 대신 버스를 타면 돈을 아낄 수 있어요.", "택시가 버스보다 빨라요.", "아침에 늦게 일어나도 돼요.", "버스는 사람이 많아서 불편해요."],
      "-잖아요 = kan (mengingatkan hal yang sudah diketahui); 아끼다 = menghemat. Wanita menyarankan naik bus agar hemat. Ia tidak membandingkan kecepatan, malah menyuruh bangun lebih awal, dan tidak mengeluhkan bus yang penuh.",
    ],
    [
      "남자: 감기에 걸렸는데 그냥 참으려고요. 여자: 참지 말고 병원에 가 보세요. 약을 먹으면 더 빨리 나아요.",
      ["감기에 걸리면 병원에 가는 것이 좋아요.", "감기는 참으면 나아요.", "약을 많이 먹으면 안 돼요.", "병원은 너무 멀어요."],
      "참다 = menahan; -지 말고 = jangan …, tetapi; 낫다 = sembuh. Wanita menyarankan ke dokter. 감기는 참으면 나아요 sesuai dengan niat pria, bukan pendapat wanita; wanita tidak membahas dosis obat maupun jarak rumah sakit.",
    ],
  ]),
  ...mainL(3, [
    [
      "여자: 요즘 회사 일이 많아서 주말에도 일하고 있어요. 남자: 그러다가 병이 날 수도 있어요. 일도 중요하지만 쉴 때는 확실히 쉬어야 일도 더 잘할 수 있어요.",
      ["충분히 쉬어야 일도 잘할 수 있어요.", "주말에도 일을 해야 해요.", "회사 일은 쉬워요.", "아프면 병원에 자주 가야 해요."],
      "그러다가 = kalau terus begitu; 병이 나다 = jatuh sakit; 확실히 쉬다 = benar-benar beristirahat. Pendapat pria: istirahat yang cukup membuat kerja lebih baik. Bekerja di akhir pekan adalah keadaan wanita, pria tidak menyebut pekerjaannya mudah, dan ia memperingatkan soal sakit tanpa menyuruh sering ke rumah sakit.",
      MAN,
    ],
    [
      "남자: 저는 메모를 안 해요. 다 기억할 수 있거든요. 여자: 그래도 중요한 약속은 꼭 적어 두는 게 좋아요. 바쁠 때는 잊어버리기 쉽잖아요.",
      ["중요한 약속은 적어 두는 것이 좋아요.", "약속은 모두 기억할 수 있어요.", "바쁠 때는 약속을 하면 안 돼요.", "메모는 휴대폰에 해야 해요."],
      "적어 두다 = mencatat; 잊어버리기 쉽다 = mudah lupa; -거든요 = soalnya. Pendapat wanita: janji penting sebaiknya dicatat. 약속은 모두 기억할 수 있어요 adalah pendapat pria; wanita tidak melarang membuat janji saat sibuk dan tidak menyebut harus mencatat di ponsel.",
    ],
  ]),
];

const BIRTHDAY_CAKE =
  "남자: 수진 씨, 내일 뭐 해요? 여자: 내일은 언니 생일이에요. 그래서 오전에 케이크를 사러 빵집에 가요. 남자: 아, 그래요? 언니는 몇 살이에요? 여자: 스물다섯 살이에요. 저녁에는 가족하고 같이 식당에 가요.";

const MART =
  "손님 여러분께 안내 말씀 드립니다. 오늘 저녁 여섯 시부터 일곱 시까지 일 층 과일 코너에서 모든 과일을 이십 퍼센트 싸게 팝니다. 그리고 오만 원 이상 사시는 손님께는 장바구니를 선물로 드립니다. 감사합니다.";

const TEACHING =
  "여자: 민호 씨, 다음 달부터 한국어를 가르친다고 들었어요. 남자: 네, 회사에 있는 외국인 직원들에게 일주일에 한 번 가르치기로 했어요. 여자: 처음이라서 긴장되겠어요. 남자: 네, 조금요. 그래서 요즘 퇴근한 후에 수업을 준비하고 있어요. 지난 주말에는 친구들 앞에서 연습도 해 봤어요.";

const longsL2: Question[] = [
  ...longL(1, BIRTHDAY_CAKE, [
    [
      "여자가 빵집에 가는 이유를 고르십시오.",
      ["언니 생일 케이크를 사려고", "빵을 만들려고", "친구를 만나려고", "아르바이트를 하려고"],
      "케이크를 사러 = untuk membeli kue; 언니 생일 = ulang tahun kakak perempuan. Ia tidak membuat roti, tidak menyebut bertemu teman, dan tidak bekerja di sana.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["여자는 내일 저녁에 가족과 식당에 가요.", "오늘은 언니 생일이에요.", "언니는 스물세 살이에요.", "남자도 같이 식당에 가요."],
      "저녁에는 가족하고 같이 식당에 가요 = malamnya pergi ke restoran bersama keluarga. Ulang tahunnya 내일 (besok), umurnya 스물다섯 (25), dan pria tidak diajak.",
    ],
  ]),
  ...longL(2, MART, [
    [
      "무엇에 대한 안내인지 고르십시오.",
      ["과일 할인 행사", "가게 문을 닫는 시간", "새 가게 소개", "주차장 이용 방법"],
      "싸게 팝니다 = dijual murah; 할인 행사 = acara diskon. Pengumuman tentang diskon buah. Jam tutup, toko baru, dan tempat parkir tidak disebut.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["오만 원 이상 사면 장바구니를 받아요.", "할인은 하루 종일 해요.", "과일 코너는 이 층에 있어요.", "모든 물건을 이십 퍼센트 싸게 팔아요."],
      "이상 = lebih dari/minimal; 장바구니 = tas belanja. Diskon hanya pukul enam sampai tujuh malam, sudutnya di 일 층 (lantai satu), dan yang didiskon hanya buah, bukan semua barang.",
    ],
  ]),
  ...longL(3, TEACHING, [
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["남자는 퇴근한 후에 수업을 준비해요.", "남자는 지금 한국어를 가르치고 있어요.", "남자는 매일 한국어를 가르칠 거예요.", "남자는 한국어를 배우는 외국인 직원이에요."],
      "퇴근한 후에 = sesudah pulang kerja; -기로 했어요 = sudah memutuskan untuk. Ia baru mulai mengajar 다음 달 (bulan depan), hanya 일주일에 한 번 (seminggu sekali), dan dialah gurunya, bukan murid.",
    ],
    [
      "남자가 지난 주말에 한 일을 고르십시오.",
      ["친구들 앞에서 수업을 연습했어요.", "외국인 직원들을 처음 가르쳤어요.", "한국어 수업에 등록했어요.", "한국어 시험을 봤어요."],
      "친구들 앞에서 연습도 해 봤어요 = mencoba berlatih di depan teman-teman. Mengajar karyawan baru dimulai bulan depan; mendaftar kelas dan ujian tidak disebut.",
    ],
  ]),
];

const topicsR2: Question[] = [
  ...topicR(1, [
    ["저는 빨간색을 좋아합니다. 언니는 파란색을 좋아합니다.", ["색깔", "가족", "옷", "꽃"], "빨간색 = merah; 파란색 = biru. Keduanya warna = 색깔. 언니 hanya orang yang disebut, bukan topik; baju (옷) dan bunga (꽃) tidak disebut."],
    ["저는 김밥을 먹습니다. 친구는 라면을 먹습니다.", ["음식", "친구", "가게", "취미"], "김밥 dan 라면 adalah makanan = 음식. 친구 hanya orang yang makan; toko (가게) dan hobi (취미) tidak disebut."],
  ]),
  ...topicR(3, [
    ["제 고향은 바다가 가까운 작은 도시입니다. 공기가 깨끗하고 생선 요리가 유명합니다.", ["고향", "여행", "음식", "날씨"], "고향 = kampung halaman; 유명하다 = terkenal. Seluruh teks menggambarkan kampung halaman penulis. Masakan ikan dan udara bersih hanya cirinya, jadi bukan 음식 atau 날씨; tidak ada perjalanan (여행)."],
    ["토요일 오후 세 시에 친구와 극장 앞에서 만나기로 했습니다. 늦으면 안 되니까 일찍 출발할 겁니다.", ["약속", "영화", "주말", "교통"], "-기로 했습니다 = sudah sepakat untuk; 늦으면 안 되다 = tidak boleh terlambat. Waktu dan tempat bertemu adalah 약속 (janji temu). 극장 hanya tempat bertemu, 토요일 hanya waktunya, dan cara berangkat (교통) tidak dibahas."],
  ]),
];

const blanks2: Question[] = [
  ...blank(1, [
    ["시장에서 사과를 세 (　) 샀습니다.", ["개", "명", "권", "마리"], "Penghitung untuk benda/buah adalah 개 (buah). 명 untuk orang, 권 untuk buku, 마리 untuk hewan."],
    ["저는 빵(　) 우유를 샀습니다.", ["과", "를", "에", "이"], "과/와 = dan (menghubungkan dua kata benda). 빵 berakhir konsonan, jadi 과. 를 sudah dipakai pada 우유를, 에 menunjukkan tempat/waktu, dan 이 menjadikan 빵 subjek yang membeli."],
  ]),
  ...blank(3, [
    ["다음 달에 한국으로 여행을 (　) 요즘 한국어를 공부하고 있습니다.", ["가려고", "가지만", "가거나", "갔는데"], "-(으)려고 = dengan maksud/untuk. Ia belajar bahasa Korea untuk persiapan pergi. 가지만 (tetapi) tidak logis, 가거나 (atau) butuh pilihan lain, dan 갔는데 bentuk lampau bertentangan dengan 다음 달 (bulan depan)."],
    ["한국에 처음 (　) 한국어를 하나도 몰랐습니다.", ["왔을 때", "오면", "오려고", "와도"], "-았을/었을 때 = ketika (di masa lalu). 오면 (kalau datang) tidak cocok dengan kejadian lampau 몰랐습니다, 오려고 (untuk datang) tidak menjelaskan mengapa tidak tahu, dan 와도 (walaupun datang) tidak logis."],
  ]),
];

const notices2: Question[] = [
  ...notice(1, [
    [
      "〈생일 파티〉\n날짜: 6월 7일 (금)\n시간: 저녁 7시\n장소: 우리 집\n— 유나",
      ["파티는 토요일에 합니다.", "파티는 저녁에 합니다.", "유나 씨 집에서 파티를 합니다.", "파티는 6월 7일에 합니다."],
      "Soal meminta yang TIDAK sesuai. (금) = 금요일 (Jumat), bukan 토요일 (Sabtu). 저녁 7시 = jam tujuh malam, dan 우리 집 ditulis oleh 유나, jadi pestanya di rumah 유나.",
    ],
    [
      "〈김밥 나라〉\n김밥 3,000원\n라면 4,000원\n떡볶이 5,000원\n※ 배달은 안 됩니다.",
      ["집으로 배달해 줍니다.", "김밥이 제일 쌉니다.", "라면은 사천 원입니다.", "떡볶이는 오천 원입니다."],
      "Soal meminta yang TIDAK sesuai. 배달 = pesan antar; 배달은 안 됩니다 = tidak melayani pesan antar. 김밥 3.000 won memang paling murah (제일 쌉니다).",
    ],
  ]),
  ...notice(3, [
    [
      "〈아파트 벼룩시장〉\n안 쓰는 물건을 팔거나 바꿀 수 있습니다.\n날짜: 5월 셋째 주 토요일 10:00~15:00\n장소: 아파트 놀이터 앞\n※ 비가 오면 다음 주 토요일로 바뀝니다.\n※ 음식은 팔 수 없습니다.",
      ["음식도 팔 수 있습니다.", "비가 오면 날짜가 바뀝니다.", "물건을 바꿀 수도 있습니다.", "오후 세 시에 끝납니다."],
      "Soal meminta yang TIDAK sesuai. 벼룩시장 = pasar loak; 놀이터 = taman bermain; 음식은 팔 수 없습니다 = makanan tidak boleh dijual. Acara selesai 15:00 (jam tiga sore), dan barang boleh dijual atau ditukar.",
    ],
    [
      "〈한국 요리 체험〉\n외국인 관광객을 위한 김치 만들기 수업\n매주 토요일 오후 2시 (2시간)\n가격: 1인 20,000원 (만든 김치는 가지고 갈 수 있습니다)\n※ 하루 전까지 전화로 예약해야 합니다.",
      ["만든 김치를 집에 가지고 갈 수 있습니다.", "수업은 매일 있습니다.", "수업은 한 시간 동안 합니다.", "예약하지 않고 가도 됩니다."],
      "Soal ini meminta yang SESUAI. 체험 = pengalaman langsung; 가지고 가다 = membawa pulang. Kelas hanya 매주 토요일 (setiap Sabtu), lamanya 2시간 (dua jam), dan harus memesan 하루 전까지 (paling lambat sehari sebelumnya).",
      NOTICE_OK,
    ],
  ]),
];

const matchesR2: Question[] = [
  ...matchR(1, [
    [
      "저는 고양이가 두 마리 있습니다. 고양이들은 생선을 좋아합니다.",
      ["고양이들은 생선을 좋아합니다.", "저는 고양이가 한 마리 있습니다.", "저는 강아지가 있습니다.", "고양이들은 고기를 좋아합니다."],
      "두 마리 = dua ekor; 생선 = ikan (sebagai makanan). Kucingnya dua ekor, bukan satu; hewannya kucing (고양이), bukan anjing (강아지); dan yang disukai ikan, bukan daging (고기).",
    ],
    [
      "어제는 토요일이었습니다. 저는 친구 집에 가서 같이 게임을 했습니다.",
      ["저는 어제 친구 집에 갔습니다.", "어제는 일요일이었습니다.", "친구가 우리 집에 왔습니다.", "저는 혼자 게임을 했습니다."],
      "친구 집에 가서 = pergi ke rumah teman, lalu …; 같이 = bersama. Kemarin hari Sabtu, penulislah yang datang ke rumah teman, dan ia bermain bersama teman, bukan sendirian.",
    ],
  ]),
  ...matchR(3, [
    [
      "우리 회사는 매달 마지막 금요일에 일찍 퇴근합니다. 평소에는 저녁 여섯 시에 끝나는데 그날은 오후 네 시에 끝납니다. 저는 그날 보통 가족과 함께 저녁을 먹으러 갑니다.",
      ["마지막 금요일에는 오후 네 시에 퇴근합니다.", "회사는 매주 금요일에 일찍 끝납니다.", "평소에는 저녁 일곱 시에 퇴근합니다.", "저는 그날 동료들과 저녁을 먹습니다."],
      "매달 마지막 금요일 = Jumat terakhir setiap bulan; 평소에는 = biasanya. Pulang cepat hanya sebulan sekali, bukan setiap minggu; biasanya pulang jam enam, bukan tujuh; dan ia makan malam bersama keluarga, bukan rekan kerja.",
    ],
    [
      "김장은 겨울 동안 먹을 김치를 한꺼번에 많이 만드는 것입니다. 지난겨울에 저는 한국 친구 집에서 처음 김장을 해 보았습니다. 배추가 너무 많아서 힘들었지만 이웃들이 와서 도와주었습니다. 다 만든 후에는 같이 수육을 먹으면서 이야기를 나누었습니다.",
      ["이웃들이 김장을 도와주었습니다.", "김장은 여름에 하는 일입니다.", "저는 우리 집에서 김장을 했습니다.", "김장은 힘들지 않았습니다."],
      "김장 = membuat kimchi dalam jumlah besar; 한꺼번에 = sekaligus; 배추 = sawi putih; 수육 = daging rebus. Kimchi dibuat untuk musim dingin, kegiatannya di rumah teman Korea, dan pekerjaannya 힘들었지만 (berat, tetapi…).",
    ],
  ]),
];

const orders2: Question[] = [
  order(
    1,
    ["제 친구 이름은 하루카입니다.", "하루카는 일본에서 왔습니다.", "그런데 한국 음식을 아주 좋아합니다.", "그래서 우리는 자주 같이 비빔밥을 먹습니다."],
    "Mulai dengan memperkenalkan nama, lalu 하루카는 (Haruka) menyebut asalnya. 그런데 (tetapi) mengontraskan asal Jepang dengan kesukaan pada makanan Korea, dan 그래서 (karena itu) menutup dengan akibatnya.",
  ),
  order(
    1,
    ["오늘 아침에 늦게 일어났습니다.", "그래서 아침을 먹지 않고 학교에 갔습니다.", "수업 시간에 배가 많이 고팠습니다.", "그래서 점심시간에 밥을 아주 많이 먹었습니다."],
    "Urutan sebab-akibat: bangun terlambat → 그래서 tidak sarapan → saat pelajaran lapar → 그래서 makan banyak saat istirahat siang. Rasa lapar harus datang sesudah tidak sarapan.",
  ),
  order(
    2,
    ["저는 다음 주에 친구와 경주에 갑니다.", "그래서 어제 인터넷으로 기차표를 샀습니다.", "그런데 아직 호텔은 예약하지 못했습니다.", "오늘 저녁에 친구와 같이 호텔을 찾아볼 겁니다."],
    "Rencana pergi → 그래서 membeli tiket → 그런데 아직 호텔은 (tetapi hotelnya belum; 은 mengontraskan dengan tiket yang sudah dibeli) → rencana mencari hotel malam ini.",
  ),
  order(
    3,
    ["요즘 많은 사람들이 일회용 컵 대신 개인 컵을 사용합니다.", "일회용 컵을 쓰면 쓰레기가 너무 많이 생기기 때문입니다.", "이 쓰레기를 줄이기 위해 어떤 카페에서는 개인 컵을 가져온 손님에게 커피 값을 깎아 줍니다.", "저도 이 이야기를 듣고 가방에 컵을 넣어 다니기 시작했습니다."],
    "Kebiasaan baru → alasannya (-기 때문입니다 = itu karena…) → 이 쓰레기 (sampah ini) merujuk ke kalimat alasan → 저도 이 이야기를 듣고 (saya juga, setelah mendengar ini) menutup dengan pengalaman pribadi. 일회용 = sekali pakai; 깎아 주다 = memberi potongan.",
  ),
  order(
    3,
    ["저는 어렸을 때 물을 무서워해서 수영을 못 했습니다.", "그런 저를 보고 아버지께서 매주 수영장에 데리고 가 주셨습니다.", "아버지와 함께 연습하면서 조금씩 물이 무섭지 않게 되었습니다.", "지금은 제가 주말마다 아이들에게 수영을 가르치고 있습니다."],
    "그런 저 (saya yang seperti itu) merujuk ke anak yang takut air, 아버지와 함께 연습하면서 meneruskan kegiatan di kolam renang, dan 지금은 (sekarang) menutup dengan hasilnya. -게 되었습니다 = akhirnya menjadi.",
  ),
];

const mainsR2: Question[] = [
  ...mainR(1, [
    [
      "저는 겨울을 좋아합니다. 겨울에는 눈이 옵니다. 눈이 오면 친구들과 눈사람을 만듭니다.",
      ["겨울이 좋습니다.", "눈이 오면 밖에 나가지 않습니다.", "여름이 좋습니다.", "친구가 많지 않습니다."],
      "눈 = salju; 눈사람 = boneka salju. Kalimat pertama adalah intinya: penulis menyukai musim dingin. Saat salju turun ia justru keluar membuat boneka salju, musim panas tidak dibahas, dan ia punya teman-teman.",
    ],
    [
      "저는 우리 학교 선생님을 좋아합니다. 선생님은 친절하고 재미있습니다. 그래서 수업 시간이 즐겁습니다.",
      ["선생님이 좋습니다.", "학교가 멉니다.", "수업이 재미없습니다.", "선생님이 되고 싶습니다."],
      "친절하다 = ramah; 즐겁다 = menyenangkan. Penulis menyukai gurunya. Jarak sekolah tidak disebut, pelajarannya justru menyenangkan, dan ia tidak menyatakan ingin menjadi guru.",
    ],
  ]),
  ...mainR(2, [
    [
      "저는 한국 드라마를 볼 때 한국어 자막을 켜고 봅니다. 그러면 듣기와 읽기를 같이 연습할 수 있습니다. 모르는 단어도 쉽게 찾을 수 있습니다.",
      ["한국어 자막을 켜고 드라마를 보면 공부에 도움이 됩니다.", "한국 드라마는 재미있습니다.", "모르는 단어는 사전에서 찾아야 합니다.", "드라마를 너무 많이 보면 안 됩니다."],
      "자막 = teks terjemahan/subtitle; 켜다 = menyalakan. Inti teks: menonton dengan subtitle bahasa Korea membantu belajar. Penulis tidak menilai dramanya menarik, tidak menyebut kamus, dan tidak membatasi jumlah tontonan.",
    ],
    [
      "저는 주말에 혼자 영화를 보러 갑니다. 혼자 가면 다른 사람과 시간을 맞추지 않아도 됩니다. 그리고 보고 싶은 영화를 마음대로 고를 수 있습니다.",
      ["혼자 영화를 보는 것도 좋습니다.", "영화는 친구와 같이 봐야 합니다.", "주말에는 영화관에 사람이 많습니다.", "영화표가 너무 비쌉니다."],
      "시간을 맞추다 = menyesuaikan waktu; 마음대로 = sesuka hati; 고르다 = memilih. Penulis menjelaskan kelebihan menonton sendirian. Ia tidak mengharuskan menonton dengan teman, dan keramaian bioskop serta harga tiket tidak disebut.",
    ],
  ]),
  ...mainR(3, [
    [
      "이사를 하면 보통 새 가구를 많이 삽니다. 하지만 저는 쓰던 가구를 고쳐서 다시 사용합니다. 돈도 아낄 수 있고, 오래된 물건에 담긴 추억도 지킬 수 있기 때문입니다.",
      ["쓰던 가구를 고쳐서 다시 쓰는 것이 좋습니다.", "이사할 때 새 가구를 사야 합니다.", "오래된 가구는 버려야 합니다.", "가구를 고치는 것은 돈이 많이 듭니다."],
      "가구 = perabot; 고치다 = memperbaiki; 추억 = kenangan. Pendapat penulis ada sesudah 하지만 (tetapi): perabot lama diperbaiki dan dipakai lagi. Membeli perabot baru hanya kebiasaan umum, ia tidak membuang perabot lama, dan menurutnya cara ini justru menghemat uang.",
    ],
    [
      "어떤 사람들은 칭찬을 들으면 ‘아니에요’라고 하면서 부끄러워합니다. 하지만 칭찬을 들었을 때는 ‘감사합니다’라고 하면서 기분 좋게 받아들이는 것이 좋습니다. 그래야 칭찬한 사람도 기분이 좋아집니다.",
      ["칭찬을 들으면 고맙게 받아들이는 것이 좋습니다.", "칭찬을 들으면 부끄러워해야 합니다.", "다른 사람을 자주 칭찬해야 합니다.", "칭찬을 너무 많이 하면 안 됩니다."],
      "칭찬 = pujian; 부끄러워하다 = malu; 받아들이다 = menerima. Kalimat sesudah 하지만 memuat pendapat utama: terimalah pujian dengan senang. Rasa malu adalah sikap yang dikritik, sedangkan seberapa sering memuji orang lain tidak dibahas.",
    ],
  ]),
];

const CAT_CAFE =
  "저는 동물을 아주 좋아합니다. 하지만 우리 아파트에서는 동물을 키울 수 없습니다. 그래서 저는 주말에 친구와 고양이 카페에 (㉠). 카페에는 고양이가 열 마리 있습니다. 고양이와 놀면 기분이 아주 좋습니다.";

const SNEAKERS =
  "지난주에 인터넷 쇼핑몰에서 운동화를 샀습니다. 사진으로 볼 때는 예뻤는데 받아 보니까 색깔이 사진과 많이 달랐습니다. 그래서 다른 색깔로 (㉠) 쇼핑몰에 전화했습니다. 직원은 친절하게 바꿔 주겠다고 했습니다. 새 운동화는 내일 도착합니다.";

const SUBWAY_SEAT =
  "저는 매일 지하철로 출근합니다. (㉠) 어제 아침에는 지하철에 사람이 아주 많아서 앉을 자리가 없었습니다. (㉡) 그런데 몇 정거장 후에 앞에 앉아 있던 학생이 일어나서 저에게 자리를 양보했습니다. (㉢) 제가 무거운 가방을 들고 있는 것을 본 것 같았습니다. (㉣) 작은 친절이었지만 그날은 하루 종일 기분이 좋았습니다.";

const longsR2: Question[] = [
  ...longR(1, CAT_CAFE, [
    [
      "㉠에 들어갈 알맞은 말을 고르십시오.",
      ["갑니다", "먹습니다", "씁니다", "읽습니다"],
      "카페에 + 가다: pergi ke kafe. Partikel 에 menunjukkan tujuan, jadi kata kerjanya 갑니다. 먹다 (makan), 쓰다 (menulis), dan 읽다 (membaca) membutuhkan objek dengan 을/를, bukan tujuan.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["이 사람은 친구와 고양이 카페에 갑니다.", "이 사람의 집에는 고양이가 있습니다.", "카페에는 고양이가 다섯 마리 있습니다.", "이 사람은 동물을 싫어합니다."],
      "키울 수 없습니다 = tidak boleh memelihara. Karena itu di rumahnya tidak ada kucing. Kucing di kafe 열 마리 (sepuluh ekor), dan ia 아주 좋아합니다 (sangat suka) hewan.",
    ],
  ]),
  ...longR(2, SNEAKERS, [
    [
      "㉠에 들어갈 알맞은 말을 고르십시오.",
      ["바꾸려고", "팔려고", "고치려고", "버리려고"],
      "다른 색깔로 바꾸다 = menukar dengan warna lain; -(으)려고 = dengan maksud. Kalimat berikutnya (바꿔 주겠다고 했습니다 = berjanji menukarkan) memastikannya. 팔다 (menjual), 고치다 (memperbaiki), dan 버리다 (membuang) tidak cocok dengan 다른 색깔로.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["새 운동화는 내일 도착합니다.", "운동화는 사진과 색깔이 같았습니다.", "이 사람은 가게에 직접 가서 운동화를 샀습니다.", "직원은 운동화를 바꿔 주지 않았습니다."],
      "도착하다 = tiba. Warnanya 사진과 많이 달랐습니다 (sangat berbeda dari foto), ia membeli lewat 인터넷 쇼핑몰 (toko online), dan petugas mau menukarnya.",
    ],
  ]),
  fixed(
    R_LONG,
    3,
    SUBWAY_SEAT,
    "다음 문장이 들어갈 곳으로 가장 알맞은 것을 고르십시오. 「그래서 무거운 가방을 들고 계속 서 있었습니다.」",
    POS,
    1,
    "그래서 (karena itu) butuh sebab: 앉을 자리가 없었습니다 (tidak ada tempat duduk), jadi ㉡. Di ㉠ hari kejadiannya belum disebut; di ㉢ dan ㉣ ia sudah diberi tempat duduk, jadi 'terus berdiri' bertentangan. 양보하다 = memberikan (tempat duduk).",
  ),
  ...longR(3, SUBWAY_SEAT, [
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["학생이 이 사람에게 자리를 양보했습니다.", "어제 지하철에는 빈자리가 많았습니다.", "이 사람은 버스로 출근합니다.", "이 사람이 학생에게 자리를 양보했습니다."],
      "Yang memberikan tempat duduk adalah 학생 (pelajar) kepada penulis, bukan sebaliknya. Kemarin 앉을 자리가 없었습니다 (tidak ada tempat duduk), dan ia berangkat kerja 지하철로 (dengan kereta bawah tanah).",
    ],
  ]),
];

export const topik1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...answers,
    ...nexts,
    ...places,
    ...topicsL,
    ...pictures,
    ...matchesL,
    ...mainsL,
    ...longsL,
    ...topicsR,
    ...blanks,
    ...notices,
    ...matchesR,
    ...orders,
    ...mainsR,
    ...longsR,
    ...answers2,
    ...nexts2,
    ...places2,
    ...topicsL2,
    ...pictures2,
    ...matchesL2,
    ...mainsL2,
    ...longsL2,
    ...topicsR2,
    ...blanks2,
    ...notices2,
    ...matchesR2,
    ...orders2,
    ...mainsR2,
    ...longsR2,
  ],
  taskGroups: [
    { name: "듣기", tasks: [L_ANSWER, L_NEXT, L_PLACE, L_TOPIC, L_PICTURE, L_MATCH, L_MAIN, L_LONG] },
    { name: "읽기", tasks: [R_TOPIC, R_BLANK, R_NOTICE, R_MATCH, R_ORDER, R_MAIN, R_LONG] },
  ],
  taskAlias: {
    "알맞은 대답": L_ANSWER,
    "이어지는 말": L_NEXT,
    "여기는 어디입니까": L_PLACE,
    "무엇에 대해 말하고 있습니까": L_TOPIC,
    듣기: L_MATCH,
    "무엇에 대한 내용입니까": R_TOPIC,
    "빈칸 채우기": R_BLANK,
    안내문: R_NOTICE,
    "내용 일치": R_MATCH,
    "순서대로 나열": R_ORDER,
  },
};
