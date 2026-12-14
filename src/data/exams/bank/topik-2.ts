import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal TOPIK II: minimal 15 soal (5 per tingkat) untuk setiap jenis tugas
 * objektif termasuk isian 51/52, dan 6 untuk tulisan 53/54. Bertahap dari Dasar (≈ level 3:
 * -(으)러, -다가, -아서/어서, kosakata sehari-hari) ke Menengah (≈ level 4:
 * -더니, -느라고, -기 마련이다, berita dan wawancara) dan Mahir (≈ level 5–6:
 * -기는커녕, -(으)ㄹ 턱이 없다, kuliah, editorial, sikap penulis). Semua soal
 * ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal resmi. Angka
 * pada grafik dan tabel adalah data fiktif untuk latihan.
 */

type Lv = 1 | 2 | 3;
/** [naskah audio atau bacaan, opsi (pertama benar), penjelasan, perintah khusus?] */
type Item = [ctx: string, opts: string[], explain: string, prompt?: string];
type Ask = [prompt: string, opts: string[], explain: string];
/** [kalimat dengan ___, jawaban, jawaban lain yang diterima, penjelasan] */
type Fill = [display: string, answer: string, accept: string[], explain: string];

// ---------- Nama tugas ----------

const L_PICTURE = "듣기: 알맞은 그림·그래프 고르기";
const L_NEXT = "듣기: 이어지는 말 고르기";
const L_ACTION = "듣기: 이어질 행동 고르기";
const L_MATCH = "듣기: 내용과 같은 것 고르기";
const L_MAIN = "듣기: 중심 생각 고르기";
const L_STANCE = "듣기: 담화 상황·태도 고르기";
const L_LONG = "듣기: 긴 대화·강연 이해";

const W51 = "쓰기: 51번 실용문 빈칸";
const W52 = "쓰기: 52번 설명문 빈칸";
const W53 = "쓰기: 53번 그래프 설명";
const W54 = "쓰기: 54번 논술";

const R_GRAMMAR = "읽기: 빈칸에 알맞은 문법 고르기";
const R_SIMILAR = "읽기: 비슷한 의미 표현 고르기";
const R_TOPIC = "읽기: 화제 고르기 (광고·안내문)";
const R_MATCH = "읽기: 내용과 같은 것 고르기";
const R_ORDER = "읽기: 순서 배열";
const R_HEADLINE = "읽기: 신문 기사 제목 이해";
const R_BLANK = "읽기: 빈칸에 알맞은 내용 고르기";
const R_MAIN = "읽기: 주제·필자의 의도 고르기";
const R_INSERT = "읽기: 문장 넣기";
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
  options: [...options],
  answer,
  explain,
});

const order = (level: Lv, items: string[], explain: string): Question => ({
  type: "order",
  task: R_ORDER,
  level,
  prompt: "다음 문장을 순서대로 맞게 배열하십시오.",
  items,
  joiner: " ",
  explain,
});

/** Isian 51/52: satu teks untuk satu atau dua rumpang (㉠, ㉡). */
const fills = (task: string, level: Lv, passage: string, items: Fill[]): Question[] =>
  items.map(([display, answer, accept, explain], i): Question => ({
    type: "type",
    task,
    level,
    passage,
    prompt: `${i === 0 ? "㉠" : "㉡"}에 들어갈 말을 쓰십시오. (Tulis bagian yang hilang saja, bukan seluruh kalimat.)`,
    display,
    answer,
    accept,
    explain,
  }));

const LENGTH_53 = "(Data fiktif untuk latihan. Panjang 200–300 자 termasuk spasi; gaya tulis -다/-ㄴ다.)";
const LENGTH_54 = "(Panjang 600–700 자 termasuk spasi; gaya tulis -다/-ㄴ다.)";

const graph = (level: Lv, subject: string, table: string[][], checklist: string[], model: string, extra = ""): Question => ({
  type: "write",
  task: W53,
  level,
  prompt: `다음은 '${subject}'에 대한 자료이다. ${extra}이 내용을 200~300자의 글로 쓰십시오. 단, 글의 제목은 쓰지 마십시오.\n${LENGTH_53}`,
  table,
  unit: "karakter",
  minWords: 200,
  maxWords: 300,
  minutes: 12,
  checklist,
  model,
});

const essay = (level: Lv, intro: string, topic: string, points: string[], checklist: string[], model: string): Question => ({
  type: "write",
  task: W54,
  level,
  prompt: `다음을 주제로 하여 자신의 생각을 600~700자로 글을 쓰십시오. 단, 문제를 그대로 옮겨 쓰지 마십시오.\n\n${intro} 아래의 내용을 중심으로 '${topic}'에 대한 자신의 생각을 쓰라.\n${points.map((p) => `• ${p}`).join("\n")}\n${LENGTH_54}`,
  unit: "karakter",
  minWords: 600,
  maxWords: 700,
  minutes: 30,
  checklist,
  model,
});

// ---------- 듣기: 알맞은 그림·그래프 고르기 ----------

const picture = listen(L_PICTURE, "다음을 듣고 알맞은 그림 또는 그래프를 고르십시오. (Isi gambar/grafik dijelaskan dengan kata-kata.)");

const pictures: Question[] = [
  ...picture(1, [
    [
      "여자: 손님, 이 셔츠는 어떠세요? 요즘 제일 잘 나가는 거예요. 남자: 색깔은 마음에 드는데 좀 큰 것 같아요. 한 치수 작은 걸로 입어 볼 수 있을까요? 여자: 네, 탈의실은 저쪽에 있습니다.",
      [
        "Pegawai wanita menunjukkan kemeja kepada pelanggan pria di toko pakaian.",
        "Pelanggan pria membayar kemeja di kasir.",
        "Pelanggan wanita mencoba kemeja, dilayani pegawai pria.",
        "Pria mengembalikan kemeja yang robek kepada pegawai.",
      ],
      "잘 나가다 = laris; 한 치수 작은 걸로 = ukuran satu tingkat lebih kecil; 탈의실 = ruang ganti. Wanita adalah pegawai (memanggil 손님), pria pelanggan yang masih memilih ukuran, belum membayar.",
    ],
    [
      "남자: 이 상자 어디에 둘까요? 여자: 무거우니까 일단 바닥에 내려놓으세요. 책장 정리가 끝나면 제가 넣을게요. 남자: 네, 여기 둘게요.",
      [
        "Pria memegang kotak berat, wanita merapikan rak buku sambil menunjuk ke lantai.",
        "Pria meletakkan kotak di rak paling atas.",
        "Wanita mengangkat kotak, pria merapikan rak buku.",
        "Pria dan wanita bersama-sama membuka kotak.",
      ],
      "내려놓다 = menaruh ke bawah; 일단 = untuk sementara; 책장 정리 = merapikan rak buku. Pria membawa kotak, wanita sedang merapikan rak dan menyuruh menaruh kotak di lantai dulu.",
    ],
    [
      "직장인들이 점심시간에 가장 많이 하는 활동을 조사한 결과, 식사 후 휴식이 45퍼센트로 가장 많았습니다. 그다음은 운동이 25퍼센트, 자기 계발이 20퍼센트로 뒤를 이었습니다.",
      [
        "Grafik batang: istirahat setelah makan 45%, olahraga 25%, pengembangan diri 20%.",
        "Grafik batang: olahraga 45%, istirahat setelah makan 25%, pengembangan diri 20%.",
        "Grafik batang: istirahat setelah makan 45%, pengembangan diri 25%, olahraga 20%.",
        "Grafik batang: pengembangan diri 45%, olahraga 25%, istirahat setelah makan 20%.",
      ],
      "식사 후 휴식 = istirahat sesudah makan; 자기 계발 = pengembangan diri; 뒤를 잇다 = menyusul di urutan berikutnya. Urutannya: istirahat 45% → olahraga 25% → pengembangan diri 20%.",
    ],
  ]),
  ...picture(2, [
    [
      "남자: 어, 프린터에서 종이가 안 나오네요. 여자: 종이가 걸린 것 같아요. 제가 뚜껑을 열고 있을 테니까 안에 걸린 종이를 좀 빼 주세요. 남자: 아, 여기 있네요.",
      [
        "Wanita membuka tutup printer, pria menarik kertas yang tersangkut.",
        "Pria membuka tutup printer, wanita menarik kertas yang tersangkut.",
        "Wanita mengisi kertas baru ke printer, pria hanya melihat.",
        "Pria menelepon teknisi sementara wanita menunggu.",
      ],
      "종이가 걸리다 = kertas tersangkut; 뚜껑을 열다 = membuka tutup; 빼 주세요 = tolong tarik keluar. Wanita menahan tutup (제가 … 열고 있을 테니까), pria yang mengambil kertasnya.",
    ],
    [
      "남자: 손님, 공연 시작 전에 휴대 전화는 꺼 주시기 바랍니다. 여자: 아, 죄송합니다. 지금 끌게요. 그런데 사진은 찍어도 되나요? 남자: 아니요, 공연 중에는 촬영하실 수 없습니다.",
      [
        "Petugas pria menegur penonton wanita yang memegang ponsel di kursi gedung pertunjukan.",
        "Wanita memotret pria di depan gedung pertunjukan.",
        "Petugas wanita memeriksa tiket penonton pria di pintu masuk.",
        "Pria dan wanita bertepuk tangan setelah pertunjukan selesai.",
      ],
      "공연 = pertunjukan; 꺼 주시기 바랍니다 = mohon dimatikan; 촬영 = pengambilan gambar. Pertunjukan belum mulai (시작 전), pria petugas meminta wanita mematikan ponselnya.",
    ],
    [
      "최근 몇 년 동안 우리 시의 공공 자전거 이용자 수는 꾸준히 늘었습니다. 2020년에 2만 명이었던 이용자는 2022년에 3만 명으로 늘었고, 올해는 5만 명을 넘었습니다.",
      [
        "Grafik garis terus naik: 20 ribu (2020) → 30 ribu (2022) → lebih dari 50 ribu (tahun ini).",
        "Grafik garis naik lalu turun: 20 ribu (2020) → 50 ribu (2022) → 30 ribu (tahun ini).",
        "Grafik garis terus turun: 50 ribu (2020) → 30 ribu (2022) → 20 ribu (tahun ini).",
        "Grafik garis naik pelan: 20 ribu (2020) → 30 ribu (2022) → 40 ribu (tahun ini).",
      ],
      "꾸준히 늘다 = terus meningkat; 2만 = 20.000; 5만 명을 넘다 = melebihi 50.000 orang. Hanya grafik pertama yang terus naik sampai lebih dari 50 ribu.",
    ],
  ]),
  ...picture(3, [
    [
      "국내 전자책 시장 규모는 2019년 이후 매년 증가해 왔으나 올해 처음으로 감소세로 돌아섰습니다. 반면 오디오북 시장은 같은 기간 동안 한 번도 줄지 않고 꾸준히 성장했습니다.",
      [
        "E-book naik setiap tahun lalu turun tahun ini; audiobook terus naik.",
        "E-book dan audiobook sama-sama turun tahun ini.",
        "E-book terus naik; audiobook naik lalu turun tahun ini.",
        "E-book terus turun sejak 2019; audiobook terus naik.",
      ],
      "감소세로 돌아서다 = berbalik menjadi tren turun; 반면 = sebaliknya; 꾸준히 성장하다 = tumbuh terus. E-book naik sampai tahun lalu lalu turun, audiobook tidak pernah turun.",
    ],
    [
      "여자: 선생님, 이 화분을 창가로 옮길까요? 햇빛을 좀 더 받아야 할 것 같은데요. 남자: 아니요, 그 식물은 직사광선에 약해요. 차라리 책상 옆 그늘진 곳에 두는 게 나아요.",
      [
        "Wanita memegang pot tanaman sambil bertanya, pria menunjuk ke tempat teduh di samping meja.",
        "Pria memindahkan pot ke dekat jendela yang terkena sinar matahari.",
        "Wanita menyiram tanaman di dekat jendela sementara pria membaca.",
        "Pria dan wanita membeli pot tanaman di toko bunga.",
      ],
      "화분 = pot tanaman; 창가 = dekat jendela; 직사광선에 약하다 = tidak tahan sinar matahari langsung; 그늘진 곳 = tempat teduh. Pria menolak usul ke jendela dan menunjuk tempat teduh.",
    ],
    [
      "직장인 천 명에게 이직을 고민하는 이유를 물은 결과, 낮은 연봉이 38퍼센트로 1위를 차지했습니다. 과도한 업무량은 27퍼센트로, 지난해 1위였던 인간관계를 앞질렀습니다.",
      [
        "Gaji rendah 38% (peringkat 1), beban kerja berlebih 27% (peringkat 2), hubungan antarmanusia di bawah 27%.",
        "Beban kerja berlebih 38% (peringkat 1), gaji rendah 27% (peringkat 2), hubungan antarmanusia di bawah 27%.",
        "Hubungan antarmanusia 38% (peringkat 1), gaji rendah 27% (peringkat 2), beban kerja di bawah 27%.",
        "Gaji rendah 38% (peringkat 1), hubungan antarmanusia 27% (peringkat 2), beban kerja di bawah 27%.",
      ],
      "이직 = pindah kerja; 연봉 = gaji tahunan; 과도한 업무량 = beban kerja berlebih; 앞지르다 = menyalip. Beban kerja menyalip hubungan antarmanusia, jadi hubungan antarmanusia berada di bawah 27%.",
    ],
  ]),
];

// ---------- 듣기: 이어지는 말 고르기 ----------

const next = listen(L_NEXT, "다음을 듣고 이어질 수 있는 말로 가장 알맞은 것을 고르십시오.");

const nexts: Question[] = [
  ...next(1, [
    [
      "남자: 수진 씨, 이번 주 금요일 회식에 올 수 있어요? 여자: 가고 싶은데 그날 저녁에 친구 결혼식이 있어서요.",
      ["그럼 다음 회식 때는 꼭 와요.", "결혼식에 잘 다녀왔어요?", "회식 장소가 어디인지 알려 줄래요?", "네, 금요일에 꼭 오세요."],
      "회식 = makan bersama rekan kantor. Wanita tidak bisa datang karena pernikahan teman, jadi tanggapan wajar: 그럼 다음 회식 때는 꼭 와요 (kalau begitu, lain kali datang ya). 다녀왔어요? bentuk lampau, padahal pernikahannya belum terjadi.",
    ],
    [
      "여자: 이 노트북을 수리하고 싶은데요. 화면이 자꾸 꺼져요. 남자: 언제 구입하셨어요? 무상 수리 기간이 지나면 비용이 들거든요.",
      ["작년 봄에 샀으니까 아직 일 년이 안 됐어요.", "화면이 아주 커서 좋아요.", "수리비는 벌써 냈어요.", "새 노트북을 사려고 왔어요."],
      "구입하다 = membeli; 무상 수리 기간 = masa garansi gratis; 비용이 들다 = memakan biaya. Pertanyaan '언제' dijawab dengan waktu pembelian.",
    ],
    [
      "남자: 다음 주 발표 자료 다 만들었어요? 여자: 거의 다 했는데 그래프를 어떻게 넣어야 할지 모르겠어요.",
      ["그럼 제가 내일 도와 드릴게요.", "발표가 정말 좋았어요.", "그래프가 없어서 다행이에요.", "자료를 벌써 다 보냈군요."],
      "발표 자료 = bahan presentasi; 어떻게 넣어야 할지 모르겠다 = tidak tahu cara memasukkannya. Tanggapan yang tepat menawarkan bantuan. Presentasinya belum terjadi, jadi 좋았어요 salah.",
    ],
  ]),
  ...next(2, [
    [
      "여자: 요즘 회사 근처로 이사할까 고민 중이에요. 남자: 지금 사는 곳에서 회사까지 얼마나 걸리는데요?",
      ["지하철을 두 번 갈아타서 한 시간 반쯤 걸려요.", "이사한 지 벌써 일 년이 됐어요.", "회사가 다음 달에 문을 열어요.", "그 집은 방이 세 개예요."],
      "얼마나 걸리다 = berapa lama waktu tempuhnya; 갈아타다 = berganti kendaraan. Jawaban harus menyebut lama perjalanan.",
    ],
    [
      "남자: 이번 주말에 등산 가기로 한 거 기억하죠? 여자: 그런데 일기 예보를 보니까 주말 내내 비가 온대요.",
      ["그럼 날씨가 좋아지면 다음 주에 가요.", "그래서 등산이 정말 즐거웠군요.", "우산을 안 가져와서 비를 맞았어요.", "주말에 날씨가 맑아서 다행이에요."],
      "일기 예보 = prakiraan cuaca; 주말 내내 = sepanjang akhir pekan; -대요 = katanya. Karena akan hujan, pendakian diundur. Opsi lain bertentangan dengan waktu atau isi prakiraan.",
    ],
    [
      "여자: 부장님, 고객사에서 계약서 내용을 일부 수정해 달라고 연락이 왔습니다. 남자: 그래요? 수정할 부분을 정리해서 오늘 중으로 보고해 주세요.",
      ["네, 정리되는 대로 바로 보고드리겠습니다.", "네, 계약서에 벌써 서명하셨습니다.", "아니요, 고객사에 아직 가 본 적이 없습니다.", "네, 어제 보고해 주셔서 감사합니다."],
      "고객사 = perusahaan klien; 수정하다 = merevisi; 오늘 중으로 = paling lambat hari ini; -는 대로 = begitu … (segera). Bawahan menyanggupi perintah atasan.",
    ],
  ]),
  ...next(3, [
    [
      "남자: 이번 프로젝트 마감을 일주일 앞당겨야 한대요. 여자: 지금도 일정이 빠듯한데 일주일이나요? 남자: 네, 그래서 다른 팀에서 인력을 지원받는 방안을 검토하고 있어요.",
      ["그렇게 되면 그나마 일정을 맞출 수 있겠네요.", "마감이 늦춰져서 여유가 생겼네요.", "다른 팀은 프로젝트를 벌써 끝냈대요.", "그럼 일주일 동안 쉬어도 되겠네요."],
      "앞당기다 = memajukan (jadwal); 빠듯하다 = mepet; 인력을 지원받다 = mendapat bantuan tenaga; 그나마 = setidaknya. Tambahan tenaga membuat jadwal yang dimajukan masih mungkin dikejar. 늦춰지다 (diundur) kebalikan dari 앞당기다.",
    ],
    [
      "여자: 요즘 아이가 학원을 그만두고 싶다고 해서 고민이에요. 남자: 무조건 다니라고 하기보다는 왜 그런지 먼저 이야기를 들어 보는 게 어때요?",
      ["그래야겠어요. 오늘 저녁에 차분히 이야기해 봐야겠네요.", "아이가 학원을 아주 좋아해서 다행이에요.", "이야기를 들어 줘서 아이가 고마워했어요.", "학원비가 많이 내려서 기뻐요."],
      "무조건 = begitu saja/tanpa syarat; 차분히 = dengan tenang; -아야겠다 = sebaiknya saya …. Wanita menerima saran pria untuk mendengarkan anaknya dulu.",
    ],
    [
      "남자: 고객 센터지요? 지난주에 주문한 책상이 오늘 도착했는데 다리 하나가 부러져 있네요. 여자: 불편을 드려 죄송합니다. 사진을 찍어서 보내 주시면 확인 후 교환해 드리겠습니다.",
      ["교환하면 언제쯤 다시 받을 수 있을까요?", "책상을 아직 주문하지 않았어요.", "다리가 튼튼해서 마음에 들어요.", "그럼 사진은 찍지 않아도 되겠네요."],
      "부러지다 = patah; 불편을 드리다 = menimbulkan ketidaknyamanan; 교환 = penukaran. Wajar jika pelanggan menanyakan kapan barang pengganti datang. Ia justru diminta mengirim foto.",
    ],
  ]),
];

// ---------- 듣기: 이어질 행동 고르기 ----------

const action = listen(L_ACTION, "여자가 이어서 할 행동으로 가장 알맞은 것을 고르십시오.");
const MAN_ACT = "남자가 이어서 할 행동으로 가장 알맞은 것을 고르십시오.";

const actions: Question[] = [
  ...action(1, [
    [
      "남자: 수미 씨, 회의실 예약했어요? 여자: 아, 깜빡했어요. 지금 바로 할게요. 남자: 그리고 회의 끝나고 먹을 간식도 좀 주문해 주세요. 여자: 네, 예약부터 하고 주문할게요.",
      ["회의실을 예약한다.", "간식을 주문한다.", "회의에 들어간다.", "간식을 사러 나간다."],
      "깜빡하다 = lupa; -부터 하고 = mengerjakan … dulu, lalu. Wanita memesan ruang rapat dulu, baru kemudian camilan.",
    ],
    [
      "여자: 이 서류에 이름하고 연락처를 쓰시면 돼요. 남자: 네, 그런데 신분증도 필요한가요? 여자: 네, 서류를 다 쓰시고 신분증과 같이 저에게 주세요. 남자: 알겠습니다.",
      ["서류를 작성한다.", "신분증을 새로 만든다.", "여자에게 전화를 건다.", "서류를 복사한다."],
      "서류 = dokumen/formulir; 연락처 = nomor kontak; 신분증 = kartu identitas. Langkah pertama pria: mengisi formulir, lalu menyerahkannya bersama KTP.",
      MAN_ACT,
    ],
    [
      "남자: 오늘 저녁에 손님이 오시는데 장 보러 같이 갈래요? 여자: 저는 집 청소를 먼저 할게요. 당신은 마트 가는 길에 세탁소에 맡긴 옷 좀 찾아다 줘요. 남자: 알았어요. 그럼 다녀올게요.",
      ["장을 보러 가면서 세탁소에서 옷을 찾아온다.", "집 청소를 한다.", "손님에게 전화를 한다.", "세탁소에 옷을 맡긴다."],
      "장을 보다 = berbelanja kebutuhan dapur; 맡긴 옷을 찾다 = mengambil baju yang dititipkan. Pria pergi belanja sekaligus mengambil baju. Membersihkan rumah adalah tugas wanita; 맡기다 (menitipkan) berbeda dengan 찾다 (mengambil).",
      MAN_ACT,
    ],
  ]),
  ...action(2, [
    [
      "여자: 과장님, 내일 출장 때 가져갈 제품 샘플이 아직 안 왔어요. 남자: 그래요? 택배 회사에 연락해 봤어요? 여자: 아직이요. 남자: 그럼 먼저 배송 조회부터 해 보고 오늘 안에 도착하는지 확인해 주세요.",
      ["배송 상황을 확인한다.", "출장을 취소한다.", "샘플을 직접 가지러 간다.", "택배를 보낸다."],
      "출장 = perjalanan dinas; 배송 조회 = melacak kiriman; 오늘 안에 = hari ini juga. Atasan menyuruh melacak kiriman lebih dulu.",
    ],
    [
      "남자: 다음 달 동아리 축제 포스터 만들었어요? 여자: 네, 초안은 만들었는데 날짜하고 장소가 확정이 안 돼서 비워 뒀어요. 남자: 장소는 학생회관으로 정해졌대요. 날짜는 제가 회장한테 물어보고 알려 줄게요.",
      ["회장에게 축제 날짜를 물어본다.", "학생회관을 예약한다.", "포스터를 인쇄한다.", "포스터 초안을 만든다."],
      "초안 = draf; 확정되다 = dipastikan; 비워 두다 = dibiarkan kosong. Pria berjanji menanyakan tanggal kepada ketua (회장). Draf poster sudah dibuat wanita.",
      MAN_ACT,
    ],
    [
      "여자: 선생님, 이번 장학금 신청 서류를 내려고 하는데요. 남자: 성적 증명서는 준비했어요? 여자: 아니요, 그건 아직 못 했어요. 남자: 그건 행정실에서 바로 뗄 수 있으니까 먼저 떼어 오세요. 추천서는 내가 오늘 써 줄게요.",
      ["행정실에 가서 성적 증명서를 발급받는다.", "추천서를 쓴다.", "장학금 서류를 바로 제출한다.", "선생님에게 추천서를 부탁한다."],
      "장학금 = beasiswa; 성적 증명서 = transkrip nilai; 떼다 = mengurus/mencetak (dokumen resmi); 추천서 = surat rekomendasi. Wanita harus mengambil transkrip dulu; surat rekomendasi ditulis oleh dosen.",
    ],
  ]),
  ...action(3, [
    [
      "남자: 김 대리, 신제품 설문 조사 결과는 정리됐나요? 여자: 응답 분석은 끝났는데 연령대별로 차이가 커서 해석을 어떻게 할지 고민 중입니다. 남자: 그럼 연령대별 결과를 따로 그래프로 만들어 보세요. 그걸 보고 회의에서 같이 논의합시다. 여자: 네, 회의 전까지 준비해 두겠습니다.",
      ["연령대별로 결과를 나누어 그래프를 만든다.", "설문 조사를 다시 실시한다.", "회의 일정을 조정한다.", "응답 분석을 처음부터 다시 한다."],
      "설문 조사 = survei; 연령대별 = per kelompok usia; 해석 = interpretasi; 논의하다 = membahas. Atasan meminta grafik per kelompok usia sebelum rapat. Analisis jawaban sudah selesai.",
    ],
    [
      "여자: 이번 주민 설명회 준비는 어떻게 돼 가요? 남자: 장소는 구민회관으로 정했고, 안내문도 다 붙였어요. 그런데 참석 인원이 예상보다 많을 것 같아서 의자가 부족할 수도 있어요. 여자: 그럼 옆 학교에 연락해서 의자를 빌릴 수 있는지 알아봐 주세요. 남자: 네, 바로 전화해 볼게요.",
      ["학교에 의자를 빌릴 수 있는지 문의한다.", "안내문을 붙인다.", "설명회 장소를 바꾼다.", "의자를 새로 구입한다."],
      "주민 설명회 = pertemuan sosialisasi warga; 참석 인원 = jumlah peserta; 알아보다 = mencari tahu. Pria akan menelepon sekolah untuk meminjam kursi; pengumuman sudah ditempel.",
      MAN_ACT,
    ],
    [
      "남자: 박사님, 실험 결과가 예상과 다르게 나왔습니다. 여자: 측정 장비는 점검해 봤어요? 지난주에도 오류가 있었잖아요. 남자: 아직 확인하지 못했습니다. 여자: 장비 문제일 수도 있으니까 결론을 내리기 전에 점검부터 하고, 같은 조건으로 한 번 더 실험해 봅시다.",
      ["측정 장비에 이상이 있는지 점검한다.", "실험 결과로 보고서를 쓴다.", "새로운 조건으로 실험을 설계한다.", "장비를 새로 주문한다."],
      "측정 장비 = alat ukur; 점검하다 = memeriksa; 결론을 내리다 = menarik kesimpulan. Langkah pertama yang diminta: periksa alat dulu, baru ulangi eksperimen dengan kondisi yang sama (bukan kondisi baru).",
      MAN_ACT,
    ],
  ]),
];

// ---------- 듣기: 내용과 같은 것 고르기 ----------

const matchL = listen(L_MATCH, "들은 내용과 같은 것을 고르십시오.");

const matchesL: Question[] = [
  ...matchL(1, [
    [
      "여자: 민호 씨, 내일 도서관에 같이 갈래요? 남자: 내일은 오전에 아르바이트가 있어서 오후에만 갈 수 있어요. 여자: 괜찮아요. 그럼 두 시에 정문 앞에서 만나요. 남자: 좋아요. 제가 노트북도 가져갈게요.",
      ["남자는 내일 오전에 일을 한다.", "두 사람은 오전에 도서관에 간다.", "여자가 노트북을 가져올 것이다.", "두 사람은 도서관 안에서 만나기로 했다."],
      "아르바이트 = kerja paruh waktu; 정문 = gerbang utama. Pria bekerja pagi, jadi mereka bertemu jam dua siang di depan gerbang. Yang membawa laptop adalah pria.",
    ],
    [
      "남자: 이번 주말부터 우리 아파트 놀이터 공사가 시작된대요. 여자: 그래요? 얼마 동안 해요? 남자: 한 달 정도 걸린대요. 그동안 아이들은 근처 공원 놀이터를 이용하라고 안내문이 붙어 있었어요.",
      ["공사는 한 달쯤 걸린다.", "공사는 이미 끝났다.", "공원 놀이터를 공사한다.", "아이들은 공사 기간에도 아파트 놀이터를 이용할 수 있다."],
      "놀이터 = taman bermain; 공사 = pekerjaan konstruksi; 안내문 = pengumuman. Konstruksi taman bermain apartemen berlangsung sekitar sebulan; selama itu anak-anak memakai taman di dekat sana.",
    ],
    [
      "고객 여러분께 안내 말씀 드립니다. 저희 백화점은 오늘 오후 여덟 시에 영업을 마칩니다. 지하 일 층 식품 매장에서는 영업 종료 한 시간 전부터 모든 빵과 도시락을 삼십 퍼센트 할인해 드립니다. 감사합니다.",
      ["식품 매장은 일곱 시부터 할인을 한다.", "백화점은 아홉 시에 문을 닫는다.", "할인은 일 층에서 한다.", "백화점의 모든 상품을 삼십 퍼센트 할인한다."],
      "영업을 마치다 = tutup; 지하 일 층 = lantai B1; 종료 한 시간 전 = satu jam sebelum tutup. Tutup jam 8, jadi diskon mulai jam 7, hanya untuk roti dan bekal di B1.",
    ],
  ]),
  ...matchL(2, [
    [
      "여자: 요즘 회사에서 점심시간에 외국어 강좌를 연다면서요? 남자: 네, 직원들 요청이 많아서 이번 달부터 시작했어요. 일본어하고 중국어 두 과목인데 수강료는 회사가 전부 지원해 줘요. 여자: 좋네요. 저도 신청해야겠어요. 남자: 그런데 반마다 인원이 열다섯 명으로 제한돼 있어서 서두르셔야 할 거예요.",
      ["강좌 수강료는 회사가 모두 낸다.", "강좌는 퇴근 후에 열린다.", "영어 강좌도 들을 수 있다.", "인원 제한 없이 누구나 들을 수 있다."],
      "강좌 = kursus; 수강료 = biaya kursus; 전부 지원하다 = menanggung seluruhnya; 제한되다 = dibatasi. Kursus diadakan saat makan siang, hanya Jepang dan Mandarin, maksimal 15 orang per kelas.",
    ],
    [
      "어젯밤 서해안 고속도로에서 짙은 안개로 차량 열두 대가 잇따라 부딪치는 사고가 났습니다. 이 사고로 다섯 명이 가벼운 부상을 입어 병원으로 옮겨졌습니다. 경찰은 안개가 낀 상황에서 차들이 속도를 줄이지 않은 것을 사고의 원인으로 보고 있습니다.",
      ["경찰은 차들이 속도를 줄이지 않아서 사고가 났다고 본다.", "이 사고로 다섯 명이 크게 다쳤다.", "사고는 오늘 아침에 일어났다.", "차량 다섯 대가 부딪쳤다."],
      "짙은 안개 = kabut tebal; 잇따라 부딪치다 = bertabrakan beruntun; 가벼운 부상 = luka ringan. Dua belas mobil terlibat, lima orang luka ringan, kejadiannya tadi malam (어젯밤).",
    ],
    [
      "여자: 이번에 구청에서 운영하는 공유 자전거를 이용해 봤는데 정말 편리하더라고요. 남자: 어떻게 이용하는 거예요? 여자: 휴대 전화 앱으로 가까운 대여소를 찾아서 빌리면 돼요. 처음 한 시간은 무료고 그다음부터 요금이 붙어요. 남자: 빌린 곳에 다시 갖다 놓아야 하나요? 여자: 아니요, 어느 대여소에 반납해도 돼요.",
      ["자전거는 아무 대여소에나 반납할 수 있다.", "자전거를 빌리면 처음부터 요금을 낸다.", "자전거는 빌린 곳에 돌려줘야 한다.", "대여소는 구청 안에만 있다."],
      "대여소 = tempat penyewaan; 반납하다 = mengembalikan; 요금이 붙다 = dikenai biaya. Satu jam pertama gratis, dan sepeda boleh dikembalikan di stasiun mana saja.",
    ],
  ]),
  ...matchL(3, [
    [
      "여자: 박사님께서는 도시 숲이 시민들의 건강에 도움이 된다고 하셨는데요. 남자: 네, 도시 숲은 미세 먼지를 줄여 줄 뿐만 아니라 여름철 도심의 온도를 낮추는 효과도 있습니다. 실제로 숲이 조성된 지역은 그렇지 않은 지역보다 한낮 기온이 평균 3도 정도 낮았습니다. 다만 효과를 제대로 보려면 큰 숲 하나를 만들기보다 작은 숲을 여러 곳에 고르게 만드는 것이 낫습니다.",
      ["숲이 있는 지역은 한낮 기온이 더 낮다.", "도시 숲은 미세 먼지를 늘린다.", "큰 숲 하나를 만드는 것이 더 효과적이다.", "도시 숲은 겨울철 기온을 높인다."],
      "미세 먼지 = debu halus; 조성되다 = dibangun/dibentuk; 한낮 기온 = suhu siang hari; 고르게 = merata. Daerah berhutan rata-rata 3 derajat lebih sejuk. Menurut ahli, banyak hutan kecil lebih baik daripada satu hutan besar.",
    ],
    [
      "최근 중고 거래 앱 이용자가 크게 늘면서 관련 피해도 함께 증가하고 있습니다. 특히 물건을 받기 전에 돈을 먼저 보냈다가 연락이 끊기는 사례가 가장 많았습니다. 전문가들은 가능하면 직접 만나서 물건을 확인한 뒤 거래하고, 택배로 거래할 때는 안전 결제 서비스를 이용할 것을 권하고 있습니다.",
      ["전문가들은 택배로 거래할 때 안전 결제를 이용하라고 한다.", "중고 거래 앱 이용자가 줄고 있다.", "가장 많은 피해는 물건이 고장 난 경우이다.", "전문가들은 직접 만나는 거래를 피하라고 한다."],
      "중고 거래 = jual beli barang bekas; 연락이 끊기다 = putus kontak; 안전 결제 = pembayaran aman (rekening bersama). Kasus terbanyak: uang sudah dikirim lalu penjual menghilang. Ahli justru menyarankan bertemu langsung.",
    ],
    [
      "여자: 이번에 새로 도입되는 근로 시간 저축 제도에 대해 설명해 주시겠습니까? 남자: 네, 초과 근무를 한 시간만큼 수당을 받는 대신 그 시간을 저축해 두었다가 나중에 휴가로 쓸 수 있는 제도입니다. 저축한 시간은 최대 이 년까지 보관할 수 있고, 이 기간 안에 쓰지 못하면 그때 수당으로 지급됩니다.",
      ["저축한 시간을 기간 안에 못 쓰면 수당으로 받는다.", "초과 근무 시간은 반드시 수당으로만 받는다.", "저축한 시간은 기간 제한 없이 보관할 수 있다.", "이 제도는 오래전부터 시행되어 왔다."],
      "도입되다 = diperkenalkan/diberlakukan; 초과 근무 = lembur; 수당 = tunjangan/upah lembur; 지급되다 = dibayarkan. Jam lembur bisa ditabung maksimal dua tahun; jika tidak terpakai, dibayar sebagai tunjangan. Sistemnya baru (새로 도입되는).",
    ],
  ]),
];

