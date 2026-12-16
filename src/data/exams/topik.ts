import type { Exam } from "./types";
import { gap, mc } from "./build";
import { answer, data, EXPR, opinion, role, story, talk } from "./bank/topik-speaking";

/**
 * TOPIK II (level 3 sampai 6). Struktur dari NIIED/topik.go.kr untuk versi
 * kertas; soal latihan ditulis sendiri meniru jenis tugas aslinya.
 */

export const topik2: Exam = {
  id: "topik-2",
  lang: "korea",
  name: "TOPIK II",
  fullName: "한국어능력시험 (Test of Proficiency in Korean) II",
  org: "National Institute for International Education (NIIED), Korea",
  level: "TOPIK II: level 3 sampai 6",
  about:
    "Ujian bahasa Korea tingkat menengah dan lanjut. Level 3 dan 4 sering disyaratkan untuk masuk universitas di Korea, sedangkan level 5 dan 6 dipakai untuk pascasarjana, pekerjaan profesional, dan penerjemahan. Berbeda dari TOPIK I, ada bagian menulis.",
  note: "Versi berbasis internet (TOPIK IBT) dan TOPIK berbicara (말하기) diselenggarakan terpisah dengan format sendiri; angka di bawah untuk TOPIK II versi kertas.",
  format: [
    { name: "듣기 Menyimak", time: "60 menit", items: "50 soal", tasks: "Memilih tanggapan, gagasan utama, isi wawancara, berita, dan kuliah" },
    { name: "쓰기 Menulis", time: "50 menit", items: "4 soal", tasks: "51–52 melengkapi kalimat, 53 mendeskripsikan grafik (200–300 자), 54 esai pendapat (600–700 자)" },
    { name: "읽기 Membaca", time: "70 menit", items: "50 soal", tasks: "Rumpang, topik, urutan kalimat, tujuan dan sikap penulis, teks panjang" },
  ],
  scoring: [
    "Setiap bagian bernilai 100, total 300.",
    "Level 3: minimal 120. Level 4: minimal 150. Level 5: minimal 190. Level 6: minimal 230.",
    "Menyimak dan menulis diujikan dalam sesi pertama (110 menit), membaca di sesi kedua (70 menit).",
  ],
  tips: [
    "Soal 54 dinilai dari isi, susunan, dan bahasa. Pakai gaya tulis -다/-ㄴ다, bukan -요.",
    "Untuk soal 53, sebutkan semua angka penting dari grafik dan tutup dengan kesimpulan satu kalimat.",
    "Di bagian membaca, jawab soal pendek lebih dulu agar waktu cukup untuk teks panjang di akhir.",
  ],
  official: { label: "topik.go.kr", url: "https://www.topik.go.kr" },
  sources: [
    { label: "TOPIK: Ujian dan sistem penilaian", url: "https://www.topik.go.kr/TWGUIDE/TWGUIDE0010.do" },
    { label: "KAIST Language Center: struktur TOPIK", url: "https://lang.kaist.ac.kr/pages/view/lang_03_02?lang=en" },
  ],
  parts: [
    {
      id: "listening",
      section: "듣기",
      title: "Menyimak",
      instructions: "Dengarkan, lalu pilih jawaban yang paling tepat.",
      minutes: 6,
      questions: [
        mc({
          task: "알맞은 대답",
          audio: "이번 주말에 같이 등산 갈래요?",
          prompt: "Pilih tanggapan yang paling tepat.",
          opts: ["좋아요. 몇 시에 만날까요?", "네, 등산을 했어요.", "아니요, 산이 높아요.", "주말에 가 봤어요."],
        }),
        mc({
          task: "중심 생각",
          audio: "여자: 요즘 점심시간에 운동하는 직원들이 많아졌대요. 남자: 저도 해 봤는데 오후에 덜 피곤하더라고요. 짧은 시간이라도 꾸준히 하는 게 중요한 것 같아요.",
          prompt: "남자의 중심 생각으로 알맞은 것을 고르십시오.",
          opts: ["짧게라도 꾸준히 운동하는 것이 중요하다.", "점심은 꼭 먹어야 한다.", "운동은 아침에 하는 것이 좋다.", "회사에서 운동하면 안 된다."],
        }),
        mc({
          task: "듣기: 내용과 같은 것 고르기",
          audio:
            "남자: 우리 시는 다음 달부터 음식물 쓰레기를 무게에 따라 요금을 받기로 했습니다. 쓰레기를 많이 버리는 가정은 요금을 더 내고, 적게 버리는 가정은 덜 내게 됩니다. 시는 이 제도로 음식물 쓰레기가 20% 정도 줄어들 것으로 기대하고 있습니다.",
          prompt: "들은 내용과 같은 것을 고르십시오.",
          opts: ["음식물 쓰레기 요금은 무게에 따라 달라진다.", "이 제도는 이미 시작되었다.", "모든 가정이 같은 요금을 낸다.", "쓰레기가 두 배로 줄어들 것이다."],
        }),
      ],
    },
    {
      id: "writing",
      section: "쓰기",
      title: "Menulis",
      instructions: "Kerjakan tugas menulis. Panjang dihitung dalam karakter (자), termasuk spasi, seperti di lembar 원고지.",
      minutes: 35,
      questions: [
        {
          type: "write",
          task: "51. 문장 완성",
          passage: "〈알림〉\n이번 주 토요일에 아파트 엘리베이터를 점검합니다.\n점검 시간에는 엘리베이터를 ( ㉠ ).\n불편하시더라도 계단을 ( ㉡ ).\n관리사무소",
          prompt: "Isi ㉠ dan ㉡ dengan kalimat yang sesuai. Tulis keduanya, dipisah baris baru.",
          unit: "karakter",
          minWords: 10,
          maxWords: 60,
          minutes: 4,
          checklist: ["㉠ menyatakan lift tidak bisa dipakai.", "㉡ meminta warga memakai tangga dengan sopan.", "Gaya bahasa pengumuman yang formal (-ㅂ니다/-십시오)."],
          model: "㉠ 이용하실 수 없습니다\n㉡ 이용해 주시기 바랍니다",
        },
        {
          type: "write",
          task: "53. 그래프 설명",
          prompt: "Tulis 200–300 자 yang menjelaskan hasil survei berikut. Jangan menulis judul.",
          table: [
            ["20대가 여가 시간에 하는 활동", "2015년", "2025년"],
            ["운동", "18%", "31%"],
            ["영상 시청", "35%", "28%"],
            ["독서", "15%", "9%"],
          ],
          unit: "karakter",
          minWords: 200,
          maxWords: 300,
          minutes: 12,
          checklist: ["Pembuka: siapa yang disurvei dan tentang apa.", "Semua angka penting disebut, termasuk naik atau turun.", "Penutup berupa kesimpulan singkat.", "Gaya tulis -다/-ㄴ다."],
          model:
            "20대를 대상으로 여가 시간에 하는 활동을 조사한 결과, 10년 사이에 큰 변화가 나타났다. 운동을 한다는 응답은 2015년 18%에서 2025년 31%로 크게 증가했다. 반면 영상 시청은 35%에서 28%로, 독서는 15%에서 9%로 감소했다. 이를 통해 20대가 여가 시간에 건강을 위한 활동을 점점 더 중요하게 생각한다는 것을 알 수 있다.",
        },
        {
          type: "write",
          task: "54. 의견 쓰기",
          prompt:
            "다음을 주제로 하여 자신의 생각을 600~700자로 쓰십시오.\n「온라인 수업은 대면 수업을 대신할 수 있는가?」\n• 온라인 수업의 장점은 무엇인가?\n• 온라인 수업의 한계는 무엇인가?\n• 앞으로 수업은 어떤 방향으로 가야 하는가?",
          unit: "karakter",
          minWords: 600,
          maxWords: 700,
          minutes: 30,
          checklist: ["Menjawab ketiga pertanyaan secara berurutan.", "Pendahuluan, isi, dan kesimpulan jelas.", "Memakai penghubung (먼저, 그러나, 따라서).", "Gaya tulis -다/-ㄴ다 secara konsisten."],
        },
      ],
    },
    {
      id: "reading",
      section: "읽기",
      title: "Membaca",
      instructions: "Baca, lalu pilih jawaban yang paling tepat.",
      minutes: 10,
      questions: [
        mc({ task: "빈칸 채우기", prompt: "갑자기 비가 많이 오는 바람에 (　).", opts: ["야외 공연이 취소되었다", "날씨가 아주 맑았다", "우산을 팔지 않았다", "공원에 사람이 많아졌다"], explain: "-는 바람에 = karena (akibat yang tidak diharapkan)." }),
        mc({ task: "비슷한 의미", prompt: "회의에 늦지 않으려고 택시를 탔다. 「-으려고」와 의미가 비슷한 것은?", opts: ["-기 위해서", "-는 바람에", "-더라도", "-자마자"] }),
        {
          type: "order",
          task: "순서대로 나열",
          prompt: "Urutkan kalimat-kalimat berikut.",
          items: [
            "최근 혼자 밥을 먹는 사람이 늘고 있다.",
            "이에 따라 1인용 좌석을 마련한 식당도 많아졌다.",
            "이런 식당에서는 다른 사람의 눈치를 보지 않고 편하게 식사할 수 있다.",
            "그래서 혼자 사는 직장인들에게 특히 인기가 많다.",
          ],
          joiner: " ",
        },
        gap({
          task: "빈칸 채우기 (글)",
          prompt: "Pilih ungkapan yang paling tepat untuk rumpang.",
          text: "많은 사람들이 실패를 두려워한다. 그러나 실패는 성공으로 가는 과정의 일부이다. 실패를 통해 우리는 무엇이 부족했는지 깨닫고 [0]. 따라서 실패를 피하기보다는 실패에서 배우려는 태도가 필요하다.",
          gaps: [["다음에는 더 나은 방법을 찾을 수 있다", "다시는 도전하지 않게 된다", "다른 사람을 탓하게 된다", "성공을 포기하게 된다"]],
        }),
        mc({
          task: "필자의 태도",
          passage:
            "최근 일부 학교에서 수업 시간에 스마트폰 사용을 전면 금지하고 있다. 집중력을 높이기 위한 조치라는 점은 이해할 수 있다. 그러나 스마트폰은 이미 중요한 학습 도구가 되었다. 무조건 금지하기보다는 언제, 어떻게 사용해야 하는지를 가르치는 것이 더 현실적인 교육일 것이다.",
          prompt: "스마트폰 사용 전면 금지에 대한 필자의 태도로 알맞은 것을 고르십시오.",
          opts: ["비판적이다", "전적으로 찬성한다", "무관심하다", "감사해한다"],
          explain: "Penulis memahami tujuannya, tetapi menilai larangan total kurang tepat: sikap kritis.",
        }),
      ],
    },
  ],
};

