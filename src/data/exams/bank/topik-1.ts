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
