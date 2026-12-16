import type { Exam, Question } from "../types";

/**
 * Bank soal TOPIK 말하기 평가: 10 tugas bicara untuk tiap jenis soal resmi
 * (60 tugas), bertahap dari Dasar (topik pribadi, kalimat pendek -아요/어요) ke
 * Menengah (penghubung -는 바람에, -다가, -기는 하지만, situasi publik) dan Mahir
 * (isu sosial, ragam formal -ㅂ니다/습니다, argumen dengan syarat dan usulan).
 * Gambar di ujian asli diganti deskripsi tertulis di `passage`; pertanyaan dan
 * percakapan dibacakan suara perangkat lewat `audio`.
 *
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal
 * contoh resmi. Angka di grafik dan tabel dibuat untuk latihan (sebagian
 * dibulatkan dari tren nyata), jadi jangan dikutip sebagai data resmi.
 *
 * Pembantu soal di bawah juga dipakai set latihan di ../topik.ts.
 */

type Lv = 1 | 2 | 3;

// ---------- Nama tugas (urutan soal di ujian) ----------

export const T1 = "1. 질문에 대답하기";
export const T2 = "2. 그림 보고 역할 수행하기";
export const T3 = "3. 그림 보고 이야기하기";
export const T4 = "4. 대화 완성하기";
export const T5 = "5. 자료 해석하기";
export const T6 = "6. 의견 제시하기";
/** Bagian pilihan ganda tambahan di set latihan; bukan bagian ujian asli. */
export const EXPR = "말하기 표현 (latihan tambahan)";

// ---------- Checklist per jenis soal: isi, susunan, tata bahasa dan kosakata, pelafalan ----------

const C1 = [
  "Isi: menjawab semua yang ditanyakan (misalnya apa, dengan siapa, mengapa), tidak hanya satu kalimat.",
  "Susunan: jawaban langsung di awal, lalu rincian atau alasan dalam 3–4 kalimat.",
  "Tata bahasa dan kosakata: ragam sopan -아요/어요 atau -ㅂ니다 yang benar, kata sehari-hari yang tepat.",
  "Pelafalan: jelas dan wajar, tanpa jeda panjang.",
];
const C2 = [
  "Isi: menyelesaikan tugas peran (meminta, memesan, menjelaskan masalah) dan memakai semua info di gambar.",
  "Susunan: membuka atau menyapa, menyampaikan inti, lalu menutup sesuai situasi.",
  "Tata bahasa dan kosakata: ragam sopan yang cocok dengan lawan bicara (-아/어 주세요, -(으)ㄹ 수 있을까요?).",
  "Pelafalan: intonasi wajar seperti percakapan sungguhan, nada bertanya terdengar jelas.",
];
const C3 = [
  "Isi: menceritakan keempat gambar, tidak ada yang terlewat, termasuk perasaan atau akhir cerita.",
  "Susunan: urut waktu dengan penghubung (처음에, 그런데, 그래서, 결국, 며칠 후).",
  "Tata bahasa dan kosakata: bentuk lampau konsisten dan ungkapan menengah (-다가, -는 바람에, -게 되다, -아/어 버리다).",
  "Pelafalan: lancar sekitar satu menit, akhir kalimat jelas.",
];
const C4 = [
  "Isi: menanggapi ucapan terakhir lawan bicara, menyatakan sikap, dan memberi alasan atau usulan.",
  "Susunan: tanggapan, alasan (dua lebih baik), lalu usulan atau ajakan di akhir.",
  "Tata bahasa dan kosakata: ungkapan pendapat yang sopan (제 생각에는, -기는 하지만, -는 게 어때요?, -(으)면 좋겠어요).",
  "Pelafalan: nada tetap sopan dan wajar, tidak terdengar seperti membaca.",
];
const C5 = [
  "Isi: menyebut angka atau perubahan penting dari data, lalu menjawab semua yang ditanyakan (sebab, dampak, usulan).",
  "Susunan: pengantar data, penjelasan angka, tafsiran, lalu pendapat dan penutup.",
  "Tata bahasa dan kosakata: ragam formal -ㅂ니다/습니다 dan ungkapan data (증가하다, 감소하다, A에서 B로, -에 비해, -(으)로 나타났다).",
  "Pelafalan: angka dibaca dengan benar, suara stabil selama 80 detik.",
];
const C6 = [
  "Isi: sikap jelas di awal dengan dua alasan yang dikembangkan lewat contoh atau akibat.",
  "Susunan: pendapat, alasan pertama, alasan kedua, sisi lain bila perlu, lalu kesimpulan.",
  "Tata bahasa dan kosakata: ragam formal dan ungkapan lanjut (-다고 생각합니다, 왜냐하면 -기 때문입니다, 물론 -지만, 따라서).",
  "Pelafalan: lancar dan alami, tekanan pada kata kunci argumen.",
];

// ---------- Pembantu soal ----------

/** Soal 1: pertanyaan sehari-hari. Persiapan 20 detik, bicara 30 detik. */
export const answer = (level: Lv, topic: string, audio: string, model: string): Question => ({
  type: "speak",
  task: T1,
  level,
  prompt: `Topik: ${topic}\n질문을 듣고 대답하십시오.\nDengarkan pertanyaannya, lalu jawab dengan 3–4 kalimat.`,
  audio,
  prepSeconds: 20,
  speakSeconds: 30,
  checklist: C1,
  model,
});

/** Soal 2: bermain peran dari gambar. Persiapan 30 detik, bicara 40 detik. */
export const role = (level: Lv, topic: string, task: string, picture: string, audio: string, model: string): Question => ({
  type: "speak",
  task: T2,
  level,
  prompt: `Topik: ${topic}\n그림을 보고 상황에 맞게 대답하십시오.\n${task} Bayangkan gambar di bawah, dengarkan ucapan lawan bicara, lalu jawab sesuai peranmu.`,
  passage: `Gambar: ${picture}`,
  audio,
  prepSeconds: 30,
  speakSeconds: 40,
  checklist: C2,
  model,
});

/** Soal 3: empat gambar berurutan. Persiapan 40 detik, bicara 60 detik. */
export const story = (level: Lv, topic: string, frames: [string, string, string, string], audio: string, model: string): Question => ({
  type: "speak",
  task: T3,
  level,
  prompt: `Topik: ${topic}\n그림을 보고 순서대로 이야기하십시오.\nBayangkan empat gambar di bawah, lalu ceritakan kejadiannya secara berurutan dengan bentuk lampau.`,
  passage: frames.map((f, i) => `Gambar ${i + 1}: ${f}`).join("\n"),
  audio,
  prepSeconds: 40,
  speakSeconds: 60,
  checklist: C3,
  model,
});

/** Soal 4: melanjutkan percakapan. Persiapan 40 detik, bicara 60 detik. */
export const talk = (level: Lv, topic: string, task: string, audio: string, model: string): Question => ({
  type: "speak",
  task: T4,
  level,
  prompt: `Topik: ${topic}\n대화를 듣고 이어서 말하십시오.\n${task}`,
  audio,
  prepSeconds: 40,
  speakSeconds: 60,
  checklist: C4,
  model,
});

/** Soal 5: menjelaskan data dan berpendapat. Persiapan 70 detik, bicara 80 detik. */
export const data = (level: Lv, topic: string, chart: string, audio: string, model: string): Question => ({
  type: "speak",
  task: T5,
  level,
  prompt: `Topik: ${topic}\n자료를 설명하고 의견을 제시하십시오.\nDengarkan pertanyaannya, jelaskan isi data di bawah, lalu jawab pertanyaan itu dengan pendapatmu.`,
  passage: chart,
  audio,
  prepSeconds: 70,
  speakSeconds: 80,
  checklist: C5,
  model,
});

/** Soal 6: pendapat tentang isu. Persiapan 70 detik, bicara 80 detik. */
export const opinion = (level: Lv, topic: string, audio: string, model: string): Question => ({
  type: "speak",
  task: T6,
  level,
  prompt: `Topik: ${topic}\n질문을 듣고 의견을 제시하십시오.\nDengarkan pertanyaannya, lalu sampaikan pendapatmu dengan alasan yang jelas.`,
  audio,
  prepSeconds: 70,
  speakSeconds: 80,
  checklist: C6,
  model,
});

// ================= 1. 질문에 대답하기 =================

