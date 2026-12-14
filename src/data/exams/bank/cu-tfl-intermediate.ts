import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CU-TFL Intermediate (กลาง, kira-kira B1), dikelompokkan seperti
 * bagian latihannya: การฟัง, การอ่าน, ไวยากรณ์และคำศัพท์, การเขียน, การพูด.
 * Bertahap dari Dasar (B1 bawah: pesan dan pengumuman sehari-hari) ke Menengah
 * (B1: email resmi, berita pendek, pasif ถูก, ทั้ง ๆ ที่, ควรจะ) dan Mahir
 * (ambang B2: kesimpulan, pengumuman resmi, ยิ่ง…ยิ่ง, คงจะ, register formal).
 * Penjelasan memakai romanisasi RTGS tanpa tanda nada. Semua soal ditulis tim
 * Tutur meniru jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const L_ANN = "การฟัง: ประกาศและข้อความเสียง";
const L_DLG = "การฟัง: บทสนทนา";
const L_NEWS = "การฟัง: ข่าวสั้นและพยากรณ์อากาศ";
const R_SIGN = "การอ่าน: ป้ายและประกาศ";
const R_AD = "การอ่าน: ตารางและโฆษณา";
const R_TEXT = "การอ่าน: อีเมลและบทความ";
const G_CLF = "ลักษณนาม";
const G_GRAM = "ไวยากรณ์";
const G_ORDER = "การเรียงประโยค";
const W_ESSAY = "การเขียน: เรียงความแสดงความคิดเห็น";
const S_TALK = "การพูด: สนทนา";
const S_PRES = "การพูด: นำเสนอ";

// ---------- Pembuat soal ----------

/** Satu rekaman untuk satu atau beberapa soal; opsi pertama benar, letaknya diputar oleh mc(). */
const onAudio = (task: string) => (level: Lv, audio: string, asks: Ask[]) =>
  asks.map(([prompt, opts, explain]) => mc({ task, level, audio, prompt, opts, explain }));

/** Satu bacaan untuk satu atau beberapa soal. */
const onText = (task: string) => (level: Lv, passage: string, asks: Ask[]) =>
  asks.map(([prompt, opts, explain]) => mc({ task, level, passage, prompt, opts, explain }));

/** Kalimat rumpang: kalimat di prompt dengan ___. */
const fill = (task: string) => (level: Lv, list: Ask[]) => list.map(([prompt, opts, explain]) => mc({ task, level, prompt, opts, explain }));

// ---------- การฟัง: ประกาศและข้อความเสียง ----------

const ANN_BAKERY =
  "เรียนลูกค้าทุกท่าน ขณะนี้แผนกเบเกอรี่ชั้นหนึ่งมีขนมปังอบใหม่ ลดราคายี่สิบเปอร์เซ็นต์ ตั้งแต่บัดนี้จนถึงหกโมงเย็น ลูกค้าที่ซื้อสินค้าในแผนกเบเกอรี่ครบสามร้อยบาท รับนมสดฟรีหนึ่งกล่อง";

const ANN_REPAIR =
  "สวัสดีค่ะ คุณเอก ดิฉันโทรจากร้านซ่อมคอมพิวเตอร์นะคะ ตอนนี้เครื่องของคุณซ่อมเสร็จแล้วค่ะ มารับได้ตั้งแต่พรุ่งนี้สิบโมงเช้าเป็นต้นไป ค่าซ่อมทั้งหมดแปดร้อยห้าสิบบาทค่ะ ขอบคุณค่ะ";

const ANN_TON =
  "ฮัลโหล พี่แหม่ม นี่ต้นนะครับ ผมเพิ่งออกจากบริษัทลูกค้าที่บางนา รถติดมากเลย คงจะไปถึงออฟฟิศไม่ทันประชุมบ่ายสองโมง รบกวนพี่ช่วยเอาเอกสารให้หัวหน้าดูก่อนได้ไหมครับ เอกสารอยู่ในแฟ้มสีฟ้าบนโต๊ะผม ผมน่าจะถึงประมาณบ่ายสามโมงครับ ขอบคุณมากครับ";

const ANN_FERRY =
  "ประกาศจากท่าเรือ เนื่องจากวันนี้คลื่นลมแรง เรือเฟอร์รี่ไปเกาะช้างรอบสิบโมงและรอบสิบเอ็ดโมงถูกยกเลิก ผู้โดยสารที่ซื้อตั๋วสองรอบนี้แล้ว สามารถใช้ตั๋วเดิมขึ้นเรือรอบบ่ายโมงได้ หรือขอรับเงินคืนเต็มจำนวนที่ช่องขายตั๋ว";

const ANN_ALARM =
  "ประกาศจากนิติบุคคลอาคารชุด ในวันเสาร์ที่จะถึงนี้ ตั้งแต่เวลาแปดโมงเช้าถึงเที่ยง จะมีการทดสอบระบบสัญญาณเตือนไฟไหม้ทั้งอาคาร ท่านอาจได้ยินเสียงสัญญาณดังเป็นระยะ ๆ ซึ่งไม่ใช่เหตุฉุกเฉินจริง ไม่ต้องอพยพออกจากอาคาร อย่างไรก็ตาม หากได้ยินเสียงสัญญาณหลังเวลาเที่ยง ขอให้ถือว่าเป็นเหตุฉุกเฉินจริง และลงทางบันไดหนีไฟทันที ห้ามใช้ลิฟต์โดยเด็ดขาด";

const ANN_VISA =
  "สวัสดีครับ คุณลินดา ผมสมชายจากฝ่ายบุคคลนะครับ เรื่องวีซ่าทำงานของคุณ บริษัทยื่นเอกสารไปตั้งแต่ต้นเดือนแล้ว ถึงแม้ว่าเราจะคิดว่าเอกสารครบแล้ว แต่ทางกระทรวงแจ้งว่าต้องใช้สำเนาปริญญาบัตรที่สถานทูตรับรองแล้วด้วย ถ้าคุณมีอยู่แล้ว ส่งให้ผมภายในวันศุกร์นี้นะครับ ถ้ายังไม่มี บอกผมก่อน เดี๋ยวผมจะขอเลื่อนกำหนดส่งให้ครับ";

const ann = onAudio(L_ANN);
const listenAnnounce: Question[] = [
  ...ann(1, ANN_BAKERY, [
    [
      "ขนมปังลดราคาถึงกี่โมง",
      ["18.00 น.", "16.00 น.", "06.00 น.", "20.00 น."],
      "หกโมงเย็น (hok mong yen) = 18.00. Pukul 06.00 adalah หกโมงเช้า (hok mong chao), dan 20.00 adalah สองทุ่ม (song thum).",
    ],
    [
      "ลูกค้าต้องทำอย่างไรจึงจะได้นมสดฟรี",
      ["ซื้อสินค้าในแผนกเบเกอรี่ครบ 300 บาท", "ซื้อขนมปังครบ 3 ชิ้น", "ซื้อสินค้าครบ 200 บาท", "มาซื้อก่อนหกโมงเย็น"],
      "ครบสามร้อยบาท (khrop sam roi bat) = genap 300 baht di bagian roti. Batas pukul 18.00 hanya untuk diskon roti, bukan untuk susu gratis.",
    ],
  ]),
  ...ann(1, ANN_REPAIR, [
    [
      "ข้อใดถูกต้อง",
      ["คอมพิวเตอร์ซ่อมเสร็จแล้ว รับได้ตั้งแต่พรุ่งนี้", "คอมพิวเตอร์ยังซ่อมไม่เสร็จ", "ค่าซ่อมห้าร้อยแปดสิบบาท", "ต้องไปรับวันนี้ก่อนสิบโมงเช้า"],
      "ซ่อมเสร็จแล้ว (som set laeo) = sudah selesai diperbaiki. มารับได้ตั้งแต่พรุ่งนี้ (ma rap dai tangtae phrung ni) = bisa diambil mulai besok. Biayanya แปดร้อยห้าสิบ (paet roi ha sip) = 850 baht.",
    ],
  ]),
  ...ann(2, ANN_TON, [
    [
      "ต้นฝากข้อความนี้เพื่ออะไร",
      ["ขอให้พี่แหม่มเอาเอกสารให้หัวหน้าดูแทน", "ขอเลื่อนประชุมเป็นบ่ายสามโมง", "ชวนพี่แหม่มไปพบลูกค้าที่บางนา", "บอกว่าวันนี้จะไม่เข้าออฟฟิศ"],
      "รบกวนพี่ช่วยเอาเอกสารให้หัวหน้าดูก่อน (ropkuan phi chuai ao ekkasan hai huana du kon) = tolong tunjukkan dokumen ke atasan dulu. Ton tetap datang, hanya terlambat; ia tidak meminta rapat diundur.",
    ],
    [
      "ต้นคิดว่าจะถึงออฟฟิศกี่โมง",
      ["ประมาณ 15.00 น.", "ประมาณ 14.00 น.", "ประมาณ 13.00 น.", "ประมาณ 16.00 น."],
      "น่าจะถึงประมาณบ่ายสามโมง (na cha thueng praman bai sam mong) = kira-kira tiba pukul 15.00. บ่ายสองโมง (14.00) adalah jam rapat.",
    ],
  ]),
  ...ann(2, ANN_FERRY, [
    [
      "ผู้โดยสารที่ซื้อตั๋วรอบสิบโมงไว้แล้วทำอะไรได้",
      ["ใช้ตั๋วเดิมขึ้นเรือรอบบ่ายโมง หรือขอเงินคืน", "ขึ้นเรือรอบสิบเอ็ดโมงแทน", "ต้องซื้อตั๋วใหม่สำหรับรอบบ่ายโมง", "ได้เงินคืนเพียงครึ่งเดียว"],
      "ถูกยกเลิก (thuk yokloek) = dibatalkan, untuk keberangkatan jam 10 dan jam 11. Penumpang boleh ใช้ตั๋วเดิม (chai tua doem, pakai tiket lama) untuk jam 13.00 atau ขอรับเงินคืนเต็มจำนวน (uang kembali penuh).",
    ],
  ]),
  ...ann(3, ANN_ALARM, [
    [
      "ถ้าได้ยินเสียงสัญญาณตอนสิบโมงเช้าวันเสาร์ ควรทำอย่างไร",
      ["ไม่ต้องอพยพ เพราะเป็นการทดสอบ", "ลงทางบันไดหนีไฟทันที", "ใช้ลิฟต์ลงไปชั้นล่าง", "โทรแจ้งดับเพลิง"],
      "Pukul 10.00 masih di dalam waktu uji (แปดโมงเช้าถึงเที่ยง, 08.00–12.00), jadi ไม่ต้องอพยพ (mai tong opphayop) = tidak perlu mengungsi. Turun tangga darurat hanya bila alarm berbunyi setelah pukul 12.00.",
    ],
    [
      "ข้อใดไม่ถูกต้องตามประกาศ",
      ["หลังเที่ยงยังมีการทดสอบสัญญาณต่อ", "การทดสอบใช้เวลาประมาณสี่ชั่วโมง", "เมื่อเกิดเหตุฉุกเฉินจริงห้ามใช้ลิฟต์", "เสียงสัญญาณอาจดังเป็นระยะ ๆ"],
      "Uji berakhir pukul 12.00; alarm setelah เที่ยง (thiang) harus dianggap kebakaran sungguhan. Pernyataan lain benar: 08.00–12.00 = empat jam, lift dilarang, dan alarm berbunyi เป็นระยะ ๆ (pen raya raya, sesekali).",
    ],
  ]),
  ...ann(3, ANN_VISA, [
    [
      "คุณลินดาควรทำอะไร",
      ["ส่งสำเนาปริญญาบัตรที่สถานทูตรับรอง หรือแจ้งคุณสมชายถ้ายังไม่มี", "ไปยื่นเอกสารที่กระทรวงด้วยตนเอง", "ยื่นขอวีซ่าใหม่ตั้งแต่ต้น", "รอให้กระทรวงติดต่อกลับ"],
      "Kementerian meminta salinan ijazah yang dilegalisasi kedutaan (ที่สถานทูตรับรองแล้ว). Bila sudah ada, kirim sebelum Jumat; bila belum, บอกผมก่อน (bok phom kon) = beri tahu saya dulu agar tenggat diundur. ถึงแม้ว่า…แต่ (thueng mae wa … tae) = meskipun …, tetapi …: perusahaan mengira dokumennya sudah lengkap.",
    ],
  ]),
];

// ---------- การฟัง: บทสนทนา ----------

const DLG_NOODLE =
  "ผู้หญิง: ขอก๋วยเตี๋ยวเส้นเล็กน้ำใสหนึ่งชามค่ะ ไม่ใส่ผักชีนะคะ ผู้ชาย: ได้ครับ ใส่ลูกชิ้นด้วยไหมครับ ผู้หญิง: ใส่ค่ะ แล้วก็ขอชาเย็นหนึ่งแก้วด้วยค่ะ";

const DLG_CONCERT =
  "ผู้ชาย: เมย์ เสาร์นี้ว่างไหม ไปดูคอนเสิร์ตที่เขาใหญ่กัน ผู้หญิง: เสาร์นี้ไม่ได้ ต้องเข้าเวรที่โรงพยาบาล แต่วันอาทิตย์ว่างนะ ผู้ชาย: คอนเสิร์ตมีแค่วันเสาร์วันเดียว เสียดายจัง งั้นวันอาทิตย์ไปกินข้าวกันแทนก็ได้ ผู้หญิง: ได้เลย";