// ---------- 듣기: 중심 생각 고르기 ----------

const mainL = listen(L_MAIN, "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.");

const mainsL: Question[] = [
  ...mainL(1, [
    [
      "여자: 민수 씨는 왜 매일 계단으로 다녀요? 사무실이 칠 층이잖아요. 남자: 따로 운동할 시간이 없으니까요. 생활 속에서 조금씩 몸을 움직이는 것만으로도 건강에 큰 도움이 돼요.",
      ["일상생활에서 몸을 움직이는 것이 건강에 도움이 된다.", "운동은 따로 시간을 내서 해야 한다.", "칠 층까지 걸어 다니는 것은 위험하다.", "회사 엘리베이터를 고쳐야 한다."],
      "따로 = secara khusus; 생활 속에서 = dalam kehidupan sehari-hari; 몸을 움직이다 = menggerakkan badan. Inti pendapat pria ada di kalimat terakhir.",
    ],
    [
      "남자: 이 식당이 맛집이라고 해서 왔는데 한 시간이나 기다려야 한대요. 여자: 그냥 다른 데 가요. 남자: 저는 맛있는 음식을 먹을 수 있다면 좀 기다리는 건 괜찮다고 생각해요.",
      ["맛있는 음식을 위해서라면 기다릴 수 있다.", "줄이 긴 식당에는 가지 말아야 한다.", "맛집은 대부분 맛이 없다.", "식당은 꼭 예약을 해야 한다."],
      "맛집 = restoran terkenal enak; -다면 = jika memang. Pria bersedia menunggu demi makanan enak; usul pergi ke tempat lain datang dari wanita.",
    ],
    [
      "여자: 요즘 중고 물건을 사는 사람이 많아졌대요. 남자: 저도 자주 사요. 조금만 쓰고 버리는 물건이 많은데 다시 쓰면 돈도 아끼고 환경에도 좋잖아요.",
      ["중고 물건을 다시 쓰는 것은 좋은 일이다.", "새 물건이 더 오래 쓸 수 있다.", "중고 물건은 값이 비싸다.", "물건은 자주 바꿔야 한다."],
      "중고 = bekas; 돈을 아끼다 = menghemat uang; 환경 = lingkungan. Pria berpendapat memakai barang bekas hemat dan ramah lingkungan.",
    ],
  ]),
  ...mainL(2, [
    [
      "여자: 아이가 숙제를 어려워해서 제가 거의 다 해 줬어요. 남자: 그러면 당장은 편하겠지만 아이가 스스로 생각하는 힘을 기르기 어려워요. 시간이 좀 걸리더라도 혼자 해 볼 수 있게 기다려 주는 게 필요해요.",
      ["아이가 스스로 숙제를 하도록 기다려 줘야 한다.", "부모가 아이의 숙제를 대신해 줘야 한다.", "숙제는 아이에게 너무 어렵다.", "숙제를 빨리 끝내는 것이 가장 중요하다."],
      "당장 = untuk saat ini; 스스로 = sendiri; 힘을 기르다 = memupuk kemampuan; -더라도 = walaupun. Pria menyarankan memberi waktu agar anak mengerjakan sendiri.",
    ],
    [
      "남자: 회의 시간이 너무 길어서 오히려 일할 시간이 부족해요. 여자: 그래도 다 같이 의견을 나누는 건 중요하잖아요. 남자: 물론이죠. 하지만 미리 자료를 공유하고 꼭 필요한 안건만 다루면 회의 시간을 절반으로 줄일 수 있을 거예요.",
      ["회의는 준비를 잘해서 짧게 해야 한다.", "회의는 아예 없애야 한다.", "의견을 나누는 것은 중요하지 않다.", "회의 자료를 더 많이 만들어야 한다."],
      "오히려 = malah; 공유하다 = berbagi; 안건 = agenda; 절반 = setengah. Pria setuju rapat penting (물론이죠), tetapi ingin rapat dipersingkat dengan persiapan.",
    ],
    [
      "여자: 요즘 아이들이 너무 어릴 때부터 스마트폰을 쓰는 것 같아요. 남자: 무조건 막을 수는 없죠. 대신 어른들이 올바른 사용법을 알려 주고 사용 시간을 함께 정하는 게 더 현실적이라고 봐요.",
      ["스마트폰 사용법과 시간을 함께 정해 주는 것이 바람직하다.", "아이들의 스마트폰 사용을 완전히 막아야 한다.", "스마트폰은 어른에게도 해롭다.", "아이들은 어른보다 스마트폰을 잘 쓴다."],
      "무조건 막다 = melarang sama sekali; 올바른 사용법 = cara pakai yang benar; 현실적 = realistis. Pria menolak larangan total dan memilih aturan bersama.",
    ],
  ]),
  ...mainL(3, [
    [
      "여자: 요즘 기업들이 사람을 뽑을 때 경력자를 더 선호한다고 하네요. 남자: 당장의 성과만 생각하면 그럴 수 있죠. 하지만 신입 사원을 뽑아 길러 내지 않으면 조직에 새로운 시각이 들어오지 않아서 장기적으로는 경쟁력이 떨어질 수밖에 없습니다.",
      ["장기적으로 보면 기업은 신입 사원을 키워야 한다.", "기업은 경력자만 채용해야 한다.", "신입 사원은 경력자보다 성과가 높다.", "경쟁력은 경력자에게서만 나온다."],
      "경력자 = orang berpengalaman; 선호하다 = lebih menyukai; 길러 내다 = membina; 시각 = sudut pandang; -(으)ㄹ 수밖에 없다 = mau tidak mau pasti. Pria mengakui alasan jangka pendek, tetapi menekankan pentingnya membina karyawan baru.",
    ],
    [
      "여자: 시에서 오래된 시장을 허물고 대형 쇼핑몰을 짓는다고 하던데요. 편리해지긴 하겠죠. 남자: 글쎄요. 전통 시장은 단순히 물건을 사고파는 곳이 아니라 지역의 역사와 이웃 간의 정이 담긴 공간이에요. 개발을 하더라도 그 가치를 살리는 방향을 먼저 고민해야 한다고 생각합니다.",
      ["개발할 때 전통 시장의 가치를 살릴 방안을 찾아야 한다.", "대형 쇼핑몰이 시장보다 편리하다.", "전통 시장은 물건값이 더 싸다.", "개발은 절대 해서는 안 된다."],
      "허물다 = merobohkan; 정 = ikatan rasa kekeluargaan; 담기다 = terkandung; 개발을 하더라도 = walaupun ada pembangunan. Pria tidak menolak pembangunan sama sekali, tetapi ingin nilai pasar tradisional dipertahankan.",
    ],
    [
      "여자: 인공 지능이 번역을 해 주니까 이제 외국어를 배울 필요가 없다는 사람도 있더라고요. 남자: 간단한 의사소통은 기계로 충분할지도 모르죠. 그렇지만 언어를 배운다는 건 그 언어를 쓰는 사람들의 문화와 사고방식을 이해하는 과정이에요. 그런 깊이 있는 이해는 기계가 대신해 줄 수 없습니다.",
      ["외국어 학습은 문화를 이해한다는 점에서 여전히 의미가 있다.", "인공 지능 번역은 정확하지 않다.", "간단한 의사소통도 기계로는 어렵다.", "외국어는 어릴 때 배워야 한다."],
      "의사소통 = komunikasi; 사고방식 = cara berpikir; 깊이 있는 = mendalam; 대신하다 = menggantikan. Pria mengakui mesin cukup untuk komunikasi sederhana, tetapi belajar bahasa tetap bermakna untuk memahami budaya.",
    ],
  ]),
];

// ---------- 듣기: 담화 상황·태도 고르기 ----------

const stance = listen(L_STANCE, "남자가 무엇을 하고 있는지 고르십시오.");
const WOMAN_DOING = "여자가 무엇을 하고 있는지 고르십시오.";
const MAN_INTENT = "남자의 의도로 가장 알맞은 것을 고르십시오.";
const MAN_ATTITUDE = "남자의 태도로 가장 알맞은 것을 고르십시오.";
const WOMAN_ATTITUDE = "여자의 태도로 가장 알맞은 것을 고르십시오.";

const stances: Question[] = [
  ...stance(1, [
    [
      "남자: 여보세요, 거기 서울 호텔이지요? 다음 주 금요일에 2인실을 예약했는데요, 하루 더 묵고 싶어서 연락드렸습니다. 일요일까지 가능할까요? 여자: 잠시만 기다려 주세요. 확인해 보겠습니다.",
      ["숙박 기간을 늘릴 수 있는지 문의하고 있다.", "호텔 예약을 취소하고 있다.", "호텔 위치를 묻고 있다.", "방을 바꿔 달라고 요청하고 있다."],
      "2인실 = kamar untuk dua orang; 묵다 = menginap; 하루 더 = satu hari lagi. Pria ingin memperpanjang menginap sampai hari Minggu.",
    ],
    [
      "이번 주 토요일에 동네 공원에서 벼룩시장이 열립니다. 집에서 쓰지 않는 물건을 가지고 나오시면 누구나 판매자로 참여하실 수 있습니다. 참가 신청은 금요일까지 주민 센터에서 받습니다.",
      ["행사에 참여하는 방법을 안내하고 있다.", "중고 물건을 팔고 있다.", "공원 이용 규칙을 설명하고 있다.", "주민 센터의 위치를 알려 주고 있다."],
      "벼룩시장 = pasar loak; 판매자 = penjual; 참가 신청 = pendaftaran peserta. Pembicara mengumumkan acara dan cara ikut serta.",
      WOMAN_DOING,
    ],
    [
      "남자: 이 휴대폰 케이스를 어제 샀는데요, 집에 가서 보니까 모서리에 금이 가 있더라고요. 다른 걸로 바꿔 주실 수 있을까요? 여자: 네, 영수증 있으시면 바로 교환해 드릴게요.",
      ["불량 제품을 교환하고 싶어 한다.", "돈을 돌려받으려고 한다.", "새 휴대폰을 사려고 한다.", "영수증을 다시 받으려고 한다."],
      "모서리 = sudut; 금이 가다 = retak; 다른 걸로 바꾸다 = menukar dengan yang lain. Pria meminta penukaran barang, bukan uang kembali (환불).",
      MAN_INTENT,
    ],
  ]),
  ...stance(2, [
    [
      "여자: 과장님, 이번 신입 사원 연수를 2박 3일에서 하루로 줄이자는 의견이 있던데요. 남자: 비용을 아끼자는 취지는 알겠지만, 연수는 신입 사원들이 회사 문화를 익히고 동료들과 친해지는 중요한 기회예요. 하루만으로는 그런 효과를 기대하기 어렵다고 봅니다.",
      ["연수 기간 단축을 우려하고 있다.", "비용 절감에 적극적으로 찬성하고 있다.", "연수 프로그램에 관심이 없다.", "신입 사원들의 태도를 비판하고 있다."],
      "연수 = pelatihan; 취지 = maksud/tujuan; 익히다 = membiasakan diri; 단축 = pemendekan. Pria memahami alasan biaya, tetapi khawatir satu hari tidak cukup.",
      MAN_ATTITUDE,
    ],
    [
      "남자: 이번 학기부터 학교 도서관이 24시간 운영된다고 해서 기대했는데 어때요? 여자: 막상 밤에 가 보니 난방도 안 되고 열람실도 한 곳만 열어서 자리가 없더라고요. 이름만 24시간이지 제대로 이용하기가 어려워요.",
      ["새로운 운영 방식에 실망하고 있다.", "도서관 운영에 만족하고 있다.", "도서관을 더 자주 이용하려고 한다.", "24시간 운영에 반대하는 사람을 설득하고 있다."],
      "막상 = ternyata saat benar-benar; 난방 = pemanas; 열람실 = ruang baca; 이름만 ~이지 = hanya namanya saja …. Wanita kecewa karena layanan 24 jam tidak berjalan baik.",
      WOMAN_ATTITUDE,
    ],
    [
      "여자: 이번에 찾아가는 도서관 사업을 시작하셨는데요, 어떤 사업인가요? 남자: 도서관에 오기 어려운 어르신이나 장애인 분들을 위해 직원이 직접 책을 가지고 댁으로 찾아가는 서비스입니다. 원하시는 책을 전화로 신청하시면 일주일 안에 가져다 드립니다.",
      ["새로 시작한 서비스를 소개하고 있다.", "도서관 이용자 감소를 걱정하고 있다.", "책을 기부해 달라고 부탁하고 있다.", "도서관 직원을 모집하고 있다."],
      "사업 = program; 어르신 = lansia; 장애인 = penyandang disabilitas; 댁 = rumah (hormat). Pria menjelaskan program baru yang mengantar buku ke rumah.",
    ],
  ]),
  ...stance(3, [
    [
      "일부에서는 기본 소득 제도가 사람들의 일할 의욕을 떨어뜨릴 것이라고 주장합니다. 그러나 해외에서 시범적으로 실시한 결과를 보면 오히려 구직 활동이 늘어난 사례도 적지 않습니다. 물론 재원 마련이라는 과제가 남아 있지만, 막연한 우려만으로 논의 자체를 막는 것은 바람직하지 않습니다.",
      ["기본 소득에 대한 성급한 반대를 경계하고 있다.", "기본 소득 제도를 당장 시행하라고 요구하고 있다.", "기본 소득이 일할 의욕을 떨어뜨린다고 확신하고 있다.", "재원 마련 문제를 가볍게 여기고 있다."],
      "의욕 = semangat; 시범적으로 = sebagai uji coba; 구직 활동 = mencari kerja; 재원 마련 = penyediaan dana; 막연한 우려 = kekhawatiran yang samar. Pembicara mengakui masalah dana, tetapi menolak menutup diskusi hanya karena kekhawatiran.",
      MAN_ATTITUDE,
    ],
    [
      "여자: 문화재 보호 구역 안에 있는 낡은 주택들 말인데요, 주민들은 생활이 불편하다며 수리를 허용해 달라고 요구하고 있습니다. 남자: 주민들의 불편은 충분히 이해합니다. 그렇다고 원칙 없이 허용하면 문화재 주변의 경관이 훼손될 수 있습니다. 전통 양식을 지키는 범위 안에서 수리를 지원하는 방안을 함께 마련해야 할 것입니다.",
      ["양측의 입장을 고려한 절충안을 제시하고 있다.", "주민들의 요구를 전적으로 받아들이고 있다.", "문화재 보호를 이유로 수리를 전면 금지하고 있다.", "문제 해결을 정부에 미루고 있다."],
      "문화재 보호 구역 = kawasan cagar budaya; 허용하다 = mengizinkan; 경관이 훼손되다 = pemandangan rusak; 전통 양식 = gaya tradisional; 절충안 = jalan tengah. Pria menimbang kedua pihak dan mengusulkan perbaikan dengan syarat.",
      MAN_ATTITUDE,
    ],
    [
      "지금부터 지난 분기 실적을 말씀드리겠습니다. 매출은 작년 같은 기간보다 십이 퍼센트 늘었지만 원자재 가격이 오르면서 영업 이익은 오히려 줄었습니다. 이에 따라 다음 분기에는 생산 과정을 효율화하여 비용을 줄이는 데 힘을 쏟을 계획입니다.",
      ["실적을 보고하고 앞으로의 계획을 밝히고 있다.", "원자재 가격 인상을 요구하고 있다.", "매출 감소의 책임을 묻고 있다.", "신제품의 장점을 홍보하고 있다."],
      "분기 = kuartal; 실적 = kinerja; 매출 = penjualan; 원자재 = bahan baku; 영업 이익 = laba usaha; 효율화하다 = mengefisienkan. Pembicara melaporkan kinerja lalu menyampaikan rencana. Penjualan justru naik, bukan turun.",
      WOMAN_DOING,
    ],
  ]),
];

// ---------- 듣기: 긴 대화·강연 이해 ----------

const longL = shared(L_LONG, "audio");

const EXCHANGE =
  "여자: 선배, 저 다음 학기에 교환 학생으로 가 보고 싶은데 뭐부터 준비해야 할까요? 남자: 먼저 학교 국제 교류처 홈페이지에서 모집 공고를 확인해 봐. 보통 학기 시작 육 개월 전에 신청을 받거든. 여자: 어학 성적도 필요하죠? 남자: 응, 대부분의 학교가 공인 어학 성적을 요구해. 성적이 나오는 데 시간이 걸리니까 시험부터 빨리 보는 게 좋아. 여자: 알겠어요. 그럼 이번 달에 바로 시험을 신청할게요.";

const MUSEUM =
  "관람객 여러분께 안내 말씀 드립니다. 오늘 오후 두 시부터 본관 이 층 특별 전시실에서 조선의 생활 문화 해설 프로그램이 진행됩니다. 해설은 약 사십 분 동안 진행되며 따로 신청하지 않으셔도 참여하실 수 있습니다. 다만 전시실 안에서는 사진 촬영과 음식물 섭취가 금지되어 있으니 협조 부탁드립니다. 또한 오늘은 시설 점검으로 평소보다 한 시간 이른 오후 다섯 시에 문을 닫습니다.";

const FARM =
  "여자: 대표님께서는 도시에서 직장을 그만두고 농촌으로 내려와 딸기 농장을 운영하고 계신데요. 처음에 어려운 점은 없으셨나요? 남자: 처음 이 년 동안은 정말 힘들었습니다. 농사 경험이 없다 보니 한 해 농사를 거의 망치기도 했고요. 그래서 마을 어르신들을 찾아다니며 하나하나 배웠습니다. 요즘은 수확한 딸기를 온라인으로 직접 판매하고, 농장 체험 프로그램도 운영하고 있습니다. 덕분에 소득도 안정되었고 마을을 찾는 젊은 사람들도 늘었습니다.";

const BEES =
  "여러분, 꿀벌이 사라지면 어떤 일이 생길까요? 꿀벌은 꿀을 만드는 것뿐만 아니라 꽃가루를 옮겨서 식물이 열매를 맺게 하는 중요한 역할을 합니다. 우리가 먹는 농작물의 상당수가 꿀벌과 같은 곤충의 도움으로 열매를 맺습니다. 그런데 최근 기후 변화와 농약 사용 등으로 꿀벌의 수가 빠르게 줄고 있습니다. 이대로라면 과일과 채소의 생산량이 줄어 식량 가격이 크게 오를 수도 있습니다. 따라서 꿀벌을 보호하는 일은 곧 우리의 식탁을 지키는 일이라고 할 수 있습니다.";

const DIESEL =
  "여자: 시에서 도심 일부 지역에 오래된 경유차가 들어오지 못하게 하는 방안을 추진하고 있는데요. 남자: 대기 질을 개선하자는 목표에는 공감합니다. 하지만 오래된 차를 모는 사람들 중에는 생계를 위해 차를 이용하는 소상공인이 많습니다. 충분한 유예 기간이나 차량 교체 지원 없이 제도를 시행하면 그 부담이 고스란히 취약 계층에게 돌아갈 수밖에 없습니다. 여자: 그렇지만 미세 먼지로 인한 건강 피해도 결국 취약 계층에게 더 크게 나타나지 않습니까? 남자: 그래서 단계적으로 시행하면서 지원책을 함께 마련해야 한다는 겁니다.";

const MEMORY =
  "우리는 흔히 기억을 과거의 사건을 그대로 저장해 둔 영상처럼 생각합니다. 그러나 심리학 연구에 따르면 기억은 떠올릴 때마다 새롭게 재구성됩니다. 한 실험에서 참가자들에게 교통사고 영상을 보여 준 뒤, 일부에게는 차들이 부딪쳤을 때의 속도를, 다른 일부에게는 차들이 박살 났을 때의 속도를 물었습니다. 그 결과 박살 났다는 표현을 들은 참가자들이 속도를 더 빠르게 추정했고, 영상에 없던 깨진 유리를 보았다고 답한 비율도 더 높았습니다. 이는 질문에 쓰인 단어 하나가 기억의 내용을 바꿀 수 있음을 보여 줍니다. 따라서 목격자의 진술을 들을 때는 질문하는 방식에 각별히 주의해야 합니다.";

const longsL: Question[] = [
  ...longL(1, EXCHANGE, [
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["교환 학생 신청은 보통 학기 시작 육 개월 전에 받는다.", "여자는 이미 어학 성적이 있다.", "남자는 교환 학생 모집 공고를 만든다.", "어학 성적은 신청한 후에 내도 된다."],
      "교환 학생 = mahasiswa pertukaran; 모집 공고 = pengumuman penerimaan; 공인 어학 성적 = nilai tes bahasa resmi. Pendaftaran biasanya dibuka enam bulan sebelum semester. Wanita belum punya nilai tes.",
    ],
    [
      "여자가 이어서 할 일로 가장 알맞은 것을 고르십시오.",
      ["어학 시험을 신청한다.", "선배에게 성적표를 보여 준다.", "외국 대학에 이메일을 보낸다.", "교환 학생 신청서를 제출한다."],
      "Wanita menutup dengan 이번 달에 바로 시험을 신청할게요 (bulan ini saya langsung daftar ujian), sesuai saran pria agar segera ikut tes karena hasilnya butuh waktu.",
    ],
  ]),
  ...longL(1, MUSEUM, [
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["해설 프로그램은 신청하지 않아도 들을 수 있다.", "해설은 한 시간 동안 진행된다.", "전시실 안에서 사진을 찍을 수 있다.", "박물관은 오늘 평소보다 늦게 문을 닫는다."],
      "해설 = penjelasan pemandu; 따로 신청하지 않으셔도 = tanpa perlu mendaftar; 촬영 금지 = dilarang memotret. Penjelasan berlangsung sekitar 40 menit, dan museum tutup lebih awal hari ini.",
    ],
    [
      "박물관의 평소 마감 시간으로 알맞은 것을 고르십시오.",
      ["오후 여섯 시", "오후 다섯 시", "오후 네 시", "오후 일곱 시"],
      "평소보다 한 시간 이른 오후 다섯 시 = jam lima, satu jam lebih awal dari biasanya. Jadi biasanya museum tutup jam enam sore.",
    ],
  ]),
  ...longL(2, FARM, [
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["남자는 마을 어르신들에게 농사를 배웠다.", "남자는 원래 농사 경험이 많았다.", "남자는 딸기를 도매 시장에만 판다.", "남자는 처음부터 소득이 안정적이었다."],
      "농사 = bertani; 망치다 = menggagalkan; 수확하다 = memanen; 소득 = pendapatan. Pria belajar dari para tetua desa karena tidak punya pengalaman; ia menjual stroberi secara online.",
    ],
    [
      "남자의 활동이 마을에 가져온 변화로 알맞은 것을 고르십시오.",
      ["마을을 찾는 젊은 사람이 많아졌다.", "마을 어르신들이 도시로 떠났다.", "마을에 대형 마트가 생겼다.", "마을의 딸기 농장이 줄었다."],
      "덕분에 = berkat itu; 마을을 찾다 = mengunjungi desa. Kalimat terakhir menyebut makin banyak anak muda yang datang ke desa.",
    ],
  ]),
  ...longL(2, BEES, [
    [
      "무엇에 대한 내용인지 가장 알맞은 것을 고르십시오.",
      ["꿀벌 감소가 식량 생산에 미치는 영향", "꿀을 만드는 방법", "농약을 사용하는 이유", "기후 변화가 사람의 건강에 미치는 영향"],
      "꽃가루 = serbuk sari; 열매를 맺다 = berbuah; 농작물 = tanaman pangan; 식량 = bahan pangan. Kuliah membahas berkurangnya lebah dan dampaknya pada produksi pangan.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["꿀벌은 식물이 열매를 맺도록 돕는다.", "꿀벌의 수가 점점 늘고 있다.", "꿀벌은 꿀을 만드는 역할만 한다.", "농작물은 대부분 곤충의 도움 없이 열매를 맺는다."],
      "-는 것뿐만 아니라 = bukan hanya … tetapi juga. Lebah memindahkan serbuk sari sehingga tanaman berbuah; jumlahnya justru berkurang.",
    ],
  ]),
  ...longL(3, DIESEL, [
    [
      "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.",
      ["지원책을 마련하면서 제도를 단계적으로 시행해야 한다.", "오래된 경유차 진입 제한은 철회해야 한다.", "대기 질 개선보다 경제가 더 중요하다.", "미세 먼지 피해는 지나치게 과장되었다."],
      "경유차 = mobil diesel; 생계 = mata pencaharian; 소상공인 = pelaku usaha kecil; 유예 기간 = masa tenggang; 고스란히 = sepenuhnya; 단계적으로 = bertahap. Pria setuju tujuannya, tetapi meminta penerapan bertahap dengan dukungan.",
    ],
    [
      "여자의 태도로 가장 알맞은 것을 고르십시오.",
      ["남자의 주장에 반론을 제기하고 있다.", "남자의 의견에 전적으로 동의하고 있다.", "제도 시행에 반대하고 있다.", "소상공인의 처지를 대변하고 있다."],
      "반론을 제기하다 = mengajukan sanggahan. Wanita membalas: kerugian kesehatan akibat debu halus juga paling berat bagi kelompok rentan (그렇지만 … 않습니까?).",
    ],
  ]),
  ...longL(3, MEMORY, [
    [
      "무엇에 대한 내용인지 가장 알맞은 것을 고르십시오.",
      ["질문 방식이 기억에 미치는 영향", "교통사고를 줄이는 방법", "기억력을 높이는 훈련 방법", "목격자를 보호하는 제도"],
      "재구성되다 = disusun ulang; 추정하다 = memperkirakan; 목격자 = saksi mata; 진술 = keterangan. Kuliah menunjukkan bahwa satu kata dalam pertanyaan dapat mengubah ingatan.",
    ],
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["일부 참가자는 영상에 없던 장면을 보았다고 답했다.", "기억은 과거를 영상처럼 정확히 저장한다.", "모든 참가자가 같은 질문을 받았다.", "부딪쳤다는 표현을 들은 참가자가 속도를 더 빠르게 추정했다."],
      "영상에 없던 깨진 유리 = kaca pecah yang tidak ada di video. Peserta yang mendengar 박살 났다 (hancur berkeping) memperkirakan kecepatan lebih tinggi dan sebagian 'melihat' kaca pecah.",
    ],
  ]),
];

// ---------- 쓰기: 51번 실용문 빈칸 ----------

const PHONE = "〈휴대 전화를 찾습니다〉\n어제 오후 학생 식당에서 휴대 전화를 ( ㉠ ).\n검은색이고 뒷면에 고양이 스티커가 붙어 있습니다.\n혹시 휴대 전화를 ( ㉡ ) 아래 번호로 연락해 주십시오.\n연락처: 010-0000-0000";

const ABSENCE = "선생님, 안녕하세요?\n저는 한국어 3반 리사입니다.\n다음 주 월요일에 고향에서 부모님이 오셔서 수업에 ( ㉠ ).\n정말 죄송합니다. 수업 자료는 친구에게 받아서 공부하겠습니다.\n리사 올림";

const CLUB = "〈독서 동아리 회원 모집〉\n우리 독서 동아리에서 새 회원을 모집합니다.\n책을 좋아하는 사람이면 ( ㉠ ).\n모임은 매주 수요일 저녁 7시에 있습니다.\n가입을 원하시는 분은 이번 주 금요일까지 이메일로 ( ㉡ ).";

const WATER = "〈단수 안내〉\n다음 주 화요일 오전 9시부터 12시까지 아파트 전체에 물이 ( ㉠ ).\n수도관 공사 때문입니다.\n미리 필요한 물을 받아 두시기 바랍니다.\n관리사무소";

const SHOES = "〈교환 문의〉\n안녕하세요. 지난주에 홈페이지에서 운동화를 주문했습니다.\n그런데 받아 보니 제가 주문한 것보다 ( ㉠ ).\n한 치수 작은 것으로 교환하고 싶습니다.\n교환하려면 어떻게 ( ㉡ )?\n빠른 답변 부탁드립니다.";