const answers: Question[] = [
  answer(
    1,
    "keluarga",
    "가족이 몇 명입니까? 가족을 소개해 주세요.",
    "우리 가족은 모두 네 명이에요. 아버지, 어머니, 여동생, 그리고 저예요. 아버지는 은행에서 일하시고 어머니는 요리를 정말 잘하세요. 여동생은 고등학생인데 노래를 좋아해요. 우리 가족은 주말마다 같이 저녁을 먹으면서 이야기를 많이 해요.",
  ),
  answer(
    1,
    "makanan favorit",
    "무슨 음식을 좋아합니까? 그 음식을 언제, 어디에서 먹는지 이야기해 주세요.",
    "저는 김치찌개를 제일 좋아해요. 조금 맵지만 따뜻하고 맛있어요. 날씨가 추운 날에 자주 먹어요. 보통 학교 앞에 있는 작은 식당에서 친구하고 같이 먹어요. 그 식당은 값도 싸고 반찬도 많이 줘요.",
  ),
  answer(
    1,
    "kegiatan pagi",
    "아침에 일어나서 보통 무엇을 합니까? 순서대로 말해 주세요.",
    "저는 아침 일곱 시에 일어나요. 일어나서 먼저 물을 한 잔 마시고 샤워를 해요. 그다음에 빵과 우유로 간단하게 아침을 먹어요. 아침을 먹으면서 오늘 날씨를 확인해요. 여덟 시쯤 집에서 나가서 버스를 타고 학교에 가요.",
  ),
  answer(
    1,
    "kampung halaman",
    "고향이 어디입니까? 고향은 어떤 곳인지 소개해 주세요.",
    "제 고향은 인도네시아 반둥이에요. 반둥은 산이 많아서 날씨가 시원해요. 그리고 맛있는 음식이 많아서 주말에는 관광객이 많이 와요. 저는 특히 고향의 시장을 좋아해요. 시장에 가면 싸고 맛있는 간식을 많이 먹을 수 있어요.",
  ),
  answer(
    2,
    "transportasi harian",
    "학교나 회사에 갈 때 무엇을 타고 갑니까? 그것을 이용하는 이유도 말해 주세요.",
    "저는 회사에 갈 때 지하철을 타요. 집에서 회사까지 버스로 가면 길이 많이 막혀서 한 시간쯤 걸려요. 그런데 지하철로 가면 삼십 분밖에 안 걸려요. 그리고 지하철에서 책을 읽거나 한국어 단어를 외울 수 있어서 시간을 잘 쓸 수 있어요.",
  ),
  answer(
    2,
    "barang yang baru dibeli",
    "최근에 산 물건 중에서 가장 마음에 드는 것은 무엇입니까? 왜 그 물건을 샀는지 이야기해 주세요.",
    "저는 지난달에 작은 전기밥솥을 샀어요. 혼자 살기 시작한 후에 매일 밖에서 밥을 사 먹었더니 돈이 너무 많이 들었거든요. 이 밥솥은 크기가 작아서 부엌에 놓기 좋고 사용 방법도 아주 쉬워요. 요즘은 집에서 밥을 해 먹어서 돈도 아끼고 건강도 좋아졌어요.",
  ),
  answer(
    2,
    "cara belajar bahasa Korea",
    "한국어를 어떻게 공부하고 있습니까? 가장 도움이 되는 방법을 말해 주세요.",
    "저는 매일 한국 드라마를 보면서 한국어를 공부해요. 처음에는 자막을 보면서 보고, 두 번째에는 자막 없이 들어 봐요. 모르는 표현이 나오면 공책에 적어 두고 다음 날 다시 외워요. 이 방법이 가장 도움이 돼요. 실제로 한국 사람들이 쓰는 말을 배울 수 있기 때문이에요.",
  ),
  answer(
    3,
    "perjalanan yang berkesan",
    "지금까지 간 여행 중에서 가장 기억에 남는 여행은 무엇입니까? 그 이유도 함께 이야기해 주세요.",
    "가장 기억에 남는 여행은 작년 겨울에 친구들과 함께 간 강원도 여행이에요. 저는 그때 처음으로 눈을 봤어요. 눈이 하얗게 쌓인 산을 보니까 마치 영화 속에 있는 것 같았어요. 스키도 처음 타 봤는데 여러 번 넘어졌지만 정말 즐거웠어요. 그래서 그 여행을 잊을 수가 없어요.",
  ),
  answer(
    3,
    "cara melepas stres",
    "스트레스를 받을 때 어떻게 풉니까? 그 방법이 왜 좋은지도 말해 주세요.",
    "저는 스트레스를 받으면 이어폰을 끼고 한 시간쯤 동네를 걸어요. 걷다 보면 머릿속이 조금씩 정리되고 기분도 가벼워져요. 예전에는 스트레스를 받으면 단 음식을 많이 먹었는데 오히려 건강이 나빠졌어요. 걷기는 돈도 안 들고 몸에도 좋아서 저한테 가장 잘 맞는 방법인 것 같아요.",
  ),
  answer(
    3,
    "sahabat",
    "가장 친한 친구는 누구입니까? 그 친구와 어떻게 친해졌는지 이야기해 주세요.",
    "제일 친한 친구는 대학교 때 만난 리나예요. 처음에는 같은 수업을 듣기만 하고 말은 거의 안 했어요. 그런데 조별 과제를 같이 하게 되면서 밤늦게까지 이야기를 많이 나눴어요. 그때 서로 생각이 비슷하다는 걸 알게 돼서 금방 친해졌어요. 지금은 다른 도시에 살지만 매주 영상 통화를 해요.",
  ),
];

// ================= 2. 그림 보고 역할 수행하기 =================

const roles: Question[] = [
  role(
    1,
    "mengubah pesanan di kafe",
    "Kamu pelanggan. Pegawai mengonfirmasi pesanan yang salah; ubah pesananmu sesuai gambar.",
    "di kasir kafe, layar menunjukkan pesanan 「아이스 아메리카노 1」. Pelanggan menunjuk menu 「따뜻한 라테」 dan 「치즈 케이크」. Di meja ada tanda 「매장 이용」 (makan di tempat) dan kartu kredit.",
    "직원: 손님, 아이스 아메리카노 한 잔 맞으시죠?",
    "아니요, 죄송한데 아이스 아메리카노가 아니에요. 저는 따뜻한 라테를 주문했어요. 따뜻한 라테 한 잔으로 바꿔 주세요. 그리고 치즈 케이크도 하나 주세요. 여기에서 먹고 갈 거니까 접시에 주세요. 계산은 카드로 할게요. 모두 얼마예요?",
  ),
  role(
    1,
    "menanyakan jalan",
    "Kamu tersesat. Tanyakan jalan ke museum seni kepada orang yang lewat.",
    "kamu berdiri di depan 「시청역 3번 출구」 sambil memegang peta yang terbalik. Tujuanmu 「시립 미술관」, tetapi tidak terlihat di peta. Seorang ibu lewat dan menoleh kepadamu.",
    "여자: 네? 저 부르셨어요?",
    "네, 실례합니다. 제가 시립 미술관에 가려고 하는데 길을 잃어버렸어요. 혹시 미술관이 어디에 있는지 아세요? 여기에서 걸어서 갈 수 있어요? 아니면 버스를 타야 해요? 알려 주시면 정말 감사하겠습니다.",
  ),
  role(
    1,
    "di apotek",
    "Kamu sakit. Jelaskan gejalamu kepada apoteker dan minta obat.",
    "di apotek, seorang pelanggan memegang tenggorokan. Di atas kepalanya ada termometer bertuliskan 「38도」 dan kalender bertanda 「어제부터」. Dia juga tampak pusing.",
    "약사: 어디가 불편하세요?",
    "어제부터 목이 많이 아프고 열이 나요. 아까 집에서 재 봤는데 삼십팔 도였어요. 그리고 머리도 조금 아프고 어지러워요. 감기약 좀 주세요. 이 약은 하루에 몇 번 먹어야 해요? 밥을 먹고 나서 먹으면 돼요? 그리고 이 약을 먹으면 졸려요? 내일 시험이 있어서요.",
  ),
  role(
    1,
    "mengubah janji",
    "Kamu menelepon 지수, teman satu klub. Minta waktu janji diganti sesuai jadwal di gambar.",
    "layar ponsel menunjukkan janji 「토요일 2시 영화 (지수 씨)」. Di kalendermu, pada jam yang sama, tertulis 「아르바이트」. Hari Minggu sore kosong dan bertanda 「일요일 오후 OK」.",
    "지수: 여보세요? 네, 무슨 일이에요?",
    "지수 씨, 저예요. 정말 미안한데요, 토요일 두 시에 갑자기 아르바이트가 생겼어요. 그래서 그날 영화를 못 볼 것 같아요. 혹시 일요일 오후는 어때요? 일요일에는 하루 종일 시간이 있어요. 미안하니까 영화표는 제가 살게요.",
  ),
  role(
    2,
    "kamar hotel bermasalah",
    "Kamu tamu hotel. Telepon resepsionis, jelaskan masalah AC, dan minta solusi.",
    "kamar hotel nomor 「805호」. AC menyala tetapi tamu berkeringat dan mengipasi diri. Di lantai bawah AC ada genangan air. Jam menunjukkan pukul 11 malam.",
    "직원: 네, 프런트입니다. 무엇을 도와드릴까요?",
    "안녕하세요, 805호인데요. 에어컨을 켰는데 시원한 바람이 전혀 안 나와요. 그리고 에어컨 아래로 물이 떨어져서 바닥이 젖었어요. 방이 너무 더워서 잠을 잘 수가 없어요. 지금 바로 고쳐 주실 수 있을까요? 만약 어렵다면 다른 방으로 바꿔 주시면 좋겠어요.",
  ),
  role(
    2,
    "di salon",
    "Kamu pelanggan salon. Jelaskan gaya rambut yang kamu inginkan sesuai gambar.",
    "rambut pelanggan sekarang panjang sampai pinggang. Dia menunjukkan foto di ponsel: rambut sebahu dengan poni sebatas alis. Di sampingnya ada catatan 「염색 X」.",
    "미용사: 오늘은 어떻게 해 드릴까요?",
    "머리를 좀 짧게 자르고 싶어요. 이 사진처럼 어깨까지 오는 길이로 잘라 주세요. 그리고 앞머리도 이렇게 눈썹 정도까지 만들어 주세요. 염색은 하지 않을 거예요. 머리숱이 많아서 조금 가볍게 해 주시면 좋겠어요. 시간은 얼마나 걸릴까요?",
  ),
  role(
    2,
    "kehilangan tas",
    "Kamu kehilangan tas. Jelaskan kapan, di mana, dan ciri-ciri tasmu kepada petugas.",
    "di kantor 「분실물 센터」 stasiun. Balon pikiran: ransel hitam dengan gantungan kunci boneka beruang, berisi laptop dan buku bahasa Korea. Di bawahnya tertulis 「어제 저녁 6시쯤, 2호선」.",
    "직원: 무엇을 잃어버리셨어요?",
    "가방을 잃어버렸어요. 어제 저녁 여섯 시쯤 2호선 지하철에 두고 내린 것 같아요. 검은색 배낭인데 곰 인형 열쇠고리가 달려 있어요. 가방 안에는 노트북하고 한국어 책이 들어 있어요. 노트북이 꼭 필요해서 그런데, 혹시 들어온 가방이 있는지 확인해 주시겠어요?",
  ),
  role(
    3,
    "meminta perbaikan rumah",
    "Kamu penyewa. Pemilik rumah meneleponmu. Jelaskan masalahnya dan minta segera diperbaiki.",
    "dapur kamar sewa. Keran wastafel terus menetes ke ember yang hampir penuh. Kalender bertanda 「3일째」. Di pojok ada catatan 「저녁 7시 이후 집에 있음」.",
    "집주인: 여보세요? 문자 받고 전화했어요. 집에 무슨 문제가 있어요?",
    "네, 전화 주셔서 감사합니다. 부엌 싱크대 수도꼭지에서 물이 계속 새고 있어요. 벌써 사흘째인데 아래에 양동이를 놓아도 금방 차서 밤에도 몇 번씩 일어나야 해요. 수도 요금이 많이 나올까 봐 걱정도 되고요. 바쁘시겠지만 이번 주 안에 수리 기사님을 보내 주실 수 있을까요? 저는 저녁 일곱 시 이후에는 항상 집에 있습니다.",
  ),
  role(
    3,
    "meminta perpanjangan tugas",
    "Kamu mahasiswa. Minta dosen menunda batas pengumpulan laporan dengan sopan dan jelaskan alasannya.",
    "ruang dosen. Seorang mahasiswa dengan tangan kanan diperban berdiri di depan meja dosen sambil memegang surat dokter. Di papan tertulis 「보고서 마감: 금요일」, dan mahasiswa itu membayangkan 「다음 주 수요일」.",
    "교수: 들어오세요. 무슨 일로 왔어요?",
    "교수님, 안녕하십니까. 다름이 아니라 금요일까지 내야 하는 보고서 때문에 찾아뵈었습니다. 지난 주말에 자전거를 타다가 넘어져서 오른손을 다쳤습니다. 그래서 요즘 컴퓨터로 글을 쓰기가 많이 어렵습니다. 정말 죄송하지만 마감을 다음 주 수요일까지 연장해 주실 수 있을까요? 병원 진단서도 가지고 왔습니다.",
  ),
  role(
    3,
    "paket salah alamat",
    "Kamu menerima paket yang salah alamat dan isinya terdengar pecah. Telepon kurir, jelaskan masalahnya, dan usulkan solusi.",
    "di depan pintu 「203호」 ada kotak paket berlabel 「받는 사람: 김민호, 302호」. Saat kotak diangkat, ada simbol bunyi kaca pecah. Kotak belum dibuka. Jam dinding menunjukkan pukul 3 sore.",
    "기사: 네, 택배 기사입니다. 무슨 문제가 있으세요?",
    "안녕하세요, 오늘 오후에 203호에서 택배를 받은 사람인데요. 받는 사람 이름을 보니까 제 택배가 아니라 302호 김민호 씨 택배더라고요. 그런데 상자를 들어 보니까 안에서 유리가 깨진 것 같은 소리가 나요. 상자는 열어 보지 않았습니다. 다시 가져가셔서 확인하시고 302호에 전해 주시면 좋겠어요. 오늘 밤까지 집에 있으니까 편하신 시간에 오세요.",
  ),
];