const DLG_POST =
  "ผู้ชาย: ส่งกล่องนี้ไปเชียงรายครับ ผู้หญิง: ส่งแบบธรรมดาหรือแบบด่วนคะ แบบธรรมดาห้าสิบบาท ถึงภายในสามถึงห้าวัน แบบด่วนร้อยยี่สิบบาท ถึงพรุ่งนี้ค่ะ ผู้ชาย: ข้างในเป็นของขวัญวันเกิดแม่ครับ วันเกิดแม่คือวันมะรืนนี้ ผู้หญิง: ถ้าอย่างนั้นแนะนำแบบด่วนนะคะ ผู้ชาย: ครับ เอาแบบด่วนครับ";

const DLG_NOISE =
  "ผู้หญิง: เมื่อคืนได้ยินเสียงดังจากห้องข้าง ๆ ไหมคะ ผู้ชาย: ได้ยินครับ ผมเคยไปบอกเขาแล้วครั้งหนึ่ง แต่ก็ยังดังเหมือนเดิม ผู้หญิง: ฉันว่าเราไปแจ้งนิติบุคคลดีกว่าค่ะ ผู้ชาย: เห็นด้วยครับ พรุ่งนี้เช้าผมจะไปแจ้งเองครับ";

const DLG_JOB =
  "ผู้ชาย: คุณสมัครตำแหน่งนี้เพราะอะไรครับ ผู้หญิง: ดิฉันทำงานที่โรงแรมในกรุงเทพฯ มาสามปีค่ะ ถึงแม้ว่างานที่โรงแรมจะสนุก แต่ดิฉันอยากทำงานด้านการตลาดมากกว่าค่ะ ผู้ชาย: งานนี้ต้องเดินทางไปต่างจังหวัดบ่อย คุณสะดวกไหมครับ ผู้หญิง: สะดวกค่ะ ยิ่งได้เดินทางมาก ดิฉันก็ยิ่งได้ฝึกภาษาไทยมากค่ะ ผู้ชาย: ดีครับ แล้วจะเริ่มงานได้เมื่อไรครับ ผู้หญิง: ต้องแจ้งที่ทำงานเดิมล่วงหน้าหนึ่งเดือนค่ะ";

const DLG_UMBRELLA =
  "ผู้หญิง: คุณเห็นร่มของฉันไหมคะ เมื่อเช้าวางไว้ตรงนี้ ผู้ชาย: สีเขียวใช่ไหมครับ เมื่อกี้พี่สมศักดิ์หยิบไป นึกว่าเป็นของตัวเอง ผู้หญิง: อ้าว แล้วตอนนี้เขาอยู่ไหนคะ ผู้ชาย: เพิ่งออกไปขึ้นรถไฟฟ้าเมื่อห้านาทีที่แล้วครับ เดี๋ยวผมโทรบอกให้ พรุ่งนี้เขาคงจะเอามาคืนครับ";

const dlg = onAudio(L_DLG);
const listenDialog: Question[] = [
  ...dlg(1, DLG_NOODLE, [
    [
      "ผู้หญิงไม่ต้องการอะไร",
      ["ผักชี", "ลูกชิ้น", "เส้นเล็ก", "ชาเย็น"],
      "ไม่ใส่ผักชี (mai sai phakchi) = tanpa daun ketumbar. Bakso (ลูกชิ้น luk chin) justru ia minta: ใส่ค่ะ (sai kha) = pakai.",
    ],
  ]),
  ...dlg(1, DLG_CONCERT, [
    [
      "ทำไมผู้หญิงไปดูคอนเสิร์ตไม่ได้",
      ["ต้องทำงานที่โรงพยาบาลวันเสาร์", "ไม่ชอบฟังดนตรี", "ไม่สบาย", "คอนเสิร์ตเลื่อนไปวันอาทิตย์"],
      "เข้าเวร (khao wen) = masuk giliran jaga. Ia bekerja di rumah sakit hari Sabtu, bukan sakit. Konser hanya ada hari Sabtu (มีแค่วันเสาร์วันเดียว).",
    ],
    [
      "สองคนตกลงจะทำอะไร",
      ["ไปกินข้าวด้วยกันวันอาทิตย์", "ไปดูคอนเสิร์ตวันเสาร์", "ไปเขาใหญ่วันอาทิตย์", "ไปโรงพยาบาลด้วยกัน"],
      "งั้นวันอาทิตย์ไปกินข้าวกันแทนก็ได้ (ngan wan athit pai kin khao kan thaen ko dai) = kalau begitu Minggu makan bersama saja sebagai gantinya, dan perempuan menjawab ได้เลย (dai loei, boleh).",
    ],
  ]),
  ...dlg(2, DLG_POST, [
    [
      "ผู้ชายต้องจ่ายค่าส่งเท่าไร",
      ["120 บาท", "50 บาท", "170 บาท", "100 บาท"],
      "Ia memilih แบบด่วน (baep duan, kilat) seharga ร้อยยี่สิบบาท (roi yi sip bat) = 120 baht. 50 baht adalah tarif biasa.",
    ],
    [
      "ทำไมผู้ชายเลือกส่งแบบด่วน",
      ["อยากให้ของขวัญถึงก่อนวันเกิดแม่", "แบบธรรมดาแพงกว่า", "กล่องหนักมาก", "แม่อยู่ต่างประเทศ"],
      "วันมะรืนนี้ (wan maruen ni) = lusa. Kiriman biasa butuh 3–5 hari dan akan terlambat, sedangkan kilat tiba besok.",
    ],
  ]),
  ...dlg(2, DLG_NOISE, [
    [
      "พรุ่งนี้เช้าผู้ชายจะทำอะไร",
      ["ไปแจ้งนิติบุคคลเรื่องเสียงดัง", "ไปเตือนห้องข้าง ๆ อีกครั้ง", "ย้ายออกจากห้อง", "โทรแจ้งตำรวจ"],
      "เคยไปบอกเขาแล้ว (khoei pai bok khao laeo) = sudah pernah menegur tetangga, tetapi tidak berhasil. Maka ia akan ไปแจ้งนิติบุคคล (pai chaeng nitibukkhon) = melapor ke pengelola gedung.",
    ],
  ]),
  ...dlg(3, DLG_JOB, [
    [
      "ทำไมผู้หญิงสมัครงานนี้",
      ["อยากเปลี่ยนไปทำงานด้านการตลาด", "งานที่โรงแรมไม่สนุก", "อยากได้เงินเดือนมากขึ้น", "ไม่อยากเดินทางบ่อย"],
      "ถึงแม้ว่างานที่โรงแรมจะสนุก แต่… (thueng mae wa … tae …) = meskipun kerja di hotel menyenangkan, ia lebih ingin bidang pemasaran. Jadi \"tidak menyenangkan\" justru keliru.",
    ],
    [
      "ผู้หญิงคิดอย่างไรกับการเดินทางบ่อย",
      ["ดี เพราะยิ่งเดินทางมาก ยิ่งได้ฝึกภาษา", "ไม่สะดวก เพราะต้องดูแลครอบครัว", "เดินทางได้แค่เดือนละครั้ง", "อยากทำงานในกรุงเทพฯ อย่างเดียว"],
      "ยิ่ง…ก็ยิ่ง… (ying … ko ying …) = makin … makin …: makin sering bepergian, makin banyak berlatih bahasa Thai. Ia menjawab สะดวก (saduak, tidak keberatan).",
    ],
  ]),
  ...dlg(3, DLG_UMBRELLA, [
    [
      "ข้อใดถูกต้อง",
      ["พี่สมศักดิ์เอาร่มไปเพราะเข้าใจผิดว่าเป็นของตัวเอง", "ร่มของผู้หญิงถูกขโมยไป", "ผู้ชายยืมร่มไปขึ้นรถไฟฟ้า", "ผู้หญิงลืมร่มไว้บนรถไฟฟ้า"],
      "นึกว่าเป็นของตัวเอง (nuek wa pen khong tua eng) = mengira itu miliknya sendiri, jadi salah ambil, bukan ถูกขโมย (dicuri). Payung akan dikembalikan besok: คงจะเอามาคืน (khong cha ao ma khuen) = mungkin akan dibawa kembali.",
    ],
  ]),
];

// ---------- การฟัง: ข่าวสั้นและพยากรณ์อากาศ ----------

const NEWS_WEATHER1 =
  "พยากรณ์อากาศพรุ่งนี้ ภาคใต้มีฝนตกเกือบทั้งวัน ส่วนภาคเหนือและภาคอีสานอากาศเย็นในตอนเช้า อุณหภูมิต่ำสุดประมาณสิบแปดองศา สำหรับกรุงเทพฯ อากาศร้อน อุณหภูมิสูงสุดสามสิบห้าองศา";

const NEWS_MARKET =
  "ข่าวท้องถิ่น ตลาดน้ำแห่งใหม่ในจังหวัดนครปฐมจะเปิดอย่างเป็นทางการวันเสาร์นี้ ตลาดเปิดทุกวันเสาร์และวันอาทิตย์ ตั้งแต่เจ็ดโมงเช้าถึงบ่ายสามโมง ในวันเปิดตลาด นักท่องเที่ยวสามร้อยคนแรกจะได้รับหมวกสานฟรีคนละหนึ่งใบ";

const NEWS_SCAM =
  "ตำรวจท่องเที่ยวเตือนนักท่องเที่ยวต่างชาติ หลังจากมีนักท่องเที่ยวหลายคนถูกหลอกให้ซื้ออัญมณีปลอมในราคาแพง ผู้ต้องสงสัยมักบอกนักท่องเที่ยวว่าวันนี้วัดปิด แล้วเสนอพาไปร้านขายเครื่องประดับแทน ตำรวจแนะนำให้ตรวจสอบเวลาเปิดปิดของสถานที่ท่องเที่ยวจากเว็บไซต์ทางการ และโทรแจ้งสายด่วนหนึ่งหนึ่งห้าห้า หากพบเหตุการณ์ลักษณะนี้";

const NEWS_COLD =
  "กรมอุตุนิยมวิทยาประกาศว่า ในช่วงสามวันข้างหน้า มวลอากาศเย็นจากประเทศจีนจะแผ่ลงมาปกคลุมภาคเหนือและภาคอีสาน ทำให้อุณหภูมิลดลงสี่ถึงหกองศา บนยอดดอยอาจหนาวจัด อุณหภูมิต่ำสุดประมาณห้าองศา ประชาชนควรดูแลสุขภาพ โดยเฉพาะเด็กเล็กและผู้สูงอายุ ส่วนภาคใต้ยังมีฝนตกหนักบางพื้นที่";

const NEWS_COMMUTE =
  "ผลสำรวจล่าสุดพบว่า คนวัยทำงานในเมืองใหญ่ใช้เวลาเดินทางไปกลับที่ทำงานเฉลี่ยวันละเกือบสองชั่วโมง ซึ่งนานกว่าเมื่อห้าปีก่อนประมาณยี่สิบนาที ผู้ตอบแบบสอบถามกว่าครึ่งบอกว่า ถ้าบริษัทอนุญาต ก็พร้อมจะทำงานจากบ้านอย่างน้อยสัปดาห์ละสองวัน ถึงแม้ว่าจะต้องจ่ายค่าไฟฟ้าเพิ่มขึ้นก็ตาม อย่างไรก็ตาม นักวิชาการเตือนว่า การทำงานจากบ้านไม่ได้เหมาะกับทุกอาชีพ เช่น งานบริการและงานในโรงงาน";

const NEWS_MARATHON =
  "นักวิ่งชาวเคนยาคว้าแชมป์งานวิ่งมาราธอนกรุงเทพฯ ปีนี้ ทั้ง ๆ ที่ได้รับบาดเจ็บที่ข้อเท้าตั้งแต่กิโลเมตรที่สามสิบ เขาทำเวลาได้สองชั่วโมงสิบสองนาที ช้ากว่าสถิติของสนามเพียงหนึ่งนาที ส่วนนักวิ่งไทยที่ทำเวลาดีที่สุดเข้าเส้นชัยเป็นอันดับที่แปด";