/* ---------------------------------------------------------------- Latihan tambahan */

topik2.parts.push({
  id: "deo",
  section: "듣기 · 읽기",
  title: "Latihan tambahan",
  instructions: "Dengarkan atau baca, lalu pilih jawaban.",
  minutes: 8,
  questions: [
    mc({
      task: "남자/여자가 할 행동",
      audio: "여자: 회의 자료 다 준비됐어요? 남자: 네, 그런데 프린터가 고장 나서 아직 못 뽑았어요. 여자: 그럼 3층 사무실 프린터를 쓰세요. 남자: 아, 그럴게요. 지금 바로 올라갈게요.",
      prompt: "남자가 이어서 할 행동으로 알맞은 것을 고르십시오.",
      opts: ["3층에 가서 자료를 인쇄한다.", "프린터를 고친다.", "회의에 들어간다.", "자료를 다시 만든다."],
    }),
    mc({
      task: "중심 생각",
      audio: "남자: 요즘 아이들한테 일찍부터 영어를 가르치는 집이 많더라고요. 여자: 그렇죠. 그런데 저는 외국어보다 모국어로 생각하고 표현하는 힘을 먼저 키우는 게 더 중요하다고 봐요.",
      prompt: "여자의 중심 생각으로 알맞은 것을 고르십시오.",
      opts: ["모국어 능력을 먼저 키워야 한다.", "영어는 일찍 배울수록 좋다.", "아이들은 외국어를 싫어한다.", "학원은 필요 없다."],
    }),
    mc({ task: "빈칸 채우기", prompt: "열심히 준비한 (　) 시험에서 좋은 결과를 얻었다.", opts: ["덕분에", "탓에", "대신에", "김에"], explain: "-ㄴ 덕분에 = berkat (sebab positif)." }),
    mc({
      task: "글의 주제",
      passage: "최근 반려동물을 키우는 1인 가구가 늘면서 반려동물 관련 산업도 빠르게 성장하고 있다. 사료와 용품은 물론, 반려동물 호텔과 보험, 장례 서비스까지 등장했다.",
      prompt: "이 글의 주제로 알맞은 것을 고르십시오.",
      opts: ["반려동물 관련 산업의 성장", "1인 가구의 어려움", "반려동물 보험의 문제점", "사료 가격의 상승"],
    }),
    mc({
      task: "내용 일치",
      passage: "○○시는 다음 달부터 65세 이상 노인에게 버스 요금을 받지 않기로 했다. 다만 출퇴근 시간인 오전 7시부터 9시까지는 기존 요금을 내야 한다.",
      prompt: "글의 내용과 같은 것을 고르십시오.",
      opts: ["노인도 출근 시간에는 요금을 낸다.", "모든 시민의 버스 요금이 무료가 된다.", "이 제도는 이미 시행되고 있다.", "노인은 하루 종일 요금을 낸다."],
    }),
  ],
});