// ================= 3. 그림 보고 이야기하기 =================

const stories: Question[] = [
  story(
    1,
    "bangun kesiangan",
    [
      "jam 7 pagi alarm berbunyi, tetapi 준호 mematikannya dan tidur lagi.",
      "준호 terbangun kaget; jam menunjukkan 8.30. Di kalender tertulis 「9시 시험」.",
      "dia berlari ke halte, tetapi bus baru saja berangkat. Dia melambai ke taksi.",
      "tepat jam 9 dia masuk kelas dengan napas terengah-engah; dosen sedang membagikan kertas ujian.",
    ],
    "준호 씨에게 무슨 일이 있었는지 그림을 보고 이야기해 주세요.",
    "아침 일곱 시에 알람이 울렸지만 준호 씨는 알람을 끄고 다시 잠이 들었습니다. 눈을 떠 보니 벌써 여덟 시 반이었습니다. 아홉 시에 시험이 있어서 준호 씨는 깜짝 놀라 바로 옷을 입고 집에서 나왔습니다. 버스 정류장까지 뛰어갔지만 버스가 막 떠나 버렸습니다. 그래서 어쩔 수 없이 택시를 탔습니다. 다행히 아홉 시 정각에 교실에 도착했습니다. 숨이 찼지만 시험을 볼 수 있어서 정말 다행이었습니다.",
  ),
  story(
    1,
    "piknik yang kehujanan",
    [
      "Sabtu pagi cerah. 소라 dan keluarganya menyiapkan kimbap dan buah di dapur.",
      "mereka menggelar tikar di taman dan mulai makan dengan gembira.",
      "tiba-tiba langit gelap dan hujan turun; mereka berlari ke tempat parkir sambil membawa tikar.",
      "di dalam mobil, mereka menghabiskan bekal sambil tertawa melihat hujan.",
    ],
    "그림을 보고 소라 씨 가족의 주말 이야기를 해 주세요.",
    "토요일 아침에 날씨가 아주 맑았습니다. 소라 씨 가족은 공원에 놀러 가려고 김밥과 과일을 준비했습니다. 공원에 도착해서 돗자리를 깔고 맛있게 점심을 먹기 시작했습니다. 그런데 갑자기 하늘이 어두워지더니 비가 내리기 시작했습니다. 가족들은 서둘러 돗자리를 들고 주차장으로 뛰어갔습니다. 결국 남은 음식은 차 안에서 먹었습니다. 비 때문에 소풍은 일찍 끝났지만 가족들은 차 안에서 웃으면서 즐거운 시간을 보냈습니다.",
  ),
  story(
    1,
    "masakan gosong",
    [
      "태오 menonton video resep di ponsel berjudul 「쉬운 계란볶음밥」.",
      "dia mulai memasak, lalu ponselnya berdering. Dia mengobrol sambil berjalan ke ruang tamu.",
      "asap keluar dari wajan; nasinya gosong hitam dan 태오 terkejut.",
      "dia makan makanan pesan-antar dan menempel catatan 「요리할 때는 전화 금지」 di kulkas.",
    ],
    "태오 씨의 저녁 시간에 어떤 일이 있었습니까? 그림을 보고 이야기해 주세요.",
    "태오 씨는 저녁을 만들려고 휴대폰으로 계란볶음밥 만드는 방법을 봤습니다. 그리고 영상을 보면서 요리를 시작했습니다. 그런데 요리하는 중에 친구한테서 전화가 왔습니다. 태오 씨는 친구와 이야기하느라고 요리하고 있다는 것을 잊어버렸습니다. 잠시 후 부엌에서 연기가 났고 볶음밥은 까맣게 타 버렸습니다. 결국 태오 씨는 음식을 배달시켜서 먹었습니다. 그리고 냉장고에 '요리할 때는 전화 금지'라는 메모를 붙였습니다.",
  ),
  story(
    1,
    "menemukan dompet",
    [
      "dalam perjalanan ke kampus, 하린 menemukan dompet cokelat di dekat bangku jalan.",
      "dia membuka dompet; ada kartu identitas dengan foto seorang kakek.",
      "dia membawa dompet ke 「경찰서」 dan menyerahkannya kepada polisi.",
      "beberapa hari kemudian 하린 membaca surat terima kasih dari kakek itu sambil tersenyum.",
    ],
    "그림을 보고 하린 씨에게 있었던 일을 이야기해 주세요.",
    "하린 씨는 학교에 가다가 길에 있는 의자 옆에서 갈색 지갑을 발견했습니다. 지갑을 열어 보니 할아버지 사진이 있는 신분증이 들어 있었습니다. 하린 씨는 주인이 많이 걱정할 것 같아서 바로 근처 경찰서에 갔습니다. 그리고 경찰관에게 지갑을 주웠다고 말하고 지갑을 맡겼습니다. 며칠 후 하린 씨는 할아버지에게서 감사 편지를 받았습니다. 편지를 읽고 하린 씨는 마음이 아주 따뜻해졌습니다.",
  ),
  story(
    2,
    "ponsel tertinggal di bus",
    [
      "은지 duduk di bus sambil bermain gim di ponsel, lalu meletakkan ponsel di kursi sebelah.",
      "bus berhenti di halte 「도서관 앞」; 은지 turun terburu-buru dan ponselnya tertinggal di kursi.",
      "di perpustakaan dia sadar ponselnya hilang, lalu meminjam telepon petugas dan menelepon nomornya sendiri.",
      "sopir bus mengangkat telepon. Sore itu 은지 mengambil ponsel di kantor perusahaan bus dan membungkuk berterima kasih kepada sopir.",
    ],
    "은지 씨에게 무슨 일이 있었는지 그림을 보고 순서대로 이야기해 주세요.",
    "은지 씨는 버스를 타고 도서관에 가는 길에 휴대폰으로 게임을 하다가 휴대폰을 옆자리에 잠깐 놓았습니다. 그런데 도서관 앞 정류장에 도착하자 서둘러 내리는 바람에 휴대폰을 버스에 두고 내렸습니다. 도서관에 들어가서야 휴대폰이 없다는 것을 알게 된 은지 씨는 너무 당황했습니다. 그래서 도서관 직원에게 전화를 빌려 자기 번호로 전화를 걸었습니다. 다행히 버스 기사님이 전화를 받아 주셨습니다. 그날 오후 은지 씨는 버스 회사 사무실에 가서 휴대폰을 찾았고, 기사님께 고개 숙여 감사 인사를 드렸습니다.",
  ),
  story(
    2,
    "jatuh dari sepeda",
    [
      "동현 bersepeda di taman tepi Sungai Han sambil mendengarkan musik dengan earphone.",
      "seekor anak anjing tiba-tiba melintas; 동현 mengerem mendadak dan jatuh, lututnya berdarah.",
      "seorang pesepeda lain berhenti, membantunya berdiri, dan menempelkan plester di lututnya.",
      "minggu berikutnya 동현 bersepeda lagi bersama orang itu, kali ini memakai helm dan tanpa earphone.",
    ],
    "그림을 보고 동현 씨에게 있었던 일을 이야기해 주세요.",
    "동현 씨는 이어폰으로 음악을 들으면서 한강 공원에서 자전거를 타고 있었습니다. 그런데 갑자기 강아지 한 마리가 앞으로 뛰어나왔습니다. 동현 씨는 깜짝 놀라 급하게 멈추다가 그만 자전거에서 넘어지고 말았습니다. 무릎에서 피가 나서 일어나지 못하고 있는데, 지나가던 사람이 자전거를 세우고 도와주었습니다. 그 사람은 동현 씨를 일으켜 주고 무릎에 밴드도 붙여 주었습니다. 이 일 이후로 동현 씨는 자전거를 탈 때 이어폰을 끼지 않고 꼭 헬멧을 씁니다. 그리고 그때 도와준 사람과 친해져서 다음 주말에는 함께 자전거를 탔습니다.",
  ),
  story(
    2,
    "mengadopsi anjing",
    [
      "수아 melihat poster di depan gedung: 「유기견 보호소 봉사자 모집」.",
      "di penampungan, dia memandikan dan mengajak jalan anjing-anjing; seekor anjing kecil yang penakut terus mengikutinya.",
      "beberapa minggu kemudian dia mengisi 「입양 신청서」 sambil tersenyum.",
      "anjing itu kini tinggal di rumah 수아 dan tidur di sampingnya di sofa.",
    ],
    "수아 씨는 어떻게 강아지를 키우게 되었습니까? 그림을 보고 이야기해 주세요.",
    "어느 날 수아 씨는 건물 앞에서 유기견 보호소 봉사자를 모집한다는 포스터를 봤습니다. 평소에 동물을 좋아했던 수아 씨는 바로 신청해서 주말마다 보호소에 가게 되었습니다. 보호소에서 강아지들을 목욕시키고 산책도 시켰는데, 그중에서 겁이 많은 작은 강아지 한 마리가 계속 수아 씨를 따라다녔습니다. 수아 씨도 그 강아지에게 점점 정이 들었습니다. 몇 주 동안 고민한 끝에 수아 씨는 입양 신청서를 썼습니다. 지금 그 강아지는 수아 씨의 집에서 함께 살고 있고, 소파에서 수아 씨 옆에 붙어서 잠을 잡니다.",
  ),
  story(
    3,
    "hari wawancara kerja",
    [
      "지훈 berjas di peron kereta bawah tanah. Papan pengumuman: 「열차 고장으로 운행 지연」. Jam 9.10; di tangannya ada catatan 「10시 면접」.",
      "dia naik taksi, tetapi jalanan macet total.",
      "dia menelepon perusahaan dan menjelaskan keadaannya; petugas di seberang telepon mengangguk ramah.",
      "dia tiba terlambat 15 menit dan disambut pewawancara. Beberapa hari kemudian dia membaca email 「합격」.",
    ],
    "지훈 씨의 면접 날 어떤 일이 있었는지 그림을 보고 이야기해 주세요.",
    "지훈 씨는 면접을 보러 가려고 정장을 입고 아침 일찍 지하철역에 갔습니다. 그런데 열차가 고장 나서 운행이 늦어진다는 안내가 나왔습니다. 면접은 열 시였는데 벌써 아홉 시 십 분이었습니다. 지훈 씨는 서둘러 역 밖으로 나가 택시를 탔지만 출근 시간이라 길이 꽉 막혀 있었습니다. 늦을 것 같다고 판단한 지훈 씨는 회사에 전화해서 사정을 솔직하게 설명했고, 담당자는 걱정하지 말고 조심히 오라고 했습니다. 결국 지훈 씨는 십오 분 늦게 도착했지만 면접관들은 미리 연락해 준 것을 오히려 좋게 평가했습니다. 며칠 후 지훈 씨는 합격했다는 이메일을 받았습니다.",
  ),
  story(
    3,
    "liburan di pantai",
    [
      "서진 dan teman-temannya tiba di pantai, tetapi pasirnya penuh botol plastik dan sampah. Mereka tampak kecewa.",
      "seorang teman mengusulkan memungut sampah; mereka membeli kantong sampah dan sarung tangan di toko dekat pantai.",
      "wisatawan lain dan anak-anak ikut membantu memungut sampah.",
      "sore hari pantai bersih. Kepala desa memotret mereka, dan foto itu muncul di berita lokal.",
    ],
    "서진 씨와 친구들의 여행 이야기를 그림을 보고 해 주세요.",
    "서진 씨는 친구들과 함께 바닷가로 여행을 갔습니다. 그런데 기대와 달리 모래사장에는 플라스틱 병과 쓰레기가 가득했습니다. 모두 실망하고 있을 때 한 친구가 우리가 직접 치워 보자고 제안했습니다. 그래서 그들은 근처 가게에서 쓰레기봉투와 장갑을 사 와서 쓰레기를 줍기 시작했습니다. 그 모습을 본 다른 관광객들과 아이들도 하나둘 다가와서 함께 쓰레기를 주웠습니다. 저녁이 되자 바닷가는 몰라볼 만큼 깨끗해졌습니다. 마을 이장님은 고맙다며 그들의 사진을 찍었고, 그 사진은 며칠 후 지역 뉴스에 소개되었습니다. 계획과는 다른 휴가였지만 서진 씨에게는 그 어느 때보다 뜻깊은 여행이 되었습니다.",
  ),
  story(
    3,
    "lomba memasak",
    [
      "민재 melihat pengumuman 「제1회 대학생 요리 대회」 dan memutuskan ikut dengan masakan daerah asalnya.",
      "setiap malam dia berlatih di dapur asrama; teman sekamarnya mencicipi dan memberi saran.",
      "saat lomba, ketika hampir selesai, piringnya jatuh dan saus tumpah ke lantai. Jam menunjukkan sisa 10 menit.",
      "dia cepat membuat saus lagi dan selesai tepat waktu. Dia menerima 「인기상」 dan berfoto dengan teman sekamarnya.",
    ],
    "민재 씨가 요리 대회에 나간 이야기를 그림을 보고 해 주세요.",
    "민재 씨는 학교 게시판에서 대학생 요리 대회 안내문을 보고 고향 음식으로 대회에 나가기로 했습니다. 그날부터 민재 씨는 매일 밤 기숙사 부엌에서 연습을 했고, 룸메이트는 음식을 맛보며 솔직한 의견을 말해 주었습니다. 드디어 대회 날이 되었습니다. 그런데 요리가 거의 끝나 갈 무렵 실수로 접시를 떨어뜨리는 바람에 소스가 바닥에 다 쏟아져 버렸습니다. 남은 시간은 겨우 십 분이었습니다. 민재 씨는 당황했지만 연습한 대로 침착하게 소스를 다시 만들었고, 다행히 시간 안에 요리를 완성했습니다. 일등은 못 했지만 민재 씨는 인기상을 받았고, 응원하러 온 룸메이트와 함께 기념사진을 찍었습니다.",
  ),
];