const news = onAudio(L_NEWS);
const listenNews: Question[] = [
  ...news(1, NEWS_WEATHER1, [
    [
      "พรุ่งนี้ภาคใต้อากาศเป็นอย่างไร",
      ["ฝนตกเกือบทั้งวัน", "อากาศเย็นตอนเช้า", "อากาศร้อนมาก", "อากาศแจ่มใส"],
      "ภาคใต้ (phak tai) = wilayah selatan: ฝนตกเกือบทั้งวัน (fon tok kueap thang wan) = hujan hampir seharian. Udara dingin pagi hari untuk utara dan timur laut; panas untuk Bangkok.",
    ],
  ]),
  ...news(1, NEWS_MARKET, [
    [
      "ตลาดน้ำแห่งนี้เปิดวันไหน",
      ["วันเสาร์และวันอาทิตย์", "ทุกวัน", "วันจันทร์ถึงวันศุกร์", "เฉพาะวันเสาร์"],
      "เปิดทุกวันเสาร์และวันอาทิตย์ (poet thuk wan sao lae wan athit) = buka setiap Sabtu dan Minggu. Sabtu ini hanya hari peresmiannya.",
    ],
    [
      "ใครจะได้รับหมวกฟรี",
      ["นักท่องเที่ยว 300 คนแรกในวันเปิดตลาด", "นักท่องเที่ยวทุกคน", "คนที่มาก่อนเจ็ดโมงเช้าทุกวัน", "แม่ค้าในตลาดน้ำ"],
      "สามร้อยคนแรก (sam roi khon raek) = 300 orang pertama, dan hanya ในวันเปิดตลาด (pada hari pembukaan).",
    ],
  ]),
  ...news(2, NEWS_SCAM, [
    [
      "นักท่องเที่ยวถูกหลอกอย่างไร",
      ["ถูกหลอกให้ซื้ออัญมณีปลอม", "ถูกขโมยกระเป๋าในวัด", "ถูกเก็บค่าเข้าวัดแพงเกินจริง", "ถูกพาไปพักผิดโรงแรม"],
      "ถูกหลอกให้ซื้ออัญมณีปลอม (thuk lok hai sue anyamani plom) = ditipu agar membeli permata palsu. ถูก + kata kerja = pasif untuk kejadian merugikan.",
    ],
    [
      "ตำรวจแนะนำให้ทำอะไร",
      ["ตรวจสอบเวลาเปิดปิดจากเว็บไซต์ทางการ", "งดไปเที่ยววัด", "ซื้อเครื่องประดับเฉพาะร้านที่มีคนแนะนำ", "เที่ยวกับไกด์ทุกครั้ง"],
      "Polisi menyarankan ตรวจสอบเวลาเปิดปิด (truatsop wela poet pit) = memeriksa jam buka-tutup di situs resmi, karena penipu berbohong bahwa kuil tutup. Toko yang \"direkomendasikan orang\" justru modus penipuannya.",
    ],
  ]),
  ...news(2, NEWS_COLD, [
    [
      "คนที่จะไปเที่ยวบนดอยในช่วงนี้ควรเตรียมอะไร",
      ["เสื้อกันหนาวหนา ๆ", "ครีมกันแดดและชุดว่ายน้ำ", "ร่มสำหรับฝนตกหนัก", "ไม่ต้องเตรียมอะไรเป็นพิเศษ"],
      "บนยอดดอยอาจหนาวจัด (bon yot doi at nao chat) = di puncak gunung bisa sangat dingin, sekitar 5 derajat. Hujan deras disebut untuk wilayah selatan, bukan gunung di utara.",
    ],
  ]),
  ...news(3, NEWS_COMMUTE, [
    [
      "เมื่อห้าปีก่อน คนวัยทำงานใช้เวลาเดินทางเฉลี่ยวันละประมาณเท่าไร",
      ["ประมาณหนึ่งชั่วโมงสี่สิบนาที", "เกือบสองชั่วโมง", "สองชั่วโมงยี่สิบนาที", "ประมาณยี่สิบนาที"],
      "Sekarang เกือบสองชั่วโมง (kueap song chuamong, hampir dua jam), dan itu นานกว่า (lebih lama) 20 menit dibanding lima tahun lalu. Jadi dulu sekitar 2 jam − 20 menit = 1 jam 40 menit.",
    ],
    [
      "นักวิชาการมีความเห็นอย่างไร",
      ["การทำงานจากบ้านไม่เหมาะกับบางอาชีพ", "ทุกบริษัทควรให้พนักงานทำงานจากบ้าน", "ค่าไฟฟ้าแพงเกินไป", "คนทำงานโรงงานควรทำงานจากบ้าน"],
      "ไม่ได้เหมาะกับทุกอาชีพ (mai dai mo kap thuk achip) = tidak cocok untuk semua profesi, misalnya layanan dan pabrik. Biaya listrik disebut oleh responden, bukan oleh akademisi.",
    ],
  ]),
  ...news(3, NEWS_MARATHON, [
    [
      "ข้อใดถูกต้อง",
      ["แชมป์บาดเจ็บระหว่างการแข่งขัน แต่ยังชนะ", "แชมป์ทำลายสถิติของสนาม", "นักวิ่งไทยได้อันดับที่สาม", "แชมป์ถอนตัวที่กิโลเมตรที่สามสิบ"],
      "ทั้ง ๆ ที่ได้รับบาดเจ็บ (thang thang thi dai rap batchep) = padahal cedera sejak km 30, ia tetap juara. Waktunya ช้ากว่าสถิติ (lebih lambat dari rekor) satu menit, jadi rekor tidak pecah; pelari Thai terbaik di urutan ke-8.",
    ],
  ]),
];

// ---------- การอ่าน: ป้ายและประกาศ ----------

const SIGN_LIB =
  "ประกาศห้องสมุดคณะ\nช่วงสอบ ตั้งแต่วันที่ 1 มีนาคม ห้องสมุดจะขยายเวลาเปิดเป็น 08.00–24.00 น. ทุกวัน (รวมวันเสาร์–อาทิตย์)\nหลังเวลา 20.00 น. ต้องแสดงบัตรนักศึกษาที่ทางเข้า\nห้องอ่านหนังสือกลุ่มต้องจองล่วงหน้าทางออนไลน์ ใช้ได้ครั้งละไม่เกิน 2 ชั่วโมง";

const SIGN_HOTEL =
  "ประกาศ\nผู้เข้าพักที่ต้องการเช็กเอาต์หลังเวลา 12.00 น. กรุณาแจ้งแผนกต้อนรับล่วงหน้า\n- เช็กเอาต์ไม่เกิน 15.00 น. คิดค่าบริการเพิ่ม 300 บาท\n- เช็กเอาต์หลัง 15.00 น. คิดราคาห้องเต็มอีกหนึ่งคืน";

const SIGN_WASTE =
  "ประกาศสำนักงานเขต\nเรื่อง การเก็บขยะชิ้นใหญ่\nเพื่อให้ชุมชนสะอาดและปลอดภัย สำนักงานเขตจะให้บริการเก็บขยะชิ้นใหญ่ เช่น ที่นอน ตู้ และโซฟา โดยไม่เสียค่าใช้จ่าย ทุกวันพฤหัสบดีที่สองของเดือน ผู้ที่ประสงค์จะใช้บริการต้องลงทะเบียนล่วงหน้าอย่างน้อย 3 วันทำการ ทางโทรศัพท์หรือแอปพลิเคชันของเขต และนำขยะมาวางไว้หน้าบ้านก่อนเวลา 07.00 น. ของวันเก็บ\nทั้งนี้ ไม่รับเก็บขยะอันตราย เช่น แบตเตอรี่ และหลอดไฟ";

const SIGN_OFFICE =
  "แจ้งพนักงานทุกท่าน\nเนื่องจากระบบปรับอากาศชั้น 5 อยู่ระหว่างการซ่อมแซม พนักงานฝ่ายบัญชีซึ่งทำงานอยู่ที่ชั้น 5 สามารถเลือกทำงานจากบ้าน หรือย้ายไปใช้ห้องประชุมใหญ่ชั้น 3 เป็นการชั่วคราว ตั้งแต่วันจันทร์ถึงวันพุธหน้า ผู้ที่ประสงค์จะทำงานจากบ้าน กรุณาแจ้งหัวหน้าฝ่ายของตนภายในวันศุกร์นี้\nฝ่ายอาคารสถานที่";

const sign = onText(R_SIGN);
const readSigns: Question[] = [
  ...sign(1, "ห้ามจอดรถขวางประตู\nฝ่าฝืนจะถูกล็อกล้อ ปรับ 500 บาท", [
    [
      "ป้ายนี้บอกอะไร",
      ["ถ้าจอดรถขวางประตู รถจะถูกล็อกล้อและต้องเสียค่าปรับ", "จอดรถหน้าประตูได้ ค่าจอด 500 บาท", "ที่จอดรถนี้สำหรับลูกค้าเท่านั้น", "ประตูนี้ปิดตลอดเวลา"],
      "ห้ามจอดรถขวางประตู (ham chot rot khwang pratu) = dilarang parkir menghalangi pintu. ฝ่าฝืน (faphuen) = melanggar, ถูกล็อกล้อ (thuk lok lo) = rodanya dikunci, ปรับ (prap) = denda. 500 baht itu denda, bukan tarif parkir.",
    ],
  ]),
  ...sign(1, "ลิฟต์ขัดข้อง\nกรุณาใช้บันได\nขออภัยในความไม่สะดวก", [
    [
      "ป้ายนี้หมายความว่าอะไร",
      ["ลิฟต์ใช้ไม่ได้ ต้องใช้บันไดแทน", "ห้ามใช้บันได", "ลิฟต์สำหรับพนักงานเท่านั้น", "ลิฟต์จะเปิดใช้พรุ่งนี้"],
      "ขัดข้อง (khatkhong) = rusak/bermasalah. กรุณาใช้บันได (karuna chai bandai) = silakan pakai tangga. Tidak disebut kapan lift diperbaiki.",
    ],
  ]),
  ...sign(1, "น้ำดื่มฟรี\nสำหรับลูกค้าที่ใช้บริการ\nกรุณาบริการตนเอง", [
    [
      "ข้อใดถูกต้อง",
      ["ลูกค้าหยิบน้ำดื่มเองได้โดยไม่ต้องจ่ายเงิน", "น้ำดื่มขวดละ 10 บาท", "พนักงานจะนำน้ำไปเสิร์ฟที่โต๊ะ", "ทุกคนที่เดินผ่านหยิบน้ำได้"],
      "ฟรี (fri) = gratis, บริการตนเอง (borikan ton eng) = layani sendiri. Air hanya สำหรับลูกค้า (untuk pelanggan), bukan untuk semua orang yang lewat.",
    ],
  ]),
  ...sign(2, SIGN_LIB, [
    [
      "ถ้าจะเข้าห้องสมุดตอนสามทุ่ม ต้องทำอย่างไร",
      ["แสดงบัตรนักศึกษาที่ทางเข้า", "จองล่วงหน้าทางออนไลน์", "เข้าไม่ได้ เพราะห้องสมุดปิดแล้ว", "จ่ายค่าเข้าเพิ่ม"],
      "สามทุ่ม (sam thum) = 21.00, sudah lewat 20.00, jadi harus menunjukkan kartu mahasiswa. Perpustakaan baru tutup pukul 24.00. Pemesanan daring hanya untuk ruang belajar kelompok.",
    ],
    [
      "ข้อใดไม่ถูกต้องตามประกาศ",
      ["ห้องอ่านหนังสือกลุ่มใช้ได้ทั้งวันโดยไม่ต้องจอง", "ห้องสมุดเปิดวันอาทิตย์ด้วย", "ห้องสมุดปิดเวลาเที่ยงคืน", "ใช้ห้องกลุ่มได้ครั้งละไม่เกินสองชั่วโมง"],
      "Ruang kelompok ต้องจองล่วงหน้า (tong chong luangna, wajib dipesan dulu) dan maksimal 2 jam. 24.00 = เที่ยงคืน (thiang khuen), dan Sabtu–Minggu ikut buka.",
    ],
  ]),
  ...sign(2, SIGN_HOTEL, [
    [
      "ห้องราคาคืนละ 1,200 บาท ถ้าผู้เข้าพักเช็กเอาต์บ่ายสองโมง ต้องจ่ายเพิ่มเท่าไร",
      ["300 บาท", "1,200 บาท", "1,500 บาท", "ไม่ต้องจ่ายเพิ่ม"],
      "บ่ายสองโมง (bai song mong) = 14.00: lewat 12.00 tetapi belum lewat 15.00, jadi tambahannya 300 baht. Harga satu malam penuh hanya bila check-out setelah 15.00.",
    ],
  ]),
  ...sign(3, SIGN_WASTE, [
    [
      "ถ้าต้องการทิ้งโซฟาเก่า ข้อใดถูกต้อง",
      ["ต้องลงทะเบียนล่วงหน้าอย่างน้อย 3 วันทำการ", "ต้องจ่ายค่าเก็บขยะ", "ต้องนำโซฟาไปส่งที่สำนักงานเขตเอง", "วางโซฟาไว้หน้าบ้านได้ทุกวันพฤหัสบดี"],
      "ผู้ที่ประสงค์จะใช้บริการต้องลงทะเบียนล่วงหน้า (phu thi prasong … tong longthabian luangna) = yang ingin memakai layanan wajib mendaftar dulu. โดยไม่เสียค่าใช้จ่าย = gratis, dan pengambilan hanya วันพฤหัสบดีที่สองของเดือน (Kamis kedua tiap bulan), bukan tiap Kamis.",
    ],
    [
      "สิ่งใดที่บริการนี้ไม่รับเก็บ",
      ["แบตเตอรี่รถยนต์", "ที่นอน", "ตู้เสื้อผ้า", "โซฟา"],
      "ไม่รับเก็บขยะอันตราย (mai rap kep khaya antarai) = tidak menerima sampah berbahaya, misalnya แบตเตอรี่ (baterai) dan lampu. Kasur, lemari, dan sofa justru contoh sampah besar yang diangkut.",
    ],
  ]),
  ...sign(3, SIGN_OFFICE, [
    [
      "พนักงานฝ่ายบัญชีที่อยากทำงานจากบ้านต้องทำอะไร",
      ["แจ้งหัวหน้าฝ่ายของตนภายในวันศุกร์นี้", "แจ้งฝ่ายอาคารสถานที่ภายในวันจันทร์", "จองห้องประชุมชั้น 3", "ไม่ต้องทำอะไร เพราะทุกคนต้องทำงานจากบ้าน"],
      "ผู้ที่ประสงค์จะทำงานจากบ้าน กรุณาแจ้งหัวหน้าฝ่าย (phu thi prasong … karuna chaeng huana fai) = yang ingin bekerja dari rumah harap memberi tahu kepala bagiannya. ฝ่ายอาคารสถานที่ hanya pengirim pengumuman, dan kerja dari rumah adalah pilihan (เลือก), bukan kewajiban.",
    ],
  ]),
];

// ---------- การอ่าน: ตารางและโฆษณา ----------

const AD_VAN =
  "ตารางรถตู้ กรุงเทพฯ – พัทยา\nรอบ   ออกจากกรุงเทพฯ   ถึงพัทยา\n1        07.00 น.             09.00 น.\n2        10.30 น.             12.30 น.\n3        14.00 น.             16.00 น.\n4        17.30 น.             19.30 น.\nค่าโดยสาร ผู้ใหญ่ 150 บาท เด็กอายุต่ำกว่า 10 ปี 100 บาท";