const INVITE = "〈초대합니다〉\n저희 회사가 창립 10주년을 맞이하여 작은 기념행사를 마련하였습니다.\n바쁘시더라도 꼭 ( ㉠ ).\n참석 여부는 이번 달 20일까지 알려 주시면 감사하겠습니다.";

const w51: Question[] = [
  ...fills(W51, 1, PHONE, [
    [
      "어제 오후 학생 식당에서 휴대 전화를 ___.",
      "잃어버렸습니다",
      ["잃어버렸어요", "잃어 버렸습니다", "분실했습니다", "두고 왔습니다", "놓고 왔습니다", "잃어버렸다"],
      "Judulnya 휴대 전화를 찾습니다 (mencari ponsel), jadi ponselnya hilang: 잃어버리다 = kehilangan. Pakai bentuk lampau formal -았/었습니다 sesuai gaya pengumuman.",
    ],
    [
      "혹시 휴대 전화를 ___ 아래 번호로 연락해 주십시오.",
      "보신 분은",
      ["보신 분은", "찾으신 분은", "주우신 분은", "보시면", "보셨으면", "보신 분께서는", "가지고 계신 분은", "주운 분은", "본 분은", "찾으시면", "주우시면", "보셨다면", "발견하신 분은", "습득하신 분은", "찾으신 분께서는", "주우신 분께서는"],
      "Kalimat berikutnya 연락해 주십시오 (mohon hubungi), jadi bagian kosong menyebut siapa yang diminta menghubungi: 보신 분은 (yang melihat) atau 주우신 분은 (yang menemukan/memungut). Pakai bentuk hormat -(으)신.",
    ],
  ]),
  ...fills(W51, 1, ABSENCE, [
    [
      "다음 주 월요일에 고향에서 부모님이 오셔서 수업에 ___.",
      "갈 수 없습니다",
      ["못 갑니다", "가지 못합니다", "갈 수 없을 것 같습니다", "못 갈 것 같습니다", "참석할 수 없습니다", "참석하지 못합니다", "참석하지 못할 것 같습니다", "빠지게 되었습니다", "결석하게 되었습니다", "가지 못할 것 같습니다", "참석할 수 없을 것 같습니다", "갈 수 없게 되었습니다", "못 가게 되었습니다", "가지 못하게 되었습니다", "참석하지 못하게 되었습니다", "참석할 수 없게 되었습니다", "못 갈 것 같아요"],
      "Sesudahnya ada 정말 죄송합니다 (mohon maaf), jadi Lisa tidak bisa masuk kelas. 수업에 + 갈 수 없습니다 / 참석할 수 없습니다 (tidak bisa hadir). Pakai -ㅂ니다 karena menulis kepada guru.",
    ],
  ]),
  ...fills(W51, 2, CLUB, [
    [
      "책을 좋아하는 사람이면 ___.",
      "누구나 가입할 수 있습니다",
      ["누구나 가입할 수 있습니다", "누구든지 가입할 수 있습니다", "누구나 환영합니다", "누구든지 환영합니다", "누구나 참여할 수 있습니다", "누구나 신청할 수 있습니다", "누구든지 참여할 수 있습니다", "누구나 들어올 수 있습니다", "누구나 가입할 수 있어요", "누구나 가입하실 수 있습니다", "누구든지 가입하실 수 있습니다", "누구나 참여하실 수 있습니다", "누구나 신청하실 수 있습니다", "누구든지 신청할 수 있습니다"],
      "-(이)면 = asal/kalau. Pola pengumuman perekrutan: ~이면 누구나 + 가입할 수 있습니다 (siapa saja boleh bergabung) atau 환영합니다 (disambut).",
    ],
    [
      "가입을 원하시는 분은 이번 주 금요일까지 이메일로 ___.",
      "신청해 주십시오",
      ["신청해 주십시오", "신청해 주세요", "신청하십시오", "신청해 주시기 바랍니다", "신청하시기 바랍니다", "연락해 주십시오", "연락해 주세요", "연락 주십시오", "연락해 주시기 바랍니다", "연락하시기 바랍니다", "신청하세요", "신청서를 보내 주십시오", "신청하여 주십시오", "신청해 주시면 됩니다", "연락 주세요"],
      "Subjeknya 가입을 원하시는 분은 (yang ingin bergabung) dan ada batas waktu, jadi kalimat diakhiri permintaan: 신청해 주십시오 (mohon mendaftar) atau 연락해 주십시오.",
    ],
  ]),
  ...fills(W51, 2, WATER, [
    [
      "다음 주 화요일 오전 9시부터 12시까지 아파트 전체에 물이 ___.",
      "나오지 않습니다",
      ["나오지 않습니다", "안 나옵니다", "나오지 않을 예정입니다", "나오지 않을 것입니다", "공급되지 않습니다", "공급되지 않을 예정입니다", "끊깁니다", "끊길 예정입니다", "단수됩니다", "나오지 않아요", "안 나올 예정입니다", "나오지 않게 됩니다", "공급되지 않을 것입니다", "끊길 것입니다"],
      "단수 = air mati; 수도관 공사 = perbaikan pipa air; 물을 받아 두다 = menampung air lebih dulu. Jadi air tidak mengalir: 물이 나오지 않습니다 / 공급되지 않습니다.",
    ],
  ]),
  ...fills(W51, 3, SHOES, [
    [
      "그런데 받아 보니 제가 주문한 것보다 ___.",
      "큰 것이 왔습니다",
      ["큰 것이 왔습니다", "큰 게 왔습니다", "큰 신발이 왔습니다", "큰 운동화가 왔습니다", "큰 사이즈가 왔습니다", "한 치수 큰 것이 왔습니다", "한 치수 큰 게 왔습니다", "치수가 큰 것이 왔습니다", "큰 것이 배송되었습니다", "큰 것이 도착했습니다", "큽니다", "더 큽니다", "한 치수 큽니다", "사이즈가 큽니다", "치수가 큽니다", "커요", "큰 것이 배송됐습니다", "큰 게 배달되었습니다"],
      "Penulis ingin menukar dengan 한 치수 작은 것 (satu ukuran lebih kecil), artinya yang datang kebesaran. -보다 (daripada) menuntut perbandingan: 주문한 것보다 큰 것이 왔습니다.",
    ],
    [
      "교환하려면 어떻게 ___?",
      "해야 합니까",
      ["해야 합니까", "해야 하나요", "해야 됩니까", "해야 되나요", "하면 됩니까", "하면 되나요", "하면 될까요", "해야 할까요", "해야 합니까?", "하면 되는지요", "해야 하는지요", "하면 되겠습니까"],
      "어떻게 + -아/어야 합니까? = bagaimana caranya …? atau -(으)면 됩니까? = cukup dengan …? Bentuk tanya sopan untuk menanyakan prosedur penukaran.",
    ],
  ]),
  ...fills(W51, 3, INVITE, [
    [
      "바쁘시더라도 꼭 ___.",
      "참석해 주시기 바랍니다",
      ["참석해 주시기 바랍니다", "참석해 주십시오", "참석해 주시면 감사하겠습니다", "와 주시기 바랍니다", "와 주십시오", "오셔서 자리를 빛내 주십시오", "오셔서 자리를 빛내 주시기 바랍니다", "참석하여 주시기 바랍니다", "오셔서 축하해 주시기 바랍니다", "참석해 주세요", "와 주세요", "참석하시기 바랍니다", "참석해 주시길 바랍니다", "와 주시길 바랍니다", "오시기 바랍니다", "와 주시면 감사하겠습니다"],
      "-더라도 꼭 = walaupun …, pastikan …. Undangan resmi meminta kehadiran dengan sopan: 참석해 주시기 바랍니다 / 오셔서 자리를 빛내 주십시오 (mohon hadir menyemarakkan acara).",
    ],
  ]),
];

// ---------- 쓰기: 52번 설명문 빈칸 ----------

const SMILE = "사람들은 보통 기분이 좋을 때 웃는다. 그런데 반대로 억지로라도 웃으면 기분이 ( ㉠ ). 웃는 표정을 지으면 뇌가 실제로 기쁜 상황이라고 착각하기 때문이다. 그러므로 힘들 때일수록 ( ㉡ ).";

const THIRST = "물을 충분히 마시는 것은 건강에 중요하다. 그런데 목이 마를 때만 물을 마시는 사람이 많다. 목이 마르다는 것은 이미 몸에 수분이 ( ㉠ ) 뜻이다. 따라서 목이 마르지 않더라도 자주 물을 마셔야 한다.";

const PLANTS = "식물도 음악을 들으면 더 잘 자란다는 연구 결과가 있다. 한 연구팀은 같은 종류의 식물을 두 그룹으로 나누어 한 그룹에만 매일 음악을 들려주었다. 그 결과 음악을 들은 식물이 ( ㉠ ) 더 빨리 자랐다. 이는 음악의 진동이 식물의 성장에 ( ㉡ ) 보여 준다.";

const HABIT = "사람들은 새로운 습관을 만들려고 할 때 처음부터 큰 목표를 세우는 경우가 많다. 하지만 목표가 너무 크면 쉽게 지치고 포기하게 된다. 그래서 습관을 만들 때는 ( ㉠ ) 시작하는 것이 좋다.";

const MISTAKE = "흔히 실수는 피해야 할 것으로 여겨진다. 그러나 실수를 전혀 하지 않으려는 태도는 오히려 새로운 시도를 ( ㉠ ). 실패가 두려워 익숙한 방법만 고집하게 되기 때문이다. 실제로 혁신적인 성과를 낸 사람들 중에는 수많은 실패를 ( ㉡ ) 사람이 많다.";

const LIGHT = "도시의 밤이 지나치게 밝아지면서 '빛 공해'가 새로운 환경 문제로 떠오르고 있다. 밤에도 빛에 계속 노출되면 사람의 몸은 낮과 밤을 제대로 ( ㉠ ) 수면 장애를 겪기 쉽다. 또한 철새들이 도시의 불빛 때문에 방향을 잃는 경우도 있다. 따라서 불필요한 조명을 줄이려는 노력이 필요하다.";

const w52: Question[] = [
  ...fills(W52, 1, SMILE, [
    [
      "그런데 반대로 억지로라도 웃으면 기분이 ___.",
      "좋아진다",
      ["좋아진다", "좋아지기도 한다", "좋아질 수 있다", "좋아지게 된다", "나아진다", "좋아진다고 한다", "좋아질 수도 있다"],
      "반대로 (sebaliknya): biasanya senang dulu baru tertawa, tetapi tertawa juga membuat perasaan 좋아진다 (menjadi baik). Pakai gaya tulis -ㄴ다.",
    ],
    [
      "그러므로 힘들 때일수록 ___.",
      "일부러라도 웃는 것이 좋다",
      ["웃는 것이 좋다", "웃는 게 좋다", "억지로라도 웃는 것이 좋다", "일부러 웃는 것이 좋다", "더 웃어야 한다", "웃어야 한다", "웃으려고 노력해야 한다", "더 많이 웃는 것이 좋다", "웃어 보는 것이 좋다", "억지로라도 웃어야 한다", "웃으려고 노력하는 것이 좋다", "더 웃는 것이 좋다", "많이 웃는 것이 좋다", "더 많이 웃어야 한다", "일부러라도 웃어야 한다", "억지로라도 웃는 게 좋다"],
      "그러므로 (oleh karena itu) menuntut kesimpulan berupa saran: -ㄹ수록 (semakin) + 웃는 것이 좋다 / 웃어야 한다.",
    ],
  ]),
  ...fills(W52, 1, THIRST, [
    [
      "목이 마르다는 것은 이미 몸에 수분이 ___ 뜻이다.",
      "부족하다는",
      ["모자란다는", "모자라다는", "부족해졌다는", "부족한 상태라는", "부족하다는"],
      "-다는 것은 … -다는 뜻이다 = … berarti bahwa …. Haus berarti tubuh sudah kekurangan cairan: 부족하다는 (bahwa kurang).",
    ],
  ]),
  ...fills(W52, 2, PLANTS, [
    [
      "그 결과 음악을 들은 식물이 ___ 더 빨리 자랐다.",
      "음악을 듣지 않은 식물보다",
      ["듣지 않은 식물보다", "음악을 안 들은 식물보다", "안 들은 식물보다", "음악을 듣지 못한 식물보다", "다른 그룹보다", "다른 그룹의 식물보다", "그렇지 않은 식물보다", "음악을 듣지 않은 식물에 비해", "듣지 않은 식물에 비해", "음악을 듣지 않은 식물들보다", "다른 그룹의 식물들보다"],
      "더 빨리 (lebih cepat) butuh pembanding dengan -보다. Pembandingnya kelompok lain yang tidak diperdengarkan musik.",
    ],
    [
      "이는 음악의 진동이 식물의 성장에 ___ 보여 준다.",
      "영향을 준다는 것을",
      ["영향을 준다는 것을", "영향을 미친다는 것을", "영향을 줄 수 있다는 것을", "영향을 미칠 수 있다는 것을", "도움이 된다는 것을", "도움을 준다는 것을", "영향을 준다는 사실을", "영향을 미친다는 사실을", "영향을 끼친다는 것을", "영향을 준다는 점을", "영향을 미친다는 점을", "도움이 될 수 있다는 것을"],
      "보여 주다 (menunjukkan) butuh objek berupa klausa -다는 것을. 성장에 영향을 주다/미치다 = memengaruhi pertumbuhan.",
    ],
  ]),
  ...fills(W52, 2, HABIT, [
    [
      "그래서 습관을 만들 때는 ___ 시작하는 것이 좋다.",
      "작은 목표부터",
      ["작은 목표부터", "작은 목표로", "작은 것부터", "쉬운 것부터", "쉬운 목표부터", "작은 일부터", "작은 목표를 세우고", "작은 목표부터 세워서", "조금씩"],
      "Paragraf menjelaskan bahwa target besar membuat cepat menyerah, jadi kesimpulannya kebalikan: mulai 작은 목표부터 (dari target kecil). -부터 = mulai dari.",
    ],
  ]),
  ...fills(W52, 3, MISTAKE, [
    [
      "그러나 실수를 전혀 하지 않으려는 태도는 오히려 새로운 시도를 ___.",
      "가로막는다",
      ["막는다", "가로막는다", "가로막을 수 있다", "막을 수 있다", "방해한다", "방해할 수 있다", "어렵게 만든다", "어렵게 한다", "망설이게 한다", "주저하게 만든다", "가로막게 된다", "막게 된다"],
      "오히려 (malah) + kalimat berikutnya (takut gagal sehingga hanya memakai cara lama) menunjukkan sikap itu menghalangi percobaan baru: 가로막는다 / 방해한다.",
    ],
    [
      "실제로 혁신적인 성과를 낸 사람들 중에는 수많은 실패를 ___ 사람이 많다.",
      "겪은",
      ["경험한", "거친", "이겨 낸", "이겨낸", "극복한", "견딘", "거듭한", "반복한", "겪어 낸", "겪었던", "경험했던", "딛고 일어선"],
      "Bentuk penjelas kata benda (관형형) lampau: 실패를 겪은 사람 = orang yang pernah mengalami kegagalan. 경험한, 극복한 juga cocok.",
    ],
  ]),
  ...fills(W52, 3, LIGHT, [
    [
      "밤에도 빛에 계속 노출되면 사람의 몸은 낮과 밤을 제대로 ___ 수면 장애를 겪기 쉽다.",
      "구분하지 못해",
      ["구분하지 못해", "구분하지 못해서", "구분하지 못하여", "구별하지 못해", "구별하지 못해서", "구별하지 못하여", "구분할 수 없어", "구분할 수 없어서", "구별할 수 없어서", "구분하지 못하게 되어", "구분하지 못하기 때문에", "구분하지 못하므로", "구별하지 못하게 되어", "구별할 수 없어"],
      "노출되다 = terpapar; 수면 장애 = gangguan tidur. Bagian kosong adalah sebab (-아/어서) dari gangguan tidur: tubuh tidak bisa membedakan siang dan malam. 제대로 + -지 못하다 = tidak bisa … dengan benar.",
    ],
  ]),
];

// ---------- 쓰기: 53번 그래프 설명 ----------

const C53 = [
  "Kalimat pembuka menyebut siapa/apa yang disurvei atau diamati.",
  "Semua angka penting disebut dengan ungkapan perubahan (증가하였다, 감소하였다, -에서 -로).",
  "Tidak menambah pendapat pribadi di luar data.",
  "Gaya tulis -다/-ㄴ다/-았다, bukan -아요/-ㅂ니다; tanpa judul.",
];

const C53_CAUSE = [
  "Menjelaskan perubahan angka dari awal sampai akhir, termasuk besarnya perubahan.",
  "Menyebut penyebab (원인) dengan penanda seperti 이러한 증가의 원인으로는 … 을/를 들 수 있다.",
  "Menutup dengan tantangan, dampak, atau prospek sesuai data (tidak mengarang data baru).",
  "Gaya tulis -다/-ㄴ다 secara konsisten; 200–300 자.",
];

const w53: Question[] = [
  graph(
    1,
    "성인의 온라인 쇼핑 이용 횟수",
    [
      ["연도", "한 달 평균 온라인 쇼핑 이용 횟수"],
      ["2015년", "3회"],
      ["2020년", "7회"],
      ["2025년", "10회"],
      ["증가 원인", "스마트폰 사용 증가, 빠른 배송 서비스"],
    ],
    C53_CAUSE,
    "성인의 한 달 평균 온라인 쇼핑 이용 횟수를 조사한 결과, 2015년 3회에서 2020년 7회로 늘었고 2025년에는 10회로 증가하였다. 10년 동안 이용 횟수가 세 배 이상 늘어난 것이다. 이렇게 온라인 쇼핑 이용이 증가한 원인은 다음과 같다. 먼저 스마트폰 사용이 늘면서 언제 어디서나 쉽게 물건을 살 수 있게 되었다. 또한 주문한 다음 날 받을 수 있는 빠른 배송 서비스가 생긴 것도 영향을 준 것으로 보인다.",
  ),
  graph(
    1,
    "대학생이 아르바이트를 하는 이유",
    [
      ["아르바이트를 하는 이유 (대학생 500명)", "응답 비율"],
      ["용돈 마련", "52%"],
      ["사회 경험", "28%"],
      ["등록금 마련", "15%"],
      ["기타", "5%"],
    ],
    C53,
    "대학생 500명을 대상으로 아르바이트를 하는 이유를 조사하였다. 그 결과 '용돈을 마련하기 위해서'라는 응답이 52%로 가장 많았다. 그다음으로 '사회 경험을 쌓기 위해서'가 28%, '등록금을 마련하기 위해서'가 15%로 나타났으며, 기타 응답은 5%였다. 이를 통해 대학생들이 주로 경제적인 이유로 아르바이트를 하지만, 사회 경험을 중요하게 생각하는 학생들도 적지 않다는 것을 알 수 있다.",
  ),
  graph(
    2,
    "반려동물을 키우는 가구의 변화",
    [
      ["항목", "내용"],
      ["반려동물 양육 가구 비율", "2010년 17% → 2025년 28%"],
      ["증가 원인", "1인 가구 증가, 정서적 안정을 원하는 사람 증가"],
      ["문제점", "버려지는 동물 증가"],
    ],
    C53_CAUSE,
    "반려동물을 키우는 가구의 비율은 2010년 17%에서 2025년 28%로 15년 동안 11%p 증가하였다. 이러한 증가의 원인으로는 먼저 혼자 사는 1인 가구가 늘어난 것을 들 수 있다. 또한 반려동물을 통해 정서적인 안정을 얻고자 하는 사람이 많아진 것도 원인으로 보인다. 그러나 반려동물을 키우는 가구가 늘어나면서 버려지는 동물도 함께 증가하는 문제가 나타나고 있다.",
  ),
  graph(
    2,
    "20~30대 남녀의 결혼에 대한 생각",
    [
      ["결혼에 대한 생각 (20~30대 1,000명)", "남자", "여자"],
      ["해야 한다", "42%", "28%"],
      ["해도 되고 안 해도 된다", "50%", "62%"],
      ["하지 않는 것이 좋다", "8%", "10%"],
    ],
    [
      "Pembuka menyebut responden (20~30대 남녀 1,000명) dan topik survei.",
      "Membandingkan pria dan wanita untuk setiap jawaban (반면, -보다 높게 나타났다).",
      "Menyebut jawaban terbanyak bagi kedua kelompok.",
      "Kesimpulan singkat dari data (이를 통해 … 알 수 있다), gaya tulis -다.",
    ],
    "20~30대 남녀 1,000명을 대상으로 결혼에 대한 생각을 조사하였다. 그 결과 남녀 모두 '해도 되고 안 해도 된다'는 응답이 가장 많았는데, 남자는 50%, 여자는 62%로 여자가 더 높았다. 반면 '해야 한다'는 응답은 남자가 42%로 여자의 28%보다 높게 나타났다. '하지 않는 것이 좋다'는 응답은 남자 8%, 여자 10%로 큰 차이가 없었다. 이를 통해 젊은 세대가 결혼을 선택으로 여기며, 특히 여자가 그런 경향이 더 강하다는 것을 알 수 있다.",
  ),
  graph(
    3,
    "전기차 등록 대수의 변화",
    [
      ["항목", "내용"],
      ["전기차 등록 대수", "2019년 9만 대 → 2022년 39만 대 → 2025년 85만 대"],
      ["증가 원인", "정부의 구매 보조금 지원, 충전소 확대"],
      ["과제", "지역 간 충전 시설 격차, 배터리 안전성에 대한 우려"],
    ],
    C53_CAUSE,
    "국내 전기차 등록 대수는 2019년 9만 대에서 2022년 39만 대로 늘어났으며, 2025년에는 85만 대에 이르러 6년 만에 아홉 배 넘게 증가하였다. 이처럼 전기차가 빠르게 늘어난 데에는 정부의 구매 보조금 지원과 충전소 확대가 큰 역할을 한 것으로 분석된다. 그러나 해결해야 할 과제도 남아 있다. 지역에 따라 충전 시설의 격차가 크고, 배터리의 안전성에 대한 소비자의 우려도 여전하다. 따라서 전기차 보급이 계속 확대되려면 이러한 문제를 해결해야 할 것이다.",
    "증가 추이와 원인, 앞으로의 과제를 포함하여 ",
  ),
  graph(
    3,
    "성인의 연간 독서율 변화",
    [
      ["항목", "내용"],
      ["성인 연간 독서율", "2013년 72% → 2019년 55% → 2025년 43%"],
      ["감소 원인", "스마트폰·영상 매체 이용 증가, 일 때문에 시간 부족"],
      ["대책", "생활 속 독서 공간 확대, 짧은 글 읽기 모임 지원"],
    ],
    [
      "Menjelaskan penurunan dari 2013 ke 2025, termasuk besarnya (29%p).",
      "Menyebut kedua penyebab dengan penanda 원인으로는 … 을/를 들 수 있다.",
      "Menyebut kedua langkah penanganan (대책) dari data.",
      "Gaya tulis -다/-ㄴ다; 200–300 자; tanpa judul.",
    ],
    "성인의 연간 독서율은 2013년 72%에서 2019년 55%로 떨어졌고, 2025년에는 43%까지 낮아졌다. 12년 사이에 독서율이 29%p나 감소한 것이다. 이러한 감소의 원인으로는 스마트폰과 영상 매체의 이용이 늘어난 점과 일 때문에 책을 읽을 시간이 부족한 점을 들 수 있다. 이에 대한 대책으로 생활 속에서 쉽게 책을 접할 수 있는 독서 공간을 늘리고, 짧은 글을 함께 읽는 모임을 지원하는 방안이 제시되고 있다.",
    "감소 추이와 원인, 대책을 포함하여 ",
  ),
];

// ---------- 쓰기: 54번 논술 ----------

const C54 = [
  "Menjawab ketiga pertanyaan secara berurutan, masing-masing dalam paragraf sendiri.",
  "Ada pendahuluan dan kesimpulan yang jelas; pendapat pribadi tegas.",
  "Memakai penghubung tulisan (먼저/첫째, 또한, 그러나, 따라서, 이처럼).",
  "Gaya tulis -다/-ㄴ다 secara konsisten; tidak memakai -아요/-ㅂ니다 atau bahasa lisan (너무, 진짜).",
  "Tidak menyalin kalimat soal; 600–700 자 termasuk spasi.",
];

const w54: Question[] = [
  essay(
    1,
    "현대인들은 바쁜 생활 때문에 운동을 꾸준히 하기 어렵다. 그러나 건강을 위해서는 규칙적인 운동이 필요하다.",
    "규칙적인 운동의 필요성",
    ["규칙적인 운동이 필요한 이유는 무엇인가?", "운동을 꾸준히 하기 어려운 이유는 무엇인가?", "운동을 꾸준히 하려면 어떻게 해야 하는가?"],
    C54,
    "현대인들은 대부분 오랜 시간 앉아서 일하고, 이동할 때도 주로 차를 이용한다. 이처럼 몸을 움직일 기회가 줄어든 상황에서 규칙적인 운동은 건강을 지키기 위한 필수 조건이 되었다.\n규칙적인 운동이 필요한 이유는 다음과 같다. 첫째, 운동은 체력을 기르고 비만이나 고혈압 같은 질병을 예방한다. 둘째, 운동은 정신 건강에도 도움이 된다. 땀을 흘리며 몸을 움직이면 스트레스가 풀리고 기분이 좋아지며, 잠도 깊이 잘 수 있다.\n그럼에도 많은 사람들이 운동을 꾸준히 하지 못한다. 가장 큰 이유는 시간이 부족하다는 것이다. 일과 공부에 쫓기다 보면 운동은 늘 뒤로 미루게 된다. 또한 처음부터 무리한 목표를 세웠다가 쉽게 지쳐 포기하는 경우도 많다.\n운동을 꾸준히 하기 위해서는 먼저 생활 속에서 실천할 수 있는 방법을 찾아야 한다. 엘리베이터 대신 계단을 이용하거나 가까운 거리는 걸어 다니는 것만으로도 좋은 운동이 된다. 그리고 하루 이십 분처럼 작은 목표부터 시작하여 조금씩 늘려 가는 것이 좋다. 함께 운동할 친구를 만드는 것도 좋은 방법이다.\n건강은 한번 잃으면 되찾기 어렵다. 바쁘다는 핑계로 미루지 말고 오늘부터 작은 운동이라도 시작해야 할 것이다. 작은 실천이 쌓이면 결국 건강한 삶으로 이어진다.",
  ),
  essay(
    1,
    "요즘 사람들은 책보다 스마트폰을 더 가까이한다. 그러나 독서는 여전히 중요한 활동이다.",
    "독서 습관",
    ["책을 읽어야 하는 이유는 무엇인가?", "사람들이 책을 읽지 않는 이유는 무엇인가?", "독서 습관을 기르려면 어떻게 해야 하는가?"],
    C54,
    "요즘 지하철에서 책을 읽는 사람을 찾아보기 어렵다. 대부분의 사람들이 스마트폰으로 짧은 영상을 보기 때문이다. 그러나 독서는 여전히 우리에게 꼭 필요한 활동이다.\n책을 읽어야 하는 이유는 무엇보다 생각하는 힘을 기를 수 있기 때문이다. 짧은 영상은 정보를 빠르게 전달하지만 깊이 생각할 시간을 주지 않는다. 반면 책은 한 주제에 대해 오래 생각하게 하여 논리적인 사고력을 키워 준다. 또한 책을 통해 직접 경험하지 못한 삶을 만나면서 다른 사람을 이해하는 마음도 넓어진다.\n그런데도 사람들이 책을 읽지 않는 이유는 크게 두 가지이다. 하나는 바쁜 생활로 책을 읽을 시간이 부족하다는 것이다. 다른 하나는 영상처럼 더 쉽고 재미있는 매체가 많아졌다는 것이다. 책을 끝까지 읽으려면 집중력이 필요하기 때문에 쉽게 손이 가지 않는다.\n독서 습관을 기르기 위해서는 먼저 부담을 줄여야 한다. 처음부터 두꺼운 책을 읽으려 하기보다 관심 있는 분야의 얇은 책부터 시작하는 것이 좋다. 그리고 자기 전 십 분처럼 매일 일정한 시간을 정해 읽으면 자연스럽게 습관이 된다. 독서 모임에 참여하여 생각을 나누는 것도 도움이 된다.\n독서의 효과는 하루아침에 나타나지 않는다. 그러나 조금씩 쌓인 독서는 결국 우리의 생각과 삶을 풍요롭게 만들어 줄 것이다.",
  ),
  essay(
    2,
    "많은 기업이 재택근무를 도입하면서 집에서 일하는 사람이 늘었다. 재택근무에 대해서는 긍정적인 평가와 부정적인 평가가 함께 나오고 있다.",
    "재택근무의 확대",
    ["재택근무의 장점은 무엇인가?", "재택근무의 문제점은 무엇인가?", "재택근무는 어떤 방향으로 운영되어야 하는가?"],
    C54,
    "최근 많은 기업이 재택근무를 도입하면서 집에서 일하는 사람이 크게 늘었다. 재택근무는 일하는 방식을 바꾸어 놓았지만 장점과 함께 문제점도 분명히 가지고 있다.\n재택근무의 가장 큰 장점은 출퇴근에 쓰던 시간과 비용을 아낄 수 있다는 것이다. 아낀 시간을 휴식이나 자기 계발에 쓸 수 있어 삶의 질이 높아진다. 또한 장소에 얽매이지 않기 때문에 아이를 키우는 사람이나 먼 지역에 사는 사람도 일할 기회를 얻을 수 있다.\n그러나 문제점도 있다. 우선 동료와 얼굴을 보며 소통하기 어려워 협업의 효율이 떨어질 수 있다. 직접 물어보면 금방 해결될 일도 메시지를 주고받느라 시간이 오래 걸린다. 또한 집과 직장의 경계가 흐려져 퇴근 후에도 업무 연락을 받는 등 오히려 일하는 시간이 길어지기도 한다.\n따라서 재택근무는 무조건 확대하거나 없애기보다 업무의 성격에 맞게 운영하는 것이 바람직하다. 혼자 집중해야 하는 업무는 집에서, 협의가 필요한 업무는 사무실에서 처리하는 혼합형 근무가 좋은 대안이 될 수 있다. 아울러 근무 시간 이후에는 연락하지 않는다는 원칙을 세워야 한다.\n재택근무는 앞으로도 중요한 근무 형태로 남을 것이다. 장점은 살리고 단점은 보완할 때 그 효과를 제대로 누릴 수 있을 것이다.",
  ),
  essay(
    2,
    "최근 혼자 사는 1인 가구가 빠르게 늘고 있다. 이러한 변화는 사회 곳곳에 영향을 미치고 있다.",
    "1인 가구의 증가",
    ["1인 가구가 증가하는 원인은 무엇인가?", "1인 가구의 증가로 생기는 문제는 무엇인가?", "이러한 문제를 해결하기 위해 어떤 노력이 필요한가?"],
    C54,
    "최근 혼자 사는 1인 가구가 빠르게 늘어 이제는 가장 흔한 가구 형태가 되었다. 이러한 변화는 사회 곳곳에 영향을 미치고 있다.\n1인 가구가 증가하는 원인은 여러 가지이다. 먼저 결혼을 필수가 아닌 선택으로 생각하는 사람이 많아지면서 결혼하는 나이가 늦어지고 결혼하지 않는 사람도 늘었다. 또한 평균 수명이 길어지면서 배우자와 사별한 뒤 혼자 사는 노인이 증가하였다. 직장이나 학업 때문에 가족과 떨어져 사는 사람이 많아진 것도 원인이다.\n그러나 1인 가구의 증가는 몇 가지 문제를 낳고 있다. 무엇보다 사회적 고립이 심해질 수 있다. 특히 혼자 사는 노인은 아프거나 위급한 상황에 처해도 도움을 받기 어렵다. 또한 1인 가구에 맞는 작은 집이 부족하여 주거비 부담이 큰 것도 문제이다.\n이러한 문제를 해결하기 위해서는 사회 전체의 노력이 필요하다. 지역 사회는 혼자 사는 사람들이 이웃과 교류할 수 있는 모임과 공간을 마련해야 한다. 정부는 혼자 사는 노인의 안부를 정기적으로 확인하는 돌봄 서비스를 확대하고, 1인 가구를 위한 공공 주택도 늘려야 한다.\n1인 가구는 앞으로도 계속 늘어날 것이다. 혼자 살더라도 외롭지 않고 안전하게 생활할 수 있는 사회를 만들기 위해 모두가 관심을 가져야 할 것이다.",
  ),
  essay(
    3,
    "오늘날 우리는 편리한 서비스를 이용하기 위해 많은 개인 정보를 제공하고 있다. 그러나 그만큼 정보가 유출될 위험도 커지고 있다.",
    "편리함과 개인 정보 보호",
    ["사람들이 개인 정보를 쉽게 제공하는 이유는 무엇인가?", "개인 정보 제공으로 생길 수 있는 문제는 무엇인가?", "편리함과 개인 정보 보호의 균형을 위해 어떤 노력이 필요한가?"],
    C54,
    "오늘날 우리는 하루에도 여러 번 개인 정보를 제공한다. 앱에 가입할 때 이름과 전화번호를 입력하고, 위치 정보 사용에 동의하며, 구매 기록이 저장되는 것을 당연하게 받아들인다.\n사람들이 개인 정보를 쉽게 제공하는 가장 큰 이유는 그 대가로 얻는 편리함이 크기 때문이다. 위치 정보를 제공하면 가까운 식당을 바로 찾을 수 있고, 구매 기록을 바탕으로 필요한 상품을 추천받을 수도 있다. 게다가 긴 약관을 읽기가 번거로워 내용을 확인하지 않고 동의하는 경우도 많다.\n그러나 이렇게 제공된 정보는 언제든지 위험 요소가 될 수 있다. 관리 소홀이나 해킹으로 정보가 유출되면 금융 사기에 악용될 수 있다. 또한 개인의 취향과 행동이 기록되고 분석되면서 자신도 모르는 사이에 사생활이 감시당하기도 한다.\n편리함과 개인 정보 보호 사이에서 균형을 찾으려면 여러 주체의 노력이 필요하다. 기업은 꼭 필요한 정보만 수집하고 이를 안전하게 관리할 책임을 져야 한다. 정부는 정보 유출에 대한 처벌을 강화하고 약관을 쉽게 쓰도록 제도를 마련해야 한다. 개인 역시 동의하기 전에 어떤 정보가 어디에 쓰이는지 확인하는 습관을 길러야 한다.\n편리함은 포기하기 어려운 가치이다. 그러나 한번 유출된 개인 정보는 되돌릴 수 없다는 점을 잊지 말아야 할 것이다.",
  ),
  essay(
    3,
    "현대 사회에서 경쟁은 피할 수 없는 현실이다. 경쟁은 발전의 원동력이 되기도 하지만 여러 부작용을 낳기도 한다.",
    "경쟁이 개인과 사회에 미치는 영향",
    ["경쟁의 긍정적인 영향은 무엇인가?", "경쟁의 부정적인 영향은 무엇인가?", "바람직한 경쟁이 되려면 어떤 조건이 필요한가?"],
    C54,
    "우리는 어려서부터 성적, 입시, 취업 등 수많은 경쟁 속에서 살아간다. 경쟁은 개인과 사회를 발전시키는 힘이 되기도 하지만, 지나치면 여러 가지 부작용을 낳는다.\n경쟁의 긍정적인 영향은 개인이 자신의 능력을 최대한 발휘하도록 자극한다는 점이다. 비교 대상이 있을 때 사람들은 목표를 세우고 더 노력하게 된다. 사회적으로도 기업 간의 경쟁은 더 좋은 제품과 서비스를 낳고, 이는 소비자의 이익으로 돌아간다.\n그러나 경쟁이 지나치면 문제가 생긴다. 결과만 중시하는 분위기 속에서 사람들은 과정의 정당성보다 승패에 집착하게 되고, 때로는 부정한 방법을 쓰기도 한다. 또한 끊임없이 남과 비교하며 불안을 느끼고, 협력보다 견제를 먼저 배우게 된다. 경쟁에서 밀려난 사람이 다시 일어설 기회를 얻지 못하면 사회의 불평등도 커진다.\n경쟁이 바람직한 방향으로 작용하려면 몇 가지 조건이 필요하다. 첫째, 모든 사람이 같은 규칙 아래에서 공정하게 경쟁할 수 있어야 한다. 둘째, 결과뿐만 아니라 노력과 과정도 존중하는 문화가 자리 잡아야 한다. 셋째, 실패한 사람도 다시 도전할 수 있는 사회 안전망이 마련되어야 한다.\n경쟁 자체는 나쁜 것이 아니다. 공정한 규칙과 재도전의 기회가 보장될 때 경쟁은 개인을 성장시키고 사회를 건강하게 만드는 힘이 될 것이다.",
  ),
];