/* ---------------------------------------------------------------- TOPIK 말하기 평가 */

/**
 * TOPIK Speaking. Jenis soal, lama ujian, skala level, dan masa berlaku dari
 * leaflet resmi NIIED (TOPIK IBT 2025). topik.go.kr tidak bisa dibuka otomatis,
 * jadi waktu persiapan dan bicara per soal serta bobot nilai diambil dari contoh
 * soal di situs panduan (lihat `sources`). Soal latihan ditulis sendiri meniru
 * jenis tugas aslinya, bukan salinan soal contoh resmi; pembantu soal dan bank
 * ada di ./bank/topik-speaking.ts.
 */

const setInstructions =
  "Enam soal sesuai urutan ujian. Putar audionya, pakai waktu persiapan untuk mencatat kata kunci, lalu bicara sampai waktu hampir habis. Gambar di ujian asli diganti deskripsi tertulis. Nilai sendiri dengan checklist setelah menjawab.";

export const topikSpeaking: Exam = {
  id: "topik-speaking",
  lang: "korea",
  name: "TOPIK Speaking",
  fullName: "한국어능력시험 말하기 평가 (TOPIK Speaking)",
  org: "National Institute for International Education (NIIED), Korea",
  level: "Satu ujian untuk level 1 sampai 6 (skor 0–200)",
  about:
    "Ujian berbicara bahasa Korea dari NIIED, dikerjakan di komputer (IBT): kamu mendengar soal lewat headset, menjawab ke mikrofon, dan rekamanmu dinilai. Ada 6 soal dalam 30 menit, makin sulit dari 초급 ke 고급, dan levelmu ditentukan dari skor. TOPIK 말하기 adalah ujian terpisah dari TOPIK I dan TOPIK II: daftarnya sendiri, nilainya sendiri, dan hasilnya tidak menambah atau mengubah level TOPIK I/II. Kampus dan perusahaan yang meminta TOPIK biasanya tetap meminta TOPIK I/II; nilai 말하기 jadi bukti tambahan bahwa kamu bisa berbicara, bukan pengganti.",
  note: "Format dirangkum dari leaflet resmi NIIED 2025 dan contoh soal di situs panduan, karena topik.go.kr tidak bisa dibuka otomatis. Waktu persiapan dan bicara per soal serta bobot nilai berasal dari sumber sekunder; sumber yang kami buka tidak memberi label tingkat untuk soal 2, jadi di sini dikelompokkan ke 초급. Menurut leaflet 2025, ujian ini hanya diadakan di Korea; cek jadwal dan aturan terbaru di topik.go.kr sebelum mendaftar.",
  format: [
    { name: "1. 질문에 대답하기", time: "Persiapan 20 detik, bicara 30 detik", items: "1 soal · 초급", tasks: "Menjawab pertanyaan sehari-hari tentang diri sendiri: kebiasaan, hobi, keluarga" },
    { name: "2. 그림 보고 역할 수행하기", time: "Persiapan 30 detik, bicara 40 detik", items: "1 soal · 초급", tasks: "Berperan dalam situasi di gambar: memesan, meminta, menjelaskan masalah" },
    { name: "3. 그림 보고 이야기하기", time: "Persiapan 40 detik, bicara 60 detik", items: "1 soal · 중급", tasks: "Menceritakan rangkaian gambar (biasanya empat) secara berurutan" },
    { name: "4. 대화 완성하기", time: "Persiapan 40 detik, bicara 60 detik", items: "1 soal · 중급", tasks: "Mendengar percakapan, lalu melanjutkannya sebagai salah satu pembicara: menanggapi, menolak dengan sopan, mengusulkan" },
    { name: "5. 자료 해석하기", time: "Persiapan 70 detik, bicara 80 detik", items: "1 soal · 고급", tasks: "Menjelaskan grafik atau data, lalu menafsirkan sebab, dampak, atau usulan" },
    { name: "6. 의견 제시하기", time: "Persiapan 70 detik, bicara 80 detik", items: "1 soal · 고급", tasks: "Menyampaikan pendapat tentang isu sosial dengan alasan dan contoh" },
  ],
  scoring: [
    "Skor 0–200. Level 1: 20–49, level 2: 50–89, level 3: 90–109, level 4: 110–129, level 5: 130–159, level 6: 160–200. Di bawah 20 tidak mendapat level.",
    "Jawaban dinilai dari isi dan pelaksanaan tugas (sesuai perintah, runtut, padu) serta penggunaan bahasa (tata bahasa dan kosakata yang tepat dan beragam). Checklist latihan ini menambahkan pelafalan, karena rekaman yang sulit dipahami jelas merugikan.",
    "Soal yang lebih sulit berbobot lebih besar. Contoh soal yang beredar menyebut 9, 9, 12, 12, 15, dan 15 poin untuk soal 1–6, lalu skor dikonversi ke skala 200; angka bobot ini belum bisa kami pastikan dari situs resmi.",
    "Ujian 30 menit di komputer. Hasil keluar sekitar 3 minggu setelah ujian dan berlaku 2 tahun sejak tanggal pengumuman.",
  ],
  tips: [
    "Pakai waktu persiapan untuk mencatat 3–4 kata kunci, bukan menulis kalimat lengkap.",
    "Bicara sampai waktu hampir habis. Jawaban yang terlalu pendek sulit mendapat nilai isi tinggi, tapi jangan mengulang hal yang sama.",
    "Soal 1–4 boleh memakai -아요/어요 sesuai lawan bicara; soal 5–6 lebih baik memakai -ㅂ니다/습니다.",
    "Soal 3: ceritakan keempat gambar berurutan dalam bentuk lampau, sambungkan dengan 그런데, 그래서, 결국.",
    "Soal 5: sebut angka penting dulu (A에서 B로 증가했습니다), baru tafsiran dan pendapat.",
    "Kalau buntu, pakai ungkapan pengisi yang wajar (글쎄요, 제 생각에는) daripada diam lama.",
  ],
  official: { label: "topik.go.kr", url: "https://www.topik.go.kr" },
  sources: [
    { label: "NIIED: leaflet TOPIK IBT 2025 (bagian 말하기 평가)", url: "https://oia.suwon.ac.kr/usr/file/oia/topic_ibt_leaflet_2025.pdf" },
    { label: "Korean TOPIK: TOPIK Speaking sample test", url: "https://www.koreantopik.com/2021/08/topik-speaking-sample-test-with-answers.html" },
    { label: "TOPIK Guide: TOPIK Speaking Test", url: "https://www.topikguide.com/topik-speaking-test/" },
  ],
  parts: [
    {
      id: "set-1",
      section: "말하기",
      title: "Set latihan 1",
      instructions: setInstructions,
      minutes: 12,
      questions: [
        answer(
          1,
          "akhir pekan",
          "주말에 보통 무엇을 합니까? 누구와 함께 하는지, 그리고 왜 그것을 하는지 이야기해 주세요.",
          "저는 주말에 보통 친구들과 같이 공원에서 배드민턴을 쳐요. 평일에는 회사에서 계속 앉아 있어서 몸이 많이 피곤해요. 그래서 주말에는 밖에서 운동을 하면서 스트레스를 풀어요. 운동이 끝나면 친구들하고 맛있는 점심도 먹어요. 그래서 저는 주말이 정말 기다려져요.",
        ),
        role(
          1,
          "memesan meja restoran",
          "Kamu menelepon restoran untuk memesan meja. Jawab pegawai sesuai catatan di gambar.",
          "seseorang sedang menelepon sambil memegang catatan: 「토요일 저녁 7시 / 4명 / 창가 자리 / 생일 케이크 가져가도 돼요?」",
          "직원: 감사합니다, 한강 식당입니다. 무엇을 도와드릴까요?",
          "안녕하세요. 이번 주 토요일 저녁 일곱 시에 예약하고 싶어요. 모두 네 명이에요. 가능하면 창가 자리로 해 주세요. 그리고 그날이 친구 생일이라서 그런데요, 생일 케이크를 가져가도 괜찮을까요? 감사합니다.",
        ),
        story(
          1,
          "meminjamkan payung",
          [
            "pagi hari 민수 menonton ramalan cuaca di TV: 「오후 비」. Dia memasukkan payung ke tas.",
            "sore hari hujan deras di depan kampus. Teman sekelasnya, 유나, berdiri bingung tanpa payung.",
            "민수 memberikan payungnya kepada 유나, lalu berlari ke halte bus sambil kehujanan.",
            "keesokan harinya 유나 mengembalikan payung bersama sekotak kue, dan 민수 tersenyum senang.",
          ],
          "민수 씨에게 무슨 일이 있었습니까? 그림을 보고 이야기해 주세요.",
          "아침에 민수 씨는 텔레비전에서 일기 예보를 봤습니다. 오후에 비가 온다고 해서 가방에 우산을 넣었습니다. 오후가 되자 정말 비가 많이 내리기 시작했습니다. 수업이 끝나고 학교 앞에 나갔는데 같은 반 친구 유나 씨가 우산이 없어서 걱정하고 있었습니다. 그래서 민수 씨는 유나 씨에게 자기 우산을 빌려주고 버스 정류장까지 비를 맞으면서 뛰어갔습니다. 다음 날 유나 씨는 우산을 돌려주면서 고맙다고 과자도 한 상자 선물했습니다. 민수 씨는 기분이 아주 좋았습니다.",
        ),
        talk(
          1,
          "tempat pertemuan klub",
          "Kamu berperan sebagai 여자. Usulkan tempat lain dan jelaskan alasannya, sambil menanggapi kekhawatiran 남자 soal tempat yang luas.",
          "남자: 이번 달 동아리 모임은 어디에서 할까요? 저는 학교 앞 고깃집이 좋을 것 같아요. 넓고 값도 싸니까요. 여자: 음, 그런데 지난번에도 거기에서 했잖아요. 남자: 그래도 거기만큼 넓은 곳이 없어요. 다른 좋은 곳이 있어요?",
          "네, 학교 근처에 새로 생긴 파스타 가게는 어때요? 제가 지난주에 가 봤는데 안쪽에 단체 손님을 위한 방이 따로 있어서 우리 동아리 사람들이 다 앉을 수 있어요. 그리고 매번 고기만 먹으니까 고기를 안 좋아하는 회원들은 조금 불편했을 거예요. 파스타 가게는 메뉴가 다양해서 모두 좋아할 것 같아요. 학생 할인도 있어서 가격도 고깃집하고 비슷해요. 제가 이번 주 안에 예약할 수 있는지 전화해서 확인해 볼게요.",
        ),
        data(
          1,
          "rumah tangga satu orang",
          "[Grafik garis] 〈전체 가구 중 1인 가구 비율〉\n2000년 15% → 2010년 24% → 2020년 32%\n[Kotak] 〈1인 가구 증가 원인〉\n• 결혼을 늦게 하거나 하지 않는 사람 증가\n• 평균 수명 증가로 혼자 사는 노인 증가",
          "최근 혼자 사는 사람들이 빠르게 늘고 있습니다. 자료를 보고 1인 가구의 변화와 그 원인을 설명하고, 이러한 변화로 우리 생활이 어떻게 달라질지 이야기해 주십시오.",
          "이 자료는 전체 가구 중에서 1인 가구가 차지하는 비율의 변화를 보여 줍니다. 1인 가구 비율은 2000년에 15%였는데 2010년에는 24%, 2020년에는 32%로 20년 동안 두 배 이상 증가했습니다. 이렇게 1인 가구가 늘어난 원인은 크게 두 가지입니다. 첫째, 결혼을 늦게 하거나 아예 하지 않는 사람이 많아졌습니다. 둘째, 평균 수명이 늘어나면서 혼자 사는 노인도 증가했습니다. 이러한 변화로 우리 생활도 많이 달라질 것입니다. 먼저 혼자 먹기 좋은 소포장 음식이나 작은 가전제품이 더 많이 팔릴 것입니다. 또한 작은 집을 찾는 사람도 늘어날 것입니다. 한편 혼자 사는 노인이 많아지면 외로움이나 건강 문제가 생길 수 있으므로 지역 사회가 이들을 돌보는 제도도 필요하다고 생각합니다.",
        ),
        opinion(
          1,
          "guru yang baik",
          "학생들에게 좋은 영향을 주는 선생님은 어떤 선생님일까요? 좋은 선생님에게 필요한 자질 두 가지를 말하고, 그렇게 생각하는 이유를 이야기해 주십시오.",
          "저는 좋은 선생님에게 가장 필요한 자질은 인내심과 공정함이라고 생각합니다. 첫째, 좋은 선생님은 인내심이 있어야 합니다. 학생마다 배우는 속도가 다르기 때문에 어떤 학생은 같은 내용을 여러 번 들어야 이해합니다. 이때 선생님이 짜증을 내지 않고 끝까지 기다려 주면 학생은 자신감을 잃지 않고 계속 공부할 수 있습니다. 둘째, 좋은 선생님은 모든 학생을 공정하게 대해야 합니다. 성적이 좋은 학생만 칭찬하면 다른 학생들은 상처를 받고 공부에 대한 흥미를 잃게 됩니다. 제가 고등학생 때 만난 선생님은 성적과 상관없이 모든 학생의 노력을 칭찬해 주셨는데, 그 덕분에 저도 공부를 좋아하게 되었습니다. 이처럼 인내심과 공정함을 갖춘 선생님은 학생들에게 오랫동안 좋은 영향을 줄 수 있다고 생각합니다.",
        ),
      ],
    },
    {
      id: "set-2",
      section: "말하기",
      title: "Set latihan 2",
      instructions: setInstructions,
      minutes: 12,
      questions: [
        answer(
          2,
          "musim favorit",
          "어느 계절을 가장 좋아합니까? 그 계절에 주로 무엇을 하는지, 왜 좋아하는지 말해 주세요.",
          "저는 가을을 가장 좋아해요. 가을에는 날씨가 덥지도 춥지도 않아서 밖에서 걷기에 딱 좋아요. 그리고 산에 단풍이 들면 정말 아름다워요. 그래서 가을이 되면 가족들과 함께 등산을 자주 가요. 산 위에서 먹는 김밥이 제일 맛있어요.",
        ),
        role(
          2,
          "menukar kemeja",
          "Kamu pelanggan yang membeli kemeja kemarin. Jelaskan masalahnya kepada pegawai dan minta ditukar.",
          "di kasir toko pakaian, pelanggan memegang kemeja berlabel ukuran 「M」 dan struk bertanggal kemarin. Dalam balon pikirannya terlihat ukuran 「L」. Label harga masih menempel di kemeja.",
          "직원: 어서 오세요. 무엇을 도와드릴까요?",
          "안녕하세요. 어제 이 가게에서 이 셔츠를 샀는데요, 집에 가서 입어 보니까 저한테 좀 작더라고요. 혹시 라지 사이즈로 바꿀 수 있을까요? 여기 영수증도 가지고 왔어요. 아직 한 번도 안 입었고 가격표도 그대로 있어요. 만약 라지 사이즈가 없으면 다른 색이라도 괜찮아요.",
        ),
        story(
          2,
          "hari pindahan",
          [
            "pagi hari 지민 mengemas barang ke kardus-kardus di apartemen lama.",
            "truk pindahan tiba, tetapi lift apartemen bertanda 「고장」. Para petugas angkut menaiki tangga sambil membawa barang berat dan berkeringat.",
            "di apartemen baru, tetangga sebelah datang membawa sepiring tteok.",
            "malam harinya 지민 dan tetangga itu makan tteok bersama di antara kardus sambil tertawa.",
          ],
          "지민 씨가 이사하는 날 어떤 일이 있었는지 그림을 보고 이야기해 주세요.",
          "지민 씨는 이사하는 날 아침 일찍 일어나서 짐을 상자에 넣었습니다. 얼마 후 이삿짐 트럭이 도착했는데 하필 그날 아파트 엘리베이터가 고장이 나 있었습니다. 그래서 이삿짐센터 직원들은 무거운 짐을 들고 계단으로 여러 번 오르내려야 했습니다. 모두 땀을 많이 흘리고 아주 힘들어 보였습니다. 겨우 새집에 짐을 다 옮기고 쉬고 있는데 옆집 사람이 떡을 가지고 인사하러 왔습니다. 지민 씨는 이웃이 친절해서 정말 고마웠습니다. 그날 저녁 두 사람은 상자들 사이에 앉아서 같이 떡을 먹으며 즐겁게 이야기를 나눴습니다. 힘든 하루였지만 좋은 이웃을 만나게 된 날이었습니다.",
        ),
        talk(
          2,
          "lahan kosong di kompleks",
          "Kamu berperan sebagai 여자. Tanggapi pendapat 남자 dan jelaskan mengapa kamu lebih setuju lahan itu dijadikan taman.",
          "남자: 이번 주민 회의에서 놀이터 옆 빈 땅을 주차장으로 만들자는 이야기가 나왔대요. 저녁마다 주차할 곳이 없어서 정말 불편했는데 잘됐어요. 여자: 그래요? 저는 거기에 작은 공원이 생기면 좋겠다고 생각했는데요. 남자: 공원은 근처에도 있잖아요. 주차 문제가 더 급하지 않아요?",
          "물론 주차 공간이 부족해서 불편한 건 저도 잘 알아요. 그런데 근처 공원은 큰길을 건너야 해서 아이들이나 어르신들이 혼자 가기에는 위험해요. 놀이터 옆에 작은 공원이 생기면 아이들이 안전하게 놀 수 있고 어르신들도 편하게 쉴 수 있을 거예요. 그리고 주차장이 생기면 차가 많이 다녀서 놀이터에서 노는 아이들이 더 위험해질 수도 있어요. 주차 문제는 근처 학교 주차장을 저녁에만 빌리는 방법도 있으니까 회의에서 같이 이야기해 보면 좋겠어요.",
        ),
        data(
          2,
          "pesan-antar makanan",
          "[Grafik batang] 〈한 달 평균 배달 음식 주문 횟수 (20~30대)〉\n2015년 3회 → 2020년 7회 → 2025년 11회\n[Survei] 〈배달 음식을 이용하는 이유〉\n① 시간이 절약돼서 45%\n② 다양한 음식을 먹을 수 있어서 30%\n③ 혼자 식당에 가기 불편해서 25%",
          "요즘 배달 음식을 이용하는 사람이 크게 늘었습니다. 자료를 보고 배달 음식 이용의 변화와 이유를 설명하고, 이러한 현상의 문제점과 해결 방안에 대한 의견을 말씀해 주십시오.",
          "이 자료는 20대와 30대의 배달 음식 이용 변화와 그 이유를 나타낸 것입니다. 한 달 평균 배달 음식 주문 횟수는 2015년에 3회였지만 2020년에는 7회, 2025년에는 11회로 10년 사이에 세 배 이상 늘었습니다. 배달 음식을 이용하는 이유로는 시간이 절약되기 때문이라는 응답이 45%로 가장 많았고, 다양한 음식을 먹을 수 있어서가 30%, 혼자 식당에 가기 불편해서가 25%로 뒤를 이었습니다. 이처럼 배달 음식은 편리하지만 문제점도 있습니다. 가장 큰 문제는 일회용 용기 쓰레기가 많이 생긴다는 것입니다. 또 기름지고 짠 음식을 자주 먹게 되어 건강에도 좋지 않습니다. 이를 해결하기 위해서는 다시 쓸 수 있는 용기를 사용하는 가게에 혜택을 주는 제도가 필요하다고 생각합니다. 그리고 개인도 일주일에 몇 번은 직접 요리하는 습관을 들이는 것이 좋겠습니다.",
        ),
        opinion(
          2,
          "anak SD dan ponsel pintar",
          "요즘 초등학생들도 대부분 스마트폰을 가지고 있습니다. 어떤 사람들은 연락과 안전을 위해 필요하다고 하고, 어떤 사람들은 너무 이르다고 말합니다. 초등학생의 스마트폰 사용에 대한 자신의 생각을 이유와 함께 말씀해 주십시오.",
          "저는 초등학생이 스마트폰을 가지는 것 자체는 괜찮지만, 사용에는 분명한 제한이 필요하다고 생각합니다. 먼저 스마트폰이 필요한 이유는 안전 때문입니다. 요즘은 맞벌이 부모가 많아서 아이가 학교나 학원을 오갈 때 연락이 되지 않으면 부모가 불안할 수밖에 없습니다. 위치 확인 기능도 아이의 안전에 도움이 됩니다. 그러나 아무 제한 없이 사용하게 하는 것은 위험합니다. 초등학생은 아직 스스로 사용 시간을 조절하는 능력이 부족해서 게임이나 동영상에 빠지기 쉽습니다. 그러면 잠이 부족해지고 친구들과 직접 어울리는 시간도 줄어듭니다. 따라서 부모가 아이와 함께 하루 사용 시간을 정하고, 처음에는 전화와 문자 같은 기본 기능만 쓰게 하는 것이 좋다고 생각합니다.",
        ),
      ],
    },
    {
      id: "set-3",
      section: "말하기",
      title: "Set latihan 3",
      instructions: setInstructions,
      minutes: 12,
      questions: [
        answer(
          3,
          "tempat yang sering dikunjungi",
          "집 근처에서 자주 가는 장소가 있습니까? 그곳이 어떤 곳인지, 그리고 그곳에 자주 가는 이유를 이야기해 주세요.",
          "저는 집 근처에 있는 작은 도서관에 자주 가요. 그 도서관은 오래된 건물이지만 조용하고 창문이 커서 아주 밝아요. 집에서는 자꾸 휴대폰을 보게 돼서 공부에 집중하기가 어려운데, 도서관에 가면 집중이 잘돼요. 그리고 가끔 재미있는 소설도 빌려 읽을 수 있어서 좋아요.",
        ),
        role(
          3,
          "tetangga yang berisik",
          "Kamu tinggal di lantai bawah dan besok pagi ada ujian. Minta tetangga mengecilkan suara musik dengan sopan.",
          "larut malam, jam dinding menunjukkan pukul 11.30. Seseorang berdiri di depan pintu tetangga lantai atas sambil memegang buku catatan bertuliskan 「내일 아침 시험」. Dari dalam terdengar musik keras dan tawa beberapa orang.",
          "이웃: 네, 누구세요? 무슨 일이세요?",
          "늦은 시간에 죄송합니다. 저는 아래층에 사는 사람인데요. 지금 음악 소리가 아래층까지 꽤 크게 들려서요. 사실 제가 내일 아침에 중요한 시험이 있어서 일찍 자야 하거든요. 즐거운 시간 보내시는데 정말 죄송하지만, 음악 소리를 조금만 줄여 주실 수 있을까요? 이해해 주시면 정말 감사하겠습니다.",
        ),
        story(
          3,
          "pesta perpisahan kejutan",
          [
            "di kantor, rekan-rekan berbisik merencanakan pesta untuk 박 과장 yang akan pindah ke cabang lain. Di kalender tertulis 「금요일 송별회」.",
            "Jumat sore mereka menghias ruang rapat dengan balon dan kue, lalu mematikan lampu dan bersembunyi.",
            "pintu terbuka dan semua bertepuk tangan, ternyata yang masuk petugas kebersihan. Semua kaget, petugas itu juga kaget, lalu tertawa.",
            "tak lama 박 과장 masuk; semua berseru 「그동안 감사했습니다!」. 박 과장 terharu, dan petugas kebersihan ikut bertepuk tangan.",
          ],
          "그림을 보고 박 과장의 송별회 날 있었던 일을 이야기해 주세요.",
          "박 과장님이 다른 지점으로 가시게 되자 팀원들은 과장님 몰래 금요일에 송별회를 준비하기로 했습니다. 금요일 오후, 팀원들은 회의실을 풍선으로 꾸미고 케이크를 준비한 뒤 불을 끄고 숨어 있었습니다. 그런데 문이 열리자마자 다 같이 박수를 쳤는데, 들어온 사람은 과장님이 아니라 청소하시는 분이었습니다. 팀원들도, 청소하시는 분도 깜짝 놀랐다가 한참 동안 웃음을 멈추지 못했습니다. 잠시 후 드디어 과장님이 들어오셨고 모두 그동안 감사했다고 외쳤습니다. 과장님은 예상하지 못한 송별회에 크게 감동하셨고, 청소하시는 분도 함께 박수를 치며 축하해 주었습니다.",
        ),
        talk(
          3,
          "kerja dari rumah",
          "Kamu berperan sebagai 김 대리, karyawan yang ditanya atasannya (남자). Sampaikan sikapmu tentang kerja dari rumah dengan alasan dan usulan, secara sopan.",
          "여자: 부장님, 다음 달부터 일주일에 이틀은 재택근무를 하자는 의견이 많던데요. 남자: 글쎄요. 집에서 일하면 집중도 안 되고 팀원들끼리 소통하기도 어려울 것 같아요. 저는 아직은 이르다고 봐요. 여자: 그래도 직원들 의견을 한번 들어 보면 어떨까요? 남자: 김 대리는 어떻게 생각해요?",
          "네, 부장님. 말씀하신 것처럼 소통이 어려워질 수 있다는 걱정은 충분히 이해합니다. 그렇지만 저는 재택근무를 시험적으로 해 보는 것이 좋다고 생각합니다. 우선 출퇴근에 쓰는 시간이 줄어들기 때문에 그만큼 업무에 더 집중할 수 있습니다. 실제로 지난번에 일주일 동안 재택근무를 했을 때 보고서 작성 속도가 오히려 빨라졌습니다. 소통 문제는 매일 아침 짧은 화상 회의를 하고 메신저로 진행 상황을 공유하면 해결할 수 있을 것 같습니다. 그러니 우선 한 달 정도 시범 운영을 해 보고, 그 결과를 보고 결정하는 것이 어떨까요?",
        ),
        data(
          3,
          "pengemudi lanjut usia",
          "[Grafik garis] 〈전체 교통사고 중 65세 이상 운전자가 낸 사고의 비율〉\n2015년 9% → 2020년 14% → 2025년 20%\n[Kotak] 〈65세 이상 운전면허 자진 반납률〉 2015년 0.5% → 2025년 2.3%\n〈반납하지 않는 이유〉 대중교통이 불편함 / 생계를 위해 운전이 필요함",
          "고령 운전자의 교통사고가 사회 문제가 되고 있습니다. 자료를 보고 현재 상황을 설명하고, 이 문제를 해결하기 위해 어떤 노력이 필요한지 의견을 말씀해 주십시오.",
          "이 자료는 65세 이상 운전자가 낸 교통사고의 비율과 운전면허 자진 반납률을 보여 줍니다. 전체 교통사고 중 고령 운전자가 낸 사고의 비율은 2015년 9%에서 2025년 20%로 10년 만에 두 배 이상 증가했습니다. 반면 운전면허를 스스로 반납한 고령자의 비율은 같은 기간 0.5%에서 2.3%로 늘기는 했지만 여전히 매우 낮습니다. 면허를 반납하지 않는 이유로는 대중교통이 불편하다는 점과 생계를 위해 운전이 필요하다는 점이 꼽혔습니다. 따라서 이 문제는 단순히 나이를 기준으로 운전을 막는 방식으로는 해결하기 어렵다고 생각합니다. 우선 일정 나이 이상의 운전자는 정기적으로 운전 능력 검사를 받게 해서 나이가 아니라 실제 능력에 따라 판단해야 합니다. 그리고 면허를 반납한 사람에게는 교통비를 지원하고, 대중교통이 부족한 지역에는 마을버스나 호출형 택시를 늘려야 합니다. 이처럼 안전과 이동권을 함께 고려하는 정책이 필요합니다.",
        ),
        opinion(
          3,
          "penerjemah AI dan belajar bahasa",
          "인공지능 번역기의 성능이 크게 좋아지면서 이제 외국어를 배울 필요가 없다는 주장도 나오고 있습니다. 이 주장에 대해 어떻게 생각하십니까? 자신의 의견을 근거를 들어 말씀해 주십시오.",
          "인공지능 번역기가 매우 편리해진 것은 사실이지만, 저는 이제 외국어를 배울 필요가 없다는 주장에는 동의하지 않습니다. 물론 여행지에서 길을 묻거나 간단한 문서를 이해하는 데에는 번역기만으로도 충분할 수 있습니다. 그러나 언어는 단순히 정보를 전달하는 도구가 아닙니다. 첫째, 언어에는 그 사회의 문화와 사고방식이 담겨 있습니다. 예를 들어 한국어의 높임말을 배우다 보면 한국 사회가 관계와 예의를 얼마나 중요하게 여기는지 자연스럽게 이해하게 됩니다. 번역기는 이런 맥락까지 전해 주지 못합니다. 둘째, 사람 사이의 신뢰는 직접 나누는 대화에서 생깁니다. 서툴더라도 상대방의 언어로 말하려고 노력하는 모습은 상대에게 큰 감동을 주고, 이는 업무나 인간관계에서도 중요한 역할을 합니다. 따라서 번역기는 외국어 학습을 대신하는 것이 아니라 학습을 돕는 도구로 활용해야 한다고 생각합니다.",
        ),
      ],
    },
    {
      id: "ungkapan",
      section: "말하기 표현",
      title: "Latihan ungkapan (tambahan)",
      instructions:
        "Bagian ini bukan bagian ujian asli. Pilih ungkapan yang paling tepat untuk dipakai saat menjawab soal berbicara.",
      minutes: 4,
      questions: [
        mc({
          task: EXPR,
          prompt: "Soal 2 (역할 수행): kamu ingin menukar sepatu yang kekecilan. Kalimat mana yang paling tepat diucapkan kepada pegawai toko?",
          opts: ["이 신발이 좀 작은데, 한 치수 큰 걸로 바꿀 수 있을까요?", "이 신발 작아. 빨리 바꿔.", "이 신발이 작으니까 바꿨으면 좋았어요.", "이 신발을 바꾸려고 작아요."],
          explain: "Kepada pegawai toko pakai ragam sopan dan permintaan halus -(으)ㄹ 수 있을까요? Pilihan lain terlalu kasar (perintah 반말), salah kala, atau tidak gramatikal.",
        }),
        mc({
          task: EXPR,
          prompt: "Soal 3 (그림 이야기): pilih penghubung yang tepat.\n버스 정류장까지 뛰어갔습니다. (　) 버스가 막 떠나 버렸습니다.",
          opts: ["그런데", "그래서", "게다가", "왜냐하면"],
          explain: "그런데 menandai kejadian yang tidak sesuai harapan. 그래서 menyatakan akibat, 게다가 menambah hal sejenis, 왜냐하면 memberi alasan.",
        }),
        mc({
          task: EXPR,
          prompt: "Soal 5 (자료 해석): angka di grafik naik dari 10% menjadi 20%. Kalimat mana yang paling tepat?",
          opts: ["10%에서 20%로 두 배 증가했습니다.", "10%에서 20%로 절반 감소했습니다.", "10%로 20%에서 두 배 늘었습니다.", "10%부터 20%까지 반으로 줄었습니다."],
          explain: "Pola perubahan data: A에서 B로 증가하다/감소하다. Naik dua kali lipat = 두 배 증가. Pilihan lain salah arah (turun) atau salah partikel.",
        }),
        mc({
          task: EXPR,
          prompt: "Soal 6 (의견 제시): pembuka mana yang paling cocok untuk jawaban formal?",
          opts: ["저는 이 주장에 동의하지 않습니다. 그 이유는 두 가지입니다.", "음, 몰라요. 그냥 싫어요.", "이 주장은 동의하지 않았어요 때문입니다.", "제가 동의하면 좋겠습니다. 이유는 없습니다."],
          explain: "Nyatakan sikap dengan jelas di awal memakai -ㅂ니다/습니다, lalu umumkan jumlah alasan agar jawaban runtut.",
        }),
        mc({
          task: EXPR,
          prompt: "Soal 4 (대화 완성): kamu tidak setuju dengan usul lawan bicara, tapi ingin tetap sopan. Tanggapan mana yang paling tepat?",
          opts: ["좋은 생각이기는 하지만, 저는 조금 다르게 생각해요.", "그건 틀렸어요. 말도 안 돼요.", "좋은 생각이니까 반대해요.", "다르게 생각하기 때문에 좋은 생각이에요."],
          explain: "-기는 하지만 mengakui pendapat lawan bicara dulu, lalu menyatakan perbedaan dengan halus. Pilihan lain kasar atau tidak logis.",
        }),
        mc({
          task: EXPR,
          prompt: "Di tengah jawaban kamu kehabisan ide. Ungkapan mana yang paling wajar untuk tetap bicara tanpa diam lama?",
          opts: ["글쎄요, 다른 이유를 하나 더 말씀드리자면…", "끝났습니다.", "잠깐만요, 처음부터 다시 시작할게요.", "모르겠습니다. 다음 문제로 넘어가겠습니다."],
          explain: "Ungkapan pengisi yang wajar membuat jawaban tetap mengalir. Berhenti atau mengulang dari awal membuang waktu bicara.",
        }),
      ],
    },
  ],
};