const AD_BIKE =
  "ขายจักรยานมือสอง\nใช้มาแค่ 6 เดือน สภาพดีมาก\nราคา 3,500 บาท (ซื้อมา 6,000 บาท)\nแถมหมวกกันน็อกและไฟหน้า\nสนใจโทรหาคุณบอย หลัง 18.00 น.";

const AD_GYM =
  "ฟิตเนสสุขภาพดี – อัตราค่าสมาชิก\nรายเดือน          1,200 บาท\nราย 3 เดือน       3,000 บาท\nรายปี              9,600 บาท\nนักศึกษาแสดงบัตร ลด 20% (เฉพาะรายเดือนและราย 3 เดือน)\nสมัครวันนี้ ทดลองใช้ฟรี 1 วัน";

const AD_PIZZA =
  "พิซซ่าบ้านสวน – โปรโมชันเดือนนี้\n- ซื้อพิซซ่าถาดใหญ่ 1 ถาด แถมน้ำอัดลม 1 ขวด\n- ทุกวันอังคาร พิซซ่าถาดกลางลด 50%\n- สั่งออนไลน์ครบ 500 บาท ส่งฟรี (ระยะทางไม่เกิน 5 กม.)\n* โปรโมชันนี้ใช้ร่วมกับส่วนลดอื่นไม่ได้";

const AD_MOBILE =
  "เปรียบเทียบแพ็กเกจอินเทอร์เน็ตมือถือ (รายเดือน)\nแพ็กเกจ A   299 บาท   เน็ต 15 GB   โทรฟรี 100 นาที\nแพ็กเกจ B   399 บาท   เน็ตไม่จำกัด (ความเร็วลดลงเมื่อใช้ครบ 30 GB)   โทรฟรี 200 นาที\nแพ็กเกจ C   599 บาท   เน็ตไม่จำกัดเต็มความเร็ว   โทรฟรีไม่จำกัด\nสมัครภายในสิ้นเดือนนี้ ลดค่าบริการ 10% นาน 6 เดือน (เฉพาะแพ็กเกจ B และ C)\nทุกแพ็กเกจต้องใช้บริการอย่างน้อย 12 เดือน";

const AD_HOUSE =
  "ให้เช่าบ้านเดี่ยว 2 ชั้น ย่านลาดพร้าว\n3 ห้องนอน 2 ห้องน้ำ ที่จอดรถ 2 คัน\nใกล้โรงเรียนนานาชาติและตลาดสด\nเลี้ยงสัตว์เล็กได้ ไม่อนุญาตให้ใช้เป็นที่ทำธุรกิจ\nค่าเช่าเดือนละ 25,000 บาท\nวันทำสัญญา ชำระเงินมัดจำ 2 เดือน และค่าเช่าล่วงหน้า 1 เดือน";

const ad = onText(R_AD);
const readAds: Question[] = [
  ...ad(1, AD_VAN, [
    [
      "ถ้าต้องการถึงพัทยาก่อนบ่ายโมง รอบที่ออกช้าที่สุดที่ยังทันคือรอบใด",
      ["รอบ 10.30 น.", "รอบ 07.00 น.", "รอบ 14.00 น.", "รอบ 17.30 น."],
      "บ่ายโมง (bai mong) = 13.00. Keberangkatan 10.30 tiba 12.30, masih sebelum 13.00; keberangkatan 14.00 baru tiba 16.00. Keberangkatan 07.00 juga tiba tepat waktu, tetapi bukan yang paling akhir.",
    ],
    [
      "พ่อแม่กับลูกอายุ 8 ขวบหนึ่งคน ต้องจ่ายค่าโดยสารทั้งหมดเท่าไร",
      ["400 บาท", "450 บาท", "300 บาท", "350 บาท"],
      "Dua orang dewasa 2 × 150 = 300 baht, ditambah anak di bawah 10 tahun (อายุต่ำกว่า 10 ปี) 100 baht = 400 baht.",
    ],
  ]),
  ...ad(1, AD_BIKE, [
    [
      "ข้อใดถูกต้อง",
      ["ผู้ซื้อจะได้หมวกกันน็อกด้วย", "จักรยานคันนี้ใช้มาหกปีแล้ว", "ราคาขายคือ 6,000 บาท", "โทรหาคุณบอยได้ตลอดทั้งวัน"],
      "แถม (thaem) = bonus/gratis: helm dan lampu depan. Sepeda baru dipakai 6 เดือน (duean, bulan), harga jualnya 3.500 baht (6.000 adalah harga beli), dan telepon hanya setelah 18.00.",
    ],
  ]),
  ...ad(2, AD_GYM, [
    [
      "นักศึกษาสมัครสมาชิกราย 3 เดือน ต้องจ่ายเท่าไร",
      ["2,400 บาท", "3,000 บาท", "2,880 บาท", "960 บาท"],
      "Diskon mahasiswa 20% berlaku untuk paket 3 bulan: 3.000 − 600 = 2.400 baht. 2.880 baht keliru menghitung dari paket bulanan (1.200 × 3 × 0,8).",
    ],
    [
      "สำหรับคนทั่วไปที่จะใช้ฟิตเนส 12 เดือน แบบใดถูกที่สุด",
      ["สมัครรายปี", "สมัครรายเดือน 12 ครั้ง", "สมัครราย 3 เดือน 4 ครั้ง", "ทุกแบบราคาเท่ากัน"],
      "Bulanan 12 × 1.200 = 14.400 baht, tiga bulanan 4 × 3.000 = 12.000 baht, tahunan รายปี (rai pi) hanya 9.600 baht.",
    ],
  ]),
  ...ad(2, AD_PIZZA, [
    [
      "ข้อใดไม่ถูกต้องตามโฆษณา",
      ["ใช้โปรโมชันนี้พร้อมกับคูปองส่วนลดอื่นได้", "ซื้อถาดใหญ่ได้น้ำอัดลมฟรี", "วันอังคารถาดกลางราคาครึ่งเดียว", "สั่งออนไลน์ครบ 500 บาทส่งฟรีในระยะ 5 กม."],
      "ใช้ร่วมกับส่วนลดอื่นไม่ได้ (chai ruam kap suanlot uen mai dai) = tidak bisa digabung dengan diskon lain. ลด 50% = setengah harga, dan แถม = bonus minuman.",
    ],
  ]),
  ...ad(3, AD_MOBILE, [
    [
      "ใครเหมาะกับแพ็กเกจ A ที่สุด",
      ["คนที่ใช้เน็ตเดือนละประมาณ 10 GB และโทรไม่บ่อย", "คนที่ดูวิดีโอออนไลน์วันละหลายชั่วโมง", "คนที่โทรหาลูกค้าวันละหลายชั่วโมง", "คนที่จะใช้บริการแค่ 3 เดือน"],
      "Paket A berisi 15 GB dan 100 menit, cukup untuk pemakaian ringan. Penonton video butuh internet tak terbatas, penelepon berat butuh paket C, dan semua paket wajib minimal 12 bulan (อย่างน้อย 12 เดือน).",
    ],
    [
      "ถ้าสมัครแพ็กเกจ B ภายในสิ้นเดือนนี้ หกเดือนแรกจะจ่ายเดือนละเท่าไร",
      ["359.10 บาท", "399 บาท", "299 บาท", "389 บาท"],
      "Diskon 10% selama 6 bulan untuk paket B: 399 − 39,90 = 359,10 baht. 389 baht keliru karena mengurangi 10 baht, bukan 10 persen.",
    ],
  ]),
  ...ad(3, AD_HOUSE, [
    [
      "ในวันทำสัญญา ผู้เช่าต้องชำระเงินทั้งหมดเท่าไร",
      ["75,000 บาท", "25,000 บาท", "50,000 บาท", "100,000 บาท"],
      "มัดจำ 2 เดือน (matcham song duean, deposit dua bulan) 50.000 baht ditambah ค่าเช่าล่วงหน้า 1 เดือน (sewa di muka satu bulan) 25.000 baht = 75.000 baht.",
    ],
  ]),
];

// ---------- การอ่าน: อีเมลและบทความ ----------

const TEXT_FON =
  "ถึง แอน\nเป็นยังไงบ้าง ตอนนี้เราย้ายมาทำงานที่ขอนแก่นได้สองเดือนแล้วนะ ที่นี่อากาศร้อนกว่ากรุงเทพฯ นิดหน่อย แต่ค่าครองชีพถูกกว่ามาก อาหารอีสานก็อร่อยทุกร้านเลย เดือนหน้าเราจะกลับกรุงเทพฯ ไปงานแต่งงานของพี่สาว ถ้าแอนว่าง เจอกันหน่อยนะ\nคิดถึง\nฝน";

const TEXT_DURIAN =
  "หลายคนคิดว่าทุเรียนเป็นผลไม้ที่มีกลิ่นแรงจนชาวต่างชาติไม่ชอบ แต่ปัจจุบันนักท่องเที่ยวจากหลายประเทศเดินทางมาประเทศไทยในช่วงเดือนพฤษภาคมถึงกรกฎาคมเพื่อกินทุเรียนโดยเฉพาะ เพราะเป็นช่วงที่ทุเรียนออกผลมากที่สุด อย่างไรก็ตาม โรงแรมและรถไฟฟ้าหลายแห่งยังห้ามนำทุเรียนเข้าไป เพราะกลิ่นของทุเรียนติดอยู่นาน";

const TEXT_SHOES =
  "เรื่อง: สินค้าไม่ตรงกับที่สั่ง\nเรียน ฝ่ายบริการลูกค้า\nดิฉันสั่งซื้อรองเท้าวิ่งสีดำ ขนาด 38 ทางเว็บไซต์ของท่านเมื่อวันที่ 3 และได้รับสินค้าเมื่อวานนี้ แต่รองเท้าที่ได้รับเป็นสีขาว ขนาด 39 ดิฉันได้ตรวจดูใบสั่งซื้ออีกครั้งแล้ว ข้อมูลในใบสั่งซื้อถูกต้องทุกอย่าง จึงขอเปลี่ยนเป็นสินค้าตามที่สั่ง หากไม่มีสินค้า ขอให้คืนเงินเข้าบัตรเครดิตใบเดิม ดิฉันได้แนบรูปถ่ายสินค้าและใบสั่งซื้อมาพร้อมกับอีเมลนี้แล้ว\nขอแสดงความนับถือ\nสุนิสา";

const TEXT_WAI =
  "การไหว้เป็นการทักทายแบบไทยที่แสดงความเคารพ ผู้ที่อายุน้อยกว่าหรือมีตำแหน่งต่ำกว่าควรจะเป็นฝ่ายไหว้ก่อน ส่วนผู้ใหญ่จะรับไหว้ โดยยกมือขึ้นในระดับที่ต่ำกว่า สำหรับชาวต่างชาติ คนไทยส่วนใหญ่ไม่ได้คาดหวังให้ไหว้ถูกต้องทุกครั้ง แต่ถ้าชาวต่างชาติไหว้เด็กหรือพนักงานร้านอาหารก่อน อาจทำให้อีกฝ่ายรู้สึกไม่สบายใจ";

const TEXT_QR =
  "ในช่วงไม่กี่ปีที่ผ่านมา การจ่ายเงินด้วยการสแกนคิวอาร์โค้ดได้รับความนิยมอย่างมากในประเทศไทย ไม่เพียงแต่ในห้างสรรพสินค้าเท่านั้น แม้แต่ร้านก๋วยเตี๋ยวริมทางหรือแม่ค้าขายผลไม้ในตลาดสดก็มีป้ายคิวอาร์โค้ดติดไว้ ผู้ขายหลายคนบอกว่า ยิ่งลูกค้าใช้คิวอาร์โค้ดมากเท่าไร ก็ยิ่งไม่ต้องเตรียมเงินทอนมากเท่านั้น และยังลดความเสี่ยงจากการรับธนบัตรปลอมด้วย อย่างไรก็ตาม ผู้สูงอายุจำนวนไม่น้อยยังคงชอบใช้เงินสด เพราะไม่คุ้นเคยกับโทรศัพท์มือถือ และกังวลว่าจะถูกหลอกให้โอนเงินผิดบัญชี ร้านค้าส่วนใหญ่จึงยังรับทั้งสองแบบ";

const TEXT_TRIP =
  "เรียน ผู้ปกครองนักเรียนชั้นประถมศึกษาปีที่ 4\nตามที่โรงเรียนได้กำหนดให้นักเรียนไปทัศนศึกษาที่สวนสัตว์ในวันศุกร์ที่ 14 นั้น เนื่องจากกรมอุตุนิยมวิทยาพยากรณ์ว่าจะมีพายุฝนในวันดังกล่าว โรงเรียนจึงขอเลื่อนการทัศนศึกษาไปเป็นวันศุกร์ที่ 21 นักเรียนที่ชำระค่าใช้จ่ายแล้วไม่ต้องชำระเพิ่ม หากผู้ปกครองท่านใดไม่สะดวกให้บุตรหลานไปในวันใหม่ สามารถขอรับเงินคืนได้ที่ห้องธุรการภายในวันที่ 18\nจึงเรียนมาเพื่อทราบ\nครูประจำชั้น";