// ---------- 읽기: 빈칸에 알맞은 문법 고르기 ----------

const grammar = read(R_GRAMMAR, "(　)에 들어갈 가장 알맞은 것을 고르십시오.");

const grammars: Question[] = [
  ...grammar(1, [
    ["주말에 친구를 (　) 시내에 나갔다.", ["만나러", "만나도", "만나거나", "만나다가"], "-(으)러 + 가다/오다/나가다 = pergi untuk …. Tujuan pergi ke kota adalah bertemu teman."],
    ["책을 (　) 나도 모르게 잠이 들어 버렸다.", ["읽다가", "읽으러", "읽으려면", "읽더라도"], "-다가 = sedang … lalu (kegiatan terputus oleh kejadian lain). Sedang membaca, lalu tertidur tanpa sadar."],
    ["한국에 처음 왔을 때는 한국어를 잘 (　) 고생을 많이 했다.", ["못해서", "못하도록", "못하더라도", "못하려고"], "-아서/어서 = karena. 잘 못하다 = tidak pandai; 고생하다 = susah payah. Karena belum pandai bahasa Korea, ia banyak kesulitan."],
  ]),
  ...grammar(2, [
    ["동생이 아침부터 열이 많이 (　) 결국 학교에 가지 못했다.", ["나더니", "나도록", "나려고", "나거든"], "-더니 = (setelah mengamati keadaan sebelumnya) lalu akhirnya …. Adik demam sejak pagi, akhirnya tidak bisa sekolah. 결국 = akhirnya."],
    ["그 사람은 노래를 잘할 (　) 춤도 잘 춘다.", ["뿐만 아니라", "텐데", "테니까", "줄 알고"], "-(으)ㄹ 뿐만 아니라 = bukan hanya … tetapi juga. Partikel 도 pada 춤도 menandai tambahan."],
    ["어젯밤에 과제를 (　) 한숨도 못 잤다.", ["하느라고", "하더니", "하자마자", "하도록"], "-느라고 = karena sibuk melakukan … (sehingga hal lain tidak sempat). 한숨도 못 자다 = sama sekali tidak tidur."],
  ]),
  ...grammar(3, [
    ["아무리 바쁘(　) 아침은 꼭 챙겨 먹는 것이 좋다.", ["더라도", "거든", "느라고", "자마자"], "아무리 … -더라도 = sesibuk apa pun …. 챙겨 먹다 = menyempatkan makan."],
    ["그는 그 소식을 이미 들었으면서도 (　) 놀란 표정을 지었다.", ["처음 듣는 척하며", "처음 듣는 김에", "처음 듣는 탓에", "처음 들을수록"], "-는 척하다 = berpura-pura. -(으)면서도 = padahal. Ia sudah mendengar kabar itu, tetapi pura-pura baru mendengar dan memasang wajah terkejut."],
    ["열심히 준비했는데 칭찬을 (　) 오히려 꾸중만 들었다.", ["듣기는커녕", "듣다시피", "듣는 한", "듣고자"], "-기는커녕 = jangankan …, malah …. Diikuti 오히려 (malah). -다시피 = seperti yang …; -는 한 = selama; -고자 = dengan maksud."],
  ]),
];

// ---------- 읽기: 비슷한 의미 표현 고르기 ----------

const similar = read(R_SIMILAR, "⟨ ⟩ 안의 부분과 의미가 가장 비슷한 것을 고르십시오.");

const similars: Question[] = [
  ...similar(1, [
    ["숙제를 ⟨끝내자마자⟩ 친구에게 전화를 했다.", ["끝내고 바로", "끝내려고", "끝내더라도", "끝내는 동안"], "-자마자 = begitu … langsung. Sama dengan -고 바로 (sesudah … langsung)."],
    ["하늘이 어두운 걸 보니 곧 비가 ⟨올 것 같다⟩.", ["올 모양이다", "올 리가 없다", "오기로 했다", "오면 좋겠다"], "-(으)ㄹ 것 같다 dan -(으)ㄹ 모양이다 sama-sama menyatakan dugaan berdasarkan tanda (langit gelap). -(으)ㄹ 리가 없다 = tidak mungkin."],
    ["주말에는 집에서 ⟨쉬거나⟩ 책을 읽는다.", ["쉬든지", "쉬어서", "쉬면서", "쉬려고"], "-거나 = atau. -든지 juga berarti 'atau' (memilih salah satu). -면서 = sambil, berbeda maknanya."],
  ]),
  ...similar(2, [
    ["이 문제는 아무리 ⟨생각해도⟩ 답을 모르겠다.", ["생각해 봐도", "생각하다가", "생각하느라고", "생각하자마자"], "아무리 -아/어도 = sekeras apa pun …. -아/어 봐도 = walaupun sudah mencoba …, maknanya sama."],
    ["누구나 처음에는 ⟨실수하기 마련이다⟩.", ["실수하게 되어 있다", "실수할 리가 없다", "실수하는 척한다", "실수할 뻔했다"], "-기 마련이다 = wajar/pasti terjadi. -게 되어 있다 juga menyatakan sesuatu yang memang pasti terjadi. -(으)ㄹ 뻔했다 = hampir saja."],
    ["일주일에 다섯 번은 만나니까 거의 매일 ⟨만나는 셈이다⟩.", ["만나는 것과 마찬가지이다", "만나는 척한다", "만나기로 했다", "만날 리가 없다"], "-는 셈이다 = bisa dibilang/sama saja dengan. 마찬가지이다 = sama halnya."],
  ]),
  ...similar(3, [
    ["그는 회의 내내 아무 말도 하지 ⟨않은 채⟩ 창밖만 바라보았다.", ["않은 상태로", "않는 대신에", "않을 테니까", "않는 바람에"], "-(으)ㄴ 채(로) = dalam keadaan …. Sama dengan -(으)ㄴ 상태로. 내내 = sepanjang."],
    ["그렇게 꼼꼼한 사람이 약속을 ⟨잊어버렸을 리가 없다⟩.", ["잊어버렸을 턱이 없다", "잊어버린 셈이다", "잊어버렸을지도 모른다", "잊어버리기 마련이다"], "-(으)ㄹ 리가 없다 = tidak mungkin. -(으)ㄹ 턱이 없다 bermakna sama (lebih lisan). -(으)ㄹ지도 모른다 = mungkin saja, maknanya berlawanan. 꼼꼼하다 = teliti."],
    ["그 정도 실력이면 이번 대회에서 ⟨상을 받을 만하다⟩.", ["상을 받을 자격이 있다", "상을 받을 리가 없다", "상을 받은 척한다", "상을 받기는커녕"], "-(으)ㄹ 만하다 = layak/pantas. 자격이 있다 = punya kelayakan. 실력 = kemampuan."],
  ]),
];

// ---------- 읽기: 화제 고르기 (광고·안내문) ----------

const topic = read(R_TOPIC, "다음은 무엇에 대한 글인지 고르십시오.");

const topics: Question[] = [
  ...topic(1, [
    ["한 번 넣으면 일주일 내내 신선하게!\n넉넉한 공간, 똑똑한 온도 관리", ["냉장고", "세탁기", "에어컨", "전자레인지"], "신선하게 = tetap segar; 넉넉한 공간 = ruang lega; 온도 관리 = pengaturan suhu. Barang yang menjaga makanan segar seminggu adalah 냉장고 (kulkas)."],
    ["책과 함께하는 조용한 쉼터\n대출 기간 2주, 1인 5권까지", ["도서관", "서점", "카페", "학원"], "쉼터 = tempat beristirahat; 대출 = peminjaman. Meminjam buku dengan batas waktu dan jumlah = 도서관 (perpustakaan), bukan 서점 (toko buku)."],
    ["작은 실천이 깨끗한 지구를 만듭니다.\n종이컵 대신 개인 컵을 사용합시다.", ["환경 보호", "건강 관리", "교통 안전", "이웃 사랑"], "실천 = tindakan nyata; 지구 = bumi; 종이컵 대신 = sebagai ganti gelas kertas. Kampanye mengurangi sampah = 환경 보호 (perlindungan lingkungan)."],
  ]),
  ...topic(2, [
    ["이 약을 드시기 전에 반드시 의사나 약사와 상의하십시오.\n어린이의 손이 닿지 않는 곳에 보관하십시오.", ["주의 사항", "사용 순서", "제품 교환", "구입 방법"], "상의하다 = berkonsultasi; 손이 닿지 않는 곳 = tempat yang tidak terjangkau; 보관하다 = menyimpan. Ini peringatan pemakaian = 주의 사항."],
    ["가입 후 첫 달 무료!\n언제 어디서나 보고 싶은 영화와 드라마를 마음껏", ["동영상 구독 서비스", "영화관", "방송국", "여행사"], "가입 = berlangganan/mendaftar; 마음껏 = sepuasnya; 언제 어디서나 = kapan saja di mana saja. Layanan streaming berlangganan, bukan bioskop yang terikat tempat."],
    ["한 시간에 한 번은 자리에서 일어나 몸을 펴 주세요.\n모니터는 눈높이에 맞추고 허리는 곧게!", ["바른 자세", "사무실 정리", "운동 시설", "시력 검사"], "몸을 펴다 = meregangkan badan; 눈높이 = setinggi mata; 허리를 곧게 = punggung tegak. Semua tentang 바른 자세 (postur yang benar) saat bekerja."],
  ]),
  ...topic(3, [
    ["쓰던 물건에 새로운 주인을 찾아 주세요.\n매월 마지막 주 토요일, 시민 광장", ["중고 물품 장터", "분실물 센터", "이사 서비스", "물품 보관소"], "쓰던 물건 = barang bekas pakai; 새로운 주인 = pemilik baru; 광장 = alun-alun. Pasar barang bekas rutin bulanan = 중고 물품 장터. 분실물 센터 mengembalikan barang ke pemilik lama, bukan baru."],
    ["보이지 않는 곳에서도 당신의 정보는 새고 있습니다.\n비밀번호는 주기적으로 바꾸고, 모르는 링크는 열지 마십시오.", ["개인 정보 보호", "인터넷 요금 안내", "컴퓨터 수리", "통신 판매"], "정보가 새다 = data bocor; 주기적으로 = secara berkala. Imbauan mengganti kata sandi dan tidak membuka tautan asing = 개인 정보 보호 (perlindungan data pribadi)."],
    ["팔을 걷어붙이는 순간, 누군가는 다시 숨을 쉽니다.\n만 16세 이상 건강한 분이면 누구나, 소요 시간 약 40분", ["헌혈", "건강 검진", "체력 단련", "금연"], "팔을 걷어붙이다 = menyingsingkan lengan baju; 숨을 쉬다 = bernapas (hidup); 소요 시간 = waktu yang diperlukan. Menyingsingkan lengan selama sekitar 40 menit untuk menyelamatkan nyawa orang lain = 헌혈 (donor darah)."],
  ]),
];

// ---------- 읽기: 내용과 같은 것 고르기 ----------

const matchR = read(R_MATCH, "다음 글 또는 도표의 내용과 같은 것을 고르십시오.");

const matchesR: Question[] = [
  ...matchR(1, [
    [
      "〈제5회 한마음 걷기 대회〉\n일시: 10월 12일(토) 오전 9시\n장소: 시민 공원 정문 출발\n참가비: 무료 (기념 티셔츠 제공)\n신청: 10월 5일까지 구청 홈페이지",
      ["참가자는 기념 티셔츠를 받을 수 있다.", "대회는 일요일에 열린다.", "참가하려면 돈을 내야 한다.", "대회 당일에 현장에서 신청할 수 있다."],
      "기념 티셔츠 제공 = disediakan kaus kenang-kenangan; 참가비 무료 = gratis. Acara hari Sabtu (토), pendaftaran lewat situs sampai 5 Oktober.",
    ],
    [
      "○○구는 이번 달부터 구립 도서관 다섯 곳의 운영 시간을 밤 열 시까지 연장한다. 직장인들이 퇴근 후에도 도서관을 이용할 수 있도록 하기 위해서다. 단, 일요일에는 기존처럼 오후 여섯 시에 문을 닫는다.",
      ["일요일에는 도서관이 오후 여섯 시에 문을 닫는다.", "도서관 운영 시간이 줄어든다.", "학생들을 위해 운영 시간을 바꾼다.", "도서관은 다음 달부터 밤늦게까지 연다."],
      "연장하다 = memperpanjang; 기존처럼 = seperti sebelumnya; 단 = namun. Jam buka diperpanjang mulai bulan ini untuk pekerja kantoran, kecuali hari Minggu.",
    ],
    [
      "〈직장인이 원하는 회식 방법〉\n점심 회식 38%\n문화 활동(영화·공연) 27%\n저녁 술자리 20%\n기타 15%",
      ["점심 회식을 원하는 사람이 가장 많다.", "저녁 술자리를 원하는 사람이 가장 많다.", "문화 활동보다 저녁 술자리를 더 원한다.", "점심 회식과 문화 활동의 비율이 같다."],
      "회식 = acara makan bersama kantor; 술자리 = acara minum. Makan siang 38% tertinggi; aktivitas budaya 27% lebih tinggi dari acara minum 20%.",
    ],
  ]),
  ...matchR(2, [
    [
      "한 식품 회사가 모양이 고르지 않은 과일만 모아 저렴하게 파는 서비스를 시작해 눈길을 끌고 있다. 작은 흠집이 있다는 이유로 버려지던 과일을 시중 가격의 절반 수준에 판매하는 것이다. 맛과 영양에는 차이가 없어 소비자들의 반응도 좋다.",
      ["이 과일은 일반 과일 가격의 절반 정도에 팔린다.", "이 과일은 일반 과일보다 맛이 떨어진다.", "이 서비스는 소비자들에게 인기가 없다.", "흠집이 있는 과일은 지금도 모두 버려진다."],
      "고르지 않다 = tidak rata/seragam; 흠집 = cacat/goresan; 시중 가격 = harga pasar; 절반 = setengah. Rasa dan gizi sama, dan tanggapan konsumen baik.",
    ],
    [
      "최근 집 근처에서 일할 수 있는 동네 공유 오피스가 늘고 있다. 출퇴근 시간을 줄이고 싶은 직장인과 프리랜서가 주로 이용한다. 하루 단위로 빌릴 수 있어 부담이 적지만, 인기가 많은 곳은 일주일 전에 예약해야 자리를 구할 수 있다.",
      ["인기 있는 곳은 미리 예약해야 한다.", "공유 오피스는 한 달 단위로만 빌릴 수 있다.", "주로 대학생들이 공유 오피스를 이용한다.", "공유 오피스는 회사 근처에 많이 생기고 있다."],
      "공유 오피스 = kantor bersama (coworking); 하루 단위 = per hari; 자리를 구하다 = mendapat tempat. Kantor ini ada di dekat rumah, bisa disewa harian, dan tempat yang populer harus dipesan seminggu sebelumnya.",
    ],
    [
      "〈연령대별 종이 신문 구독률〉 (2015년 → 2025년)\n20대: 12% → 3%\n40대: 35% → 15%\n60대 이상: 58% → 41%",
      ["모든 연령대에서 구독률이 감소했다.", "20대의 구독률은 변화가 없었다.", "60대 이상의 구독률이 가장 크게 줄었다.", "2025년에는 40대의 구독률이 가장 높다."],
      "구독률 = tingkat langganan. Semua kelompok turun. Penurunan terbesar justru usia 40-an (20 poin), bukan 60+ (17 poin); tahun 2025 tertinggi tetap 60+.",
    ],
  ]),
  ...matchR(3, [
    [
      "고령 운전자의 교통사고를 줄이기 위해 운전면허를 스스로 반납하는 노인에게 혜택을 주는 지자체가 늘고 있다. 반납자에게는 교통카드나 지역 상품권을 지급하는데, 지원 금액은 지역에 따라 10만 원에서 30만 원까지 다양하다. 그러나 대중교통이 불편한 농촌 지역에서는 반납률이 여전히 낮아 실효성에 의문을 제기하는 목소리도 있다.",
      ["지원 금액은 지역마다 다르다.", "모든 노인은 의무적으로 면허를 반납해야 한다.", "농촌 지역의 반납률이 도시보다 높다.", "반납자에게 현금 30만 원을 똑같이 지급한다."],
      "반납하다 = mengembalikan; 혜택 = keuntungan; 지자체 = pemerintah daerah; 실효성 = efektivitas. Pengembalian SIM bersifat sukarela (스스로), besar bantuan 100–300 ribu won tergantung daerah, dan tingkat pengembalian di desa rendah.",
    ],
    [
      "흔히 비가 오는 날에는 무릎이나 허리가 더 아프다고 말하는 사람이 많다. 실제로 기압이 낮아지면 관절 주변 조직이 부풀면서 통증을 더 크게 느낄 수 있다는 연구가 있다. 다만 날씨와 통증의 관계에 대해서는 아직 학계에서도 의견이 엇갈리고 있어 더 많은 연구가 필요하다.",
      ["날씨와 통증의 관계는 아직 확실히 밝혀지지 않았다.", "기압이 높아지면 관절 통증이 심해진다.", "비 오는 날 통증이 심해지는 원인이 완전히 밝혀졌다.", "학계는 날씨가 통증과 관계없다고 결론 내렸다."],
      "기압 = tekanan udara; 관절 = sendi; 부풀다 = membengkak; 의견이 엇갈리다 = pendapat terbelah. Penelitian menyebut tekanan udara rendah, bukan tinggi, dan para ahli belum sepakat.",
    ],
    [
      "조선 시대 왕들은 신하들과 함께 유교 경전을 공부하는 경연에 정기적으로 참석해야 했다. 경연은 단순한 공부 시간이 아니라 왕과 신하가 나라의 중요한 문제를 토론하는 자리이기도 했다. 이 때문에 경연에 자주 빠지는 왕은 신하들로부터 비판을 받았다.",
      ["경연에서는 나라의 문제에 대해 토론하기도 했다.", "경연은 신하들끼리만 하는 공부 모임이었다.", "왕은 경연에 빠져도 비판받지 않았다.", "경연에서는 유교 경전 대신 외국어를 공부했다."],
      "신하 = pejabat istana; 유교 경전 = kitab Konfusianisme; 경연 = sesi belajar raja; 빠지다 = absen. Gyeongyeon juga menjadi forum diskusi urusan negara, dan raja yang sering absen dikritik.",
    ],
  ]),
];

// ---------- 읽기: 순서 배열 ----------

const orders: Question[] = [
  order(
    1,
    ["나는 지난 주말에 처음으로 김치를 담가 보았다.", "먼저 배추를 소금에 절여 하룻밤 동안 두었다.", "다음 날 양념을 만들어 배추에 골고루 발랐다.", "완성된 김치를 맛보니 생각보다 맛있어서 뿌듯했다."],
    "Urutan proses: topik (membuat kimchi pertama kali) → 먼저 (pertama) mengasinkan sawi (절이다) → 다음 날 (keesokan harinya) mengoles bumbu → hasil dan perasaan (뿌듯하다 = bangga/puas).",
  ),
  order(
    1,
    ["우리 회사는 지난달부터 금요일마다 일찍 퇴근하는 제도를 시작했다.", "처음에는 업무가 밀릴까 봐 걱정하는 직원이 많았다.", "하지만 직원들이 오히려 평일에 더 집중해서 일하게 되었다.", "그 결과 업무 성과도 이전보다 좋아졌다."],
    "Pengenalan kebijakan → 처음에는 (awalnya) khawatir (-(으)ㄹ까 봐 = takut kalau-kalau) → 하지만 (tetapi) malah lebih fokus → 그 결과 (hasilnya) kinerja meningkat.",
  ),
  order(
    1,
    ["요즘 걸어서 출근하는 사람들이 늘고 있다.", "건강을 챙기면서 교통비도 아낄 수 있기 때문이다.", "이런 사람들을 위해 걷기 앱을 만든 회사도 생겼다.", "이 앱은 걸은 거리만큼 포인트를 주어 인기를 얻고 있다."],
    "Fenomena → alasannya (-기 때문이다) → 이런 사람들 (orang-orang seperti ini) merujuk ke pejalan kaki → 이 앱 (aplikasi ini) merujuk ke aplikasi yang baru disebut.",
  ),
  order(
    2,
    ["최근 도시에서 작은 텃밭을 가꾸는 사람들이 늘고 있다.", "아파트 베란다나 건물 옥상의 빈 공간을 활용하는 것이다.", "이렇게 직접 채소를 기르면 안전한 먹거리를 얻을 수 있다.", "뿐만 아니라 식물을 돌보는 과정에서 스트레스도 줄어든다고 한다."],
    "텃밭 = kebun kecil. Fenomena → penjelasan caranya (-는 것이다) → 이렇게 (dengan cara ini) manfaat pertama → 뿐만 아니라 (selain itu) manfaat kedua.",
  ),
  order(
    2,
    ["사람들은 보통 피곤할 때 커피를 마신다.", "커피 속의 카페인이 졸음을 쫓아 주기 때문이다.", "그러나 카페인의 효과는 몇 시간 동안 계속된다.", "따라서 저녁 늦게 커피를 마시면 잠을 이루기 어려울 수 있다."],
    "Kebiasaan → alasannya (졸음을 쫓다 = mengusir kantuk) → 그러나 (namun) efeknya bertahan lama → 따라서 (oleh karena itu) akibatnya sulit tidur.",
  ),
  order(
    2,
    ["한 대학이 학생들에게 하루 동안 휴대 전화를 쓰지 않게 하는 실험을 했다.", "실험 초기에 학생들은 불안함과 답답함을 호소했다.", "그런데 시간이 지나자 친구들과 대화하는 시간이 눈에 띄게 늘었다.", "실험이 끝난 후 많은 학생들이 휴대 전화 사용 시간을 줄이겠다고 말했다."],
    "Urutan waktu: eksperimen dimulai → 초기에 (di awal) mengeluh (호소하다) → 그런데 시간이 지나자 (tetapi seiring waktu) → 실험이 끝난 후 (setelah selesai).",
  ),
  order(
    3,
    ["언어는 그 사회의 문화를 비추는 거울이라고 한다.", "예를 들어 한국어에는 높임법이 매우 발달해 있다.", "이는 나이와 지위를 중시하는 한국 사회의 특성이 언어에 반영된 결과이다.", "따라서 한 언어를 깊이 이해하려면 그 언어를 쓰는 사회의 문화도 함께 알아야 한다."],
    "Pernyataan umum → 예를 들어 (misalnya) tingkat tutur bahasa Korea → 이는 (hal ini) menjelaskan contoh tersebut (반영되다 = tercermin) → 따라서 (maka) kesimpulan.",
  ),
  order(
    3,
    ["과거에는 기업이 일방적으로 제품을 만들어 판매하는 방식이 일반적이었다.", "그러나 소비자의 요구가 다양해지면서 이러한 방식은 한계를 드러냈다.", "이에 따라 신제품을 출시하기 전에 소비자의 의견을 묻는 기업이 많아졌다.", "최근에는 아예 개발 단계부터 소비자를 참여시키는 기업까지 등장하고 있다."],
    "과거에는 (dulu) → 그러나 (namun) 이러한 방식 (cara ini) menunjukkan batas → 이에 따라 (karena itu) bertanya kepada konsumen → 최근에는 … 까지 (kini bahkan sampai) melibatkan konsumen sejak tahap pengembangan.",
  ),
  order(
    3,
    ["흔히 지루함은 없애야 할 부정적인 감정으로 여겨진다.", "그러나 최근 연구에 따르면 지루함은 창의성을 높이는 데 도움이 될 수 있다.", "할 일이 없을 때 뇌는 외부 자극 대신 자신의 생각에 집중하게 되기 때문이다.", "이 과정에서 평소에는 떠오르지 않던 새로운 아이디어가 생겨나는 것이다."],
    "Anggapan umum (흔히 … 여겨진다) → 그러나 hasil penelitian → alasannya (-기 때문이다) → 이 과정에서 (dalam proses ini) ide baru muncul.",
  ),
];

// ---------- 읽기: 신문 기사 제목 이해 ----------

const headline = read(R_HEADLINE, "다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.");