// ================= 4. 대화 완성하기 =================

const talks: Question[] = [
  talk(
    1,
    "hadiah ulang tahun",
    "Kamu berperan sebagai 남자. Usulkan hadiah lain dan jelaskan alasannya.",
    "여자: 다음 주가 민수 생일이잖아요. 선물로 꽃을 사는 게 어때요? 남자: 꽃도 좋지만 금방 시들잖아요. 여자: 그럼 뭘 사면 좋을까요? 생각나는 거 있어요?",
    "민수가 요즘 운동을 시작했다고 했잖아요. 그래서 저는 운동할 때 쓸 수 있는 물병이나 운동 가방을 사 주면 좋겠어요. 꽃은 며칠 지나면 버려야 하지만 운동 용품은 오래 쓸 수 있으니까요. 그리고 매일 쓰는 물건이라서 쓸 때마다 우리 생각도 날 거예요. 우리 둘이 같이 돈을 내면 조금 좋은 걸로 살 수 있을 것 같아요. 이번 주말에 같이 백화점에 가 볼래요?",
  ),
  talk(
    1,
    "kereta atau bus",
    "Kamu berperan sebagai 여자. Jelaskan mengapa kamu lebih memilih kereta.",
    "남자: 다음 달에 부산 여행 갈 때 버스로 갈까요? 버스가 기차보다 훨씬 싸요. 여자: 그렇긴 한데 버스는 시간이 오래 걸리잖아요. 남자: 그래도 돈을 아끼면 맛있는 걸 더 먹을 수 있어요. 기차가 뭐가 더 좋아요?",
    "기차는 버스보다 조금 비싸지만 부산까지 두 시간 반이면 도착해요. 버스는 다섯 시간 가까이 걸리니까 여행 첫날을 길에서 다 보내게 돼요. 그리고 기차는 자리가 넓어서 편하고 중간에 화장실도 쓸 수 있어요. 일찍 예매하면 할인도 받을 수 있으니까 가격 차이도 생각보다 크지 않아요. 아낀 시간에 부산에서 더 많이 구경하는 게 좋지 않을까요? 제가 오늘 할인표가 있는지 찾아볼게요.",
  ),
  talk(
    1,
    "menu acara kelas",
    "Kamu berperan sebagai 남자. Usulkan menu yang cocok untuk semua teman dan jelaskan alasannya.",
    "여자: 이번 주 금요일 반 모임 때 피자를 시킬까 해요. 다들 좋아하잖아요. 남자: 피자도 좋은데 우리 반에 고기를 안 먹는 친구도 있어요. 여자: 아, 그렇네요. 그럼 어떻게 하면 좋을까요?",
    "그럼 여러 가지 음식을 조금씩 준비하는 게 어때요? 피자는 고기가 없는 치즈 피자나 채소 피자로 시키면 돼요. 그리고 김밥이나 샐러드도 같이 주문하면 고기를 안 먹는 친구도 편하게 먹을 수 있을 거예요. 음료수는 우리가 마트에서 사 오면 돈도 아낄 수 있어요. 미리 반 친구들에게 못 먹는 음식이 있는지 물어보는 것도 좋겠어요. 제가 오늘 단체 채팅방에 물어볼게요.",
  ),
  talk(
    1,
    "jadwal bersih-bersih",
    "Kamu berperan sebagai 여자, teman sekamar 남자. Usulkan cara membagi tugas bersih-bersih.",
    "남자: 요즘 우리 방이 너무 지저분한 것 같아요. 여자: 맞아요, 민호 씨. 둘 다 바빠서 청소를 잘 못 했어요. 남자: 그럼 앞으로 청소를 어떻게 나눠서 하면 좋을까요?",
    "요일을 정해서 나눠서 하는 게 어때요? 저는 월요일하고 목요일에 시간이 많으니까 그날 방 청소랑 쓰레기 버리기를 할게요. 민호 씨는 주말에 시간이 있으니까 토요일에 화장실 청소를 해 주면 좋겠어요. 설거지는 먹은 사람이 바로 하기로 해요. 그리고 냉장고 문에 청소표를 붙여 놓으면 잊어버리지 않을 거예요. 한 달 해 보고 불편하면 다시 이야기해요.",
  ),
  talk(
    2,
    "acara festival kampus",
    "Kamu berperan sebagai 여자. Usulkan kegiatan lain untuk festival dan jelaskan kelebihannya.",
    "남자: 올해 학교 축제 때 우리 과는 음식 판매를 하는 게 좋겠어요. 작년에도 돈을 꽤 벌었잖아요. 여자: 그런데 음식 판매는 다른 과들도 많이 하니까 손님이 나뉠 것 같아요. 남자: 그럼 다른 좋은 생각이 있어요?",
    "우리 과가 한국어교육과니까 외국인 학생들과 함께하는 체험 부스를 해 보면 어떨까요? 예를 들면 한복을 입고 사진을 찍거나 자기 이름을 한글로 써 보는 활동이요. 요즘 축제에 외국인 학생들도 많이 오는데 그런 체험 부스는 거의 없어서 관심을 많이 받을 수 있을 거예요. 그리고 음식은 위생 문제 때문에 준비할 게 많은데 체험 부스는 준비가 훨씬 간단해요. 참가비를 조금 받으면 수익도 낼 수 있고요. 우리 과의 특징도 보여 줄 수 있으니까 의미도 있다고 생각해요.",
  ),
  talk(
    2,
    "taman bermain anjing",
    "Kamu berperan sebagai 여자. Tanggapi kekhawatiran 남자, jelaskan mengapa kamu setuju, dan usulkan cara mengurangi masalahnya.",
    "여자: 우리 동네 공원에 반려견 놀이터를 만든대요. 남자: 아, 저는 별로예요. 개가 짖는 소리 때문에 시끄러워질 것 같아요. 여자: 그래도 개를 키우는 사람들은 정말 좋아할 거예요. 남자: 글쎄요. 개를 무서워하는 사람도 많잖아요.",
    "개를 무서워하는 분들이 있다는 건 저도 이해해요. 그런데 오히려 반려견 놀이터가 생기면 그런 분들한테도 더 좋을 수 있어요. 지금은 산책로에서 개들이 사람들 옆으로 바로 지나가는데, 놀이터가 있으면 개들이 울타리 안에서 따로 놀 수 있으니까요. 소음 문제는 놀이터를 주택가에서 먼 공원 안쪽에 만들고, 이용 시간을 밤 아홉 시까지로 정하면 많이 줄일 수 있을 거예요. 그리고 배변 봉투를 꼭 가지고 오게 하는 규칙을 만들면 공원도 더 깨끗해질 거라고 생각해요.",
  ),
  talk(
    2,
    "makan bersama kantor",
    "Kamu berperan sebagai 여자. Jelaskan mengapa makan bersama tim lebih baik diadakan siang hari.",
    "남자: 다음 주 팀 회식은 저녁에 삼겹살집에서 하려고 해요. 여자: 저녁 회식이요? 요즘은 점심 회식을 하는 회사도 많다던데요. 남자: 점심은 시간이 짧아서 이야기를 많이 못 하잖아요. 왜 점심이 더 좋다고 생각해요?",
    "저녁 회식을 하면 이야기를 많이 할 수 있는 건 맞아요. 하지만 아이가 있는 직원들은 저녁에 일찍 집에 가야 해서 회식에 오기 어려워요. 그리고 저녁에는 술을 마시게 되니까 술을 못 마시는 사람들은 불편해할 수도 있고요. 점심 회식은 모두가 참여하기 쉽고 다음 날 업무에도 부담이 없어요. 시간이 짧은 게 걱정이라면 이날만 점심시간을 삼십 분 정도 늘리는 방법도 있을 것 같아요. 맛있는 식당을 예약해서 한번 점심에 해 보면 어떨까요?",
  ),
  talk(
    3,
    "layar iklan di lift",
    "Kamu berperan sebagai 남자. Jawab apakah kamu akan setuju dalam pemungutan suara, dengan alasan dan syarat yang masuk akal.",
    "여자: 관리사무소에서 엘리베이터 안에 광고 화면을 설치한대요. 광고비로 관리비를 줄일 수 있다고요. 남자: 관리비가 줄어드는 건 좋네요. 그런데 좁은 엘리베이터에서 계속 광고를 보는 건 좀 불편할 것 같아요. 여자: 그래도 관리비가 꽤 줄어든다던데요. 다음 주 투표 때 찬성할 거예요?",
    "저는 조건이 맞으면 찬성할 생각이에요. 관리비가 줄어드는 건 주민 모두에게 도움이 되니까요. 다만 몇 가지는 꼭 정해야 한다고 봐요. 우선 소리는 나오지 않게 하고 화면도 너무 밝지 않게 해야 해요. 좁은 공간에서 큰 소리로 광고가 나오면 오히려 스트레스가 될 거예요. 그리고 광고만 나오는 게 아니라 날씨나 아파트 공지 사항 같은 정보도 함께 보여 주면 좋겠어요. 마지막으로 광고 수입이 관리비에 얼마나 반영되는지 매달 공개해야 주민들이 믿을 수 있을 거예요.",
  ),
  talk(
    3,
    "ponsel di sekolah",
    "Kamu berperan sebagai 여자, seorang guru. Sampaikan cara yang menurutmu lebih baik daripada menyita semua ponsel.",
    "여자: 다음 학기부터 수업 시간에 학생들 휴대폰을 모두 걷기로 했대요. 남자: 잘됐네요. 수업 시간에 휴대폰을 보는 학생이 너무 많잖아요. 여자: 그렇긴 한데 요즘은 휴대폰으로 자료를 찾는 수업도 많잖아요. 남자: 그럼 선생님은 어떻게 하는 게 좋다고 생각하세요?",
    "저는 무조건 걷는 것보다 사용 규칙을 함께 정하는 게 더 효과적이라고 생각해요. 물론 수업에 집중하지 못하는 학생이 많다는 건 저도 동의해요. 하지만 휴대폰을 걷기만 하면 학생들은 그것을 제대로 쓰는 방법을 배울 기회가 없어요. 졸업한 뒤에는 누가 대신 관리해 주지 않잖아요. 그래서 평소에는 휴대폰을 가방에 넣어 두고, 교사가 필요하다고 할 때만 꺼내서 쓰게 하면 좋겠어요. 규칙을 학생들과 함께 만들면 더 잘 지키려고 할 거예요. 한 학기 정도 해 보고 효과가 없으면 그때 다시 생각해 봐도 늦지 않다고 봐요.",
  ),
  talk(
    3,
    "perpustakaan 24 jam",
    "Kamu berperan sebagai 여자. Tanggapi kekhawatiran soal pemborosan anggaran dan usulkan cara yang lebih efisien.",
    "남자: 구청에서 시립 도서관을 24시간 운영하는 방안을 검토하고 있대요. 여자: 시험 기간에는 학생들한테 정말 도움이 되겠네요. 남자: 그런데 밤에 이용하는 사람이 얼마나 될지 모르겠어요. 세금 낭비가 아닐까요?",
    "세금이 낭비될 수 있다는 걱정은 충분히 일리가 있다고 생각해요. 일 년 내내 밤새 문을 열면 이용자가 적은 날에도 인건비와 전기 요금이 계속 들 테니까요. 그래서 저는 처음부터 24시간 운영을 하기보다는 수요가 많은 시기에만 운영하는 방법을 제안하고 싶어요. 예를 들어 시험 기간이나 자격증 시험이 몰리는 달에만 밤늦게까지 여는 거예요. 그리고 출입 카드와 무인 대출기를 활용하면 야간에는 최소한의 인원으로도 운영할 수 있을 거예요. 몇 달 동안 시범 운영을 하면서 실제 이용자 수를 확인하고 확대 여부를 결정하면 어떨까요?",
  ),
];