const text = onText(R_TEXT);
const readText: Question[] = [
  ...text(1, TEXT_FON, [
    [
      "ฝนย้ายไปทำงานที่ขอนแก่นนานเท่าไรแล้ว",
      ["สองเดือน", "หนึ่งเดือน", "สองปี", "ยังไม่ได้ย้าย"],
      "ย้ายมาทำงานที่ขอนแก่นได้สองเดือนแล้ว (yai ma thamngan thi Khon Kaen dai song duean laeo) = sudah dua bulan pindah kerja ke Khon Kaen. Pola kata kerja + ได้ + lama + แล้ว.",
    ],
    [
      "เดือนหน้าฝนจะกลับกรุงเทพฯ เพื่ออะไร",
      ["ไปงานแต่งงานของพี่สาว", "ไปเริ่มงานใหม่", "ไปเยี่ยมแอนที่โรงพยาบาล", "ไปกินอาหารอีสาน"],
      "ไปงานแต่งงานของพี่สาว (pai ngan taengngan khong phi sao) = menghadiri pernikahan kakak perempuannya. Bertemu Ann hanya bila Ann senggang.",
    ],
  ]),
  ...text(1, TEXT_DURIAN, [
    [
      "ทำไมโรงแรมหลายแห่งห้ามนำทุเรียนเข้าไป",
      ["กลิ่นของทุเรียนติดอยู่นาน", "ทุเรียนราคาแพง", "นักท่องเที่ยวไม่ชอบทุเรียน", "ทุเรียนออกผลแค่บางเดือน"],
      "เพราะกลิ่นของทุเรียนติดอยู่นาน (phro klin khong thurian tit yu nan) = karena baunya menempel lama. Artikel justru menyebut banyak turis datang khusus untuk makan durian.",
    ],
  ]),
  ...text(2, TEXT_SHOES, [
    [
      "ปัญหาของสุนิสาคืออะไร",
      ["ได้รับรองเท้าผิดสีและผิดขนาด", "ยังไม่ได้รับสินค้า", "สั่งขนาดผิดเอง", "รองเท้าที่ได้รับชำรุด"],
      "Ia memesan hitam ukuran 38 tetapi menerima putih ukuran 39. ข้อมูลในใบสั่งซื้อถูกต้องทุกอย่าง (khomun nai bai sangsue thuk tong thuk yang) = data di pesanan benar semua, jadi bukan kesalahannya sendiri.",
    ],
    [
      "สุนิสาต้องการอะไรเป็นอันดับแรก",
      ["เปลี่ยนเป็นรองเท้าสีดำขนาด 38", "ได้เงินคืนทันที", "ซื้อรองเท้าคู่ใหม่เพิ่ม", "ได้ส่วนลดในการซื้อครั้งต่อไป"],
      "ขอเปลี่ยนเป็นสินค้าตามที่สั่ง (kho plian pen sinkha tam thi sang) = minta ditukar sesuai pesanan. Uang kembali hanya หากไม่มีสินค้า (bila barangnya tidak ada).",
    ],
  ]),
  ...text(2, TEXT_WAI, [
    [
      "ตามบทความ ข้อใดถูกต้อง",
      ["คนที่อายุน้อยกว่าควรไหว้ก่อน", "ผู้ใหญ่ควรไหว้เด็กก่อนเสมอ", "คนไทยคาดหวังให้ชาวต่างชาติไหว้ถูกต้องทุกครั้ง", "ควรไหว้พนักงานร้านอาหารก่อนทุกครั้งเพื่อแสดงความสุภาพ"],
      "ผู้ที่อายุน้อยกว่า…ควรจะเป็นฝ่ายไหว้ก่อน (phu thi ayu noi kwa … khuan cha pen fai wai kon) = yang lebih muda sebaiknya memberi salam wai lebih dulu. Memberi wai kepada pelayan restoran lebih dulu malah membuatnya ไม่สบายใจ (tidak nyaman).",
    ],
  ]),
  ...text(3, TEXT_QR, [
    [
      "ผู้ขายได้ประโยชน์อะไรจากการรับเงินผ่านคิวอาร์โค้ด",
      ["ไม่ต้องเตรียมเงินทอนมาก", "ขายของได้ราคาสูงขึ้น", "ไม่ต้องเสียภาษี", "มีลูกค้าผู้สูงอายุมากขึ้น"],
      "ยิ่ง…มากเท่าไร ก็ยิ่ง…มากเท่านั้น (ying … mak thaorai ko ying … mak thao nan) = makin banyak …, makin …: makin banyak pembeli memakai QR, makin sedikit uang kembalian yang perlu disiapkan. Manfaat lain: mengurangi risiko uang palsu.",
    ],
    [
      "ทำไมร้านค้าส่วนใหญ่ยังรับเงินสด",
      ["ผู้สูงอายุหลายคนยังชอบใช้เงินสด", "คิวอาร์โค้ดใช้ได้เฉพาะในห้าง", "ไม่มีธนบัตรปลอมแล้ว", "รัฐบาลห้ามใช้คิวอาร์โค้ดในตลาด"],
      "Kalimat terakhir memakai จึง (chueng, maka): karena banyak lansia masih suka uang tunai (ไม่คุ้นเคยกับโทรศัพท์มือถือ, tidak terbiasa dengan ponsel), toko menerima keduanya. QR justru dipakai sampai di pasar.",
    ],
  ]),
  ...text(3, TEXT_TRIP, [
    [
      "ข้อใดถูกต้องตามจดหมายนี้",
      ["ผู้ปกครองที่ไม่สะดวกวันที่ 21 ขอเงินคืนได้ถึงวันที่ 18", "การทัศนศึกษาถูกยกเลิก", "นักเรียนต้องจ่ายเงินเพิ่มสำหรับวันใหม่", "โรงเรียนเลื่อนวันเพราะสวนสัตว์ปิด"],
      "ขอเลื่อน (kho luean) = diundur ke tanggal 21, bukan ยกเลิก (dibatalkan). Penyebabnya prakiraan พายุฝน (phayu fon, badai hujan). Yang tidak bisa ikut boleh minta uang kembali ภายในวันที่ 18 (paling lambat tanggal 18); tidak ada biaya tambahan.",
    ],
  ]),
];

// ---------- ลักษณนาม ----------

const clf = fill(G_CLF);
const classifiers: Question[] = [
  ...clf(1, [
    ["แมวที่บ้านฉันมีสาม ___", ["ตัว", "คน", "อัน", "ใบ"], "ตัว (tua) adalah penggolong untuk hewan. คน (khon) hanya untuk manusia, ใบ (bai) untuk tas, gelas, atau tiket."],
    ["ผมซื้อตั๋วหนังไว้สอง ___ แล้ว", ["ใบ", "ตัว", "เล่ม", "คัน"], "ตั๋ว (tua, tiket) memakai ใบ (bai), sama seperti kartu dan tas. เล่ม (lem) untuk buku, คัน (khan) untuk kendaraan."],
  ]),
  gap({
    task: G_CLF,
    level: 1,
    prompt: "Pilih kata penggolong (ลักษณนาม) yang tepat.",
    text: "ที่ตลาด แม่ซื้อแตงโม 2 [0] และปลาทู 5 [1]",
    gaps: [
      ["ลูก", "ตัว", "เล่ม", "แผ่น"],
      ["ตัว", "ลูก", "ใบ", "เล่ม"],
    ],
    explain: "Buah bulat besar seperti แตงโม (taengmo, semangka) memakai ลูก (luk). Ikan, seperti hewan lain, memakai ตัว (tua).",
  }),
  ...clf(2, [
    ["บ้านหลังนี้มีห้องนอนสาม ___", ["ห้อง", "หลัง", "อัน", "ใบ"], "Ruangan dihitung dengan mengulang katanya sendiri: ห้องนอนสามห้อง (hong non sam hong). หลัง (lang) dipakai untuk rumahnya, bukan untuk kamarnya."],
    ["คุณครูแจกกระดาษให้นักเรียนคนละสอง ___", ["แผ่น", "เล่ม", "ตัว", "ลูก"], "Benda tipis dan datar seperti กระดาษ (kradat, kertas) memakai แผ่น (phaen). เล่ม (lem) untuk buku atau buku tulis yang dijilid."],
  ]),
  gap({
    task: G_CLF,
    level: 2,
    prompt: "Pilih kata penggolong (ลักษณนาม) yang tepat.",
    text: "ห้องนี้มีโต๊ะ 4 [0] โทรทัศน์ 1 [1] และหน้าต่าง 2 [2]",
    gaps: [
      ["ตัว", "บาน", "เครื่อง", "ลูก"],
      ["เครื่อง", "บาน", "เล่ม", "ลูก"],
      ["บาน", "ตัว", "เครื่อง", "แผ่น"],
    ],
    explain: "โต๊ะ (meja) dan kursi memakai ตัว (tua). Alat listrik dan mesin seperti โทรทัศน์ (TV) memakai เครื่อง (khrueang). Pintu dan jendela memakai บาน (ban).",
  }),
  ...clf(3, [
    ["ภาษาไทยมีพยัญชนะทั้งหมด 44 ___", ["ตัว", "อัน", "คำ", "เสียง"], "Huruf dihitung dengan ตัว (tua), dari ตัวอักษร (tua akson): ada 44 huruf konsonan. Jumlah bunyinya jauh lebih sedikit (21), jadi เสียง (bunyi) keliru, dan คำ berarti kata."],
    ["วัดนี้มีพระสงฆ์จำพรรษาอยู่ยี่สิบ ___", ["รูป", "คน", "ตัว", "หลัง"], "Biksu (พระสงฆ์ phra song) dihitung dengan รูป (rup), bukan คน; memakai คน untuk biksu dianggap tidak tepat. หลัง untuk bangunan."],
  ]),
  gap({
    task: G_CLF,
    level: 3,
    prompt: "Pilih kata penggolong (ลักษณนาม) yang tepat.",
    text: "บริษัทขนส่งแห่งนี้มีสาขา 8 [0] ทั่วประเทศ มีรถบรรทุก 20 [1] และเรือขนส่งสินค้าอีก 3 [2]",
    gaps: [
      ["แห่ง", "ลูก", "ตัว", "เล่ม"],
      ["คัน", "ลำ", "ตัว", "แห่ง"],
      ["ลำ", "คัน", "ตัว", "แห่ง"],
    ],
    explain: "Tempat dan cabang memakai แห่ง (haeng). Kendaraan darat seperti รถบรรทุก (truk) memakai คัน (khan), sedangkan kapal dan pesawat memakai ลำ (lam).",
  }),
];

// ---------- ไวยากรณ์ ----------

const gram = fill(G_GRAM);
const grammar: Question[] = [
  ...gram(1, [
    [
      "ฉัน ___ กินข้าวเสร็จเมื่อห้านาทีที่แล้ว ตอนนี้ยังไม่หิวเลย",
      ["เพิ่ง", "เคย", "กำลัง", "จะ"],
      "เพิ่ง (phoeng) = baru saja, cocok dengan เมื่อห้านาทีที่แล้ว (lima menit yang lalu). เคย (khoei) = pernah, untuk pengalaman; กำลัง (kamlang) = sedang.",
    ],
    [
      "ตอนนี้คุณแม่ ___ ทำอาหารอยู่ในครัว เดี๋ยวโทรกลับนะคะ",
      ["กำลัง", "เพิ่ง", "เคย", "ได้"],
      "กำลัง … อยู่ (kamlang … yu) = sedang …: Ibu sedang memasak di dapur. เพิ่ง dan เคย tidak dipakai bersama อยู่ untuk kegiatan yang sedang berlangsung.",
    ],
    [
      "ก: คุณ ___ ไปเชียงใหม่ไหมคะ\nข: เคยครับ ไปครั้งเดียวตอนเด็ก ๆ",
      ["เคย", "กำลัง", "เพิ่ง", "ต้อง"],
      "Jawaban เคยครับ (khoei khrap, pernah) menunjukkan pertanyaannya … เคย … ไหม (khoei … mai) = pernah … tidak? Perhatikan คะ di akhir pertanyaan bernada tinggi, sedangkan ค่ะ bernada turun untuk pernyataan.",
    ],
  ]),
  mc({
    task: G_GRAM,
    level: 2,
    prompt: "ข้อใดใช้คำว่า “ถูก” ได้ถูกต้อง",
    opts: ["เขาถูกครูดุเพราะมาสาย", "เขาถูกดุครูเพราะมาสาย", "เขาดุถูกครูเพราะมาสาย", "ถูกเขาครูดุเพราะมาสาย"],
    explain: "Pola pasif: penderita + ถูก (thuk) + pelaku + kata kerja: เขาถูกครูดุ = ia dimarahi guru. Pelaku (ครู), bila disebut, harus berada di antara ถูก dan kata kerja ดุ (du, memarahi).",
  }),
  ...gram(2, [
    [
      "เขาไปทำงาน ___ ยังมีไข้อยู่",
      ["ทั้ง ๆ ที่", "เพราะว่า", "ถ้า", "จนกว่า"],
      "ทั้ง ๆ ที่ (thang thang thi) = padahal/walaupun kenyataannya: ia tetap bekerja padahal masih demam. เพราะว่า (karena) tidak masuk akal, sebab demam bukan alasan untuk bekerja.",
    ],
    [
      "ถ้าปวดฟันมากขนาดนี้ คุณ ___ ไปหาหมอฟันนะ",
      ["ควรจะ", "เคย", "เพิ่ง", "กำลัง"],
      "ควรจะ (khuan cha) = sebaiknya, untuk memberi saran. Kalimat ถ้า… (kalau sakit gigi separah ini) menuntut saran, bukan pengalaman (เคย) atau kejadian baru saja (เพิ่ง).",
    ],
  ]),
  ...gram(3, [
    [
      "___ ฝึกพูดบ่อย ___ พูดได้คล่องขึ้น",
      ["ยิ่ง … ก็ยิ่ง", "ถ้า … แต่", "แม้ … จึง", "ทั้ง … หรือ"],
      "ยิ่ง … ก็ยิ่ง … (ying … ko ying …) = makin … makin …: makin sering berlatih, makin lancar. คล่องขึ้น (khlong khuen, makin lancar) menandai perubahan bertahap yang cocok dengan pola ini. Pasangan lain tidak membentuk hubungan yang logis.",
    ],
    [
      "ไฟในห้องเขาปิดหมดแล้ว เขา ___ นอนแล้ว",
      ["คงจะ", "เคย", "ยัง", "กำลัง"],
      "คงจะ (khong cha) = mungkin/barangkali, menyimpulkan dari bukti (lampu sudah mati semua). ยัง (yang, masih/belum) dan กำลัง (kamlang, sedang) bertentangan dengan แล้ว (laeo, sudah) di akhir kalimat.",
    ],
  ]),
  mc({
    task: G_GRAM,
    level: 3,
    prompt: "ข้อใดเป็นภาษาทางการที่เหมาะจะใช้ในอีเมลถึงอาจารย์",
    opts: [
      "ดิฉันขออนุญาตส่งรายงานช้ากว่ากำหนดหนึ่งวันค่ะ",
      "หนูขอส่งงานช้าวันนึงนะคะอาจารย์",
      "ขอส่งงานช้าหน่อยได้ป่ะ",
      "เดี๋ยวส่งงานพรุ่งนี้นะครับ",
    ],
    explain: "Register resmi memakai ดิฉัน/ผม, ขออนุญาต (kho anuyat, mohon izin), dan ช้ากว่ากำหนด (terlambat dari tenggat). วันนึง, หน่อย, ป่ะ, เดี๋ยว, dan นะ adalah ciri bahasa lisan; ป่ะ juga terlalu santai untuk dosen.",
  }),
];