const headlines: Question[] = [
  ...headline(1, [
    [
      "주말 나들이 인파, 고속도로 '거북이걸음'",
      ["주말에 나들이 가는 사람이 많아서 고속도로가 매우 막혔다.", "주말에 고속도로에서 거북이 보호 행사가 열렸다.", "주말에 나들이 가는 사람이 줄어서 고속도로가 한산했다.", "고속도로 공사 때문에 주말 나들이가 취소되었다."],
      "나들이 = jalan-jalan/piknik; 인파 = kerumunan orang; 거북이걸음 = jalan seperti kura-kura (sangat macet).",
    ],
    [
      "아침 기온 '뚝', 올가을 첫 얼음",
      ["아침 기온이 크게 떨어져 이번 가을 들어 처음으로 얼음이 얼었다.", "아침 기온이 올라 얼음이 녹았다.", "올가을에는 얼음이 얼지 않을 것이다.", "아침 기온이 작년 가을과 비슷했다."],
      "뚝 = anjlok (tiruan bunyi jatuh); 올가을 = musim gugur tahun ini; 첫 얼음 = es pertama.",
    ],
    [
      "신인 가수 데뷔곡, 음원 차트 1위 '깜짝'",
      ["신인 가수의 첫 노래가 예상과 달리 음원 순위 1위를 차지했다.", "유명 가수가 신인 가수와 함께 노래를 발표했다.", "신인 가수의 데뷔가 미뤄졌다.", "신인 가수의 노래가 차트에서 순위가 떨어졌다."],
      "신인 = pendatang baru; 데뷔곡 = lagu debut; 음원 차트 = tangga lagu digital; 깜짝 = mengejutkan (di luar dugaan).",
    ],
  ]),
  ...headline(2, [
    [
      "치솟는 채소값, 장바구니 물가 '빨간불'",
      ["채소 가격이 크게 올라 소비자들의 생활비 부담이 커졌다.", "채소 가격이 떨어져 소비자들이 채소를 많이 샀다.", "장바구니 사용이 늘어 비닐봉지 판매가 줄었다.", "빨간색 채소의 가격만 크게 올랐다."],
      "치솟다 = melambung; 장바구니 물가 = harga kebutuhan belanja sehari-hari; 빨간불 = lampu merah (tanda bahaya).",
    ],
    [
      "전기차 판매 '주춤', 충전 시설 부족이 발목",
      ["충전 시설이 부족해서 전기차 판매가 잠시 정체되고 있다.", "전기차 판매가 늘어서 충전 시설이 부족해졌다.", "충전 시설이 늘어 전기차 판매가 급증했다.", "전기차 가격이 올라 판매가 중단되었다."],
      "주춤하다 = tertahan/melambat; 발목(을 잡다) = menghambat. Penjualan melambat karena fasilitas pengisian kurang. Opsi «전기차 판매가 늘어서 충전 시설이 부족해졌다» membalik sebab-akibat dan menyebut penjualan naik.",
    ],
    [
      "청년 창업 지원 확대… '실패해도 재도전 길 연다'",
      ["청년 창업 지원을 늘리고 실패한 사람도 다시 도전할 수 있게 한다.", "청년 창업 지원이 줄어 재도전이 어려워졌다.", "창업에 실패한 청년의 지원금을 돌려받기로 했다.", "청년 창업자가 줄어 지원을 중단했다."],
      "창업 = memulai usaha; 확대 = perluasan; 재도전 = mencoba lagi; 길을 열다 = membuka jalan.",
    ],
  ]),
  ...headline(3, [
    [
      "금리 인하 기대감에 주택 시장 '꿈틀'",
      ["금리가 내려갈 것이라는 기대로 주택 시장이 조금씩 움직이기 시작했다.", "금리가 크게 올라 주택 거래가 완전히 멈췄다.", "금리가 내려가서 주택 가격이 폭락했다.", "주택 시장이 침체되어 금리 인하가 결정되었다."],
      "금리 인하 = penurunan suku bunga; 기대감 = harapan; 꿈틀 = mulai menggeliat. Suku bunga belum turun; baru harapan yang membuat pasar mulai bergerak.",
    ],
    [
      "'반짝 특수' 그친 관광 업계, 한숨 깊어져",
      ["관광 업계의 일시적인 호황이 끝나서 걱정이 커지고 있다.", "관광 업계가 오랜 불황에서 벗어나 활기를 되찾았다.", "관광 업계가 새로운 특산품을 개발해 인기를 얻었다.", "관광객이 꾸준히 늘어 관광 업계가 안정을 찾았다."],
      "반짝 = sekejap; 특수 = lonjakan permintaan musiman; 그치다 = berhenti; 한숨이 깊어지다 = makin cemas. Lonjakan sesaat sudah berakhir.",
    ],
    [
      "규제 완화 '말잔치'… 현장은 여전히 '제자리걸음'",
      ["규제를 풀겠다는 말만 무성할 뿐 실제로는 달라진 것이 없다.", "규제 완화가 빠르게 이루어져 현장의 불편이 사라졌다.", "규제 완화를 기념하는 행사가 크게 열렸다.", "현장의 요구로 규제가 오히려 강화되었다."],
      "규제 완화 = pelonggaran regulasi; 말잔치 = pesta kata-kata (banyak janji tanpa tindakan); 제자리걸음 = jalan di tempat (tidak ada kemajuan).",
    ],
  ]),
];

// ---------- 읽기: 빈칸에 알맞은 내용 고르기 ----------

const content = read(R_BLANK, "(　)에 들어갈 내용으로 가장 알맞은 것을 고르십시오.");

const contents: Question[] = [
  ...content(1, [
    [
      "사람은 잠을 자는 동안 낮에 배운 내용을 정리한다. 그래서 시험 전날 밤을 새워 공부하는 것보다 (　) 기억에 더 오래 남는다. 충분한 잠은 공부의 적이 아니라 친구인 셈이다.",
      ["공부한 후 충분히 자는 것이", "밤늦게까지 문제를 푸는 것이", "시험 당일 아침에 공부하는 것이", "잠을 줄이고 공부하는 것이"],
      "밤을 새우다 = begadang; 기억에 남다 = teringat. Teks menyatakan tidur membantu merapikan ingatan, jadi yang lebih baik adalah tidur cukup.",
    ],
    [
      "편의점은 원래 간단한 물건을 사는 곳이었다. 그런데 최근에는 택배를 보내거나 공과금을 내는 등 (　) 늘어나고 있다. 이제 편의점은 동네의 생활 서비스 센터 역할을 하고 있다.",
      ["이용할 수 있는 서비스가", "편의점에서 일하는 사람이", "편의점의 물건 가격이", "편의점이 문을 닫는 시간이"],
      "공과금 = tagihan (listrik, air); -는 등 = dan lain-lain. Kirim paket dan bayar tagihan adalah contoh layanan, sehingga kalimat terakhir menyebut 생활 서비스 센터.",
    ],
    [
      "새 운동화를 사면 처음에는 발이 아플 때가 있다. 신발이 아직 발 모양에 맞게 (　) 때문이다. 며칠 동안 조금씩 신다 보면 신발이 부드러워져 편해진다.",
      ["변하지 않았기", "너무 오래되었기", "가격이 비싸기", "색깔이 밝기"],
      "발 모양에 맞게 = sesuai bentuk kaki; 부드러워지다 = menjadi lentur. Sepatu baru belum menyesuaikan bentuk kaki, jadi terasa sakit.",
    ],
  ]),
  ...content(2, [
    [
      "많은 사람들이 물건을 고를 때 다른 사람들의 후기를 참고한다. 하지만 후기 중에는 업체가 돈을 주고 쓰게 한 것도 있다. 따라서 후기를 볼 때는 (　) 여러 정보를 비교해 보는 자세가 필요하다.",
      ["무조건 믿기보다", "좋은 내용만 골라서", "가장 최근 것만 읽고", "업체의 설명을 그대로 믿고"],
      "후기 = ulasan; 참고하다 = merujuk; 업체 = perusahaan. Karena ada ulasan berbayar, ulasan tidak boleh dipercaya begitu saja (-기보다 = daripada).",
    ],
    [
      "식물을 키울 때 물을 많이 줄수록 잘 자란다고 생각하기 쉽다. 그러나 물을 너무 자주 주면 뿌리가 숨을 쉬지 못해 오히려 썩을 수 있다. 식물마다 필요한 물의 양이 다르므로 (　) 물을 주는 것이 좋다.",
      ["흙이 마른 것을 확인한 후에", "매일 같은 시간에 많이", "잎이 노랗게 변할 때까지", "가능한 한 자주"],
      "뿌리 = akar; 썩다 = membusuk; 흙이 마르다 = tanah kering. Karena kebutuhan air berbeda-beda dan terlalu sering menyiram berbahaya, siram setelah memastikan tanahnya kering.",
    ],
    [
      "'골든 타임'은 원래 응급 환자의 생명을 구할 수 있는 결정적인 시간을 뜻하는 말이다. 예를 들어 심장이 멈춘 환자는 4분 안에 심폐 소생술을 받아야 살아날 가능성이 높다. 이처럼 위급한 상황에서는 (　) 무엇보다 중요하다.",
      ["얼마나 빨리 대처하느냐가", "환자의 나이를 확인하는 것이", "병원의 규모가", "의사의 경력이"],
      "응급 환자 = pasien gawat darurat; 결정적인 = menentukan; 심폐 소생술 = CPR; 대처하다 = menangani. Inti 골든 타임 adalah kecepatan penanganan.",
    ],
  ]),
  ...content(3, [
    [
      "인간은 손실을 같은 크기의 이익보다 더 크게 느끼는 경향이 있다. 만 원을 얻었을 때의 기쁨보다 만 원을 잃었을 때의 고통이 더 크다는 것이다. 이 때문에 사람들은 이미 투자한 것이 아까워 (　) 경우가 많다. 손해가 분명한 상황에서도 그동안 들인 돈과 시간을 포기하지 못하는 것이다.",
      ["잘못된 선택을 쉽게 멈추지 못하는", "새로운 투자를 적극적으로 시작하는", "이익을 다른 사람과 나누는", "손실을 금방 잊어버리는"],
      "손실 = kerugian; 경향 = kecenderungan; 아깝다 = sayang (merasa rugi); 들이다 = mengeluarkan (biaya, waktu). Kalimat sesudahnya menjelaskan: tidak bisa melepaskan, meski jelas rugi.",
    ],
    [
      "과거에는 도시를 계획할 때 자동차의 이동이 가장 중요한 기준이었다. 그 결과 넓은 도로가 생겼지만 사람들이 걸어 다니기에는 불편한 도시가 되었다. 최근에는 이러한 반성에서 출발해 (　) 도시를 설계하려는 움직임이 나타나고 있다. 보행로를 넓히고 차량 속도를 제한하는 것이 대표적이다.",
      ["자동차보다 사람을 중심에 둔", "자동차가 더 빠르게 달릴 수 있는", "도로를 더 많이 건설하는", "대중교통을 줄이는"],
      "반성 = refleksi/introspeksi; 설계하다 = merancang; 보행로 = jalur pejalan kaki. Contoh di akhir (trotoar diperlebar, kecepatan dibatasi) menunjukkan kota yang berpusat pada manusia.",
    ],
    [
      "역사 기록은 흔히 객관적인 사실로 받아들여진다. 그러나 기록은 결국 누군가의 선택을 거쳐 남겨진 것이다. 어떤 사건을 기록하고 어떤 사건을 생략할지는 기록하는 사람의 관점에 따라 달라진다. 따라서 역사를 공부할 때는 (　) 비판적으로 살펴볼 필요가 있다.",
      ["누가 어떤 입장에서 기록했는지를", "기록된 연도가 정확한지만", "가장 오래된 기록이 무엇인지를", "기록의 분량이 얼마나 많은지를"],
      "객관적 = objektif; 생략하다 = menghilangkan; 관점 = sudut pandang; 입장 = posisi. Karena catatan bergantung pada sudut pandang pencatat, yang harus diperiksa adalah siapa dan dari posisi apa ia menulis.",
    ],
  ]),
];

// ---------- 읽기: 주제·필자의 의도 고르기 ----------

const mainR = read(R_MAIN, "다음 글의 주제로 가장 알맞은 것을 고르십시오.");
const PURPOSE = "필자가 이 글을 쓴 목적으로 가장 알맞은 것을 고르십시오.";
const ATTITUDE = "이 글에 나타난 필자의 태도로 가장 알맞은 것을 고르십시오.";

const mainsR: Question[] = [
  ...mainR(1, [
    [
      "아침 식사를 거르는 사람들이 많다. 그러나 아침을 먹지 않으면 오전에 집중력이 떨어지고 점심에 과식하기 쉽다. 바쁘더라도 간단하게라도 아침을 먹는 습관을 들이는 것이 좋다.",
      ["간단하게라도 아침 식사를 하는 것이 좋다.", "점심은 많이 먹어야 한다.", "아침을 먹으면 살이 찐다.", "바쁜 사람은 아침을 먹을 필요가 없다."],
      "거르다 = melewatkan (makan); 과식하다 = makan berlebihan; 습관을 들이다 = membiasakan. Kalimat terakhir memuat inti: biasakan sarapan walau sederhana.",
    ],
    [
      "여행을 가면 사진을 찍느라 정작 풍경을 제대로 보지 못하는 경우가 있다. 사진은 나중에 추억을 떠올리게 해 주지만, 그 순간의 감동은 직접 눈으로 볼 때 더 크게 느낄 수 있다. 가끔은 카메라를 내려놓고 여행 그 자체를 즐겨 보자.",
      ["여행할 때는 사진보다 직접 보고 즐기는 것이 중요하다.", "여행 사진은 많이 찍을수록 좋다.", "좋은 카메라를 가지고 여행해야 한다.", "여행지에서는 사진 촬영을 금지해야 한다."],
      "정작 = justru; 풍경 = pemandangan; 감동 = rasa haru/kesan. Penulis tidak melarang foto, tetapi mengajak menikmati perjalanan secara langsung.",
    ],
    [
      "동네의 작은 가게들이 하나둘 문을 닫고 있다. 대형 마트와 온라인 쇼핑이 편리하다 보니 손님이 줄었기 때문이다. 그러나 동네 가게는 이웃과 인사를 나누고 정을 쌓는 공간이기도 하다. 가끔은 동네 가게를 이용해 그 가치를 지켜 나가야 한다.",
      ["동네 가게를 이용해 그 가치를 지켜야 한다.", "대형 마트는 동네 가게보다 불편하다.", "동네 가게는 물건값을 낮춰야 한다.", "온라인 쇼핑은 이웃 관계를 좋게 만든다."],
      "하나둘 = satu per satu; 정을 쌓다 = membangun keakraban. Sesudah 그러나 penulis menekankan nilai toko lingkungan dan mengajak memanfaatkannya.",
    ],
  ]),
  ...mainR(2, [
    [
      "최근 우리 구에서는 버려지는 음식을 줄이기 위해 '음식 나눔 냉장고'를 설치하였다. 유통 기한이 남은 음식이나 집에서 만든 반찬을 넣어 두면 필요한 이웃 누구나 가져갈 수 있다. 다만 상하기 쉬운 음식이나 술은 넣을 수 없다. 많은 주민들이 참여하여 나눔의 문화를 함께 만들어 가기를 바란다.",
      ["음식 나눔 냉장고에 주민들의 참여를 권하려고", "음식물 쓰레기 처리 비용을 알리려고", "냉장고 고장에 대해 사과하려고", "새 냉장고를 사는 방법을 안내하려고"],
      "유통 기한 = tanggal kedaluwarsa; 상하다 = basi; 나눔 = berbagi. Kalimat penutup -기를 바란다 (berharap agar …) menunjukkan tujuan: mengajak warga ikut serta.",
      PURPOSE,
    ],
    [
      "많은 부모들이 아이가 넘어지면 바로 달려가 일으켜 세운다. 하지만 아이는 스스로 일어나는 경험을 통해 문제를 해결하는 힘을 기른다. 위험한 상황이 아니라면 조금 떨어져서 지켜보며 아이가 혼자 해낼 기회를 주는 것이 진정한 도움이다.",
      ["아이가 스스로 해결할 기회를 주는 것이 필요하다.", "아이가 넘어지지 않도록 항상 옆에 있어야 한다.", "부모는 아이의 안전에 신경 쓰지 않아도 된다.", "아이는 넘어지면서 몸이 튼튼해진다."],
      "일으켜 세우다 = membangunkan/mendirikan; 해내다 = berhasil melakukan; 진정한 = sejati. Inti: beri anak kesempatan mengatasi sendiri (kecuali situasi berbahaya).",
    ],
    [
      "정부가 다음 달부터 일회용 컵 보증금 제도를 전국으로 확대한다고 발표했다. 취지에는 공감하지만 준비가 충분한지는 의문이다. 시범 지역에서도 반납 장소가 부족해 소비자들의 불만이 컸고, 매장 직원들의 업무 부담도 크게 늘었다. 이런 문제를 해결하지 않은 채 서둘러 확대하면 제도에 대한 불신만 커질 것이다.",
      ["제도의 성급한 확대를 우려하고 있다.", "제도의 확대를 적극 환영하고 있다.", "일회용 컵 사용을 늘려야 한다고 주장하고 있다.", "매장 직원들의 태도를 비판하고 있다."],
      "보증금 = uang jaminan; 취지 = maksud; 시범 지역 = daerah uji coba; 불신 = ketidakpercayaan; 서둘러 = tergesa-gesa. Penulis setuju tujuannya, tetapi khawatir perluasan yang terburu-buru.",
      ATTITUDE,
    ],
  ]),
  ...mainR(3, [
    [
      "흔히 공정함이란 모든 사람에게 똑같이 나누어 주는 것이라고 생각한다. 그러나 출발선이 다른 사람들에게 똑같은 몫을 주는 것은 오히려 격차를 굳힐 수 있다. 진정한 공정함은 형식적인 평등이 아니라 각자가 처한 조건을 고려하여 실질적인 기회를 보장하는 데 있다.",
      ["공정함은 각자의 조건을 고려해 실질적인 기회를 주는 것이다.", "모든 사람에게 똑같이 나누는 것이 가장 공정하다.", "출발선이 같으면 격차는 생기지 않는다.", "결과의 평등이 기회의 평등보다 중요하다."],
      "공정함 = keadilan; 출발선 = garis start; 몫 = bagian; 격차를 굳히다 = mengukuhkan kesenjangan; 실질적인 = nyata/substansial. Kalimat terakhir adalah definisi keadilan menurut penulis.",
    ],
    [
      "일부 언론은 청년층의 소비 행태를 두고 '미래를 생각하지 않는 무분별한 소비'라고 비판한다. 그러나 집값이 치솟아 내 집 마련이 사실상 불가능해진 상황에서 작은 사치로 현재의 만족을 추구하는 것을 단순히 개인의 문제로만 볼 수는 없다. 청년들의 선택을 탓하기에 앞서 그러한 선택을 하게 만든 사회 구조를 먼저 들여다봐야 한다.",
      ["청년층 소비에 대한 단편적인 비판에 반박하고 있다.", "청년층의 무분별한 소비를 비판하고 있다.", "청년들에게 저축을 강요하고 있다.", "집값 상승이 청년들에게 이익이라고 주장하고 있다."],
      "행태 = perilaku; 무분별한 = sembarangan; 내 집 마련 = memiliki rumah sendiri; 사치 = kemewahan; 탓하다 = menyalahkan; 단편적인 = sepihak/dangkal. Penulis membantah kritik media dan menunjuk struktur sosial.",
      ATTITUDE,
    ],
    [
      "기술은 흔히 중립적이라고 이야기된다. 칼이 요리 도구가 될 수도, 흉기가 될 수도 있듯이 기술의 가치는 사용하는 사람에게 달려 있다는 것이다. 그러나 기술은 설계 단계에서부터 특정한 가치와 이해관계를 반영한다. 어떤 기능을 넣고 무엇을 뺄지는 결국 누군가의 선택이기 때문이다. 따라서 기술을 평가할 때는 사용 방식뿐 아니라 설계에 담긴 의도까지 함께 따져 보아야 한다.",
      ["기술은 설계 단계부터 특정한 가치를 담으므로 그 의도까지 평가해야 한다.", "기술의 가치는 전적으로 사용자에게 달려 있다.", "칼과 같은 도구는 위험하므로 규제해야 한다.", "기술 발전의 속도를 늦춰야 한다."],
      "중립적 = netral; 흉기 = senjata; 이해관계 = kepentingan; 따져 보다 = menimbang dengan cermat. Opsi «기술의 가치는 전적으로 사용자에게 달려 있다» adalah pandangan umum yang dibantah penulis sesudah 그러나.",
    ],
  ]),
];

// ---------- 읽기: 문장 넣기 ----------

const POS = ["㉠", "㉡", "㉢", "㉣"];
const insert = (level: Lv, passage: string, sentence: string, answer: number, explain: string) =>
  fixed(R_INSERT, level, passage, `다음 글에서 「${sentence}」가 들어갈 곳으로 가장 알맞은 것을 고르십시오.`, POS, answer, explain);

const inserts: Question[] = [
  insert(
    1,
    "요즘 우리 동네에는 아침마다 공원을 청소하는 할아버지가 계신다. ( ㉠ ) 할아버지는 매일 아침 여섯 시에 빗자루를 들고 나오신다. ( ㉡ ) 처음에는 아무도 관심을 두지 않았다. ( ㉢ ) 지금은 주민 수십 명이 함께 청소를 하고 있다. ( ㉣ )",
    "그런데 할아버지의 모습을 본 이웃들이 하나둘 청소를 돕기 시작했다.",
    2,
    "그런데 (tetapi) membalik keadaan 처음에는 아무도 관심을 두지 않았다 (awalnya tak ada yang peduli). Tetangga mulai membantu satu per satu (하나둘), lalu kini puluhan warga ikut: posisi ㉢.",
  ),
  insert(
    1,
    "우리 가족은 매년 여름 바닷가로 캠핑을 간다. ( ㉠ ) 그런데 올해는 비 소식 때문에 캠핑 대신 집에서 시간을 보내기로 했다. ( ㉡ ) 거실에 텐트를 치고 불을 끈 채 손전등을 켰다. ( ㉢ ) 아이들은 진짜 캠핑보다 더 재미있다며 즐거워했다. ( ㉣ )",
    "그래서 우리는 집 안에서 캠핑 분위기를 내 보기로 했다.",
    1,
    "그래서 (karena itu) mengikuti keputusan tinggal di rumah, dan kalimat sesudahnya (mendirikan tenda di ruang tamu) adalah wujud dari 캠핑 분위기를 내다 (menciptakan suasana berkemah): posisi ㉡.",
  ),
  insert(
    1,
    "나는 작년부터 퇴근 후에 기타를 배우고 있다. ( ㉠ ) 처음에는 손가락이 아파서 그만두고 싶을 때가 많았다. ( ㉡ ) 매일 삼십 분씩 꾸준히 연습했더니 이제는 간단한 노래 정도는 칠 수 있게 되었다. ( ㉢ ) 다음 달에는 회사 송년회에서 동료들 앞에서 연주를 할 계획이다. ( ㉣ )",
    "그래도 포기하지 않기로 마음먹었다.",
    1,
    "그래도 (meskipun begitu) harus mengikuti keinginan berhenti (그만두고 싶을 때가 많았다), lalu dilanjutkan latihan rutin: posisi ㉡.",
  ),
  insert(
    2,
    "최근 '느린 우체통'이 관광지마다 설치되고 있다. ( ㉠ ) 이 우체통에 편지를 넣으면 바로 배달되지 않고 일 년 후에 받는 사람에게 도착한다. ( ㉡ ) 여행지에서 미래의 자신이나 가족에게 편지를 쓰는 사람들이 많다. ( ㉢ ) 일 년 뒤 편지를 받은 사람들은 잊고 있던 여행의 추억을 다시 떠올리게 된다. ( ㉣ )",
    "그렇다면 느린 우체통이란 어떤 것일까?",
    0,
    "Pertanyaan 그렇다면 … 어떤 것일까? (lalu, seperti apa kotak pos lambat itu?) harus muncul sebelum penjelasannya (편지가 일 년 후에 도착한다). Di posisi lain pertanyaan itu datang sesudah jawabannya: posisi ㉠.",
  ),
  insert(
    2,
    "커피 찌꺼기는 대부분 쓰레기로 버려진다. ( ㉠ ) 그런데 이 찌꺼기를 잘 활용하면 쓸모 있는 자원이 될 수 있다. ( ㉡ ) 예를 들어 말린 커피 찌꺼기는 냄새를 없애는 데 효과가 있어 냉장고나 신발장에 넣어 두면 좋다. ( ㉢ ) 최근에는 커피 찌꺼기로 화분이나 연필 같은 생활용품을 만드는 기업도 생겼다. ( ㉣ )",
    "또한 식물에 필요한 영양분이 들어 있어 화분의 거름으로 쓸 수도 있다.",
    2,
    "또한 (selain itu) menambahkan manfaat kedua setelah contoh pertama (예를 들어 … 냄새를 없애는 데), sebelum beralih ke perusahaan: posisi ㉢. 찌꺼기 = ampas; 거름 = pupuk.",
  ),
  insert(
    2,
    "한국의 전통 가옥인 한옥에는 온돌이라는 독특한 난방 방식이 있다. ( ㉠ ) 온돌은 아궁이에서 불을 때면 그 열기가 방바닥 아래의 길을 따라 퍼지면서 방 전체를 데우는 구조이다. ( ㉡ ) 이 때문에 한국 사람들은 예로부터 바닥에 앉거나 눕는 생활에 익숙하다. ( ㉢ ) 오늘날 아파트에서도 바닥 난방이 널리 쓰이는 것은 이러한 전통이 이어져 온 결과이다. ( ㉣ )",
    "바닥이 한번 데워지면 그 열이 오랫동안 유지되어 겨울에도 방 안이 따뜻하다.",
    1,
    "Kalimat ini melanjutkan penjelasan cara kerja ondol (lantai yang dipanaskan), dan lantai yang hangat menjadi sebab 이 때문에 orang Korea terbiasa duduk di lantai: posisi ㉡. 아궁이 = tungku; 데우다 = menghangatkan.",
  ),
  insert(
    3,
    "흔히 리더라고 하면 앞에서 사람들을 이끄는 카리스마 있는 인물을 떠올린다. ( ㉠ ) 그러나 최근에는 구성원의 말에 귀 기울이고 그들의 성장을 돕는 '섬기는 리더십'이 주목받고 있다. ( ㉡ ) 이러한 리더 아래에서 구성원들은 스스로 문제를 해결하려는 주인 의식을 갖게 된다. ( ㉢ ) 결국 조직 전체의 성과도 높아지는 것이다. ( ㉣ )",
    "자신의 의견이 존중받는다고 느끼는 만큼 일에 대한 책임감도 커지기 때문이다.",
    2,
    "-기 때문이다 memberi alasan bagi kalimat sebelumnya: anggota merasa dihargai sehingga muncul 주인 의식 (rasa memiliki). Posisi ㉡ tidak cocok karena 이러한 리더 harus langsung merujuk ke 섬기는 리더십: jawabannya ㉢.",
  ),
  insert(
    3,
    "도시 양봉이 새로운 취미로 자리 잡고 있다. ( ㉠ ) 빌딩 옥상이나 아파트 정원에 벌통을 두고 꿀벌을 기르는 것이다. ( ㉡ ) 도시에는 가로수와 공원, 화단 등 다양한 꽃이 있어 오히려 농촌보다 꿀벌이 먹이를 구하기 쉬운 면도 있다. ( ㉢ ) 다만 벌에 쏘이는 사고를 우려하는 주민들과 갈등이 생기기도 해 관련 규정을 마련해야 한다는 목소리가 나온다. ( ㉣ )",
    "도시에서 꿀벌이 먹이를 제대로 구할 수 있을지 의문을 갖는 사람도 있을 것이다.",
    1,
    "의문을 갖다 = meragukan; 먹이를 구하다 = mencari makan. Keraguan ini dijawab langsung oleh kalimat berikutnya: kota punya banyak bunga sehingga 오히려 (justru) lebah lebih mudah mencari makan: posisi ㉡. 양봉 = beternak lebah.",
  ),
  insert(
    3,
    "우리는 결정을 내릴 때 스스로 합리적으로 판단한다고 믿는다. ( ㉠ ) 그런데 한 실험에서 같은 수술을 두고 한 집단에는 '성공률 90%', 다른 집단에는 '실패율 10%'라고 설명했다. ( ㉡ ) 그 결과 성공률로 설명을 들은 집단에서 수술을 선택한 사람이 훨씬 많았다. ( ㉢ ) 심리학에서는 이를 '틀 효과'라고 부른다. ( ㉣ )",
    "이는 같은 정보라도 어떤 틀에 담아 제시하느냐에 따라 사람들의 선택이 달라진다는 것을 보여 준다.",
    2,
    "이는 … 보여 준다 (ini menunjukkan …) menafsirkan hasil eksperimen, jadi harus sesudah 그 결과. Lalu 이를 '틀 효과'라고 부른다 memberi nama pada fenomena itu: posisi ㉢.",
  ),
];

// ---------- 읽기: 긴 글 이해 ----------

const longR = shared(R_LONG, "passage");

const TEACHER =
  "중학교 때 나는 수학을 정말 싫어했다. 시험을 볼 때마다 점수가 낮아서 ⟨수학 시간만 되면 고개를 숙였다⟩. 그런 나에게 담임 선생님은 매일 쉬운 문제를 하나씩 내 주셨다. 내가 문제를 풀면 선생님은 \"거봐, 할 수 있잖아.\" 하시며 웃어 주셨다. 그렇게 한 문제씩 풀다 보니 어느새 수학 시간이 기다려지기 시작했다. 지금 나는 고등학교에서 학생들에게 수학을 가르치고 있다. 그리고 수학을 어려워하는 학생을 볼 때마다 그때 선생님의 웃음을 떠올린다.";

const PLANT_CLINIC =
  "최근 반려 식물을 키우는 사람이 늘고 있다. 반려 식물이란 가족처럼 정성을 들여 돌보는 식물을 말한다. 식물을 키우면 실내 공기가 깨끗해지고 마음도 편안해진다. 특히 혼자 사는 사람들은 식물을 돌보며 외로움을 덜 수 있다고 말한다. 이런 인기에 맞춰 아픈 식물을 치료해 주는 '식물 병원'도 생겼다. 식물 병원에서는 잎의 색이나 흙의 상태를 보고 (　) 알려 준다. 전문가들은 식물을 처음 키우는 사람이라면 물을 자주 주지 않아도 잘 자라는 식물부터 시작하는 것이 좋다고 조언한다.";

const DIGITAL =
  "○○시가 올해 처음 실시한 '어르신 디지털 배움터'가 큰 호응을 얻고 있다. 이 프로그램은 65세 이상 노인들에게 스마트폰으로 기차표를 예매하거나 은행 업무를 보는 방법 등을 가르친다. 강사는 대학생 자원봉사자들이 맡았는데, 노인들의 속도에 맞춰 한 사람씩 천천히 설명해 주어 만족도가 높다. 한 참가자는 \"예전에는 기차표 하나 사려고 역까지 가야 했는데 이제는 집에서도 할 수 있다\"며 기뻐했다. 시는 내년부터 이 프로그램을 (　) 계획이다. 현재 두 곳뿐인 교육 장소를 각 동 주민 센터로 늘릴 예정이다.";

const NOKIDS =
  "최근 어린이의 출입을 제한하는 식당과 카페, 이른바 '노키즈존'이 늘고 있다. 업주들은 아이들의 소란으로 다른 손님들이 불편을 겪고, 안전사고가 났을 때 책임 문제가 생긴다는 점을 이유로 든다. 이러한 사정은 이해할 수 있다. 그러나 특정 집단 전체의 출입을 막는 것은 일부의 행동을 이유로 모두를 배제하는 것이다. 문제가 되는 것은 아이라는 존재가 아니라 공공장소에서의 예절이다. 따라서 출입 제한보다는 보호자의 책임을 강화하고 공공 예절에 대한 사회적 합의를 만들어 가는 것이 바람직하다.";

const HEAT_ISLAND =
  "도시가 커지면서 '열섬 현상'이 심각한 문제로 떠오르고 있다. 열섬 현상이란 도심의 기온이 주변 교외 지역보다 높게 나타나는 현상을 말한다. 아스팔트와 콘크리트는 낮 동안 흡수한 열을 밤에 천천히 내보내고, 빽빽한 건물은 바람의 흐름을 막아 열이 빠져나가지 못하게 한다. 여기에 자동차와 냉방 기기에서 나오는 열까지 더해지면서 여름철 도심의 밤은 좀처럼 식지 않는다. 이를 완화하기 위해 여러 도시에서 건물 옥상에 정원을 만들거나 열을 반사하는 밝은 색의 페인트를 칠하는 등의 노력을 기울이고 있다. 그러나 이러한 개별적인 대책만으로는 한계가 있다. 도시 계획 단계에서부터 바람길을 확보하고 녹지를 연결하는 등 (　) 접근이 필요하다.";