// ================= 5. 자료 해석하기 =================

const datas: Question[] = [
  data(
    1,
    "alasan kerja paruh waktu",
    "[Diagram lingkaran] 〈대학생이 아르바이트를 하는 이유〉 (조사 대상: 대학생 1,000명)\n생활비를 벌기 위해 48%\n사회 경험을 쌓기 위해 27%\n용돈을 벌기 위해 15%\n기타 10%",
    "대학생들이 아르바이트를 하는 이유를 조사했습니다. 자료를 보고 그 결과를 설명하고, 대학생 아르바이트의 좋은 점과 주의할 점에 대해 이야기해 주십시오.",
    "이 자료는 대학생 천 명을 대상으로 아르바이트를 하는 이유를 조사한 결과입니다. 생활비를 벌기 위해서라는 응답이 48%로 가장 많았습니다. 그다음은 사회 경험을 쌓기 위해서가 27%, 용돈을 벌기 위해서가 15%였고, 기타 이유가 10%였습니다. 이 결과를 보면 대학생의 거의 절반이 생활비 때문에 일을 하고 있다는 것을 알 수 있습니다. 아르바이트는 돈을 벌 수 있을 뿐만 아니라 책임감을 배우고 다양한 사람을 만날 수 있다는 장점이 있습니다. 하지만 일하는 시간이 너무 길면 공부할 시간이 부족해지고 건강도 나빠질 수 있습니다. 따라서 대학생들은 일주일에 일하는 시간을 정해 두고 학업과 균형을 맞추는 것이 중요하다고 생각합니다.",
  ),
  data(
    1,
    "akhir pekan pekerja kantoran",
    "[Grafik batang] 〈직장인이 주말에 가장 많이 하는 여가 활동〉\n휴식(잠, TV 시청) 42% / 운동 23% / 취미 활동 18% / 여행 12% / 기타 5%\n[Kotak] 〈더 하고 싶은 여가 활동〉 1위 여행, 2위 운동",
    "직장인들이 주말을 어떻게 보내는지 조사했습니다. 자료를 보고 결과를 설명하고, 실제로 하는 활동과 하고 싶은 활동이 다른 이유가 무엇인지 이야기해 주십시오.",
    "이 자료는 직장인들이 주말에 가장 많이 하는 여가 활동을 조사한 것입니다. 잠을 자거나 텔레비전을 보면서 쉰다는 응답이 42%로 가장 많았고, 운동이 23%, 취미 활동이 18%, 여행이 12%로 뒤를 이었습니다. 그런데 더 하고 싶은 활동을 물었을 때는 여행이 1위, 운동이 2위였습니다. 이처럼 실제로 하는 활동과 하고 싶은 활동이 다른 이유는 두 가지라고 생각합니다. 첫째, 평일에 일이 많아서 주말에는 너무 피곤하기 때문입니다. 둘째, 여행은 시간과 돈이 많이 들어서 쉽게 떠나기 어렵습니다. 그래서 회사가 근무 시간을 줄이거나 휴가를 자유롭게 쓸 수 있게 하면 직장인들이 원하는 여가 생활을 더 즐길 수 있을 것이라고 생각합니다.",
  ),
  data(
    1,
    "buku cetak dan buku elektronik",
    "[Grafik garis] 〈1년 동안 책을 1권 이상 읽은 성인 비율〉\n종이책: 2015년 65% → 2025년 43%\n전자책: 2015년 10% → 2025년 26%",
    "독서 방법이 달라지고 있습니다. 자료를 보고 종이책과 전자책 독서율의 변화를 설명하고, 앞으로 독서 문화가 어떻게 바뀔지 의견을 말씀해 주십시오.",
    "이 자료는 1년 동안 책을 한 권 이상 읽은 성인의 비율을 종이책과 전자책으로 나누어 보여 줍니다. 종이책을 읽은 사람은 2015년 65%에서 2025년 43%로 크게 줄었습니다. 반대로 전자책을 읽은 사람은 같은 기간 10%에서 26%로 두 배 넘게 늘었습니다. 이런 변화는 스마트폰과 태블릿이 생활의 일부가 되었기 때문이라고 생각합니다. 전자책은 가볍고 언제 어디서나 읽을 수 있어서 바쁜 사람들에게 편리합니다. 앞으로도 전자책을 읽는 사람은 계속 늘어날 것입니다. 하지만 종이책이 완전히 사라지지는 않을 것입니다. 종이책은 눈이 덜 피곤하고 내용을 깊이 읽기에 좋다는 장점이 있기 때문입니다. 따라서 앞으로는 두 가지를 상황에 맞게 함께 이용하는 독서 문화가 자리 잡을 것입니다.",
  ),
  data(
    1,
    "bersepeda ke kantor",
    "[Grafik batang] 〈한빛시에서 자전거로 출퇴근하는 시민 수〉\n2019년 8천 명 → 2022년 1만 5천 명 → 2025년 2만 6천 명\n[Kotak] 〈한빛시의 정책〉 자전거 도로 2배 확대 / 공공 자전거 대여소 설치",
    "한빛시에서 자전거로 출퇴근하는 시민이 늘고 있습니다. 자료를 보고 변화와 그 이유를 설명하고, 자전거 출퇴근을 더 늘리기 위해 무엇이 필요한지 이야기해 주십시오.",
    "이 자료는 한빛시에서 자전거로 출퇴근하는 시민의 수를 보여 줍니다. 2019년에는 8천 명이었지만 2022년에는 1만 5천 명, 2025년에는 2만 6천 명으로 6년 사이에 세 배 이상 늘었습니다. 이렇게 늘어난 이유는 시의 정책 때문이라고 볼 수 있습니다. 시는 자전거 도로를 두 배로 늘렸고, 곳곳에 공공 자전거 대여소를 설치했습니다. 그래서 자전거가 없는 사람도 쉽게 자전거를 이용할 수 있게 되었습니다. 자전거 출퇴근을 더 늘리려면 안전이 가장 중요하다고 생각합니다. 자동차 도로와 자전거 도로를 확실히 나누어야 합니다. 또한 회사에 샤워실이나 자전거 주차장이 있으면 더 많은 사람이 자전거로 출근할 것입니다.",
  ),
  data(
    2,
    "rumah tangga dengan hewan peliharaan",
    "[Grafik garis] 〈반려동물을 키우는 가구 비율〉\n2010년 18% → 2018년 24% → 2025년 30%\n[Kotak] 〈반려동물 관련 문제〉 버려지는 동물 연 10만 마리 / 이웃 간 소음 갈등 증가",
    "반려동물을 키우는 가구가 많아지고 있습니다. 자료를 보고 변화와 관련 문제를 설명하고, 이 문제를 줄이기 위한 방안을 말씀해 주십시오.",
    "이 자료는 반려동물을 키우는 가구의 비율과 관련 문제를 보여 줍니다. 반려동물을 키우는 가구는 2010년 18%에서 2018년 24%, 2025년에는 30%로 꾸준히 증가했습니다. 이제 열 집 중 세 집이 반려동물과 함께 살고 있는 것입니다. 그러나 이와 함께 문제도 늘고 있습니다. 매년 10만 마리 정도의 동물이 버려지고 있고, 개 짖는 소리 등으로 이웃 간의 갈등도 많아졌습니다. 이런 문제를 줄이기 위해서는 먼저 반려동물을 입양하기 전에 기본 교육을 받도록 하는 제도가 필요하다고 생각합니다. 동물을 키우는 데 드는 비용과 책임을 미리 알면 쉽게 버리는 일이 줄어들 것입니다. 또한 동물 등록을 의무화하고, 아파트에서는 주민들이 함께 규칙을 정해 갈등을 미리 막는 노력이 필요합니다.",
  ),
  data(
    2,
    "jual beli barang bekas",
    "[Grafik batang] 〈중고 거래 앱 이용자 수〉\n2018년 300만 명 → 2021년 1,500만 명 → 2025년 2,200만 명\n[Survei] 〈중고 거래를 하는 이유〉 돈을 아낄 수 있어서 52% / 물건을 버리기 아까워서 31% / 환경 보호를 위해 17%",
    "중고 거래를 하는 사람이 많아졌습니다. 자료를 보고 중고 거래의 변화와 이유를 설명하고, 중고 거래가 사회에 미치는 영향에 대해 의견을 말씀해 주십시오.",
    "이 자료는 중고 거래 앱 이용자 수의 변화와 중고 거래를 하는 이유를 보여 줍니다. 이용자 수는 2018년 300만 명에서 2021년 1,500만 명으로 다섯 배나 늘었고, 2025년에는 2,200만 명에 이르렀습니다. 중고 거래를 하는 이유로는 돈을 아낄 수 있어서라는 응답이 52%로 가장 많았고, 물건을 버리기 아까워서가 31%, 환경 보호를 위해서가 17%였습니다. 저는 중고 거래가 사회에 긍정적인 영향을 준다고 생각합니다. 무엇보다 쓸 수 있는 물건이 버려지지 않고 다시 쓰이기 때문에 쓰레기가 줄어듭니다. 또 같은 동네 사람들끼리 직접 만나서 거래하다 보니 이웃 간의 교류도 생깁니다. 다만 사기 피해도 늘고 있으므로 앱 회사가 판매자를 확인하는 시스템을 강화하고, 이용자들도 안전한 결제 방법을 이용해야 할 것입니다.",
  ),
  data(
    2,
    "tujuan wisatawan asing",
    "[Grafik batang] 〈외국인 관광객의 한국 방문 목적〉\n2015년: 쇼핑 62% / 한국 음식 20% / 한류 콘텐츠 체험 10% / 기타 8%\n2025년: 쇼핑 35% / 한국 음식 30% / 한류 콘텐츠 체험 27% / 기타 8%",
    "한국을 찾는 외국인 관광객의 방문 목적이 바뀌고 있습니다. 자료를 보고 변화를 설명하고, 그 원인과 앞으로 관광 산업이 나아가야 할 방향을 말씀해 주십시오.",
    "이 자료는 외국인 관광객의 한국 방문 목적이 2015년과 2025년 사이에 어떻게 달라졌는지 보여 줍니다. 2015년에는 쇼핑이 62%로 압도적으로 많았지만 2025년에는 35%로 크게 줄었습니다. 반면 한국 음식은 20%에서 30%로, 한류 콘텐츠 체험은 10%에서 27%로 늘었습니다. 이렇게 변화한 원인은 드라마, 영화, 음악 같은 한국 콘텐츠가 전 세계에 알려지면서 관광객들이 물건을 사는 것보다 직접 경험하는 것을 더 중요하게 생각하게 되었기 때문입니다. 따라서 앞으로 관광 산업은 체험 중심으로 바뀌어야 한다고 생각합니다. 예를 들어 전통 음식을 직접 만들어 보는 프로그램이나 드라마 촬영지를 연결한 여행 코스를 개발할 수 있습니다. 또한 서울뿐만 아니라 지방의 특색 있는 문화도 소개해서 관광객이 여러 지역을 방문하도록 해야 합니다.",
  ),
  data(
    3,
    "angka kelahiran",
    "[Grafik garis] 〈합계 출산율 (여성 1명이 평생 낳을 것으로 예상되는 아이 수)〉\n2000년 1.48명 → 2010년 1.23명 → 2020년 0.84명 → 2024년 0.75명\n[Kotak] 〈출산을 망설이는 이유 (20~30대 응답)〉 양육비·교육비 부담 / 일과 육아 병행의 어려움 / 높은 집값",
    "한국의 출산율이 계속 낮아지고 있습니다. 자료를 보고 출산율의 변화와 그 원인을 설명하고, 이 문제가 사회에 미칠 영향과 해결 방안에 대한 의견을 말씀해 주십시오.",
    "이 자료는 한국의 합계 출산율 변화와 젊은 세대가 출산을 망설이는 이유를 보여 줍니다. 합계 출산율은 2000년 1.48명에서 2010년 1.23명, 2020년 0.84명으로 계속 떨어졌고 2024년에는 0.75명까지 낮아졌습니다. 20대와 30대가 출산을 망설이는 이유로는 양육비와 교육비 부담, 일과 육아를 함께하기 어려운 환경, 그리고 높은 집값이 꼽혔습니다. 이러한 저출산 현상이 계속되면 일할 수 있는 인구가 줄어 경제 성장이 느려지고, 노인을 부양해야 하는 젊은 세대의 부담도 커질 것입니다. 그렇기 때문에 이 문제는 개인의 선택이 아니라 사회 전체가 함께 해결해야 할 과제라고 생각합니다. 우선 부모가 눈치 보지 않고 육아 휴직을 쓸 수 있도록 기업 문화를 바꿔야 합니다. 또한 공공 어린이집을 늘리고 신혼부부에게 저렴한 주택을 공급하는 정책도 필요합니다. 단순히 돈을 지원하는 것보다 아이를 키우기 좋은 환경을 만드는 것이 근본적인 해결책이 될 것입니다.",
  ),
  data(
    3,
    "mesin pemesanan mandiri",
    "[Grafik batang] 〈음식점 무인 주문기(키오스크) 설치 대수〉\n2019년 5천 대 → 2022년 2만 1천 대 → 2025년 4만 5천 대\n[Survei] 〈키오스크 이용이 어렵다고 답한 비율〉 20대 4% / 40대 12% / 60대 이상 54%",
    "식당이나 카페에서 무인 주문기를 쉽게 볼 수 있게 되었습니다. 자료를 보고 현황을 설명하고, 무인 주문기 확산의 장단점과 함께 필요한 노력에 대해 의견을 말씀해 주십시오.",
    "이 자료는 음식점에 설치된 무인 주문기, 즉 키오스크의 수와 연령별 이용 어려움을 보여 줍니다. 키오스크는 2019년 5천 대에서 2022년 2만 1천 대, 2025년에는 4만 5천 대로 6년 만에 아홉 배 가까이 늘었습니다. 그런데 키오스크 이용이 어렵다고 답한 비율은 20대가 4%, 40대가 12%인 반면 60대 이상은 54%로 절반이 넘었습니다. 키오스크는 가게 입장에서는 인건비를 줄일 수 있고, 손님 입장에서도 기다리는 시간이 짧아지며 메뉴를 천천히 고를 수 있다는 장점이 있습니다. 하지만 자료에서 보듯이 노인들은 음식을 주문하는 일조차 어려워지고 있습니다. 이는 단순한 불편을 넘어 일상생활에서 소외되는 문제로 이어질 수 있습니다. 따라서 키오스크의 글씨를 크게 하고 단계를 줄여 누구나 쉽게 쓸 수 있도록 설계해야 합니다. 또한 키오스크가 있더라도 직원에게 직접 주문할 수 있는 창구를 남겨 두는 것이 필요하다고 생각합니다.",
  ),
  data(
    3,
    "gelas sekali pakai",
    "[Grafik garis] 〈카페 일회용 컵 사용량 (연간)〉\n2017년 61억 개 → 2021년 102억 개 → 2025년 84억 개\n[Kotak] 〈관련 정책〉 2022년부터 일부 지역에서 일회용 컵 보증금제 시행 / 개인 컵 사용 시 300원 할인",
    "카페에서 사용하는 일회용 컵이 환경 문제가 되고 있습니다. 자료를 보고 일회용 컵 사용량의 변화를 설명하고, 사용량을 더 줄이기 위한 방안에 대해 의견을 말씀해 주십시오.",
    "이 자료는 카페에서 1년 동안 사용하는 일회용 컵의 양과 관련 정책을 보여 줍니다. 일회용 컵 사용량은 2017년 61억 개에서 2021년 102억 개로 크게 늘었습니다. 카페 수가 늘어나고 포장 주문이 많아진 것이 원인으로 보입니다. 그러나 2025년에는 84억 개로 다소 줄었습니다. 2022년부터 일부 지역에서 보증금제를 시행하고, 개인 컵을 쓰면 300원을 할인해 주는 등의 정책이 효과를 거둔 것으로 볼 수 있습니다. 하지만 여전히 1년에 80억 개가 넘는 컵이 버려지고 있는 만큼 더 적극적인 노력이 필요합니다. 우선 보증금제를 전국으로 확대해서 컵을 반납하는 것이 습관이 되도록 해야 합니다. 또한 매장 안에서는 다회용 컵만 사용하도록 하는 규정을 철저하게 지켜야 합니다. 무엇보다 소비자 스스로 개인 컵을 들고 다니는 작은 실천이 가장 중요하다고 생각합니다.",
  ),
];