// ---------- การเรียงประโยค ----------

const order = (level: Lv, items: string[], explain: string, prompt = "Susun kata-kata menjadi kalimat yang benar."): Question => ({
  type: "order",
  task: G_ORDER,
  level,
  prompt,
  items,
  joiner: "",
  explain,
});

const ordering: Question[] = [
  order(1, ["ฉัน", "กำลัง", "อ่านหนังสือ", "อยู่"], "Pola: subjek + กำลัง + kata kerja + อยู่ = sedang …. กำลัง (kamlang) berdiri sebelum kata kerja, อยู่ (yu) di akhir."),
  order(1, ["พี่ชายของผม", "เพิ่ง", "กลับมาจาก", "ญี่ปุ่น"], "เพิ่ง (phoeng, baru saja) berdiri tepat sebelum kata kerja: พี่ชายของผมเพิ่งกลับมาจากญี่ปุ่น = kakak saya baru pulang dari Jepang."),
  order(1, ["คุณ", "เคย", "กิน", "ทุเรียน", "ไหม"], "Pola tanya pengalaman: subjek + เคย + kata kerja + objek + ไหม = pernah … tidak? ไหม (mai) selalu di akhir kalimat."),
  order(2, ["โทรศัพท์ของฉัน", "ถูก", "น้องชาย", "ทำ", "ตก"], "Pola pasif: penderita + ถูก + pelaku + kata kerja: โทรศัพท์ของฉันถูกน้องชายทำตก = ponsel saya dijatuhkan adik. ทำตก (tham tok) = menjatuhkan."),
  order(2, ["เรา", "ควรจะ", "ออกจากบ้าน", "เร็วกว่า", "นี้"], "ควรจะ (khuan cha) sebelum kata kerja; เร็วกว่านี้ (reo kwa ni) = lebih cepat dari ini. Kalimatnya: kita seharusnya berangkat lebih awal dari ini."),
  order(2, ["ผม", "ไม่ค่อย", "ได้", "ออกกำลังกาย", "เลย"], "ไม่ค่อยได้ + kata kerja (mai khoi dai) = jarang sempat melakukan sesuatu. เลย (loei) di akhir sebagai penegas."),
  order(
    3,
    ["ถึงแม้ว่า", "ฝนจะตก", "เขา", "ก็", "ยังไปวิ่ง"],
    "Pola ถึงแม้ว่า … จะ … ก็ … (thueng mae wa … cha … ko …) = meskipun … tetap …. Anak kalimat ถึงแม้ว่าฝนจะตก di depan, lalu subjek induk kalimat (เขา) diikuti ก็ dan ยัง.",
    "Susun kata-kata menjadi kalimat yang diawali ถึงแม้ว่า.",
  ),
  order(3, ["ยิ่ง", "ใกล้วันสอบ", "เขา", "ก็ยิ่ง", "อ่านหนังสือหนักขึ้น"], "Pola ยิ่ง … ก็ยิ่ง … (ying … ko ying …) = makin … makin …: makin dekat hari ujian, makin giat ia belajar. Subjek เขา berdiri sebelum ก็ยิ่ง."),
  order(3, ["ดิฉัน", "ขออนุญาต", "ลา", "ป่วย", "หนึ่งวัน", "ค่ะ"], "Kalimat resmi kepada atasan: ดิฉัน (dichan, saya perempuan, formal) + ขออนุญาต (mohon izin) + ลาป่วย (la puai, cuti sakit) + lama waktu + ค่ะ (kha, nada turun)."),
];

// ---------- การเขียน: เรียงความแสดงความคิดเห็น ----------

const LEN: Record<Lv, { minWords: number; maxWords: number; minutes: number }> = {
  1: { minWords: 70, maxWords: 140, minutes: 25 },
  2: { minWords: 110, maxWords: 200, minutes: 35 },
  3: { minWords: 150, maxWords: 260, minutes: 40 },
};

const essay = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "write",
  task: W_ESSAY,
  level,
  prompt,
  ...LEN[level],
  checklist: [...checklist, "Tanpa partikel lisan (นะ, จ้ะ, หรอก, ครับ/ค่ะ) di dalam esai; ejaan aksara Thai (tanda nada, letak vokal) benar."],
  model,
});

const writing: Question[] = [
  essay(
    1,
    "เขียนเรียงความแสดงความคิดเห็นเรื่อง “เด็กควรเริ่มเรียนภาษาต่างประเทศตั้งแต่อายุน้อยหรือไม่” (Tulis esai pendek: setuju atau tidak, satu alasan dengan contoh, satu kalimat pandangan lain, dan kesimpulan.)",
    ["Menyatakan pendapat di awal (ฉันเห็นด้วย / ผมไม่เห็นด้วย).", "Satu alasan dengan contoh (เช่น …).", "Satu kalimat pandangan lain dengan อย่างไรก็ตาม.", "Kalimat penutup dengan โดยสรุป."],
    "ปัจจุบันพ่อแม่หลายคนอยากให้ลูกเรียนภาษาต่างประเทศตั้งแต่ยังเล็ก ฉันเห็นด้วยกับความคิดนี้ เหตุผลข้อแรกคือ เด็กเรียนภาษาได้เร็วกว่าผู้ใหญ่ โดยเฉพาะการออกเสียง เช่น หลานของฉันอายุหกขวบ เรียนภาษาอังกฤษมาสองปี ตอนนี้ออกเสียงได้ชัดกว่าฉันอีก นอกจากนี้ การรู้ภาษาต่างประเทศยังช่วยให้มีโอกาสเรียนต่อและทำงานมากขึ้น อย่างไรก็ตาม พ่อแม่ไม่ควรบังคับลูกมากเกินไป เพราะเด็กอาจเบื่อและไม่อยากเรียน โดยสรุป ฉันคิดว่าเด็กควรเริ่มเรียนภาษาต่างประเทศตั้งแต่อายุน้อย แต่ต้องเรียนอย่างสนุก",
  ),
  essay(
    1,
    "เขียนเรียงความแสดงความคิดเห็นเรื่อง “อยู่ในเมืองใหญ่หรืออยู่ต่างจังหวัด แบบไหนดีกว่ากัน” (Tulis esai pendek: pilih salah satu, beri dua alasan, sebut satu kelebihan pilihan lain, lalu simpulkan.)",
    ["Pilihan yang jelas di paragraf awal.", "Dua alasan dengan penanda เหตุผลข้อแรก dan นอกจากนี้.", "Satu kelebihan pilihan lain dengan อย่างไรก็ตาม.", "Membandingkan dengan …กว่า (ถูกกว่า, ดีกว่า)."],
    "หลายคนอยากย้ายเข้ามาอยู่ในเมืองใหญ่ แต่ผมคิดว่าการอยู่ต่างจังหวัดดีกว่า เหตุผลข้อแรกคือ ค่าครองชีพในต่างจังหวัดถูกกว่ามาก ทั้งค่าเช่าบ้านและค่าอาหาร เช่น ที่บ้านเกิดของผม ข้าวจานหนึ่งราคาแค่สามสิบห้าบาท นอกจากนี้ อากาศก็ดีกว่า และรถไม่ติด ทำให้มีเวลาพักผ่อนกับครอบครัวมากขึ้น อย่างไรก็ตาม เมืองใหญ่มีงานให้เลือกมากกว่าและมีโรงพยาบาลที่ทันสมัย โดยสรุป ถ้าสามารถทำงานจากที่ไหนก็ได้ ผมจะเลือกอยู่ต่างจังหวัด",
  ),
  essay(
    2,
    "เขียนเรียงความแสดงความคิดเห็นเรื่อง “ร้านสะดวกซื้อควรงดแจกถุงพลาสติกหรือไม่” ให้เหตุผลอย่างน้อยสองข้อพร้อมตัวอย่าง กล่าวถึงข้อเสียหรือความเห็นต่าง และสรุป (Sekitar 130 kata.)",
    ["Paragraf pembuka menyebut isu dan sikap.", "Dua alasan dengan เหตุผลข้อแรก / เหตุผลข้อที่สอง, masing-masing dengan contoh.", "Satu paragraf pandangan berlawanan (อย่างไรก็ตาม) beserta usul.", "Kesimpulan dengan pola ถึงแม้ว่า … แต่ก็ … atau โดยสรุป."],
    "ปัจจุบันร้านสะดวกซื้อหลายแห่งในประเทศไทยงดแจกถุงพลาสติกแล้ว แต่ก็ยังมีคนไม่เห็นด้วยอยู่ไม่น้อย ดิฉันคิดว่าการงดแจกถุงพลาสติกเป็นเรื่องที่ควรทำ\nเหตุผลข้อแรกคือ ถุงพลาสติกใช้เวลาย่อยสลายหลายร้อยปี และถุงจำนวนมากถูกทิ้งลงแม่น้ำและทะเล ทำให้สัตว์ทะเลกินเข้าไปจนตาย เหตุผลข้อที่สองคือ การพกถุงผ้าไม่ได้ยากอย่างที่คิด ดิฉันเองพกถุงผ้าใบเล็กไว้ในกระเป๋าทุกวัน ไม่นานก็เคยชิน\nอย่างไรก็ตาม บางคนอาจไม่สะดวก เช่น คนที่แวะซื้อของระหว่างทางกลับบ้านโดยไม่ได้วางแผนไว้ ร้านค้าจึงควรขายถุงผ้าราคาถูกไว้ให้ลูกค้าเลือกซื้อ\nโดยสรุป ถึงแม้ว่าการงดแจกถุงพลาสติกจะทำให้ไม่สะดวกบ้าง แต่ก็เป็นประโยชน์ต่อสิ่งแวดล้อมในระยะยาว",
  ),
  essay(
    2,
    "เขียนเรียงความแสดงความคิดเห็นเรื่อง “นักศึกษาควรทำงานพิเศษระหว่างเรียนหรือไม่” ให้เหตุผลอย่างน้อยสองข้อพร้อมตัวอย่าง กล่าวถึงข้อควรระวัง และสรุป (Sekitar 130 kata.)",
    ["Sikap yang jelas, boleh bersyarat (ควร … แต่ไม่ควร …).", "Dua alasan dengan contoh konkret (เช่น …).", "Risiko atau pandangan lain dengan อย่างไรก็ตาม, diikuti usul dengan ดังนั้น.", "Kesimpulan dengan โดยสรุป."],
    "นักศึกษาหลายคนทำงานพิเศษระหว่างเรียน เช่น เป็นพนักงานร้านกาแฟหรือสอนพิเศษ ผมคิดว่านักศึกษาควรทำงานพิเศษ แต่ไม่ควรทำมากเกินไป\nเหตุผลข้อแรกคือ การทำงานพิเศษช่วยให้นักศึกษารู้คุณค่าของเงิน เมื่อต้องทำงานหลายชั่วโมงเพื่อให้ได้เงินไม่กี่ร้อยบาท ก็จะใช้เงินอย่างระมัดระวังมากขึ้น เหตุผลข้อที่สองคือ นักศึกษาจะได้ประสบการณ์ที่ห้องเรียนสอนไม่ได้ เช่น การพูดคุยกับลูกค้าและการทำงานเป็นทีม ซึ่งเป็นประโยชน์เมื่อเรียนจบแล้วไปสมัครงาน\nอย่างไรก็ตาม ถ้าทำงานมากเกินไป นักศึกษาอาจเหนื่อยจนไม่มีเวลาอ่านหนังสือ และผลการเรียนอาจแย่ลง ดังนั้น ไม่ควรทำงานเกินสัปดาห์ละสิบถึงสิบห้าชั่วโมง\nโดยสรุป การทำงานพิเศษมีประโยชน์มาก ถ้านักศึกษารู้จักแบ่งเวลาให้ดี",
  ),
  essay(
    3,
    "เขียนเรียงความแสดงความคิดเห็นเรื่อง “สื่อสังคมออนไลน์มีประโยชน์มากกว่าโทษหรือไม่” แสดงจุดยืนให้ชัดเจน ให้เหตุผลสองข้อพร้อมตัวอย่าง กล่าวถึงข้อโต้แย้งของฝ่ายที่เห็นต่าง เสนอแนวทาง และสรุป (Sekitar 180 kata.)",
    ["Pendahuluan memperkenalkan isu dan sikap.", "Dua alasan dalam satu paragraf (ประการแรก, ประการที่สอง) dengan contoh pribadi.", "Paragraf pandangan berlawanan (อย่างไรก็ตาม …) yang diakui secara jujur.", "Usul (ดังนั้น … ควร …) dan kesimpulan (โดยสรุป).", "Memakai minimal satu pola tingkat menengah: ยิ่ง … ยิ่ง, ถูก + kata kerja, atau ถึงแม้ว่า … ก็."],
    "ทุกวันนี้คนไทยจำนวนมากใช้สื่อสังคมออนไลน์วันละหลายชั่วโมง บางคนมองว่าสื่อเหล่านี้ทำให้คนห่างเหินกัน แต่ดิฉันเห็นว่าสื่อสังคมออนไลน์มีประโยชน์มากกว่าโทษ หากผู้ใช้รู้จักใช้อย่างมีสติ\nประการแรก สื่อสังคมออนไลน์ช่วยให้ติดต่อกับคนที่อยู่ไกลได้ง่าย ดิฉันอยู่ที่กรุงเทพฯ แต่สามารถคุยกับครอบครัวที่อินโดนีเซียผ่านวิดีโอคอลได้ทุกวันโดยแทบไม่เสียค่าใช้จ่าย ประการที่สอง สื่อเหล่านี้เป็นแหล่งเรียนรู้ที่ดี ดิฉันเรียนภาษาไทยจากคลิปสั้น ๆ ของครูหลายคน ยิ่งดูมากก็ยิ่งเข้าใจภาษาพูดมากขึ้น\nอย่างไรก็ตาม ดิฉันไม่ปฏิเสธว่าสื่อสังคมออนไลน์มีข้อเสีย ข่าวปลอมแพร่กระจายได้รวดเร็ว และหลายคนถูกหลอกให้โอนเงินหรือซื้อสินค้าที่ไม่มีอยู่จริง นอกจากนี้ การใช้นานเกินไปยังอาจทำให้นอนไม่พอและเครียด\nดังนั้น ผู้ใช้ควรตรวจสอบข้อมูลก่อนเชื่อหรือแชร์ และควรจำกัดเวลาใช้ในแต่ละวัน โดยสรุป สื่อสังคมออนไลน์เป็นเครื่องมือที่มีประโยชน์มาก ส่วนจะเกิดโทษหรือไม่นั้นขึ้นอยู่กับผู้ใช้เอง",
  ),
  essay(
    3,
    "เขียนเรียงความแสดงความคิดเห็นเรื่อง “สถานที่ท่องเที่ยวควรเก็บค่าเข้าชมจากชาวต่างชาติแพงกว่าคนไทยหรือไม่” แสดงจุดยืน ให้เหตุผลทั้งสองด้าน เสนอทางออก และสรุป (Sekitar 180 kata.)",
    ["Sikap yang jelas, boleh setuju sebagian (เห็นด้วยบางส่วน).", "Alasan yang mendukung dan yang menentang, masing-masing dengan contoh.", "Usul konkret (ผมเสนอว่า … / ควรกำหนดให้ …).", "Kesimpulan yang mengikat argumen (โดยสรุป).", "Register tulis yang konsisten: ผู้เขียน/ผม, ดังนั้น, นอกจากนี้; tanpa kata lisan seperti เยอะ, เลย."],
    "สถานที่ท่องเที่ยวหลายแห่งในประเทศไทย เช่น อุทยานแห่งชาติและพิพิธภัณฑ์บางแห่ง เก็บค่าเข้าชมจากนักท่องเที่ยวชาวต่างชาติแพงกว่าคนไทยหลายเท่า ผมคิดว่าการเก็บค่าเข้าชมต่างกันนั้นพอเข้าใจได้ แต่ไม่ควรต่างกันมากเกินไป\nเหตุผลที่ผมเห็นด้วยบางส่วนคือ คนไทยเสียภาษีเพื่อดูแลสถานที่เหล่านี้อยู่แล้ว จึงสมควรได้ราคาที่ถูกกว่า หลายประเทศก็ใช้วิธีนี้เช่นกัน รวมทั้งสถานที่ท่องเที่ยวบางแห่งในอินโดนีเซีย\nอย่างไรก็ตาม ถ้าราคาต่างกันถึงห้าหรือสิบเท่า นักท่องเที่ยวอาจรู้สึกว่าไม่ได้รับความยุติธรรม และนำไปบอกต่อในอินเทอร์เน็ต ซึ่งอาจทำให้ภาพลักษณ์ของการท่องเที่ยวไทยเสียหาย นอกจากนี้ ชาวต่างชาติที่ทำงานและเสียภาษีในประเทศไทยก็มักต้องจ่ายราคาเดียวกับนักท่องเที่ยว ทั้ง ๆ ที่อาศัยอยู่ที่นี่มาหลายปี\nดังนั้น ผมเสนอว่าราคาสำหรับชาวต่างชาติไม่ควรแพงกว่าราคาคนไทยเกินสองเท่า และชาวต่างชาติที่มีใบอนุญาตทำงานควรจ่ายราคาเดียวกับคนไทย โดยสรุป การเก็บค่าเข้าชมสองราคาไม่ใช่เรื่องผิด หากราคานั้นสมเหตุสมผลและโปร่งใส",
  ),
];