const TRANSLATION =
  "흔히 번역은 한 언어를 다른 언어로 옮기는 기술적인 작업으로 여겨진다. 그러나 좋은 번역은 단어를 일대일로 바꾸는 것만으로는 이루어지지 않는다. 언어에는 그 사회의 역사와 정서가 녹아 있어 사전적 의미만으로는 전달되지 않는 부분이 있기 때문이다. 예컨대 한국어의 '정'이나 '한' 같은 말은 다른 언어에서 꼭 맞는 단어를 찾기 어렵다. 이런 경우 번역가는 원문의 뜻을 살리면서도 독자가 자연스럽게 이해할 수 있는 표현을 고민해야 한다. 이 점에서 번역가는 두 문화 사이에 다리를 놓는 또 한 사람의 작가라고 할 수 있다. 최근 기계 번역의 수준이 크게 높아졌지만 문학 번역에서 인간 번역가의 역할이 여전히 중요한 이유도 여기에 있다.";

const longsR: Question[] = [
  ...longR(1, TEACHER, [
    [
      "⟨ ⟩ 안의 부분에 나타난 '나'의 심정으로 가장 알맞은 것을 고르십시오.",
      ["자신이 없다", "신이 나다", "고맙다", "화가 나다"],
      "고개를 숙이다 = menundukkan kepala. Nilai matematikanya selalu rendah, jadi ia menunduk karena tidak percaya diri (자신이 없다), bukan marah atau senang.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["'나'는 지금 수학 교사로 일하고 있다.", "'나'는 처음부터 수학을 좋아했다.", "선생님은 '나'에게 어려운 문제를 내 주셨다.", "'나'는 중학생들에게 수학을 가르친다."],
      "담임 선생님 = wali kelas; 어느새 = tanpa terasa. Kini ia mengajar matematika di SMA (고등학교), dan dulu gurunya memberi soal yang mudah.",
    ],
  ]),
  ...longR(1, PLANT_CLINIC, [
    [
      "(　)에 들어갈 내용으로 가장 알맞은 것을 고르십시오.",
      ["식물이 아픈 원인과 돌보는 방법을", "식물의 가격과 판매 장소를", "새로 나온 식물의 이름을", "식물 병원의 위치를"],
      "Klinik tanaman 'mengobati tanaman sakit' dan memeriksa warna daun serta kondisi tanah, jadi yang diberitahukan adalah penyebab sakit dan cara merawatnya.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["처음 키울 때는 물을 자주 주지 않아도 되는 식물이 좋다.", "식물 병원은 식물을 판매하는 곳이다.", "반려 식물을 키우는 사람이 줄고 있다.", "식물은 실내 공기를 나쁘게 만든다."],
      "정성을 들이다 = merawat dengan sepenuh hati; 외로움을 덜다 = mengurangi kesepian; 조언하다 = menasihati. Ahli menyarankan pemula memulai dari tanaman yang tidak perlu sering disiram.",
    ],
  ]),
  ...longR(2, DIGITAL, [
    [
      "(　)에 들어갈 내용으로 가장 알맞은 것을 고르십시오.",
      ["더 많은 지역으로 확대할", "잠시 중단할", "대학생만 참여하도록 바꿀", "유료로 바꿀"],
      "Kalimat sesudahnya: tempat belajar yang kini hanya dua akan ditambah ke setiap kantor kelurahan. Jadi programnya diperluas (확대하다).",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["강사는 대학생 자원봉사자들이다.", "이 프로그램은 몇 년 전부터 운영되었다.", "노인들은 여러 명이 함께 빠르게 수업을 듣는다.", "교육 장소는 현재 모든 동 주민 센터에 있다."],
      "호응 = sambutan; 예매하다 = memesan tiket; 자원봉사자 = relawan. Program baru tahun ini (올해 처음), dijelaskan satu per satu dengan pelan, dan tempatnya baru dua.",
    ],
  ]),
  ...longR(2, NOKIDS, [
    [
      "이 글에 나타난 필자의 태도로 가장 알맞은 것을 고르십시오.",
      ["노키즈존의 확산에 비판적이다.", "업주들의 입장을 전적으로 지지한다.", "아이들의 출입을 더 엄격히 막아야 한다고 본다.", "공공 예절 문제에 무관심하다."],
      "배제하다 = mengecualikan; 바람직하다 = sebaiknya. Penulis memahami alasan pemilik usaha, tetapi menilai melarang semua anak tidak tepat (그러나 …): sikap kritis.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["필자는 보호자의 책임을 강화해야 한다고 본다.", "업주들은 매출 감소를 가장 큰 이유로 든다.", "필자는 업주들의 사정을 전혀 이해하지 못한다.", "노키즈존은 점점 줄어들고 있다."],
      "보호자 = wali/orang tua; 강화하다 = memperkuat; 사회적 합의 = kesepakatan sosial. Alasan pemilik adalah keributan dan tanggung jawab kecelakaan, bukan penjualan.",
    ],
  ]),
  ...longR(3, HEAT_ISLAND, [
    [
      "(　)에 들어갈 내용으로 가장 알맞은 것을 고르십시오.",
      ["도시 전체를 아우르는", "개별 건물에 한정된", "냉방 기기 사용을 늘리는", "교외 지역을 개발하는"],
      "아우르다 = mencakup. Upaya per gedung dinilai terbatas (개별적인 대책만으로는 한계), lalu contoh jalur angin dan penghubung ruang hijau adalah pendekatan menyeluruh untuk seluruh kota.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["건물이 빽빽하면 열이 잘 빠져나가지 못한다.", "아스팔트는 낮에 흡수한 열을 바로 내보낸다.", "열섬 현상은 교외가 도심보다 더운 현상이다.", "옥상 정원만으로 열섬 현상을 충분히 해결할 수 있다."],
      "빽빽하다 = padat; 흡수하다 = menyerap; 완화하다 = meredakan. Gedung yang padat menghalangi angin sehingga panas terperangkap; aspal melepaskan panas perlahan di malam hari.",
    ],
  ]),
  ...longR(3, TRANSLATION, [
    [
      "이 글의 주제로 가장 알맞은 것을 고르십시오.",
      ["좋은 번역에는 문화를 이해하고 표현하는 번역가의 창조적인 역할이 필요하다.", "기계 번역은 머지않아 인간 번역을 완전히 대신할 것이다.", "번역은 단어를 정확하게 바꾸는 기술이다.", "한국어는 다른 언어로 번역할 수 없다."],
      "정서 = perasaan/emosi kolektif; 사전적 의미 = makna kamus; 다리를 놓다 = menjembatani. Penulis menyebut penerjemah sebagai 'pengarang lain' yang menjembatani dua budaya.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["'정'이나 '한'은 다른 언어로 꼭 맞게 옮기기 어려운 말이다.", "기계 번역의 수준은 여전히 낮다.", "번역가는 원문의 뜻보다 독자의 편의를 우선해야 한다.", "문학 번역에서는 인간 번역가가 더 이상 필요 없다."],
      "예컨대 = misalnya; 원문 = teks asli; 살리다 = mempertahankan. Penerjemah harus menjaga makna asli SEKALIGUS keterbacaan (-(으)면서도), dan mutu mesin penerjemah sudah naik pesat.",
    ],
  ]),
];

// ======================================================================
// Tambahan: setiap jenis tugas objektif minimal 15 soal, minimal 5 per tingkat.
// ======================================================================

// ---------- 듣기: 알맞은 그림·그래프 고르기 (tambahan) ----------

const picturesB: Question[] = [
  ...picture(1, [
    [
      "여자: 저기요, 이 버스가 시청에 가요? 남자: 아니요, 이 버스는 시청에 안 가요. 길 건너편에서 이백일 번 버스를 타세요. 여자: 아, 그렇군요. 감사합니다.",
      [
        "Di halte, wanita bertanya kepada pria, dan pria menunjuk ke seberang jalan.",
        "Wanita dan pria duduk berdampingan di dalam bus menuju balai kota.",
        "Pria bertanya arah kepada wanita yang mengemudikan bus.",
        "Wanita membeli tiket bus di loket stasiun.",
      ],
      "시청 = balai kota; 길 건너편 = seberang jalan. Wanita bertanya, pria menjawab bus ini tidak ke balai kota dan menyuruhnya naik bus 201 di seberang. Mereka belum naik bus apa pun.",
    ],
    [
      "우리 회사 직원들의 출근 방법을 조사한 결과, 지하철을 이용하는 사람이 절반으로 가장 많았습니다. 버스는 30퍼센트였고, 자가용은 20퍼센트에 그쳤습니다.",
      [
        "Diagram lingkaran: kereta bawah tanah 50%, bus 30%, mobil pribadi 20%.",
        "Diagram lingkaran: bus 50%, kereta bawah tanah 30%, mobil pribadi 20%.",
        "Diagram lingkaran: kereta bawah tanah 50%, mobil pribadi 30%, bus 20%.",
        "Diagram lingkaran: mobil pribadi 50%, kereta bawah tanah 30%, bus 20%.",
      ],
      "출근 방법 = cara berangkat kerja; 절반 = setengah (50%); 자가용 = mobil pribadi; -에 그치다 = hanya sebesar. Urutannya kereta bawah tanah 50% → bus 30% → mobil pribadi 20%.",
    ],
  ]),
  ...picture(2, [
    [
      "남자: 실례지만 사진 좀 찍어 주시겠어요? 여자: 네, 그럴게요. 그런데 뒤에 있는 탑이 다 안 나오는데 세로로 찍을까요? 남자: 네, 탑 꼭대기까지 나오게 부탁드려요. 여자: 그럼 제가 조금 뒤로 물러설게요.",
      [
        "Wanita mundur sedikit sambil memegang kamera tegak untuk memotret pria yang berdiri di depan menara.",
        "Wanita memotret pria dari jarak dekat dengan kamera mendatar.",
        "Pria memotret wanita yang berdiri di depan menara.",
        "Pria dan wanita berswafoto bersama di puncak menara.",
      ],
      "세로로 = secara vertikal/tegak; 꼭대기 = puncak; 뒤로 물러서다 = mundur. Pria minta difoto, wanita memotret dengan kamera tegak dan mundur agar seluruh menara masuk.",
    ],
    [
      "한 해 동안의 국내 여행객 수를 계절별로 살펴보면 여름이 가장 많았고 가을이 그다음이었습니다. 봄은 가을보다 조금 적었고, 겨울이 가장 적었습니다.",
      [
        "Grafik batang: musim panas > musim gugur > musim semi > musim dingin.",
        "Grafik batang: musim panas > musim semi > musim gugur > musim dingin.",
        "Grafik batang: musim gugur > musim panas > musim semi > musim dingin.",
        "Grafik batang: musim panas > musim gugur > musim dingin > musim semi.",
      ],
      "계절별로 = per musim; 그다음 = berikutnya; 가을보다 조금 적다 = sedikit lebih sedikit daripada musim gugur. Urutannya musim panas → gugur → semi → dingin. Musim semi berada di bawah gugur, bukan di atasnya.",
    ],
  ]),
  ...picture(3, [
    [
      "1인 가구의 한 달 평균 지출을 항목별로 분석한 결과, 주거비가 30퍼센트로 가장 큰 비중을 차지했습니다. 식비는 주거비보다 5퍼센트포인트 낮았으며, 여가 비용은 처음으로 교통비를 앞섰습니다.",
      [
        "Tempat tinggal 30% (terbesar), makan 25%, biaya rekreasi lebih besar daripada transportasi.",
        "Tempat tinggal 30% (terbesar), makan 25%, transportasi lebih besar daripada biaya rekreasi.",
        "Makan 30% (terbesar), tempat tinggal 25%, biaya rekreasi lebih besar daripada transportasi.",
        "Tempat tinggal 30% (terbesar), makan 20%, biaya rekreasi lebih besar daripada transportasi.",
      ],
      "주거비 = biaya tempat tinggal; 비중을 차지하다 = mengambil porsi; 5퍼센트포인트 낮다 = 5 poin lebih rendah (jadi 25%); 앞서다 = melampaui. Biaya rekreasi kini melampaui transportasi, bukan sebaliknya.",
    ],
    [
      "남자: 부스 배치는 이대로 하면 될까요? 여자: 안내 데스크가 입구를 가로막고 있어서 관람객들이 들어오기 불편하겠어요. 데스크는 입구 옆 벽 쪽으로 붙이고 진열대를 가운데로 옮기는 게 좋겠어요. 남자: 네, 그럼 진열대부터 옮길게요.",
      [
        "Di stan pameran, wanita menunjuk meja informasi yang menghalangi pintu masuk, dan pria bersiap memindahkan rak pajangan.",
        "Wanita memindahkan meja informasi ke samping pintu, sementara pria menata produk di rak.",
        "Pengunjung mengantre di meja informasi di tengah stan.",
        "Pria dan wanita membongkar stan setelah pameran selesai.",
      ],
      "배치 = tata letak; 가로막다 = menghalangi; 진열대 = rak pajangan; -부터 = mulai dari. Mereka masih menata stan: meja informasi belum dipindah, dan pria baru akan memindahkan rak lebih dulu.",
    ],
  ]),
];

// ---------- 듣기: 이어지는 말 고르기 (tambahan) ----------

const nextsB: Question[] = [
  ...next(1, [
    [
      "여자: 민준 씨, 점심 먹었어요? 남자: 아니요, 아직이요. 오전 내내 회의가 있어서 못 먹었어요.",
      ["그럼 지금 같이 먹으러 갈래요?", "점심이 정말 맛있었겠네요.", "회의는 내일 하면 돼요.", "벌써 다 먹었군요."],
      "오전 내내 = sepanjang pagi; 못 먹었어요 = belum sempat makan. Tanggapan wajar: mengajak makan sekarang. 맛있었겠네요 dan 벌써 다 먹었군요 mengira pria sudah makan.",
    ],
    [
      "남자: 이 우산 누구 거예요? 아까부터 여기 있었는데요. 여자: 글쎄요. 아까 왔다 간 손님이 두고 가신 것 같아요.",
      ["그럼 손님이 찾으러 오실 때까지 보관해 둘게요.", "네, 제가 어제 산 우산이에요.", "오늘은 비가 안 온대요.", "손님이 우산을 사 가셨어요."],
      "두고 가다 = meninggalkan (barang); 보관하다 = menyimpan. Karena payung itu tertinggal milik tamu, pria akan menyimpannya. Pria sendiri yang bertanya milik siapa, jadi tidak mungkin payung itu miliknya.",
    ],
  ]),
  ...next(2, [
    [
      "여자: 이번 달부터 헬스장 회비가 올랐다면서요? 남자: 네, 한 달에 만 원이나 올라서 그만둘까 생각 중이에요.",
      ["그럼 공원에서 달리기를 해 보는 건 어때요?", "회비가 내려서 좋겠어요.", "헬스장에 벌써 다시 등록했군요.", "만 원이면 너무 싸네요."],
      "회비 = iuran; -다면서요? = katanya … ya?; -(으)ㄹ까 생각 중이다 = sedang menimbang untuk …. Pria ingin berhenti karena iuran naik, jadi saran olahraga gratis di taman paling wajar. 내려서 bertentangan dengan 올랐다.",
    ],
  ]),
  ...next(3, [
    [
      "남자: 이번 신제품 발표회를 온라인으로만 진행하자는 의견이 나왔는데요. 여자: 비용은 줄겠지만 기자들이 제품을 직접 만져 볼 수 없다는 게 마음에 걸리네요. 남자: 그래서 주요 기자들에게는 미리 샘플을 보내는 방안을 생각하고 있어요.",
      ["그렇게 하면 온라인 발표의 단점을 어느 정도 보완할 수 있겠네요.", "발표회가 끝났으니 샘플을 다시 걷어야겠네요.", "기자들이 발표회장에 많이 와서 다행이에요.", "그럼 샘플은 보내지 않는 게 좋겠네요."],
      "마음에 걸리다 = mengganjal; 방안 = rencana/cara; 보완하다 = menutupi kekurangan. Kirim sampel menjawab kekhawatiran wanita (wartawan tidak bisa memegang produk). Acara belum berlangsung, jadi 끝났으니 salah.",
    ],
    [
      "여자: 요즘 동네 서점들이 문을 닫는 대신 북카페로 바뀌는 경우가 많더라고요. 남자: 책만 팔아서는 운영이 어려우니까요. 그래도 책을 매개로 사람들이 모이는 공간이 남는다는 건 반가운 일이죠.",
      ["맞아요. 형태는 달라져도 책 문화가 이어진다는 점에서 의미가 있네요.", "서점이 다시 늘어나서 다행이에요.", "책을 읽는 사람이 없어서 북카페도 문을 닫았대요.", "그래서 저는 앞으로 책을 사지 않을 거예요."],
      "매개 = perantara; 반가운 일 = hal yang menggembirakan; 이어지다 = berlanjut. Wanita menyetujui sisi positif yang disebut pria. 서점이 다시 늘어나서 bertentangan dengan isi percakapan (toko buku berubah, bukan bertambah).",
    ],
  ]),
];

// ---------- 듣기: 이어질 행동 고르기 (tambahan) ----------

const actionsB: Question[] = [
  ...action(1, [
    [
      "남자: 여보, 냉장고에 우유가 다 떨어졌어요. 여자: 그래요? 그럼 내가 지금 편의점에 가서 사 올게요. 남자: 가는 길에 이 쓰레기도 좀 버려 줄래요? 여자: 네, 이리 주세요.",
      ["쓰레기를 받아 들고 편의점에 간다.", "냉장고를 청소한다.", "우유를 마신다.", "남자에게 쓰레기를 버리라고 한다."],
      "떨어지다 = habis; 가는 길에 = sambil lewat/dalam perjalanan; 이리 주세요 = berikan ke sini. Wanita menerima kantong sampah lalu berangkat ke minimarket.",
    ],
    [
      "남자: 통장을 새로 만들고 싶은데요. 여자: 네, 신분증 가져오셨어요? 남자: 네, 여기 있어요. 여자: 그럼 먼저 저쪽에서 번호표를 뽑고 기다려 주세요. 순서가 되면 불러 드릴게요.",
      ["번호표를 뽑는다.", "통장을 받는다.", "신분증을 가지러 집에 간다.", "직원의 이름을 부른다."],
      "통장 = buku tabungan; 번호표를 뽑다 = mengambil nomor antrean; 순서가 되다 = tiba gilirannya. Pria sudah membawa KTP; langkah berikutnya mengambil nomor antrean, buku tabungan baru dibuat nanti.",
      MAN_ACT,
    ],
  ]),
  ...action(2, [
    [
      "여자: 팀장님, 내일 워크숍 장소에서 연락이 왔는데요, 빔 프로젝터가 고장 나서 쓸 수 없대요. 남자: 그래요? 그럼 우리 회사 프로젝터를 가져가야겠네요. 여자: 회사 것은 지난주에 다른 팀에서 빌려 갔어요. 남자: 그럼 그 팀에 오늘 중으로 돌려줄 수 있는지 먼저 물어봐 줄래요?",
      ["다른 팀에 프로젝터를 돌려줄 수 있는지 물어본다.", "새 프로젝터를 산다.", "워크숍 장소를 바꾼다.", "고장 난 프로젝터를 고치러 간다."],
      "고장 나다 = rusak; 빌려 가다 = meminjam (dan membawa pergi); 오늘 중으로 = hari ini juga. Atasan meminta wanita menanyakan dulu kepada tim lain apakah proyektor bisa dikembalikan hari ini.",
    ],
  ]),
  ...action(3, [
    [
      "남자: 이번 학술 대회 발표 순서가 정해졌나요? 여자: 네, 그런데 해외 연구자 한 분이 비행기 일정 때문에 오전 발표가 어렵다고 하셨어요. 남자: 그럼 오후 세션 발표자 중에 순서를 바꿔 줄 수 있는 분이 있는지 알아봐야겠네요. 여자: 네, 제가 오후 발표자들께 메일을 보내 의향을 여쭤보겠습니다.",
      ["오후 발표자들에게 순서를 바꿀 수 있는지 메일로 묻는다.", "해외 연구자의 비행기 표를 바꾼다.", "확정된 발표 순서표를 인쇄한다.", "오전 세션을 취소한다."],
      "학술 대회 = konferensi ilmiah; 의향 = kesediaan; 여쭤보다 = menanyakan (hormat). Wanita akan mengirim surel kepada pembicara sesi sore. Urutan belum bisa dicetak karena masih akan diubah.",
    ],
    [
      "여자: 이번 달 전기 요금이 지난달의 두 배 가까이 나왔어요. 남자: 난방기를 좀 많이 쓰긴 했지만 그렇게까지 나올 리가 없는데요. 여자: 혹시 계량기에 문제가 있는 건 아닐까요? 남자: 그럴 수도 있겠네요. 전력 회사에 문의하기 전에 일단 내가 계량기 숫자부터 사진으로 찍어서 고지서와 비교해 볼게요.",
      ["계량기 숫자를 찍어 고지서와 비교한다.", "전력 회사에 전화로 문의한다.", "난방기를 끈다.", "전기 요금을 낸다."],
      "계량기 = meteran; 고지서 = lembar tagihan; -기 전에 일단 = sebelum …, terlebih dahulu. Menghubungi perusahaan listrik baru dilakukan nanti; langkah pertama pria adalah memotret angka meteran.",
      MAN_ACT,
    ],
  ]),
];

// ---------- 듣기: 내용과 같은 것 고르기 (tambahan) ----------

const matchesLB: Question[] = [
  ...matchL(1, [
    [
      "남자: 지은 씨, 다음 주 토요일이 우리 할머니 생신이라서 가족들이 다 모여요. 여자: 그래요? 선물은 준비했어요? 남자: 아직이요. 할머니가 꽃을 좋아하셔서 꽃다발을 사 갈까 해요. 여자: 좋은 생각이네요. 제가 아는 꽃집이 있는데 알려 줄게요.",
      ["남자는 할머니께 꽃을 사 드릴 생각이다.", "남자는 이미 선물을 샀다.", "여자의 할머니 생신이 다음 주이다.", "여자는 꽃집을 운영한다."],
      "생신 = ulang tahun (hormat); 꽃다발 = buket bunga; -(으)ㄹ까 하다 = berniat. Yang berulang tahun nenek pria, hadiahnya belum dibeli, dan wanita hanya tahu (bukan pemilik) sebuah toko bunga.",
    ],
    [
      "승객 여러분께 안내 말씀 드립니다. 이 열차는 잠시 후 종착역인 부산역에 도착합니다. 내리실 때에는 두고 내리는 물건이 없는지 다시 한번 확인해 주시기 바랍니다. 김해 공항으로 가실 분은 역 앞 버스 정류장에서 공항버스를 이용하시면 됩니다. 감사합니다.",
      ["이 열차는 부산역에서 운행을 마친다.", "이 열차는 부산역을 지나 김해 공항까지 간다.", "공항버스는 역 안에서 탄다.", "부산역에 도착하려면 아직 한참 남았다."],
      "종착역 = stasiun terakhir; 잠시 후 = sebentar lagi; 두고 내리다 = tertinggal saat turun. Busan adalah stasiun terakhir, jadi kereta berhenti beroperasi di sana. Ke bandara naik bus di depan stasiun.",
    ],
  ]),
  ...matchL(3, [
    [
      "여자: 요즘 '조용한 퇴사'라는 말을 자주 듣게 되는데요. 어떤 의미인가요? 남자: 실제로 회사를 그만두는 것이 아니라, 정해진 업무만 하고 그 이상의 노력은 하지 않는 태도를 말합니다. 주로 노력에 비해 보상이 부족하다고 느끼는 직장인들에게서 나타납니다. 저는 이를 단순히 개인의 책임감 부족으로 보기보다는 평가와 보상 체계를 점검하는 계기로 삼아야 한다고 봅니다.",
      ["조용한 퇴사는 실제로 회사를 그만두는 것이 아니다.", "조용한 퇴사는 맡은 업무조차 하지 않는 것이다.", "남자는 이를 개인의 책임감 문제로 본다.", "이런 태도는 보상이 충분한 직장인에게서 주로 나타난다."],
      "퇴사 = keluar dari perusahaan; 보상 = imbalan; 체계 = sistem; 계기로 삼다 = menjadikan momentum. Istilah itu bukan berhenti kerja sungguhan; pekerjaan pokok tetap dikerjakan. Pria justru menolak melihatnya hanya sebagai soal tanggung jawab pribadi.",
    ],
    [
      "한 시민이 오래된 집을 정리하다가 발견한 조선 시대 문서를 국립 박물관에 기증했습니다. 이 문서는 당시 평범한 농민이 쓴 일기로, 날씨와 농사, 마을 행사가 자세히 기록되어 있습니다. 박물관 측은 왕실 기록과 달리 서민의 일상을 생생하게 보여 주는 자료라며, 보존 처리를 마친 뒤 일반에 공개할 예정이라고 밝혔습니다.",
      ["이 문서에는 농민의 일상생활이 기록되어 있다.", "이 문서는 왕실에서 작성한 기록이다.", "박물관은 이 문서를 시민에게서 사들였다.", "이 문서는 이미 일반에 공개되었다."],
      "기증하다 = menyumbangkan (bukan menjual); 서민 = rakyat biasa; 생생하게 = hidup/jelas; 보존 처리 = perawatan konservasi. Buku harian petani itu memuat cuaca, pertanian, dan acara desa, dan baru akan dipamerkan setelah konservasi.",
    ],
  ]),
];

// ---------- 듣기: 중심 생각 고르기 (tambahan) ----------

const mainsLB: Question[] = [
  ...mainL(1, [
    [
      "여자: 요즘 잠을 잘 못 자서 너무 피곤해요. 남자: 혹시 자기 전에 휴대폰을 오래 봐요? 화면 빛 때문에 잠이 잘 안 올 수 있어요. 저는 자기 한 시간 전부터는 휴대폰을 안 보는데 그 후로 훨씬 잘 자요.",
      ["잠을 잘 자려면 자기 전에 휴대폰을 보지 않는 것이 좋다.", "잠이 안 올 때는 휴대폰을 보는 것이 좋다.", "피곤할 때는 일찍 일어나야 한다.", "휴대폰 화면을 더 밝게 해야 한다."],
      "잠이 오다 = mengantuk/bisa tidur; 화면 빛 = cahaya layar; 그 후로 = sejak itu. Pria menyarankan tidak melihat ponsel sebelum tidur berdasarkan pengalamannya.",
    ],
    [
      "남자: 이번 여행 계획은 다 세웠어요? 여자: 아니요, 이번에는 아무 계획 없이 가 보려고요. 남자: 그래도 숙소하고 교통편 정도는 미리 알아보는 게 좋아요. 현지에서 갑자기 찾으려면 시간도 버리고 돈도 더 들거든요.",
      ["여행 전에 숙소와 교통편은 미리 알아봐야 한다.", "여행은 계획 없이 가는 것이 더 재미있다.", "여행은 혼자 가는 것이 좋다.", "현지에서 구하는 숙소가 더 싸다."],
      "숙소 = penginapan; 교통편 = sarana transportasi; 현지 = tempat tujuan; -거든요 = soalnya. Pergi tanpa rencana adalah niat wanita; pria menyarankan setidaknya penginapan dan transportasi dicari lebih dulu.",
    ],
  ]),
  ...mainL(3, [
    [
      "여자: 회사마다 업무 메신저를 쓰다 보니 퇴근 후에도 연락이 계속 오더라고요. 남자: 급한 일이 생길 수는 있죠. 하지만 퇴근 후 연락이 당연해지면 직원들은 제대로 쉬지 못하고, 결국 업무 효율도 떨어지게 됩니다. 정말 긴급한 경우를 제외하고는 근무 시간 외 연락을 자제하는 원칙을 회사 차원에서 정해야 한다고 봅니다.",
      ["회사가 근무 시간 외 연락을 자제하는 원칙을 정해야 한다.", "퇴근 후에도 업무 연락에 바로 답해야 한다.", "업무 메신저 사용을 전면 금지해야 한다.", "급한 일도 다음 날 처리해야 한다."],
      "자제하다 = menahan diri; 회사 차원에서 = di tingkat perusahaan; 제외하다 = mengecualikan. Pria tidak melarang messenger sama sekali dan tetap mengecualikan keadaan darurat; ia ingin aturan perusahaan yang membatasi kontak di luar jam kerja.",
    ],
    [
      "여자: 박물관들이 유물을 고화질 영상으로 만들어 온라인에 공개하는 경우가 많잖아요. 그러면 굳이 박물관에 갈 필요가 없어질 것 같아요. 남자: 오히려 반대일 수도 있습니다. 온라인으로 유물을 먼저 접한 사람들이 실물에 관심을 갖고 박물관을 찾는 경우가 적지 않거든요. 디지털 공개는 관람을 대신하는 것이 아니라 새로운 관람객을 끌어들이는 통로라고 생각합니다.",
      ["유물의 온라인 공개는 새로운 관람객을 끌어들이는 통로가 될 수 있다.", "유물을 온라인에 공개하면 박물관에 갈 필요가 없어진다.", "유물은 실물로만 공개해야 한다.", "고화질 영상을 만들면 유물이 훼손된다."],
      "유물 = artefak; 굳이 = repot-repot; 실물 = benda aslinya; 통로 = jalan masuk/saluran. Opsi «유물을 온라인에 공개하면 박물관에 갈 필요가 없어진다» adalah pendapat wanita yang dibantah pria (오히려 반대일 수도).",
    ],
  ]),
];

// ---------- 듣기: 담화 상황·태도 고르기 (tambahan) ----------