// ================= 6. 의견 제시하기 =================

const opinions: Question[] = [
  opinion(
    1,
    "bepergian sendiri atau bersama",
    "여행을 혼자 가는 것을 좋아하는 사람도 있고, 다른 사람과 함께 가는 것을 좋아하는 사람도 있습니다. 여러분은 어떤 여행을 더 좋아합니까? 그 이유를 두 가지 말씀해 주십시오.",
    "저는 혼자 하는 여행보다 친구나 가족과 함께하는 여행을 더 좋아합니다. 첫 번째 이유는 즐거운 순간을 함께 나눌 수 있기 때문입니다. 아름다운 경치를 보거나 맛있는 음식을 먹을 때 옆에 있는 사람과 이야기하면 그 기쁨이 두 배가 됩니다. 나중에 함께 사진을 보면서 추억을 이야기할 수도 있습니다. 두 번째 이유는 더 안전하고 편하기 때문입니다. 낯선 곳에서 길을 잃거나 몸이 아플 때 함께 간 사람이 있으면 큰 도움이 됩니다. 또 숙박비나 교통비를 나누어 낼 수 있어서 돈도 아낄 수 있습니다. 물론 혼자 여행하면 일정을 자유롭게 정할 수 있다는 장점도 있습니다. 하지만 저는 여행에서 가장 중요한 것은 함께 만든 추억이라고 생각합니다.",
  ),
  opinion(
    1,
    "kota besar atau kota kecil",
    "대도시에서 사는 것과 작은 도시에서 사는 것 중에서 어느 쪽이 더 좋다고 생각합니까? 자신의 생각과 이유를 말씀해 주십시오.",
    "저는 대도시보다 작은 도시에서 사는 것이 더 좋다고 생각합니다. 첫째, 작은 도시는 생활비가 적게 듭니다. 대도시는 집값이 너무 비싸서 월급의 많은 부분을 집세로 내야 합니다. 그러나 작은 도시에서는 같은 돈으로 더 넓고 좋은 집에서 살 수 있습니다. 둘째, 작은 도시는 생활이 여유롭습니다. 출퇴근 시간에 길이 많이 막히지 않고 공기도 깨끗합니다. 그래서 퇴근 후에 가족과 보내는 시간이나 운동하는 시간이 더 많아집니다. 물론 대도시에는 큰 병원과 문화 시설이 많다는 장점이 있습니다. 하지만 요즘은 교통이 편리해져서 필요할 때 대도시에 다녀오는 것도 어렵지 않습니다. 그래서 저는 작은 도시의 삶이 더 행복하다고 생각합니다.",
  ),
  opinion(
    1,
    "hal terpenting dalam kehidupan kampus",
    "대학 생활에서 가장 중요한 것은 무엇이라고 생각합니까? 한 가지를 고르고, 그렇게 생각하는 이유를 말씀해 주십시오.",
    "저는 대학 생활에서 가장 중요한 것은 다양한 경험을 해 보는 것이라고 생각합니다. 물론 대학생에게 공부는 기본입니다. 하지만 수업만 듣고 시험공부만 한다면 대학 생활의 큰 기회를 놓치는 것입니다. 대학에는 동아리, 봉사 활동, 교환 학생 프로그램 같은 다양한 기회가 있습니다. 이런 활동을 통해 여러 사람을 만나고 새로운 일에 도전하다 보면 자신이 정말 좋아하는 일이 무엇인지 알게 됩니다. 저도 1학년 때 한국어 동아리에 들어간 것이 계기가 되어 지금 한국 회사에 취업하려고 준비하고 있습니다. 또한 사회에 나가면 이렇게 자유롭게 도전할 수 있는 시간이 많지 않습니다. 그래서 대학 시절에 다양한 경험을 쌓는 것이 앞으로의 인생에 가장 큰 도움이 될 것이라고 생각합니다.",
  ),
  opinion(
    1,
    "kebiasaan sehat",
    "건강하게 살기 위해 가장 중요한 습관은 무엇이라고 생각합니까? 자신의 생각을 이유와 함께 말씀해 주십시오.",
    "저는 건강을 위해 가장 중요한 습관은 충분히 자는 것이라고 생각합니다. 많은 사람들이 건강을 위해 운동이나 음식에 신경을 쓰지만 잠은 쉽게 줄입니다. 그러나 잠이 부족하면 아무리 좋은 음식을 먹어도 몸이 제대로 회복되지 않습니다. 첫째, 잠을 충분히 자야 피로가 풀리고 면역력이 높아집니다. 실제로 저도 시험 기간에 잠을 줄였더니 감기에 자주 걸렸습니다. 둘째, 잠은 마음의 건강에도 중요합니다. 잠을 못 자면 쉽게 짜증이 나고 집중력도 떨어집니다. 그래서 저는 매일 같은 시간에 자고 자기 전에는 휴대폰을 보지 않으려고 노력합니다. 충분한 잠이야말로 돈이 들지 않는 가장 좋은 건강 습관이라고 생각합니다.",
  ),
  opinion(
    2,
    "media sosial dan pertemanan",
    "SNS를 통해 많은 사람들과 쉽게 소통할 수 있게 되었지만, SNS가 오히려 사람들을 외롭게 만든다는 의견도 있습니다. SNS가 인간관계에 미치는 영향에 대해 어떻게 생각하십니까? 근거를 들어 말씀해 주십시오.",
    "저는 SNS가 인간관계를 넓혀 주기는 하지만, 관계를 깊게 만드는 데에는 한계가 있다고 생각합니다. 먼저 SNS의 긍정적인 면도 분명히 있습니다. 멀리 사는 친구나 가족의 소식을 쉽게 알 수 있고, 같은 관심사를 가진 사람들을 새로 만날 수도 있습니다. 그러나 SNS가 사람들을 외롭게 만든다는 의견에도 공감합니다. 첫째, SNS에는 대부분 다른 사람들의 행복한 순간만 올라옵니다. 그것을 보면서 자신의 삶과 비교하다 보면 상대적으로 초라하다고 느끼기 쉽습니다. 둘째, 좋아요를 누르는 것으로 연락을 대신하게 되면서 실제로 마음을 나누는 대화는 줄어듭니다. 그래서 친구는 많은데 정작 힘들 때 이야기할 사람은 없다고 느끼는 것입니다. 따라서 SNS는 관계를 시작하는 도구로 활용하되, 소중한 사람과는 직접 만나거나 전화로 대화하는 시간을 일부러 만들어야 한다고 생각합니다.",
  ),
  opinion(
    2,
    "memilih pekerjaan",
    "직장을 선택할 때 높은 월급이 더 중요하다는 사람도 있고, 자신의 적성과 흥미가 더 중요하다는 사람도 있습니다. 여러분은 어떻게 생각하십니까? 자신의 의견을 이유와 함께 말씀해 주십시오.",
    "저는 직장을 선택할 때 월급보다 적성과 흥미가 더 중요하다고 생각합니다. 물론 월급은 생활을 유지하는 데 꼭 필요하기 때문에 무시할 수 없습니다. 하지만 장기적으로 보면 적성에 맞는 일을 하는 것이 더 큰 만족을 줍니다. 첫째, 우리는 하루의 대부분을 직장에서 보냅니다. 월급이 아무리 많아도 하는 일이 재미없고 맞지 않으면 매일 출근하는 것이 괴로울 것입니다. 실제로 연봉이 높은 회사에 들어갔다가 일 년도 안 돼 그만두는 사람도 많습니다. 둘째, 자신이 좋아하는 일을 하면 더 열심히 하게 되고 실력도 빨리 늡니다. 그러면 결국 인정을 받아 월급도 자연스럽게 오르게 됩니다. 따라서 당장의 월급보다는 오래 즐겁게 할 수 있는 일을 선택하는 것이 더 현명하다고 생각합니다.",
  ),
  opinion(
    2,
    "menilai siswa",
    "학생을 평가할 때 시험 성적만으로 평가하는 것이 공정하다는 의견도 있고, 다양한 활동을 함께 평가해야 한다는 의견도 있습니다. 여러분의 생각은 어떻습니까? 근거를 들어 말씀해 주십시오.",
    "저는 학생을 평가할 때 시험 성적뿐만 아니라 다양한 활동을 함께 평가해야 한다고 생각합니다. 시험은 모든 학생이 같은 문제를 같은 조건에서 풀기 때문에 공정해 보입니다. 하지만 시험 성적만으로는 학생이 가진 능력을 다 알 수 없습니다. 첫째, 시험은 주로 암기력과 문제 푸는 속도를 측정합니다. 그러나 사회에서 필요한 협동심, 창의력, 의사소통 능력은 시험지로 확인하기 어렵습니다. 둘째, 시험 성적만 중요해지면 학생들은 점수를 올리기 위한 공부만 하게 됩니다. 그러면 스스로 궁금한 것을 탐구하는 즐거움을 잃게 됩니다. 물론 활동 평가에는 평가자의 주관이 들어갈 수 있다는 문제가 있습니다. 그래서 평가 기준을 미리 분명하게 공개하고 여러 교사가 함께 평가하는 방식으로 공정성을 높여야 한다고 생각합니다.",
  ),
  opinion(
    3,
    "zona bebas anak",
    "최근 일부 식당과 카페에서 어린이의 출입을 금지하는 이른바 노키즈존을 운영하고 있습니다. 영업의 자유라는 의견과 차별이라는 의견이 맞서고 있는데요. 노키즈존에 대한 자신의 생각을 근거를 들어 말씀해 주십시오.",
    "저는 노키즈존을 운영하는 업주의 입장은 이해하지만 사회 전체로 보면 바람직하지 않다고 생각합니다. 아이들이 뛰어다니다가 다치거나 다른 손님에게 피해를 주는 경우가 있고, 그 책임을 업주가 지기도 하기 때문에 이런 결정을 내린 사정은 이해가 됩니다. 그러나 노키즈존에는 두 가지 문제가 있습니다. 첫째, 일부의 잘못을 이유로 특정 나이 집단 전체를 배제한다는 점에서 차별이 될 수 있습니다. 소란을 피우는 어른 손님이 있다고 해서 모든 어른의 출입을 막지는 않습니다. 둘째, 아이와 함께 갈 수 있는 공간이 줄어들면 부모들은 사회에서 점점 고립되고, 이는 아이를 키우기 어려운 사회라는 인식을 더욱 강하게 만듭니다. 따라서 출입을 일률적으로 금지하기보다는 매장 안에서 지켜야 할 예절을 분명히 안내하고, 이를 지키지 않을 때 보호자에게 책임을 묻는 방식이 더 합리적이라고 생각합니다.",
  ),
  opinion(
    3,
    "kebun binatang",
    "동물원이 멸종 위기 동물을 보호하고 교육에 도움이 된다는 의견이 있는 반면, 동물을 좁은 공간에 가두는 것은 비윤리적이라는 의견도 있습니다. 동물원의 필요성에 대해 어떻게 생각하십니까? 자신의 의견을 근거를 들어 말씀해 주십시오.",
    "저는 동물원이 앞으로도 필요하다고 생각하지만, 지금과 같은 형태는 바뀌어야 한다고 봅니다. 동물원이 필요한 이유는 무엇보다 멸종 위기 동물을 보호하는 역할 때문입니다. 서식지가 빠르게 파괴되는 상황에서 일부 동물은 동물원의 보호와 번식 프로그램이 없었다면 이미 사라졌을 것입니다. 또한 아이들이 동물을 직접 보며 생명의 소중함을 배우는 교육적 효과도 무시할 수 없습니다. 그러나 동물을 단순히 구경거리로 좁은 우리에 가두는 것은 분명히 문제가 있습니다. 좁은 공간에서 같은 행동을 반복하는 등 스트레스 증상을 보이는 동물도 많습니다. 따라서 동물원은 전시보다 보호와 연구를 중심으로 운영되어야 합니다. 동물의 습성에 맞는 넓은 공간을 마련하고, 동물을 이용한 공연 같은 프로그램은 없애야 합니다. 이렇게 운영 방식을 바꾼다면 동물원은 사람과 동물 모두에게 의미 있는 공간이 될 수 있다고 생각합니다.",
  ),
  opinion(
    3,
    "kerja empat hari seminggu",
    "일주일에 4일만 일하는 주 4일 근무제를 도입하자는 주장이 나오고 있습니다. 근로자의 삶의 질이 높아진다는 기대도 있지만, 생산성과 비용에 대한 우려도 있습니다. 주 4일 근무제에 대한 자신의 의견을 근거를 들어 말씀해 주십시오.",
    "저는 주 4일 근무제를 단계적으로 도입해야 한다고 생각합니다. 먼저 주 4일 근무제의 가장 큰 장점은 근로자의 삶의 질이 높아진다는 것입니다. 쉬는 날이 하루 늘어나면 충분히 휴식을 취하고 가족과 시간을 보내거나 자기 계발을 할 수 있습니다. 이렇게 재충전한 근로자는 일하는 날에 더 높은 집중력을 발휘하기 때문에 생산성이 오히려 높아질 수도 있습니다. 그러나 모든 업종에 같은 방식을 적용하기는 어렵습니다. 병원이나 공장처럼 사람이 계속 있어야 하는 곳은 인력을 더 뽑아야 해서 비용 부담이 커지고, 중소기업은 이를 감당하기 힘들 수 있습니다. 따라서 사무직처럼 도입이 쉬운 분야부터 시작하고, 중소기업에는 정부가 일정 기간 비용을 지원하는 방식이 현실적이라고 생각합니다. 이렇게 단계적으로 효과를 확인하면서 확대해 나가야 부작용을 줄일 수 있을 것입니다.",
  ),
];

export const topikSpeakingBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...answers, ...roles, ...stories, ...talks, ...datas, ...opinions],
  taskGroups: [
    { name: "초급 (soal 1–2)", tasks: [T1, T2] },
    { name: "중급 (soal 3–4)", tasks: [T3, T4] },
    { name: "고급 (soal 5–6)", tasks: [T5, T6] },
    { name: "Latihan tambahan", tasks: [EXPR] },
  ],
};