// ---------- การพูด ----------

const TALK_SEC: Record<Lv, number> = { 1: 60, 2: 90, 3: 120 };
const PRES: Record<Lv, { prepSeconds: number; speakSeconds: number }> = {
  1: { prepSeconds: 60, speakSeconds: 90 },
  2: { prepSeconds: 60, speakSeconds: 120 },
  3: { prepSeconds: 90, speakSeconds: 150 },
};
const POLITE = "Partikel ครับ/ค่ะ dipakai secara konsisten dan nada kata penting terdengar jelas.";

const talk = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task: S_TALK,
  level,
  prompt,
  prepSeconds: 30,
  speakSeconds: TALK_SEC[level],
  checklist: [...checklist, POLITE],
  model,
});

const present = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task: S_PRES,
  level,
  prompt,
  ...PRES[level],
  checklist: [...checklist, POLITE],
  model,
});

const speakTalk: Question[] = [
  talk(
    1,
    "ผู้สอบ: ตอนนี้คุณพักอยู่ที่ไหน ที่พักของคุณเป็นอย่างไรบ้าง",
    ["Menyebut lokasi tempat tinggal (พักอยู่ที่ … แถว …).", "Menggambarkan kamar atau rumah dengan penggolong (ห้องนอนหนึ่งห้อง).", "Satu kelebihan dan satu kekurangan (ที่ชอบคือ … แต่ข้อเสียคือ …)."],
    "ตอนนี้ผมพักอยู่ที่คอนโดแถวอารีย์ครับ ห้องอยู่ชั้นแปด ขนาดไม่ใหญ่มาก มีห้องนอนหนึ่งห้องกับห้องน้ำหนึ่งห้อง ที่ผมชอบคือใกล้สถานีรถไฟฟ้า เดินแค่ห้านาที และข้างล่างมีร้านอาหารหลายร้าน แต่ข้อเสียคือค่าเช่าค่อนข้างแพง เดือนละหนึ่งหมื่นสองพันบาทครับ",
  ),
  talk(
    1,
    "ผู้สอบ: ทุกวันคุณเดินทางไปทำงานหรือไปเรียนอย่างไร ใช้เวลานานเท่าไร",
    ["Menyebut kendaraan dengan นั่ง/ขึ้น + kendaraan.", "Lama perjalanan (ใช้เวลาประมาณ …).", "Satu variasi atau masalah (ถ้ารถติด …, บางวัน …)."],
    "ทุกวันดิฉันนั่งรถเมล์ไปมหาวิทยาลัยค่ะ ใช้เวลาประมาณสี่สิบนาที ถ้ารถติดก็เกือบหนึ่งชั่วโมง บางวันที่ตื่นสาย ดิฉันจะนั่งวินมอเตอร์ไซค์ไปแทน เพราะเร็วกว่า แต่ค่าโดยสารแพงกว่ารถเมล์หลายเท่าค่ะ",
  ),
  talk(
    2,
    "ผู้สอบ: ถ้าเพื่อนจากประเทศของคุณมาเที่ยวกรุงเทพฯ สามวัน คุณจะพาเขาไปที่ไหนบ้าง เพราะอะไร",
    ["Rencana per hari secara berurutan (วันแรก, วันที่สอง, วันสุดท้าย).", "Alasan tiap pilihan dengan เพราะ.", "Memakai จะ untuk rencana dan ถ้า … ก็ … untuk kemungkinan.", "Penutup yang merangkum."],
    "ถ้าเพื่อนมาเที่ยวสามวัน วันแรกผมจะพาไปวัดพระแก้วกับวัดโพธิ์ครับ เพราะเป็นสถานที่สำคัญที่สุดของกรุงเทพฯ และอยู่ใกล้กัน ตอนเย็นจะนั่งเรือข้ามฟากไปดูวัดอรุณตอนพระอาทิตย์ตก วันที่สองผมจะพาไปตลาดนัดจตุจักร เพราะเพื่อนผมชอบซื้อของ ถ้าเหนื่อยก็ไปนวดแผนไทยต่อ วันสุดท้ายจะพาไปกินอาหารริมทางที่เยาวราช เพราะมีอาหารให้ลองหลายอย่างในราคาไม่แพงครับ ผมคิดว่าสามวันนี้เพื่อนจะได้เห็นทั้งวัฒนธรรมและชีวิตจริงของคนกรุงเทพฯ ครับ",
  ),
  talk(
    2,
    "ผู้สอบ: คุณเคยเจอเรื่องที่ไม่คาดคิดหรือมีปัญหาตอนอยู่ประเทศไทยไหม เล่าให้ฟังหน่อย",
    ["Membuka cerita dengan เคย … (ดิฉันเคย …).", "Urutan kejadian (ตอนแรก, หลังจากนั้น, สุดท้าย).", "Memakai minimal satu pola pasif ถูก atau เพิ่ง.", "Perasaan atau pelajaran di akhir (รู้สึก…, ตั้งแต่นั้นมา…)."],
    "ดิฉันเคยลืมโทรศัพท์ไว้ในแท็กซี่ค่ะ ตอนนั้นเพิ่งมาอยู่กรุงเทพฯ ได้สองอาทิตย์ ลงจากรถได้ประมาณห้านาทีถึงรู้ตัว ตอนแรกตกใจมาก คิดว่าคงจะถูกขโมยไปแล้ว หลังจากนั้นเพื่อนคนไทยช่วยโทรเข้าเบอร์ของดิฉัน ปรากฏว่าคนขับแท็กซี่รับสาย แล้วขับกลับมาส่งให้ที่หน้าคอนโด ดิฉันให้เงินเขาเป็นค่าน้ำมันสามร้อยบาท แต่เขาไม่ยอมรับค่ะ ดิฉันประทับใจมาก ตั้งแต่นั้นมา ดิฉันจดเลขทะเบียนรถแท็กซี่ทุกครั้งที่ขึ้นค่ะ",
  ),
  talk(
    3,
    "บทบาทสมมุติ: คุณจองห้องเตียงคู่แบบปลอดบุหรี่ แต่โรงแรมให้ห้องเตียงเดี่ยวที่มีกลิ่นบุหรี่ ผู้สอบเป็นพนักงานต้อนรับ แจ้งปัญหาและขอให้แก้ไขอย่างสุภาพ",
    ["Register sopan formal: ขอโทษนะครับ/คะ, รบกวน…, ไม่ทราบว่า….", "Menjelaskan perbedaan antara pesanan dan kamar yang diterima, dengan bukti (หมายเลขการจอง).", "Mengajukan permintaan dan alternatif (ถ้าไม่มี … ขอ … ได้ไหม).", "Tetap tenang; menutup dengan terima kasih."],
    "ขอโทษนะคะ ดิฉันพักห้อง 1208 ค่ะ ดิฉันจองห้องเตียงคู่แบบปลอดบุหรี่ไว้ตั้งแต่เดือนที่แล้ว นี่คือหมายเลขการจองค่ะ แต่ห้องที่ได้เป็นห้องเตียงเดี่ยว และมีกลิ่นบุหรี่แรงมาก ดิฉันมากับแม่ซึ่งเป็นโรคหอบหืด จึงพักห้องนี้ไม่ได้ค่ะ รบกวนช่วยเปลี่ยนเป็นห้องตามที่จองไว้ได้ไหมคะ ถ้าคืนนี้ห้องเต็มแล้ว ขอเป็นห้องปลอดบุหรี่แบบไหนก็ได้ที่มีสองเตียง แล้วพรุ่งนี้ค่อยย้ายก็ได้ค่ะ ไม่ทราบว่าต้องรอนานประมาณเท่าไรคะ ขอบคุณมากค่ะ",
  ),
  talk(
    3,
    "ผู้สอบ: บางคนบอกว่าคนรุ่นใหม่ควรแยกไปอยู่เองหลังเรียนจบ บางคนบอกว่าควรอยู่กับพ่อแม่ต่อ คุณคิดอย่างไร",
    ["Menyatakan sikap dan menimbang kedua sisi (ข้อดีของ … คือ …, ส่วน …).", "Contoh dari budaya sendiri atau pengalaman.", "Memakai ถึงแม้ว่า … ก็ … atau ยิ่ง … ยิ่ง ….", "Kesimpulan pribadi yang jelas (สรุปแล้ว …)."],
    "ผมคิดว่าขึ้นอยู่กับสถานการณ์ของแต่ละครอบครัวครับ แต่ถ้าให้เลือก ผมคิดว่าควรลองแยกไปอยู่เองสักระยะ เพราะจะได้เรียนรู้การรับผิดชอบตัวเอง ทั้งเรื่องเงิน การทำอาหาร และการจัดการเวลา ที่อินโดนีเซีย คนหนุ่มสาวหลายคนอยู่กับพ่อแม่จนแต่งงาน ซึ่งก็มีข้อดี คือประหยัดค่าเช่าและได้ดูแลพ่อแม่ที่อายุมากขึ้น ถึงแม้ว่าการอยู่เองจะเปลืองเงินกว่า แต่ผมก็ได้เรียนรู้มากขึ้นจริง ๆ ครับ ตอนผมย้ายมาอยู่กรุงเทพฯ คนเดียว ยิ่งต้องแก้ปัญหาเองบ่อย ผมก็ยิ่งมั่นใจในตัวเองมากขึ้น สรุปแล้ว ผมคิดว่าการอยู่เองช่วยให้โตขึ้น แต่ก็ไม่ควรห่างจากครอบครัวจนเกินไปครับ",
  ),
];