const stancesB: Question[] = [
  ...stance(1, [
    [
      "남자: 직원 여러분, 잠시 안내 말씀 드리겠습니다. 이번 주 금요일 오후 세 시에 건물 전체에서 화재 대피 훈련이 있습니다. 경보가 울리면 엘리베이터를 이용하지 마시고 계단으로 일 층 주차장까지 내려가 주십시오.",
      ["대피 훈련에 대해 안내하고 있다.", "화재 원인을 조사하고 있다.", "엘리베이터 고장을 알리고 있다.", "주차장 이용 방법을 설명하고 있다."],
      "화재 대피 훈련 = latihan evakuasi kebakaran; 경보가 울리다 = alarm berbunyi. Pembicara mengumumkan waktu latihan dan cara evakuasi. Lift tidak rusak, hanya tidak boleh dipakai saat latihan.",
    ],
    [
      "남자: 여보세요, 김 선생님 계세요? 여자: 지금 수업 중이셔서 통화가 어려우신데요. 메모 남겨 드릴까요? 남자: 네, 이민수라고 하는데 전화 좀 부탁드린다고 전해 주세요. 여자: 네, 그럼 연락처를 알려 주시겠어요?",
      ["전화 메시지를 받아 전하려고 하고 있다.", "김 선생님에게 수업을 부탁하고 있다.", "남자에게 수업 시간을 안내하고 있다.", "자신의 연락처를 알려 주고 있다."],
      "메모를 남기다 = meninggalkan pesan; 전해 주세요 = tolong sampaikan; 연락처 = nomor kontak. Wanita mencatat pesan untuk Pak Kim dan menanyakan nomor pria, bukan memberikan nomornya sendiri.",
      WOMAN_DOING,
    ],
  ]),
  ...stance(2, [
    [
      "여자: 이번 동창회는 저녁 대신 점심에 하면 어떨까 해요. 남자: 점심이요? 다들 직장에 다니니까 평일 점심에는 모이기 어려울 텐데요. 주말 점심이라면 몰라도요. 아이가 있는 친구들도 주말 낮이 더 편하다고 할 거예요.",
      ["모임을 주말 점심에 하자고 제안하고 있다.", "동창회에 참석하지 않겠다고 말하고 있다.", "평일 점심 모임에 찬성하고 있다.", "모임 장소를 바꾸자고 하고 있다."],
      "동창회 = reuni; -(으)ㄹ 텐데요 = pasti … (dugaan); -라면 몰라도 = kalau … sih lain cerita. Pria menolak siang hari kerja dan mengarahkan ke siang akhir pekan.",
      MAN_INTENT,
    ],
    [
      "남자: 이번에 새로 생긴 무인 식당에 가 봤어요? 키오스크로 주문하니까 빠르고 편하던데요. 여자: 저도 가 봤는데, 메뉴를 찾기가 너무 복잡하더라고요. 글씨도 작고요. 어르신들은 아마 주문하기가 훨씬 어려우실 것 같아요.",
      ["키오스크 주문 방식의 불편함을 지적하고 있다.", "키오스크 주문에 만족하고 있다.", "식당 음식의 맛을 칭찬하고 있다.", "직원이 불친절한 것에 화를 내고 있다."],
      "무인 = tanpa petugas; 키오스크 = kios layar sentuh; 어르신 = lansia. Yang puas adalah pria; wanita menyoroti menu yang rumit, huruf kecil, dan kesulitan lansia.",
      WOMAN_ATTITUDE,
    ],
  ]),
  ...stance(3, [
    [
      "여자: 우리 대학이 과제를 할 때 인공 지능 활용을 허용하기로 했는데요. 남자: 인공 지능을 피할 수 없는 현실에서 무조건 금지하는 것보다는 나은 선택이라고 봅니다. 다만 학생이 어느 부분에 인공 지능을 썼는지 밝히게 하고, 결과물보다 생각의 과정을 평가하는 방식이 함께 마련되지 않는다면 오히려 학습 능력이 떨어지는 부작용이 생길 수 있습니다.",
      ["조건을 붙여 신중하게 찬성하고 있다.", "인공 지능 활용을 전면 반대하고 있다.", "아무 조건 없이 적극 지지하고 있다.", "평가 방식에 대해 무관심하다."],
      "허용하다 = mengizinkan; 무조건 금지하다 = melarang begitu saja; 결과물 = hasil akhir; 부작용 = efek samping. Pria mendukung (나은 선택), tetapi dengan syarat 다만 …: penggunaan AI diungkapkan dan proses berpikir dinilai.",
      MAN_ATTITUDE,
    ],
    [
      "남자: 오늘 이 자리에 계신 주민 여러분께 먼저 사과의 말씀을 드립니다. 지난달 정수장 고장으로 사흘 동안 수돗물이 탁하게 나와 큰 불편을 겪으셨습니다. 조사 결과 오래된 여과 장치가 원인으로 확인되었습니다. 이에 따라 이달 안에 장치를 전면 교체하고, 앞으로 수질 검사 결과를 매주 공개하겠습니다.",
      ["사고 원인을 밝히고 재발 방지 대책을 약속하고 있다.", "수도 요금 인상을 설명하고 있다.", "주민들에게 피해 보상을 요구하고 있다.", "정수장 견학 일정을 안내하고 있다."],
      "정수장 = instalasi pengolahan air; 탁하다 = keruh; 여과 장치 = alat penyaring; 교체하다 = mengganti; 수질 검사 = uji kualitas air. Pembicara meminta maaf, menyebut penyebab, lalu menjanjikan langkah pencegahan.",
    ],
  ]),
];

// ---------- 듣기: 긴 대화·강연 이해 (tambahan) ----------

const COOKING =
  "여자: 안녕하세요. 주민 센터 요리 교실에 대해 알아보려고 왔는데요. 남자: 네, 이번 달에는 반찬 만들기 수업이 있습니다. 매주 화요일하고 목요일 저녁 일곱 시에 해요. 여자: 재료는 직접 가져와야 하나요? 남자: 아니요, 재료는 저희가 준비하고 재료비만 한 달에 이만 원 받습니다. 앞치마만 가져오시면 돼요. 여자: 그럼 지금 신청할게요.";

const CONTAINER =
  "여자: 다회용 배달 용기 사업을 시작하셨다고 들었습니다. 어떤 서비스인가요? 남자: 음식을 일회용 플라스틱 대신 씻어서 다시 쓸 수 있는 용기에 담아 배달하는 서비스입니다. 다 드신 뒤 용기를 문 앞에 내놓으시면 저희가 수거해서 전문 시설에서 세척한 뒤 다시 식당에 보냅니다. 여자: 소비자가 따로 내야 하는 비용은 없나요? 남자: 현재는 시청에서 비용을 지원하고 있어서 소비자는 돈을 내지 않으셔도 됩니다. 다만 참여하는 식당이 아직 많지 않아서 식당을 늘리는 것이 앞으로의 과제입니다.";

const NUDGE =
  "여러분, 사람들의 행동을 바꾸려면 어떻게 해야 할까요? 흔히 규제를 하거나 벌금을 매기는 방법을 떠올립니다. 그런데 행동 경제학에서는 강요하지 않고도 사람들이 더 나은 선택을 하도록 부드럽게 이끄는 방법에 주목합니다. 예를 들어 한 회사가 구내식당에서 과일과 채소를 눈높이에 진열하고 튀김류를 안쪽에 두었더니, 메뉴를 바꾸지 않았는데도 채소 소비량이 눈에 띄게 늘었습니다. 선택의 자유는 그대로 두면서 환경만 바꾼 것입니다. 다만 이러한 방법은 누가 어떤 목적으로 설계하느냐에 따라 사람들을 교묘하게 조종하는 수단이 될 수도 있습니다. 그러므로 그 의도를 투명하게 공개하는 것이 무엇보다 중요합니다.";

const longsLB: Question[] = [
  ...longL(1, COOKING, [
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["요리 수업은 일주일에 두 번 있다.", "재료는 각자 가져와야 한다.", "수업은 무료이고 앞치마를 나누어 준다.", "수업은 주말 오전에 있다."],
      "반찬 = lauk pendamping; 재료비 = biaya bahan; 앞치마 = celemek. Kelas tiap Selasa dan Kamis malam (dua kali seminggu). Bahan disediakan dengan biaya 20 ribu won per bulan, dan celemek dibawa sendiri.",
    ],
    [
      "여자가 수업에 가져가야 할 것을 고르십시오.",
      ["앞치마", "요리 재료", "냄비", "요리책"],
      "앞치마만 가져오시면 돼요 = cukup membawa celemek. Bahan masakan disiapkan pihak pusat warga (재료는 저희가 준비하고).",
    ],
  ]),
  ...longL(2, CONTAINER, [
    [
      "들은 내용과 같은 것을 고르십시오.",
      ["사용한 용기는 전문 시설에서 세척된다.", "소비자가 용기를 직접 씻어서 돌려줘야 한다.", "소비자는 용기 비용을 따로 낸다.", "이미 대부분의 식당이 이 서비스에 참여하고 있다."],
      "다회용 = dapat dipakai berulang; 수거하다 = mengambil/mengumpulkan; 세척하다 = mencuci. Konsumen cukup menaruh wadah di depan pintu; pencucian dilakukan di fasilitas khusus, dan biayanya ditanggung pemerintah kota.",
    ],
    [
      "남자가 말한 앞으로의 과제로 알맞은 것을 고르십시오.",
      ["참여하는 식당을 늘리는 것", "용기 가격을 낮추는 것", "세척 시설을 줄이는 것", "소비자에게 요금을 받는 것"],
      "과제 = tantangan/pekerjaan rumah. Kalimat terakhir pria: restoran yang ikut masih sedikit, jadi menambah restoran adalah tantangannya.",
    ],
  ]),
  ...longL(3, NUDGE, [
    [
      "무엇에 대한 내용인지 가장 알맞은 것을 고르십시오.",
      ["강요하지 않고 선택 환경을 바꿔 행동을 이끄는 방법", "벌금 제도가 행동을 바꾸는 효과", "구내식당의 메뉴를 개발하는 방법", "튀김 음식이 건강에 해로운 이유"],
      "규제 = regulasi; 벌금을 매기다 = mengenakan denda; 이끌다 = mengarahkan; 눈높이에 진열하다 = memajang setinggi mata. Kantin hanyalah contoh; inti kuliah adalah mengubah lingkungan pilihan tanpa paksaan.",
    ],
    [
      "말하는 사람의 태도로 가장 알맞은 것을 고르십시오.",
      ["이 방법의 효과를 인정하면서도 악용될 가능성을 경계하고 있다.", "이 방법을 전면 금지해야 한다고 주장하고 있다.", "규제와 벌금이 더 효과적이라고 강조하고 있다.", "이 방법에는 부작용이 전혀 없다고 확신하고 있다."],
      "교묘하게 조종하다 = memanipulasi secara licik; 수단 = alat; 투명하게 = secara transparan. Pembicara memberi contoh keberhasilan, lalu dengan 다만 mengingatkan risiko penyalahgunaan dan meminta keterbukaan, bukan larangan.",
    ],
  ]),
];

// ---------- 쓰기: 51번 실용문 빈칸 (tambahan) ----------

const BIKE = "〈자전거를 팝니다〉\n제가 다음 달에 고향으로 ( ㉠ ).\n그래서 타던 자전거를 싸게 팔려고 합니다.\n산 지 1년밖에 안 돼서 상태가 아주 좋습니다.\n관심이 있으신 분은 이 번호로 ( ㉡ ).\n010-0000-0000";

const NOISE = "〈이웃께 부탁드립니다〉\n안녕하세요. 저는 502호에 사는 사람입니다.\n요즘 밤 11시가 넘으면 위층에서 ( ㉠ ) 잠을 자기가 어렵습니다.\n늦은 시간에는 조금만 ( ㉡ ).\n서로 배려하며 지냈으면 좋겠습니다.";

const LETTER = "교수님께\n안녕하십니까? 저는 지난 학기에 교수님의 '한국 사회의 이해' 수업을 들은 경영학과 3학년 왕리입니다.\n이번에 해외 대학의 여름 연수 프로그램에 지원하려고 하는데 교수님의 추천서가 필요합니다.\n바쁘신 줄 알지만 혹시 추천서를 ( ㉠ )?\n추천서는 다음 달 10일까지 ( ㉡ ) 그 전에 써 주시면 정말 감사하겠습니다.\n왕리 올림";

const w51B: Question[] = [
  ...fills(W51, 1, BIKE, [
    [
      "제가 다음 달에 고향으로 ___.",
      "돌아가게 되었습니다",
      ["돌아가게 됐습니다", "돌아갑니다", "돌아갈 예정입니다", "돌아가려고 합니다", "돌아가기로 했습니다", "돌아갈 겁니다", "돌아갈 것입니다", "돌아가게 되었어요", "돌아가요", "가게 되었습니다", "가게 됐습니다", "갑니다", "갈 예정입니다", "돌아가기로 되었습니다", "돌아가야 합니다", "돌아가게 되었다", "돌아가게 됐어요", "돌아갈 예정이에요", "돌아가려고 해요", "돌아가기로 했어요", "돌아갈 거예요", "가게 되었어요", "가려고 합니다", "가기로 했습니다", "갈 겁니다"],
      "Kalimat berikutnya diawali 그래서 (karena itu) sepeda dijual, jadi bagian kosong adalah alasannya: pulang ke kampung halaman. 고향으로 + 돌아가다 dengan -게 되었습니다 atau -(으)ㄹ 예정입니다 (rencana).",
    ],
    [
      "관심이 있으신 분은 이 번호로 ___.",
      "연락해 주십시오",
      ["연락해 주세요", "연락 주십시오", "연락 주세요", "연락하십시오", "연락하세요", "연락해 주시기 바랍니다", "연락 바랍니다", "연락 주시기 바랍니다", "전화해 주십시오", "전화해 주세요", "전화 주십시오", "전화 주세요", "전화하세요", "문자 주세요", "문자 보내 주세요", "문자를 보내 주십시오", "연락해 주시면 됩니다", "연락 부탁드립니다", "연락 부탁드려요", "전화 부탁드립니다", "연락해 주시면 감사하겠습니다", "문자 주십시오", "문자 보내 주십시오"],
      "Subjek 관심이 있으신 분은 (yang berminat) + 이 번호로 (ke nomor ini) menuntut permintaan sopan: 연락해 주십시오 / 전화해 주세요.",
    ],
  ]),
  ...fills(W51, 2, NOISE, [
    [
      "요즘 밤 11시가 넘으면 위층에서 ___ 잠을 자기가 어렵습니다.",
      "시끄러운 소리가 나서",
      ["시끄러운 소리가 들려서", "소리가 나서", "소리가 들려서", "소리가 많이 나서", "소음이 나서", "소음이 들려서", "시끄러워서", "발소리가 나서", "발소리가 들려서", "쿵쿵거리는 소리가 들려서", "쿵쿵 소리가 나서", "큰 소리가 나서", "큰 소리가 들려서", "시끄러운 소리가 나기 때문에", "소리가 나기 때문에", "소음 때문에", "시끄러운 소리 때문에", "시끄럽게 해서", "소음이 심해서", "쿵쿵거리는 소리가 나서", "뛰는 소리가 들려서", "시끄러운 소리가 들리기 때문에", "발소리 때문에"],
      "Judul dan kalimat sesudahnya meminta tetangga atas lebih tenang, jadi bagian kosong adalah sebab sulit tidur: suara bising. Pakai -아서/어서 atau 때문에 karena langsung diikuti akibatnya (잠을 자기가 어렵습니다).",
    ],
    [
      "늦은 시간에는 조금만 ___.",
      "조용히 해 주시기 바랍니다",
      ["조용히 해 주세요", "조용히 해 주십시오", "조용히 해 주셨으면 좋겠습니다", "조용히 해 주셨으면 합니다", "조용히 해 주시면 감사하겠습니다", "조심해 주세요", "조심해 주십시오", "조심해 주시기 바랍니다", "조심해 주시면 감사하겠습니다", "주의해 주세요", "주의해 주십시오", "주의해 주시기 바랍니다", "신경 써 주세요", "신경 써 주십시오", "신경 써 주시기 바랍니다", "신경 써 주시면 감사하겠습니다", "배려해 주세요", "배려해 주시기 바랍니다", "조용히 해 주시면 좋겠습니다", "조심해 주셨으면 좋겠습니다", "신경 써 주셨으면 좋겠습니다", "주의해 주셨으면 합니다"],
      "조금만 (sedikit saja) + permintaan sopan kepada tetangga: 조용히 해 주시기 바랍니다 (mohon lebih tenang) atau 조심해 주세요 / 신경 써 주세요 (mohon lebih berhati-hati).",
    ],
  ]),
  ...fills(W51, 3, LETTER, [
    [
      "바쁘신 줄 알지만 혹시 추천서를 ___?",
      "써 주실 수 있으십니까",
      ["써 주실 수 있으신지요", "써 주실 수 있으신가요", "써 주실 수 있을까요", "써 주실 수 있으실까요", "써 주실 수 있습니까", "써 주실 수 있겠습니까", "써 주시겠습니까", "써 주시겠어요", "써 주실 수 있으세요", "써 주시면 안 될까요", "써 주실 수 없을까요", "써 주실 수 없으십니까", "써 주실 수 없으신지요", "작성해 주실 수 있으십니까", "작성해 주실 수 있을까요", "작성해 주시겠습니까", "부탁드려도 될까요", "부탁드려도 되겠습니까"],
      "혹시 + tanda tanya menandai permohonan yang sangat sopan kepada dosen: 써 주실 수 있으십니까? / 써 주실 수 있을까요? Bentuk hormat -(으)시- wajib karena ditujukan kepada 교수님.",
    ],
    [
      "추천서는 다음 달 10일까지 ___ 그 전에 써 주시면 정말 감사하겠습니다.",
      "제출해야 해서",
      ["제출해야 하기 때문에", "제출해야 하므로", "제출해야 하는데", "제출해야 하니", "제출해야 되어서", "제출해야 돼서", "내야 해서", "내야 하기 때문에", "내야 하므로", "내야 하는데", "내야 돼서", "보내야 해서", "보내야 하기 때문에", "보내야 하는데", "제출하게 되어 있어서", "제출해야 하니까", "내야 하니까", "보내야 하므로", "보내야 돼서", "제출해야 되기 때문에"],
      "그 전에 (sebelum itu) merujuk ke tenggat tanggal 10, jadi bagian kosong menyebut alasan: surat harus diserahkan paling lambat tanggal itu. -아/어야 해서 = karena harus ….",
    ],
  ]),
];

// ---------- 쓰기: 52번 설명문 빈칸 (tambahan) ----------

const NAP = "점심을 먹은 후에는 졸음이 오기 쉽다. 이때 15분 정도 짧게 낮잠을 자면 오후에 ( ㉠ ). 그러나 낮잠을 너무 오래 자면 오히려 몸이 더 무겁게 느껴지고 밤에 잠이 잘 오지 않을 수도 있다. 따라서 낮잠은 ( ㉡ ) 것이 좋다.";

const BLUE = "파란색은 식욕을 떨어뜨리는 색으로 알려져 있다. 자연에는 파란색 음식이 드물어서 사람들이 파란 음식을 ( ㉠ ) 여기기 쉽기 때문이다. 반대로 빨간색이나 주황색은 식욕을 돋우는 효과가 있다고 한다. 그래서 많은 식당들이 실내를 꾸밀 때 ( ㉡ ).";

const BYSTANDER = "위급한 상황에서 주변에 사람이 많을수록 오히려 도움을 받기 어려울 수 있다. 사람들이 ( ㉠ ) 생각하여 직접 나서지 않기 때문이다. 이를 '방관자 효과'라고 한다. 따라서 도움이 필요할 때는 막연히 '도와주세요'라고 외치기보다 특정한 사람을 지목하여 ( ㉡ ) 것이 효과적이다.";

const w52B: Question[] = [
  ...fills(W52, 1, NAP, [
    [
      "이때 15분 정도 짧게 낮잠을 자면 오후에 ___.",
      "집중이 더 잘된다",
      ["집중이 잘된다", "집중이 잘 된다", "집중이 더 잘 된다", "더 집중할 수 있다", "집중할 수 있다", "집중력이 높아진다", "집중력이 좋아진다", "덜 피곤하다", "덜 피곤해진다", "덜 졸리다", "피로가 풀린다", "피곤이 풀린다", "머리가 맑아진다", "일이 더 잘된다", "일이 더 잘 된다", "공부가 더 잘된다", "공부가 더 잘 된다", "기운이 난다", "힘이 난다", "더 집중이 잘된다", "더 집중이 잘 된다", "졸리지 않다", "피곤하지 않다", "능률이 오른다", "효율이 높아진다", "개운해진다"],
      "Kalimat sesudahnya diawali 그러나 (namun) lalu menyebut efek buruk tidur siang yang terlalu lama, jadi bagian ini harus efek baik tidur siang singkat: 집중이 더 잘된다 / 덜 피곤하다. Pakai gaya tulis -ㄴ다/-다.",
    ],
    [
      "따라서 낮잠은 ___ 것이 좋다.",
      "짧게 자는",
      ["짧게만 자는", "잠깐 자는", "잠깐만 자는", "조금만 자는", "15분 정도만 자는", "15분 정도 자는", "15분만 자는", "오래 자지 않는", "너무 오래 자지 않는", "길게 자지 않는", "짧게 잠깐 자는", "짧게 끝내는", "너무 길지 않게 자는", "15분 정도로 짧게 자는", "짧은 시간 동안 자는", "짧은 시간만 자는", "오래 자지 않도록 하는"],
      "따라서 (oleh karena itu) menyimpulkan: tidur siang lama berefek buruk, tidur siang singkat berefek baik, jadi sebaiknya tidur sebentar. 것 menuntut bentuk penjelas -는: 짧게 자는.",
    ],
  ]),
  ...fills(W52, 2, BLUE, [
    [
      "자연에는 파란색 음식이 드물어서 사람들이 파란 음식을 ___ 여기기 쉽기 때문이다.",
      "먹을 수 없는 것으로",
      ["먹을 수 없는 음식으로", "먹으면 안 되는 것으로", "먹으면 안 되는 음식으로", "먹지 못하는 것으로", "먹지 못하는 음식으로", "상한 것으로", "상한 음식으로", "위험한 것으로", "위험한 음식으로", "낯선 것으로", "낯선 음식으로", "먹기 어려운 것으로", "이상한 것으로", "이상한 음식으로", "독이 있는 것으로", "독이 든 것으로", "먹으면 위험한 것으로", "먹을 수 없다고", "먹으면 안 된다고", "위험하다고", "상했다고"],
      "여기다 memakai pola N(으)로 여기다 (menganggap sebagai N), atau kutipan tak langsung -다고 여기다 (mis. 먹을 수 없다고 / 위험하다고 여기다). Karena makanan biru jarang di alam, orang menganggapnya tidak bisa dimakan atau berbahaya; itulah sebab nafsu makan turun.",
    ],
    [
      "그래서 많은 식당들이 실내를 꾸밀 때 ___.",
      "빨간색이나 주황색을 많이 사용한다",
      ["빨간색이나 주황색을 사용한다", "빨간색이나 주황색을 많이 쓴다", "빨간색이나 주황색을 쓴다", "빨간색이나 주황색을 이용한다", "빨간색이나 주황색을 많이 이용한다", "빨간색과 주황색을 많이 사용한다", "빨간색과 주황색을 사용한다", "빨간색과 주황색을 많이 쓴다", "빨간색을 많이 사용한다", "빨간색을 많이 쓴다", "주황색을 많이 사용한다", "빨간색이나 주황색으로 꾸민다", "빨간색이나 주황색을 활용한다", "파란색을 피한다", "파란색을 사용하지 않는다", "파란색을 잘 쓰지 않는다", "파란색을 쓰지 않는다", "빨간색이나 주황색을 주로 사용한다", "빨간색이나 주황색을 자주 사용한다", "빨간색이나 주황색을 많이 활용한다", "빨간색이나 주황색을 사용하는 경우가 많다", "파란색을 잘 사용하지 않는다"],
      "그래서 (karena itu) menarik akibat dari kalimat sebelumnya: merah dan oranye membangkitkan nafsu makan, jadi restoran banyak memakai warna itu (atau menghindari biru). Gaya tulis -ㄴ다.",
    ],
  ]),
  ...fills(W52, 3, BYSTANDER, [
    [
      "사람들이 ___ 생각하여 직접 나서지 않기 때문이다.",
      "다른 사람이 도와줄 것이라고",
      ["다른 사람이 도와줄 거라고", "다른 사람이 도와주리라고", "다른 사람이 도울 것이라고", "다른 사람이 나설 것이라고", "다른 사람이 해결할 것이라고", "다른 사람이 신고할 것이라고", "다른 누군가가 도와줄 것이라고", "누군가 도와줄 것이라고", "누군가가 도와줄 것이라고", "누군가 도와줄 거라고", "누군가 도와주리라고", "누군가 도울 것이라고", "누군가 나설 것이라고", "누군가 신고할 것이라고", "누군가가 나설 것이라고", "다른 사람들이 도와줄 것이라고", "다른 사람들이 도와줄 거라고", "다른 사람이 도와줄 것으로", "누군가 도와줄 것으로", "다른 사람이 대신 도와줄 것이라고", "다른 사람이 도와주겠지라고"],
      "생각하다 di sini butuh kutipan tak langsung -(으)ㄹ 것이라고. Karena banyak orang, masing-masing mengira orang lain akan menolong (다른 사람이 도와줄 것이라고), sehingga tak ada yang bertindak.",
    ],
    [
      "따라서 도움이 필요할 때는 막연히 '도와주세요'라고 외치기보다 특정한 사람을 지목하여 ___ 것이 효과적이다.",
      "도움을 요청하는",
      ["도움을 부탁하는", "도움을 청하는", "도움을 구하는", "도와 달라고 부탁하는", "도와 달라고 요청하는", "도와 달라고 말하는", "도와달라고 부탁하는", "도와달라고 요청하는", "도와달라고 말하는", "구체적으로 도움을 요청하는", "구체적으로 부탁하는", "직접 부탁하는", "직접 도움을 요청하는", "부탁하는", "요청하는", "도와 달라고 하는", "도와달라고 하는", "그 사람에게 도움을 요청하는", "그 사람에게 부탁하는", "직접 도와 달라고 부탁하는"],
      "막연히 (secara samar) dikontraskan dengan 특정한 사람을 지목하여 (menunjuk orang tertentu), lalu meminta pertolongan kepadanya. 것 menuntut bentuk -는: 도움을 요청하는.",
    ],
  ]),
];

// ---------- 읽기: 빈칸에 알맞은 문법 고르기 (tambahan) ----------

const grammarsB: Question[] = [
  ...grammar(1, [
    ["내년에 한국 대학에 (　) 지금 열심히 한국어를 공부하고 있다.", ["입학하려고", "입학해서", "입학하거나", "입학하다가"], "-(으)려고 = untuk/dengan maksud. Masuk universitas baru terjadi tahun depan (내년에), jadi itu tujuan belajar sekarang. 입학해서 berarti sudah masuk, bertentangan dengan 내년에."],
    ["밥을 (　) 손을 깨끗이 씻으세요.", ["먹기 전에", "먹느라고", "먹었더니", "먹는 바람에"], "-기 전에 = sebelum. Kalimat perintah (-으세요) tidak bisa dipakai setelah -느라고 dan -는 바람에, sedangkan -었더니 menceritakan hasil di masa lalu."],
  ]),
  ...grammar(3, [
    ["회사가 이렇게 어려운 (　) 월급을 올려 달라고 하기는 어렵다.", ["마당에", "김에", "덕분에", "대로"], "-(으)ㄴ/는 마당에 = dalam keadaan (yang sudah begini) …, biasanya diikuti hal yang tidak pantas atau sulit dilakukan. -는 김에 = sekalian; 덕분에 = berkat (sebab positif), tidak cocok dengan keadaan sulit."],
    ["아기가 (　) 엄마는 발소리를 죽이며 조용히 방을 나갔다.", ["깰세라", "깨건대", "깨자니", "깰지언정"], "-(으)ㄹ세라 = khawatir kalau-kalau …, sehingga berhati-hati. 발소리를 죽이다 = melangkah tanpa suara. -(으)ㄹ지언정 = lebih baik … daripada (bertentangan), -자니 = kalau mau … (subjeknya harus sama)."],
  ]),
];

// ---------- 읽기: 비슷한 의미 표현 고르기 (tambahan) ----------

const similarsB: Question[] = [
  ...similar(1, [
    ["날씨가 ⟨추워서⟩ 두꺼운 옷을 입었다.", ["춥기 때문에", "추운데도", "추우려고", "추운 대신"], "-아서/어서 di sini = karena. -기 때문에 juga menyatakan sebab. -(으)ㄴ데도 = walaupun, maknanya berlawanan."],
    ["이번 주말에는 집에서 영화를 ⟨볼까 해요⟩.", ["보려고 해요", "본 적이 있어요", "볼 수 없어요", "봐야 해요"], "-(으)ㄹ까 하다 = berniat/kepikiran untuk …. -(으)려고 하다 juga menyatakan niat. -아/어야 하다 = harus, bukan niat."],
  ]),
  ...similar(3, [
    ["준비가 그렇게 부족했으니 그 일은 처음부터 ⟨실패할 수밖에 없었다⟩.", ["실패할 것이 뻔했다", "실패할 뻔했다", "실패할 리가 없었다", "실패하기는커녕"], "-(으)ㄹ 수밖에 없다 = mau tidak mau pasti …. -(으)ㄹ 것이 뻔하다 = sudah jelas pasti …. -(으)ㄹ 뻔했다 = hampir saja (tetapi tidak terjadi), maknanya berbeda."],
    ["사장님의 말씀을 ⟨듣고 보니⟩ 내 생각이 짧았다는 것을 알게 되었다.", ["듣고 나서 생각해 보니", "듣기 전에", "듣는 대신", "들을 겸"], "-고 보니 = setelah melakukan …, baru menyadari …. Sama dengan -고 나서 생각해 보니. 생각이 짧다 = pemikiran dangkal; -(으)ㄹ 겸 = sekalian."],
  ]),
];

// ---------- 읽기: 화제 고르기 (광고·안내문) (tambahan) ----------

const topicsB: Question[] = [
  ...topic(1, [
    ["뜨끈한 물에 몸을 담그면 하루의 피로가 싹!\n24시간 영업, 수건 무료 제공", ["목욕탕", "수영장", "세탁소", "미용실"], "뜨끈하다 = hangat-panas; 몸을 담그다 = merendam badan; 피로 = lelah. Berendam air panas untuk melepas lelah = 목욕탕 (pemandian umum). Kolam renang untuk berenang, bukan merendam badan."],
    ["아이가 밤에 열이 나도 걱정하지 마세요.\n평일 밤 10시까지 진료, 토요일 오후에도 진료합니다.", ["소아과", "약국", "어린이집", "놀이터"], "열이 나다 = demam; 진료 = pemeriksaan dokter. Yang melakukan 진료 untuk anak adalah 소아과 (dokter anak). Apotek tidak melakukan pemeriksaan."],
  ]),
  ...topic(2, [
    ["출발 30일 전까지 예약하시면 20% 할인!\n창가 자리 무료 지정, 짐은 15kg까지 무료", ["항공권", "고속버스 승차권", "호텔 숙박", "여행 가방"], "출발 = keberangkatan; 창가 자리 = kursi dekat jendela; 짐 = bagasi. Batas bagasi gratis dalam kilogram adalah ciri tiket pesawat (항공권)."],
    ["버리기 전에 한 번 더 생각해 보세요.\n고장 난 우산, 시계, 장난감을 무료로 고쳐 드립니다.", ["무료 수리 서비스", "중고 물품 판매", "분리수거 방법", "장난감 대여"], "고장 나다 = rusak; 고치다 = memperbaiki. Barang rusak diperbaiki gratis = 무료 수리 서비스. Iklan ini tidak menjual atau menyewakan barang."],
  ]),
  ...topic(3, [
    ["책상 앞에 앉기만 하면 딴생각이 드시나요?\n알림은 끄고, 할 일은 25분 단위로 나누고, 쉬는 시간은 꼭 지키세요.", ["집중력을 높이는 방법", "휴대폰 요금 절약", "책상을 고르는 방법", "직장의 휴식 시간 규정"], "딴생각 = pikiran melantur; 알림 = notifikasi; 단위 = satuan. Mematikan notifikasi, membagi waktu kerja, dan menjaga waktu istirahat adalah kiat agar fokus."],
    ["넷이 따로 타면 차가 네 대, 함께 타면 한 대입니다.\n출퇴근길, 같은 방향 이웃과 한 차로 함께 가세요.", ["승용차 함께 타기", "대중교통 요금 안내", "도로 확장 공사", "중고차 판매"], "따로 타면 네 대, 함께 타면 한 대 = kalau empat orang naik sendiri-sendiri ada empat mobil, kalau naik bersama cukup satu. 같은 방향 이웃과 한 차로 = satu mobil dengan tetangga searah: ajakan berbagi kendaraan (카풀)."],
  ]),
];

// ---------- 읽기: 내용과 같은 것 고르기 (tambahan) ----------

const matchesRB: Question[] = [
  ...matchR(1, [
    [
      "〈수영장 이용 안내〉\n이용 시간: 평일 오전 6시~오후 9시 (주말은 오후 6시까지)\n휴관일: 매월 첫째 주 월요일\n수영 모자를 반드시 써야 합니다.\n어린이(만 12세 이하)는 보호자와 함께 이용해야 합니다.",
      ["주말에는 오후 6시에 문을 닫는다.", "수영 모자는 쓰지 않아도 된다.", "매주 월요일에 쉰다.", "어린이는 혼자 이용할 수 있다."],
      "휴관일 = hari tutup; 매월 첫째 주 = minggu pertama setiap bulan; 반드시 = wajib; 보호자 = pendamping/wali. Tutup hanya Senin minggu pertama, bukan setiap Senin.",
    ],
    [
      "우리 회사 1층에는 작은 도서 코너가 있다. 직원들이 다 읽은 책을 가져다 놓으면 다른 직원이 자유롭게 빌려 갈 수 있다. 빌린 책은 2주 안에 돌려놓아야 하지만, 마음에 드는 책은 자기 책과 바꿔 가도 된다.",
      ["직원들은 자기 책과 코너의 책을 바꿀 수 있다.", "도서 코너는 회사 꼭대기 층에 있다.", "책은 한 달 동안 빌릴 수 있다.", "책을 빌리려면 돈을 내야 한다."],
      "가져다 놓다 = membawa dan menaruh; 돌려놓다 = mengembalikan ke tempatnya; 바꿔 가다 = menukar lalu membawa pulang. Pojok buku ada di lantai 1, batas pinjam 2 minggu, dan gratis (자유롭게).",
    ],
  ]),
  ...matchR(3, [
    [
      "한 연구팀이 직장인 2천 명을 조사한 결과, 하루 평균 수면 시간이 6시간 미만인 사람은 7~8시간 자는 사람보다 업무 중 실수를 할 가능성이 1.5배 높은 것으로 나타났다. 흥미로운 점은 잠이 부족한 사람들이 자신의 집중력을 오히려 더 높게 평가했다는 것이다. 연구팀은 피로에 익숙해지면 자신의 상태를 객관적으로 판단하기 어려워진다고 설명했다.",
      ["잠이 부족한 사람들은 자신의 집중력을 높게 평가했다.", "7~8시간 자는 사람이 실수를 더 많이 했다.", "피로에 익숙해지면 자기 상태를 정확히 판단할 수 있다.", "이 조사는 대학생을 대상으로 했다."],
      "미만 = kurang dari; 가능성 = kemungkinan; 객관적으로 = secara objektif. Yang kurang tidur lebih sering keliru, tetapi justru menilai konsentrasinya lebih tinggi, karena terbiasa lelah membuat penilaian diri tidak objektif.",
    ],
    [
      "조선 시대에는 궁궐 밖에 '신문고'라는 북이 걸려 있었다. 억울한 일을 당한 백성이 이 북을 치면 왕이 그 사연을 듣고 해결해 주도록 한 제도였다. 그러나 실제로는 절차가 까다로워 지방에 사는 평범한 백성이 이용하기는 쉽지 않았고, 주로 한양에 사는 관리나 양반들이 활용하였다.",
      ["지방의 평범한 백성은 신문고를 이용하기 어려웠다.", "신문고는 궁궐 안에 걸려 있었다.", "신문고는 주로 지방 농민들이 이용했다.", "신문고는 절차가 간단해서 누구나 쉽게 쳤다."],
      "억울하다 = merasa diperlakukan tidak adil; 사연 = kisah/keluhan; 절차가 까다롭다 = prosedurnya rumit; 한양 = Seoul masa Joseon. Karena prosedurnya rumit, rakyat daerah sulit memakainya; yang banyak memakai justru pejabat dan bangsawan di ibu kota.",
    ],
  ]),
];

// ---------- 읽기: 순서 배열 (tambahan) ----------

const ordersB: Question[] = [
  order(
    1,
    ["나는 어제 처음으로 혼자 미용실에 갔다.", "미용사에게 머리를 짧게 잘라 달라고 말했다.", "그런데 다 자르고 거울을 보니 생각보다 너무 짧았다.", "그래도 친구들이 잘 어울린다고 해서 기분이 좋아졌다."],
    "Pembuka (pertama kali ke salon sendirian) → meminta dipotong pendek → 그런데 (ternyata) hasilnya terlalu pendek → 그래도 (meski begitu) teman-teman bilang cocok. 그래도 harus datang sesudah hal yang mengecewakan.",
  ),
  order(
    1,
    ["우리 동네에는 오래된 빵집이 하나 있다.", "이 빵집은 30년 동안 같은 자리에서 빵을 만들어 왔는데 맛이 변하지 않아 단골손님이 많다.", "특히 아침 일찍 나오는 단팥빵이 유명하다.", "그래서 이 단팥빵을 사려고 문을 열기 전부터 사람들이 줄을 서서 기다린다."],
    "Pembuka → 이 빵집 (toko roti ini) merujuk ke kalimat pembuka → 특히 (terutama) merinci kepopulerannya → 그래서 이 단팥빵을 사려고 (karena itu, demi membeli roti kacang merah ini) orang antre sebelum toko buka. 이 단팥빵 hanya bisa muncul sesudah kalimat yang memperkenalkan 단팥빵. 단골손님 = pelanggan tetap.",
  ),
  order(
    2,
    ["어느 도서관에서 '사람 책'이라는 특별한 행사를 열었다.", "이 행사에서는 책 대신 사람을 빌려 그 사람의 이야기를 듣는다.", "예를 들어 소방관을 빌리면 30분 동안 소방관의 경험을 직접 들을 수 있다.", "참가자들은 평소에 만나기 어려운 사람들과 대화할 수 있어서 좋았다고 말했다."],
    "Pengenalan acara → 이 행사 (acara ini) menjelaskan caranya → 예를 들어 (misalnya) contoh petugas pemadam kebakaran → tanggapan peserta sebagai penutup.",
  ),
  order(
    3,
    ["많은 사람들이 '빨리빨리'를 한국 사회의 대표적인 특징으로 꼽는다.", "이러한 문화는 짧은 기간에 경제를 성장시키는 원동력이 되기도 했다.", "그러나 속도만을 중시하다 보니 안전이나 절차를 소홀히 하는 문제도 생겼다.", "따라서 이제는 속도와 함께 과정의 질을 돌아보는 균형 잡힌 시각이 필요하다."],
    "Pernyataan umum → 이러한 문화 (budaya seperti ini) merujuk ke 빨리빨리 dan menyebut sisi positif (원동력 = daya dorong) → 그러나 sisi negatif (소홀히 하다 = mengabaikan) → 따라서 kesimpulan yang menyeimbangkan keduanya.",
  ),
  order(
    3,
    ["식물은 움직일 수 없기 때문에 위험에 대처하는 독특한 방법을 발달시켜 왔다.", "예를 들어 어떤 식물은 곤충에게 잎을 갉아 먹히면 특정한 화학 물질을 공기 중으로 내보낸다.", "이 물질을 감지한 주변의 식물들은 곤충이 싫어하는 성분을 미리 만들어 공격에 대비한다.", "이처럼 식물들은 말을 하지 않을 뿐 나름의 방식으로 서로 소통하고 있는 셈이다."],
    "Pernyataan umum → 예를 들어 (misalnya) tanaman yang daunnya digerogoti (갉아 먹히다) melepaskan zat kimia → 이 물질 (zat ini) ditangkap tanaman sekitar (감지하다 = mendeteksi) → 이처럼 (dengan demikian) kesimpulan.",
  ),
];

// ---------- 읽기: 신문 기사 제목 이해 (tambahan) ----------

const headlinesB: Question[] = [
  ...headline(1, [
    [
      "폭설에 하늘길 '꽁꽁'… 항공편 무더기 결항",
      ["눈이 많이 내려 많은 비행기가 뜨지 못했다.", "눈이 그쳐서 비행기 운항이 다시 시작되었다.", "추운 날씨에 공항 이용객이 크게 늘었다.", "폭설 때문에 항공권 가격이 크게 내렸다."],
      "폭설 = hujan salju lebat; 하늘길 = jalur udara; 꽁꽁 = membeku/terkunci rapat; 무더기 = dalam jumlah banyak sekaligus; 결항 = penerbangan dibatalkan.",
    ],
    [
      "동네 축제 '북적'… 외국인 관광객도 '엄지 척'",
      ["동네 축제에 사람이 많이 왔고 외국인 관광객도 좋게 평가했다.", "동네 축제에 사람이 적어서 썰렁했다.", "외국인 관광객 때문에 축제가 취소되었다.", "외국인 관광객이 축제가 시끄럽다고 불평했다."],
      "북적(북적) = ramai berjejal; 엄지 척 = mengacungkan jempol (memuji). Festival ramai dan wisatawan asing pun memuji.",
    ],
  ]),
  ...headline(2, [
    [
      "1인 가구 '혼밥' 늘자 편의점 도시락 판매 '껑충'",
      ["혼자 밥을 먹는 사람이 늘면서 편의점 도시락 판매가 크게 늘었다.", "편의점 도시락 가격이 크게 올랐다.", "혼자 밥을 먹는 사람이 줄어 도시락 판매가 줄었다.", "편의점이 1인 가구를 위해 식당을 열었다."],
      "혼밥 = makan sendirian; -자 = begitu …; 껑충 = melonjak. Yang melonjak adalah penjualan, bukan harga.",
    ],
    [
      "잇단 개인 정보 유출에 소비자 '불안'… 보안 대책은 '뒷북'",
      ["개인 정보 유출이 계속되어 소비자는 불안한데 보안 대책은 늦게 나왔다.", "보안 대책을 미리 마련해 정보 유출을 막았다.", "소비자들은 개인 정보 유출에 관심이 없다.", "개인 정보 유출이 처음으로 발생했다."],
      "잇단 = beruntun; 유출 = kebocoran; 뒷북(을 치다) = bertindak setelah semuanya terlambat. Kebocoran sudah berulang, dan langkah pengamanan baru muncul belakangan.",
    ],
  ]),
  ...headline(3, [
    [
      "수출 '훈풍'에도 내수는 '찬바람'… 체감 경기 여전히 싸늘",
      ["수출은 좋아졌지만 국내 소비는 부진해 사람들이 느끼는 경기는 여전히 나쁘다.", "수출과 국내 소비가 모두 좋아져 경기가 회복되었다.", "수출이 줄어서 국내 소비도 함께 줄었다.", "날씨가 추워져서 수출이 줄어들었다."],
      "훈풍 = angin hangat (kondisi membaik); 내수 = konsumsi domestik; 찬바람 = angin dingin (lesu); 체감 경기 = kondisi ekonomi yang dirasakan masyarakat; 싸늘하다 = dingin. Kata cuaca di judul adalah kiasan, bukan cuaca sungguhan.",
    ],
    [
      "'백년가게' 지정 늘었지만… 이어받을 사람 없어 '속앓이'",
      ["오래된 가게로 지정되는 곳은 늘었지만 가게를 이어받을 사람이 없어 고민이다.", "오래된 가게들이 한꺼번에 모두 문을 닫았다.", "가게를 물려받으려는 사람이 많아 다툼이 생겼다.", "지정 기준이 엄격해져 백년가게 지정이 줄었다."],
      "지정 = penetapan; 이어받다 = meneruskan/mewarisi; 속앓이 = memendam kesusahan. Jumlah toko yang ditetapkan justru bertambah; masalahnya tidak ada penerus.",
    ],
  ]),
];

// ---------- 읽기: 빈칸에 알맞은 내용 고르기 (tambahan) ----------

const contentsB: Question[] = [
  ...content(1, [
    [
      "운동을 하기 전에는 꼭 준비 운동을 해야 한다. 몸이 굳어 있는 상태에서 갑자기 움직이면 (　) 때문이다. 5분 정도 가볍게 몸을 풀어 주면 부상을 막을 수 있다.",
      ["다치기 쉽기", "살이 빠지기", "잠이 오기", "배가 고프기"],
      "준비 운동 = pemanasan; 굳다 = kaku; 몸을 풀다 = melemaskan badan; 부상 = cedera. Kalimat terakhir menyebut 부상을 막다 (mencegah cedera), jadi alasannya mudah cedera.",
    ],
    [
      "요즘은 종이 지도 대신 휴대폰 지도를 쓰는 사람이 많다. 휴대폰 지도는 지금 내가 있는 위치를 알려 주고 (　). 그래서 처음 가는 곳도 쉽게 찾아갈 수 있다.",
      ["가는 길도 안내해 준다", "배터리를 많이 쓴다", "값이 아주 비싸다", "글씨가 너무 작다"],
      "위치 = lokasi; 안내하다 = memandu; 찾아가다 = menemukan jalan ke. 그래서 (karena itu) tempat baru mudah ditemukan, jadi bagian kosong harus kelebihan peta ponsel, yaitu memandu jalan.",
    ],
  ]),
  ...content(2, [
    [
      "물건을 살 때 '1+1'이라는 표시를 보면 왠지 이득을 보는 것 같다. 하지만 필요하지 않은 물건까지 사게 되면 결국 (　). 그러므로 할인 행사를 볼 때는 정말 필요한 물건인지 먼저 따져 보는 것이 좋다.",
      ["돈을 더 쓰게 되는 셈이다", "돈을 아끼게 되는 셈이다", "물건값이 오르게 된다", "가게가 손해를 보게 된다"],
      "왠지 = entah kenapa; 이득을 보다 = untung; 따져 보다 = menimbang. 하지만 membalik kesan untung: membeli yang tidak perlu justru berarti mengeluarkan uang lebih banyak.",
    ],
  ]),
  ...content(3, [
    [
      "흔히 겸손은 자신을 낮추는 태도로 이해된다. 그러나 자신의 능력을 지나치게 낮춰 말하는 것은 오히려 상대를 불편하게 할 수 있다. 칭찬을 받았을 때 '아니에요, 저는 아무것도 아니에요'라고 거듭 부정하면 칭찬한 사람의 판단을 (　) 것이 되기 때문이다. 진정한 겸손은 자신을 깎아내리는 것이 아니라 상대의 말을 감사히 받아들이는 데 있다.",
      ["틀렸다고 말하는", "높이 평가하는", "그대로 따르는", "공개적으로 칭찬하는"],
      "겸손 = kerendahan hati; 거듭 = berulang kali; 부정하다 = menyangkal; 깎아내리다 = merendahkan. Menyangkal pujian berulang kali sama saja dengan mengatakan penilaian si pemuji keliru; itu sebabnya lawan bicara merasa tidak nyaman.",
    ],
    [
      "언어는 끊임없이 변한다. 새로운 단어가 생기고, 한때 자주 쓰이던 말이 사라지기도 한다. 이런 변화를 두고 언어가 오염되고 있다고 걱정하는 사람도 있다. 그러나 언어의 변화는 그 언어를 쓰는 사람들의 삶이 변했다는 증거이기도 하다. 따라서 변화 자체를 막으려 하기보다는 (　) 태도가 필요하다.",
      ["그 변화가 무엇을 반영하는지 살펴보는", "새로운 단어를 모두 금지하는", "옛날 말만 사용하는", "외국어를 배우지 않는"],
      "끊임없이 = terus-menerus; 오염되다 = tercemar; 증거 = bukti; 반영하다 = mencerminkan. Karena perubahan bahasa adalah bukti perubahan hidup penuturnya, sikap yang tepat adalah meneliti apa yang dicerminkannya, bukan melarang.",
    ],
  ]),
];

// ---------- 읽기: 주제·필자의 의도 고르기 (tambahan) ----------

const mainsRB: Question[] = [
  ...mainR(1, [
    [
      "하루를 마치고 짧게라도 일기를 쓰면 좋은 점이 많다. 그날 있었던 일을 돌아보며 잘한 점과 아쉬운 점을 정리할 수 있다. 또 속상했던 일도 글로 쓰다 보면 마음이 한결 가벼워진다. 하루에 몇 줄이라도 일기를 써 보자.",
      ["짧게라도 날마다 일기를 쓰는 것이 좋다.", "일기는 길고 자세하게 써야 한다.", "속상한 일은 다른 사람에게 말해야 한다.", "일기는 아침에 쓰는 것이 좋다."],
      "돌아보다 = merenungkan kembali; 속상하다 = kesal/sedih; 한결 = jauh lebih. Penulis menyebut manfaat menulis buku harian dan mengajak menulis walau hanya beberapa baris.",
    ],
    [
      "〈화단 가꾸기 행사 안내〉\n우리 아파트 놀이터 옆 화단에 꽃을 심는 행사를 엽니다. 이번 토요일 오전 10시에 시작하며, 꽃과 장갑은 관리사무소에서 준비합니다. 아이들과 함께 오셔서 우리 아파트를 더 예쁘게 꾸며 주시기 바랍니다.",
      ["꽃 심기 행사에 참여해 달라고 부탁하려고", "놀이터 공사 일정을 알리려고", "관리사무소에서 꽃을 판매하려고", "화단이 망가진 것에 대해 사과하려고"],
      "화단 = petak bunga; 가꾸다 = merawat/menata; 장갑 = sarung tangan. Kalimat penutup -아/어 주시기 바랍니다 (mohon …) menunjukkan tujuan: mengajak warga ikut menanam bunga. Bunga disediakan, bukan dijual.",
      PURPOSE,
    ],
  ]),
  ...mainR(3, [
    [
      "여러 지자체가 관광객을 끌어들이기 위해 경쟁적으로 대형 조형물을 세우고 있다. 그러나 막대한 예산을 들인 조형물 가운데 상당수는 지역의 역사나 특색과 아무 관련이 없어 관광객의 관심을 끌지 못한 채 방치되고 있다. 보여 주기식 사업에 예산을 쓰기 전에 그 지역만이 가진 이야기가 무엇인지부터 고민해야 한다.",
      ["보여 주기식 조형물 사업을 비판하고 있다.", "대형 조형물 건설을 적극 지지하고 있다.", "관광객의 무관심을 탓하고 있다.", "조형물 예산을 더 늘리라고 요구하고 있다."],
      "조형물 = monumen/patung besar; 막대한 = sangat besar; 특색 = ciri khas; 방치되다 = dibiarkan terbengkalai; 보여 주기식 = asal pamer. Penulis menyalahkan proyek yang tidak terkait identitas daerah, bukan wisatawannya.",
      ATTITUDE,
    ],
    [
      "우리는 흔히 기억력이 좋은 사람을 부러워한다. 그러나 망각은 단순한 기억의 실패가 아니다. 모든 것을 기억한다면 뇌는 불필요한 정보에 짓눌려 정작 중요한 판단을 내리기 어려울 것이다. 잊는다는 것은 뇌가 중요한 정보를 가려내기 위해 덜 중요한 것을 정리하는 과정이며, 이 덕분에 우리는 새로운 것을 배우고 고통스러운 경험에서 벗어날 수도 있다.",
      ["망각은 뇌가 정보를 정리하는 데 필요한 과정이다.", "기억력이 좋은 사람이 더 행복하다.", "모든 정보를 기억하도록 노력해야 한다.", "망각은 뇌의 기능이 약해졌다는 증거이다."],
      "망각 = lupa/melupakan; 짓눌리다 = tertindih; 정작 = justru (yang sebenarnya penting); 가려내다 = memilah. Sesudah 그러나 penulis menyatakan lupa bukan kegagalan, melainkan proses merapikan informasi yang bermanfaat.",
    ],
  ]),
];

// ---------- 읽기: 문장 넣기 (tambahan) ----------

const insertsB: Question[] = [
  insert(
    1,
    "나는 지난달부터 회사 근처 공원에서 점심을 먹는다. ( ㉠ ) 전에는 사무실 책상에서 컴퓨터를 보면서 대충 먹었다. ( ㉡ ) 그런데 동료의 권유로 도시락을 들고 공원에 나가 보았다. ( ㉢ ) 나무 그늘 아래에서 밥을 먹으니 오후에 일할 때 머리가 훨씬 맑았다. ( ㉣ )",
    "그래서 요즘은 비가 오지 않는 날이면 꼭 공원에 나간다.",
    3,
    "그래서 (karena itu) butuh alasan di depannya. Alasannya baru muncul di kalimat terakhir: makan di bawah pohon membuat kepala jauh lebih segar saat bekerja. Di tempat lain belum ada alasan untuk rutin ke taman: posisi ㉣.",
  ),
  insert(
    1,
    "우리 집 고양이는 아침마다 나를 깨운다. ( ㉠ ) 발로 내 얼굴을 톡톡 치기도 하고 귀 옆에서 큰 소리로 울기도 한다. ( ㉡ ) 하지만 덕분에 회사에 한 번도 지각하지 않았다. ( ㉢ ) 이제 고양이는 우리 집의 알람 시계나 마찬가지이다. ( ㉣ )",
    "처음에는 이런 고양이 때문에 잠을 설쳐서 짜증이 나기도 했다.",
    1,
    "이런 고양이 merujuk ke cara kucing membangunkan yang baru dijelaskan, dan 하지만 덕분에 (tetapi berkat itu) membalik perasaan kesal tersebut. Jadi kalimat ini harus di antara keduanya: posisi ㉡. 잠을 설치다 = tidur terganggu.",
  ),
  insert(
    2,
    "'제로 웨이스트' 가게가 하나둘 생겨나고 있다. ( ㉠ ) 이런 가게에서는 손님들이 집에서 빈 병이나 통을 가져와 세제나 곡물을 필요한 만큼만 담아 간다. ( ㉡ ) 물건값은 담은 양의 무게에 따라 계산한다. ( ㉢ ) 처음에는 번거롭다는 반응도 있었지만 쓰레기를 줄이는 데 동참하려는 손님이 꾸준히 늘고 있다. ( ㉣ )",
    "제로 웨이스트란 쓰레기가 나오지 않도록 생활하는 것을 말한다.",
    0,
    "Definisi (-(이)란 … 을/를 말한다) diletakkan tepat setelah istilah 제로 웨이스트 pertama kali muncul, sebelum contoh cara belanjanya: posisi ㉠. 동참하다 = ikut serta; 번거롭다 = merepotkan.",
  ),
  insert(
    2,
    "어릴 때는 책을 소리 내어 읽다가 자라면서 대부분 눈으로만 읽게 된다. ( ㉠ ) 그런데 소리 내어 읽기는 어른에게도 도움이 된다. ( ㉡ ) 눈으로만 읽을 때보다 내용이 더 오래 기억에 남는다는 연구 결과도 있다. ( ㉢ ) 글자를 눈으로 보고, 입으로 말하고, 귀로 다시 듣는 과정에서 뇌가 더 활발하게 움직이기 때문이다. ( ㉣ )",
    "왜 그럴까?",
    2,
    "Pertanyaan 왜 그럴까? (mengapa begitu?) harus diikuti jawabannya yang berakhiran -기 때문이다, dan harus didahului fakta yang dipertanyakan (ingatan lebih lama): posisi ㉢.",
  ),
  insert(
    3,
    "기업들이 앞다투어 '친환경'을 내세우고 있다. ( ㉠ ) 제품 포장에 초록색을 쓰거나 '자연', '에코' 같은 단어를 넣어 환경을 생각하는 기업이라는 이미지를 만드는 것이다. ( ㉡ ) 그러나 실제로는 생산 과정에서 여전히 많은 오염 물질을 배출하면서 겉모습만 친환경으로 꾸미는 경우도 적지 않다. ( ㉢ ) 소비자들은 광고 문구보다 제품의 인증 마크나 생산 과정에 대한 정보를 꼼꼼히 확인할 필요가 있다. ( ㉣ )",
    "이를 '그린워싱'이라고 부른다.",
    2,
    "이를 (hal ini) harus merujuk ke perilaku yang pantas diberi nama khusus, yaitu 겉모습만 친환경으로 꾸미는 경우 (hanya berkedok ramah lingkungan). Itu baru dijelaskan sebelum ㉢. 앞다투어 = berlomba-lomba; 배출하다 = membuang (emisi).",
  ),
  insert(
    3,
    "( ㉠ ) 조선 시대 여성들은 한글로 많은 편지를 남겼다. 이 편지들에는 집안일과 자녀 교육, 병에 대한 걱정 등 일상의 이야기가 솔직하게 담겨 있다. ( ㉡ ) 이에 비해 공식 역사 기록은 대부분 한문으로 쓰였고 왕실이나 국가의 큰 사건을 중심으로 남겨졌다. ( ㉢ ) 그래서 한글 편지는 당시 사람들의 생활과 감정을 엿볼 수 있는 귀중한 자료로 평가받는다. ( ㉣ )",
    "예를 들어 멀리 떠난 남편의 건강을 걱정하며 아내가 보낸 편지도 있고, 시집간 딸에게 어머니가 살림하는 법을 꼼꼼히 일러 준 편지도 있다.",
    1,
    "예를 들어 (misalnya) memberi contoh untuk 일상의 이야기 (kisah sehari-hari) seperti kekhawatiran dan urusan rumah tangga, lalu 이에 비해 (sebaliknya) beralih ke catatan resmi: posisi ㉡. Di ㉠ belum ada apa pun yang bisa dicontohkan. 살림 = urusan rumah tangga; 일러 주다 = mengajarkan.",
  ),
];

// ---------- 읽기: 긴 글 이해 (tambahan) ----------

const SHELTER =
  "나는 한 달에 한 번 유기견 보호소에서 봉사 활동을 한다. 처음 보호소에 갔을 때 개들은 낯선 사람을 보고 짖거나 구석으로 숨었다. 사람에게 버림받은 기억 때문인지 쉽게 다가오지 않았다. 나는 억지로 만지려고 하지 않고 갈 때마다 같은 자리에 앉아 조용히 기다렸다. 몇 달이 지나자 가장 겁이 많던 '콩이'가 먼저 다가와 내 손을 핥았다. 그 순간 나는 ⟨가슴이 뭉클했다⟩. 얼마 전 콩이는 좋은 가족을 만나 보호소를 떠났다. 앞으로도 더 많은 개들이 따뜻한 가정을 찾을 수 있도록 꾸준히 봉사를 할 생각이다.";

const DRAWER =
  "과학계에는 흔히 '서랍 속 문제'라고 부르는 현상이 있다. 기대한 결과가 나오지 않은 연구는 학술지에 실리기 어려워 연구자의 서랍 속에 묻히고 만다는 뜻이다. 학술지들이 새롭고 눈에 띄는 성과를 선호하다 보니, 효과가 없다는 결과는 가치가 낮은 것으로 취급되기 쉽다. 그러나 이러한 관행은 심각한 문제를 낳는다. 실패한 결과가 공유되지 않으면 다른 연구자들이 같은 실험을 되풀이하느라 시간과 비용을 낭비하게 된다. 더 큰 문제는 성공한 연구만 발표되면서 어떤 치료법이나 이론의 효과가 실제보다 부풀려질 수 있다는 점이다. 따라서 (　) 학계 차원의 제도적 장치가 마련되어야 한다. 실패도 지식이라는 인식이 자리 잡을 때 과학은 비로소 더 정확해질 수 있다.";

const longsRB: Question[] = [
  ...longR(1, SHELTER, [
    [
      "⟨ ⟩ 안의 부분에 나타난 '나'의 심정으로 가장 알맞은 것을 고르십시오.",
      ["감동스럽다", "부끄럽다", "무섭다", "귀찮다"],
      "가슴이 뭉클하다 = dada terasa haru. Anjing yang paling penakut akhirnya mendekat dan menjilat tangannya setelah berbulan-bulan ditunggu, jadi ia terharu (감동스럽다), bukan malu atau takut.",
    ],
    [
      "이 글의 내용과 같은 것을 고르십시오.",
      ["콩이는 새 가족을 만나 보호소를 떠났다.", "'나'는 매주 보호소에 간다.", "개들은 처음부터 '나'를 반겼다.", "'나'는 개들을 억지로 안아 주었다."],
      "유기견 보호소 = penampungan anjing telantar; 버림받다 = dibuang; 억지로 = dengan paksa. Ia datang sebulan sekali, anjing-anjing awalnya menggonggong dan bersembunyi, dan ia sengaja tidak menyentuh dengan paksa.",
    ],
  ]),
  ...longR(3, DRAWER, [
    [
      "(　)에 들어갈 내용으로 가장 알맞은 것을 고르십시오.",
      ["기대와 다른 결과도 발표될 수 있도록 하는", "새로운 성과만 학술지에 싣도록 하는", "같은 실험을 되풀이하지 못하게 막는", "연구자의 서랍을 정기적으로 점검하는"],
      "학술지 = jurnal ilmiah; 관행 = kebiasaan/praktik; 부풀려지다 = dibesar-besarkan; 제도적 장치 = mekanisme kelembagaan. Kalimat penutup 실패도 지식이다 (kegagalan juga pengetahuan) menunjukkan bahwa hasil yang gagal pun harus bisa diterbitkan. 서랍 hanyalah kiasan.",
    ],
    [
      "이 글에 나타난 필자의 태도로 가장 알맞은 것을 고르십시오.",
      ["성공한 결과만 중시하는 학계의 관행을 비판하고 있다.", "학술지의 편집 방침을 적극 옹호하고 있다.", "실패한 연구는 공개할 가치가 없다고 보고 있다.", "연구 비용을 줄이기 위해 연구를 축소하자고 주장하고 있다."],
      "선호하다 = lebih menyukai; 옹호하다 = membela; 비로소 = barulah. Sesudah 그러나 penulis menyebut kebiasaan itu menimbulkan masalah serius dan menuntut perubahan: sikap kritis.",
    ],
  ]),
];

export const topik2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...pictures,
    ...nexts,
    ...actions,
    ...matchesL,
    ...mainsL,
    ...stances,
    ...longsL,
    ...w51,
    ...w52,
    ...w53,
    ...w54,
    ...grammars,
    ...similars,
    ...topics,
    ...matchesR,
    ...orders,
    ...headlines,
    ...contents,
    ...mainsR,
    ...inserts,
    ...longsR,
    ...picturesB,
    ...nextsB,
    ...actionsB,
    ...matchesLB,
    ...mainsLB,
    ...stancesB,
    ...longsLB,
    ...w51B,
    ...w52B,
    ...grammarsB,
    ...similarsB,
    ...topicsB,
    ...matchesRB,
    ...ordersB,
    ...headlinesB,
    ...contentsB,
    ...mainsRB,
    ...insertsB,
    ...longsRB,
  ],
  taskGroups: [
    { name: "듣기", tasks: [L_PICTURE, L_NEXT, L_ACTION, L_MATCH, L_MAIN, L_STANCE, L_LONG] },
    { name: "쓰기", tasks: [W51, W52, W53, W54] },
    { name: "읽기", tasks: [R_GRAMMAR, R_SIMILAR, R_TOPIC, R_MATCH, R_ORDER, R_HEADLINE, R_BLANK, R_MAIN, R_INSERT, R_LONG] },
    // TOPIK II tidak punya bagian berbicara; soal 말하기 lama dari latihan tambahan diberi grup sendiri.
    { name: "말하기 (latihan tambahan)", tasks: ["말하기"] },
  ],
  taskAlias: {
    "알맞은 대답": L_NEXT,
    "남자/여자가 할 행동": L_ACTION,
    "중심 생각": L_MAIN,
    듣기: L_MATCH,
    "51. 문장 완성": W51,
    "53. 그래프 설명": W53,
    "쓰기 (53번 유형)": W53,
    "54. 의견 쓰기": W54,
    "빈칸 채우기": R_GRAMMAR,
    어휘: R_GRAMMAR,
    격식: R_GRAMMAR,
    "비슷한 의미": R_SIMILAR,
    "의미가 비슷한 것": R_SIMILAR,
    "관용 표현": R_SIMILAR,
    "내용 일치": R_MATCH,
    "순서대로 나열": R_ORDER,
    "빈칸 채우기 (글)": R_BLANK,
    "글의 주제": R_MAIN,
    주제: R_MAIN,
    "필자의 태도": R_MAIN,
    추론: R_LONG,
  },
};