const speakPresent: Question[] = [
  present(
    1,
    "นำเสนออาหารพื้นเมืองจากบ้านเกิดของคุณหนึ่งอย่าง: ชื่ออาหาร ทำจากอะไร รสชาติเป็นอย่างไร และกินเมื่อไร",
    ["Pembukaan menyebut topik (วันนี้ผม/ดิฉันจะแนะนำ …).", "Bahan dan rasa (ทำจาก …, รสชาติ …).", "Kapan biasanya dimakan.", "Penutup singkat (ถ้ามีโอกาส ลองชิมดูนะครับ/คะ)."],
    "วันนี้ดิฉันจะแนะนำอาหารจากเมืองยอกยาการ์ตา ชื่อว่ากูเด็กค่ะ กูเด็กทำจากขนุนอ่อนต้มกับกะทิ น้ำตาลมะพร้าว และเครื่องเทศหลายอย่างนานหลายชั่วโมง จนเนื้อขนุนนิ่มและมีสีน้ำตาล รสชาติหวานนำ เค็มนิดหน่อย คนยอกยามักกินกูเด็กกับข้าวสวย ไข่ต้ม และไก่ตอนเช้าหรือตอนเย็น ถ้ามีโอกาสไปยอกยาการ์ตา ลองชิมดูนะคะ ขอบคุณค่ะ",
  ),
  present(
    1,
    "แนะนำสถานที่ท่องเที่ยวหนึ่งแห่งในเมืองหรือประเทศของคุณ: อยู่ที่ไหน มีอะไรน่าสนใจ ควรไปช่วงไหน และเดินทางอย่างไร",
    ["Nama dan lokasi tempat wisata.", "Dua hal menarik di sana.", "Waktu terbaik berkunjung dan cara ke sana.", "Penutup yang mengajak (ขอแนะนำให้ …)."],
    "สวัสดีครับ วันนี้ผมจะแนะนำภูเขาไฟโบรโมครับ โบรโมอยู่ที่จังหวัดชวาตะวันออก ประเทศอินโดนีเซีย สิ่งที่น่าสนใจที่สุดคือการดูพระอาทิตย์ขึ้นจากจุดชมวิว ซึ่งต้องตื่นตั้งแต่ตีสาม และการขี่ม้าข้ามทะเลทรายทรายสีดำไปจนถึงปากปล่องภูเขาไฟ ช่วงที่ดีที่สุดคือเดือนมิถุนายนถึงสิงหาคม เพราะฝนไม่ค่อยตก แต่อากาศหนาวมาก ต้องเตรียมเสื้อกันหนาวไปด้วย ถ้าจะไป ให้นั่งรถไฟไปเมืองมาลังหรือสุราบายา แล้วต่อรถจี๊ปขึ้นไปครับ ขอแนะนำให้ลองไปสักครั้งครับ ขอบคุณครับ",
  ),
  present(
    2,
    "นำเสนอการเปรียบเทียบการเดินทางระหว่างเมืองด้วยรถไฟกับเครื่องบินในประเทศของคุณ: ราคา เวลา ความสะดวก และคุณเลือกแบบไหน",
    ["Pembukaan yang menyebut dua hal yang dibandingkan.", "Perbandingan dengan …กว่า, ในขณะที่ …, ส่วน ….", "Minimal tiga aspek (harga, waktu, kenyamanan).", "Pilihan pribadi dengan alasan dan penutup."],
    "วันนี้ผมจะเปรียบเทียบการเดินทางจากจาการ์ตาไปสุราบายาด้วยรถไฟกับเครื่องบินครับ เรื่องแรกคือราคา ตั๋วรถไฟชั้นประหยัดถูกกว่าตั๋วเครื่องบินประมาณครึ่งหนึ่ง เรื่องที่สองคือเวลา เครื่องบินใช้เวลาแค่ชั่วโมงครึ่ง ในขณะที่รถไฟใช้เวลาประมาณแปดถึงเก้าชั่วโมง แต่ถ้านับเวลาเดินทางไปสนามบินและรอเช็กอินด้วย เครื่องบินก็ใช้เวลาเกือบสี่ชั่วโมงเหมือนกัน เรื่องสุดท้ายคือความสะดวก สถานีรถไฟอยู่กลางเมือง ส่วนสนามบินอยู่ไกล และรถติดมาก สำหรับผม ถ้าไม่รีบ ผมจะเลือกนั่งรถไฟกลางคืน เพราะประหยัดค่าที่พักไปหนึ่งคืนและได้นอนบนรถครับ ขอบคุณครับ",
  ),
  present(
    2,
    "นำเสนอวิธีประหยัดเงินที่คุณใช้แล้วได้ผลอย่างน้อยสามวิธี พร้อมตัวอย่าง",
    ["Pembukaan dan penanda urutan (วิธีแรก, วิธีที่สอง, วิธีสุดท้าย).", "Contoh konkret dengan angka (เดือนละ …บาท).", "Memakai ควรจะ atau ถ้า … ก็ … untuk saran.", "Penutup yang merangkum hasilnya."],
    "วันนี้ดิฉันจะเล่าวิธีประหยัดเงินสามวิธีที่ดิฉันใช้แล้วได้ผลค่ะ วิธีแรกคือทำอาหารกลางวันไปกินที่ทำงาน แทนที่จะซื้อข้าวจานละหกสิบบาททุกวัน ดิฉันทำกับข้าวไว้วันอาทิตย์สำหรับทั้งสัปดาห์ ประหยัดได้เดือนละเกือบหนึ่งพันบาท วิธีที่สองคือจดรายจ่ายทุกวันในแอปบนมือถือ พอเห็นตัวเลขแล้ว ดิฉันถึงรู้ว่าเสียเงินกับกาแฟเย็นไปเดือนละแปดร้อยบาท วิธีสุดท้ายคือแบ่งเงินเดือนไปเก็บในบัญชีออมทรัพย์ทันทีที่ได้รับ เราควรจะเก็บก่อนใช้ ไม่ใช่ใช้ก่อนแล้วค่อยเก็บส่วนที่เหลือ ถ้าทำได้ทั้งสามวิธี ก็จะมีเงินเก็บเพิ่มขึ้นทุกเดือนค่ะ ขอบคุณค่ะ",
  ),
  present(
    3,
    "นำเสนอหัวข้อ “ข้อดีและข้อเสียของการซื้อของออนไลน์” พร้อมตัวอย่างจากประสบการณ์ และให้คำแนะนำแก่ผู้ฟัง",
    ["Kerangka jelas: pembukaan, kelebihan, kekurangan, saran, penutup.", "Contoh pribadi untuk tiap sisi.", "Memakai minimal dua pola menengah (ถูก + kata kerja, ยิ่ง … ยิ่ง, ทั้ง ๆ ที่, คงจะ).", "Saran praktis untuk pendengar (ก่อนซื้อ ควร …).", "Penutup yang merangkum (สรุปแล้ว …)."],
    "สวัสดีครับ วันนี้ผมจะพูดถึงข้อดีและข้อเสียของการซื้อของออนไลน์ครับ เริ่มจากข้อดี อย่างแรกคือสะดวก ไม่ต้องเสียเวลาเดินทางและรถติด อย่างที่สองคือเปรียบเทียบราคาได้ง่าย เมื่อเดือนที่แล้วผมซื้อหม้อหุงข้าวออนไลน์ได้ถูกกว่าในห้างเกือบห้าร้อยบาท แต่การซื้อของออนไลน์ก็มีข้อเสียครับ ข้อแรกคือเราไม่ได้เห็นของจริง ผมเคยสั่งเสื้อที่ในรูปดูสวยมาก แต่ของที่ได้รับผ้าบางและสีไม่เหมือนในรูป ข้อที่สองคือเสี่ยงถูกหลอก เพื่อนผมโอนเงินไปแล้วแต่ไม่ได้รับสินค้า ทั้ง ๆ ที่ร้านมีรีวิวดี ข้อสุดท้ายคือยิ่งซื้อง่ายเท่าไร เราก็ยิ่งซื้อของที่ไม่จำเป็นมากขึ้น ดังนั้น ก่อนซื้อ เราควรอ่านรีวิวที่มีรูปจริง เลือกร้านที่เก็บเงินปลายทางได้ และรอสักหนึ่งวันก่อนกดสั่ง ถ้าวันรุ่งขึ้นยังอยากได้อยู่ ก็คงจะเป็นของที่จำเป็นจริง ๆ สรุปแล้ว การซื้อของออนไลน์มีประโยชน์มาก ถ้าเราใช้อย่างรอบคอบครับ ขอบคุณครับ",
  ),
  present(
    3,
    "นำเสนอหัวข้อ “สิ่งที่ฉันต้องปรับตัวเมื่อมาอยู่ประเทศไทย” อย่างน้อยสามเรื่อง เปรียบเทียบกับประเทศของคุณ และบอกว่าคุณปรับตัวอย่างไร",
    ["Pembukaan dan tiga hal yang dibahas secara berurutan.", "Perbandingan dengan negara sendiri (ในขณะที่ …, ส่วนที่อินโดนีเซีย …).", "Cara beradaptasi dan perubahan sikap (ตอนแรก … แต่ตอนนี้ …).", "Kosakata budaya yang tepat (เกรงใจ, ไหว้, คำลงท้าย).", "Penutup reflektif."],
    "วันนี้ดิฉันจะเล่าเรื่องสามเรื่องที่ต้องปรับตัวเมื่อมาอยู่ประเทศไทยค่ะ เรื่องแรกคือภาษาสุภาพ ตอนแรกดิฉันไม่ค่อยพูดค่ะหรือคะ เพราะในภาษาอินโดนีเซียไม่มีคำลงท้ายแบบนี้ เพื่อนร่วมงานบอกว่าฟังดูห้วนไปหน่อย ตอนนี้ดิฉันพูดค่ะคะจนติดปากแล้ว เรื่องที่สองคือความเกรงใจ คนไทยมักไม่ปฏิเสธตรง ๆ เวลาเพื่อนพูดว่า ไว้ก่อนนะ ตอนแรกดิฉันคิดว่าเขาจะทำจริง แต่จริง ๆ แล้วแปลว่าไม่สะดวก ส่วนที่อินโดนีเซียก็มีวัฒนธรรมคล้ายกัน ดิฉันจึงเข้าใจได้เร็ว เรื่องสุดท้ายคืออาหาร อาหารไทยใช้น้ำปลาและมะนาวมาก ในขณะที่อาหารอินโดนีเซียใช้กะทิและเครื่องเทศมากกว่า ตอนแรกท้องเสียบ่อย แต่ยิ่งอยู่นานก็ยิ่งชอบรสเปรี้ยวของอาหารไทยค่ะ สรุปแล้ว การปรับตัวไม่ได้แปลว่าต้องลืมวัฒนธรรมของตัวเอง แต่เป็นการเรียนรู้ที่จะเข้าใจคนอื่นมากขึ้นค่ะ ขอบคุณค่ะ",
  ),
];

export const cuTflIntermediateBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...listenAnnounce,
    ...listenDialog,
    ...listenNews,
    ...readSigns,
    ...readAds,
    ...readText,
    ...classifiers,
    ...grammar,
    ...ordering,
    ...writing,
    ...speakTalk,
    ...speakPresent,
  ],
  taskGroups: [
    { name: "การฟัง", tasks: [L_ANN, L_DLG, L_NEWS] },
    { name: "การอ่าน", tasks: [R_SIGN, R_AD, R_TEXT] },
    { name: "ไวยากรณ์และคำศัพท์", tasks: [G_CLF, G_GRAM, G_ORDER] },
    { name: "การเขียน", tasks: [W_ESSAY] },
    { name: "การพูด", tasks: [S_TALK, S_PRES] },
  ],
  taskAlias: {
    "การฟัง: ประกาศ": L_ANN,
    "การฟัง: ข้อความเสียง": L_ANN,
    "การฟัง: พยากรณ์อากาศ": L_NEWS,
    "การอ่าน: ป้าย": R_SIGN,
    "การอ่าน: ประกาศ": R_SIGN,
    "การอ่าน: ตาราง": R_AD,
    "การอ่าน: โฆษณาย่อย": R_AD,
    "การอ่าน: อีเมล": R_TEXT,
    "การอ่าน: บทความสั้น": R_TEXT,
  },
};
