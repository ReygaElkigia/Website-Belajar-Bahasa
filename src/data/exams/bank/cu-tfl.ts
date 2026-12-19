import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal CU-TFL tingkat awal (Novice), dikelompokkan menurut empat kemampuan
 * yang diuji: การฟัง, การอ่าน, การเขียน, การพูด. Bertahap dari Dasar (kata,
 * angka, kalimat sangat pendek) ke Menengah (Novice atas: pesan, pengumuman
 * sehari-hari) dan Mahir (ambang Intermediate: perubahan rencana, kesimpulan
 * kecil). Penjelasan memakai romanisasi sederhana. Semua soal ditulis tim Tutur
 * meniru jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
/** [naskah audio atau bacaan, opsi (pertama benar), penjelasan, perintah khusus?] */
type Item = [ctx: string, opts: string[], explain: string, prompt?: string];
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const L_DLG = "บทสนทนาสั้น";
const L_ANN = "ประกาศ";
const R_SIGN = "ป้ายและประกาศ";
const R_TEXT = "ข้อความสั้น";
const R_GAP = "เติมคำ";
const W_MSG = "เขียนข้อความสั้น";
const S_INTRO = "แนะนำตัว";
const S_SIT = "สถานการณ์";

// ---------- Pembuat soal ----------

/** Satu rekaman per soal; opsi pertama benar, letaknya diputar oleh mc(). */
const listen = (task: string) => (level: Lv, list: Item[]) =>
  list.map(([audio, opts, explain, prompt]) => mc({ task, level, audio, prompt: prompt ?? "เลือกคำตอบที่ถูกต้อง", opts, explain }));

/** Satu bacaan per soal. */
const read = (task: string, def: string) => (level: Lv, list: Item[]) =>
  list.map(([passage, opts, explain, prompt]) => mc({ task, level, passage, prompt: prompt ?? def, opts, explain }));

/** Satu bacaan untuk beberapa soal. */
const shared = (task: string) => (level: Lv, passage: string, asks: Ask[]) =>
  asks.map(([prompt, opts, explain]) => mc({ task, level, passage, prompt, opts, explain }));

/** Kalimat rumpang: kalimat di prompt dengan ___. */
const fill = (level: Lv, list: Ask[]) => list.map(([prompt, opts, explain]) => mc({ task: R_GAP, level, prompt, opts, explain }));

// ---------- การฟัง: บทสนทนาสั้น ----------

const dlg = listen(L_DLG);
const listenDialog: Question[] = [
  ...dlg(1, [
    [
      "ผู้ชาย: คุณชื่ออะไรครับ ผู้หญิง: ฉันชื่อมาลีค่ะ ผู้ชาย: คุณมาจากไหนครับ ผู้หญิง: มาจากเชียงรายค่ะ",
      ["เชียงราย", "เชียงใหม่", "กรุงเทพฯ", "ภูเก็ต"],
      "มาจาก (ma chak) = berasal dari. Ia menyebut เชียงราย (Chiang Rai), bukan เชียงใหม่ (Chiang Mai) yang bunyinya mirip.",
      "ผู้หญิงมาจากไหน",
    ],
    [
      "ผู้หญิง: กาแฟแก้วละเท่าไรคะ ผู้ชาย: แก้วละสี่สิบบาทครับ ผู้หญิง: เอาสองแก้วค่ะ",
      ["80 บาท", "40 บาท", "42 บาท", "24 บาท"],
      "แก้วละสี่สิบบาท (kaeo la si sip bat) = 40 baht per gelas. เอาสองแก้ว (ao song kaeo) = ambil dua gelas, jadi 2 × 40 = 80 baht.",
      "ผู้หญิงต้องจ่ายเงินเท่าไร",
    ],
    [
      "ผู้ชาย: วันนี้วันอะไรครับ ผู้หญิง: วันพุธค่ะ ผู้ชาย: แล้วตลาดนัดเปิดวันไหนครับ ผู้หญิง: เปิดพรุ่งนี้ค่ะ",
      ["วันพฤหัสบดี", "วันพุธ", "วันอังคาร", "วันศุกร์"],
      "วันนี้ (wan ni, hari ini) adalah วันพุธ (wan phut, Rabu). Pasar buka พรุ่งนี้ (phrung ni, besok), jadi hari Kamis: วันพฤหัสบดี (wan pharuehatsabodi).",
      "ตลาดนัดเปิดวันไหน",
    ],
    [
      "ผู้หญิง: คุณชอบกินอะไรคะ ผู้ชาย: ผมชอบกินส้มตำครับ แต่ไม่ชอบกินเผ็ดมาก",
      ["ส้มตำ", "ข้าวผัด", "ต้มยำกุ้ง", "ผัดไทย"],
      "ผมชอบกินส้มตำ (phom chop kin som tam) = saya suka makan som tam. แต่ไม่ชอบกินเผ็ดมาก = tetapi tidak suka yang terlalu pedas; makanan lain tidak disebut.",
      "ผู้ชายชอบกินอะไร",
    ],
    [
      "ผู้ชาย: คุณมีพี่น้องกี่คนครับ ผู้หญิง: มีสามคนค่ะ พี่สาวหนึ่งคน น้องชายสองคน",
      ["สองคน", "หนึ่งคน", "สามคน", "ไม่มีน้องชาย"],
      "น้องชายสองคน (nong chai song khon) = dua adik laki-laki. สามคน (sam khon) adalah jumlah semua saudaranya, termasuk satu kakak perempuan (พี่สาว phi sao).",
      "ผู้หญิงมีน้องชายกี่คน",
    ],
    [
      "ผู้หญิง: ขอโทษค่ะ ตอนนี้กี่โมงแล้วคะ ผู้ชาย: เก้าโมงครึ่งครับ ผู้หญิง: ขอบคุณค่ะ",
      ["09.30 น.", "09.00 น.", "10.30 น.", "19.30 น."],
      "เก้าโมง (kao mong) = pukul sembilan pagi, ครึ่ง (khrueng) = setengah, jadi 09.30. Pukul 19.30 diucapkan หนึ่งทุ่มครึ่ง (nueng thum khrueng).",
      "ตอนนี้กี่โมง",
    ],
  ]),
  ...dlg(2, [
    [
      "ผู้หญิง: ขอโทษค่ะ ไปสถานีรถไฟฟ้ายังไงคะ ผู้ชาย: เดินตรงไปประมาณสองร้อยเมตร แล้วเลี้ยวซ้ายครับ สถานีอยู่ตรงข้ามธนาคาร",
      ["ตรงข้ามธนาคาร", "ข้างธนาคาร", "หลังธนาคาร", "ในธนาคาร"],
      "ตรงข้าม (trong kham) = di seberang. ข้าง (khang) = di samping, หลัง (lang) = di belakang.",
      "สถานีรถไฟฟ้าอยู่ที่ไหน",
    ],
    [
      "ผู้ชาย: พรุ่งนี้ไปดูหนังด้วยกันไหมครับ ผู้หญิง: พรุ่งนี้ไม่ว่างค่ะ ต้องไปหาหมอ วันเสาร์ได้ไหมคะ ผู้ชาย: ได้ครับ",
      ["วันเสาร์", "พรุ่งนี้", "วันอาทิตย์", "วันนี้"],
      "ไม่ว่าง (mai wang) = tidak sempat. Perempuan mengusulkan วันเสาร์ (wan sao, Sabtu) dan laki-laki menjawab ได้ (dai, bisa).",
      "เขาสองคนจะไปดูหนังวันไหน",
    ],
    [
      "ผู้หญิง: คุณเรียนภาษาไทยมานานแค่ไหนแล้วคะ ผู้ชาย: เรียนมาหกเดือนแล้วครับ แต่ยังอ่านไม่ค่อยได้",
      ["ผู้ชายเรียนภาษาไทยมาครึ่งปีแล้ว", "ผู้ชายเรียนภาษาไทยมาหกปีแล้ว", "ผู้ชายอ่านภาษาไทยได้ดีมาก", "ผู้ชายยังไม่เคยเรียนภาษาไทย"],
      "หกเดือน (hok duean) = enam bulan = ครึ่งปี (khrueng pi, setengah tahun). ยังอ่านไม่ค่อยได้ (yang an mai khoi dai) = belum begitu bisa membaca, jadi ia tidak membaca dengan baik.",
      "ข้อใดถูกต้อง",
    ],
    [
      "ผู้ชาย: ห้องเดี่ยวคืนละเท่าไรครับ ผู้หญิง: คืนละแปดร้อยบาทค่ะ รวมอาหารเช้าด้วย ผู้ชาย: ผมจะพักสามคืนครับ",
      ["2,400 บาท", "800 บาท", "1,600 บาท", "3,800 บาท"],
      "คืนละแปดร้อยบาท (khuen la paet roi bat) = 800 baht per malam. พักสามคืน (phak sam khuen) = menginap tiga malam: 3 × 800 = 2.400 baht.",
      "ผู้ชายต้องจ่ายค่าห้องทั้งหมดเท่าไร",
    ],
    [
      "ผู้หญิง: ส่งพัสดุไปเชียงใหม่ใช้เวลากี่วันคะ ผู้ชาย: ส่งธรรมดาสามถึงห้าวันครับ ส่งด่วนวันเดียวถึง แต่ราคาแพงกว่า ผู้หญิง: ไม่รีบค่ะ ส่งธรรมดาก็ได้",
      ["ส่งธรรมดา ถึงในสามถึงห้าวัน", "ส่งด่วน ถึงในวันเดียว", "ส่งด่วน ถึงในสามถึงห้าวัน", "ส่งธรรมดา ถึงในวันเดียว"],
      "ไม่รีบ (mai rip) = tidak terburu-buru, lalu ia memilih ส่งธรรมดา (song thammada, kirim biasa) yang memakan สามถึงห้าวัน (sam thueng ha wan, tiga sampai lima hari). ส่งด่วน (song duan, kilat) sampai dalam sehari tetapi lebih mahal.",
      "ผู้หญิงเลือกส่งพัสดุแบบไหน",
    ],
    [
      "ผู้ชาย: คุณเลิกงานกี่โมงครับ ผู้หญิง: ปกติห้าโมงเย็นค่ะ แต่วันศุกร์เลิกบ่ายสามโมง ผู้ชาย: งั้นวันศุกร์เจอกันที่ร้านกาแฟตอนสี่โมงเย็นนะครับ",
      ["15.00 น.", "17.00 น.", "16.00 น.", "13.00 น."],
      "วันศุกร์เลิกบ่ายสามโมง (wan suk loek bai sam mong) = hari Jumat pulang kerja pukul 15.00. ห้าโมงเย็น (ha mong yen, 17.00) adalah jam biasa, dan สี่โมงเย็น (si mong yen, 16.00) jam mereka bertemu.",
      "วันศุกร์ผู้หญิงเลิกงานกี่โมง",
    ],
  ]),
  ...dlg(3, [
    [
      "ผู้หญิง: ประชุมเริ่มกี่โมงคะ ผู้ชาย: เดิมเริ่มบ่ายโมง แต่หัวหน้าเลื่อนไปอีกหนึ่งชั่วโมงครับ ผู้หญิง: งั้นฉันไปกินข้าวเที่ยงก่อนก็ได้ค่ะ",
      ["บ่ายสองโมง", "บ่ายโมง", "เที่ยง", "บ่ายสามโมง"],
      "เดิม (doem) = semula pukul บ่ายโมง (bai mong, 13.00). เลื่อนไปอีกหนึ่งชั่วโมง (luean pai ik nueng chuamong) = diundur satu jam, jadi บ่ายสองโมง (bai song mong, 14.00).",
      "ประชุมเริ่มกี่โมง",
    ],
    [
      "ผู้ชาย: เสื้อตัวนี้มีสีอื่นไหมครับ ผู้หญิง: มีสีขาวกับสีดำค่ะ แต่สีดำเหลือแต่ไซซ์เล็ก ผู้ชาย: ผมใส่ไซซ์ใหญ่ครับ งั้นเอาสีขาวก็แล้วกัน",
      ["สีขาว ไซซ์ใหญ่", "สีดำ ไซซ์ใหญ่", "สีดำ ไซซ์เล็ก", "สีขาว ไซซ์เล็ก"],
      "สีดำเหลือแต่ไซซ์เล็ก (si dam luea tae sai lek) = yang hitam tinggal ukuran kecil. Ia memakai ukuran besar, maka เอาสีขาวก็แล้วกัน (ao si khao ko laeo kan) = ambil yang putih saja.",
      "ผู้ชายซื้อเสื้อแบบไหน",
    ],
    [
      "ผู้หญิง: คุณจะไปเชียงใหม่ยังไงคะ ผู้ชาย: ตอนแรกว่าจะนั่งรถทัวร์ แต่ใช้เวลานานเกินไป เลยจองตั๋วเครื่องบินแล้วครับ",
      ["เครื่องบิน", "รถทัวร์", "รถไฟ", "ขับรถเอง"],
      "ตอนแรกว่าจะ (ton raek wa cha) = awalnya berniat naik bus. เลย (loei) = maka, จองตั๋วเครื่องบินแล้ว (chong tua khrueangbin laeo) = sudah memesan tiket pesawat.",
      "ผู้ชายจะไปเชียงใหม่โดยอะไร",
    ],
    [
      "ผู้ชาย: คุณยังไม่ได้กินยาใช่ไหมครับ ผู้หญิง: กินแล้วค่ะ กินหลังอาหารเที่ยง แต่ยังรู้สึกปวดหัวอยู่เลย ผู้ชาย: ถ้าพรุ่งนี้ยังไม่หาย ไปหาหมอนะครับ",
      ["ผู้หญิงกินยาแล้ว แต่ยังปวดหัว", "ผู้หญิงยังไม่ได้กินยา", "ผู้หญิงหายปวดหัวแล้ว", "ผู้หญิงไปหาหมอมาแล้ว"],
      "กินแล้ว (kin laeo) = sudah minum obat. ยัง…อยู่ (yang … yu) = masih: ia masih pusing. Ke dokter baru disarankan untuk besok.",
      "ข้อใดถูกต้อง",
    ],
    [
      "ผู้หญิง: พรุ่งนี้เราไปเก็บขยะที่ชายหาดกันเจ็ดโมงเช้าใช่ไหมคะ ผู้ชาย: เปลี่ยนเป็นหกโมงเช้าแล้วครับ เพราะตอนสายแดดร้อนมาก อย่าลืมเอาหมวกกับถุงมือมาด้วยนะครับ ผู้หญิง: แล้วถุงขยะต้องเอามาเองไหมคะ ผู้ชาย: ไม่ต้องครับ ทางกลุ่มเตรียมไว้ให้แล้ว",
      ["นัดหกโมงเช้า และไม่ต้องเอาถุงขยะมา", "นัดเจ็ดโมงเช้า และไม่ต้องเอาถุงขยะมา", "นัดหกโมงเช้า และต้องเอาถุงขยะมาเอง", "นัดตอนสาย เพราะแดดไม่ร้อน"],
      "เปลี่ยนเป็นหกโมงเช้า (plian pen hok mong chao) = diganti menjadi pukul 06.00. Untuk kantong sampah ia menjawab ไม่ต้อง (mai tong, tidak perlu) karena kelompok sudah menyiapkannya. Yang harus dibawa hanya topi dan sarung tangan.",
      "ข้อใดถูกต้อง",
    ],
    [
      "ผู้ชาย: โทรศัพท์ของผมเปิดไม่ติดครับ ซ่อมนานไหมครับ ผู้หญิง: ต้องเปลี่ยนแบตเตอรี่ค่ะ ปกติเสร็จในวันเดียว แต่ตอนนี้แบตเตอรี่รุ่นนี้หมด ต้องสั่งมาก่อน รวมแล้วอีกสามวันถึงจะเสร็จค่ะ ผู้ชาย: ไม่เป็นไรครับ รอได้",
      ["อีกประมาณสามวัน", "วันนี้", "พรุ่งนี้", "อีกหนึ่งอาทิตย์"],
      "Biasanya selesai sehari (เสร็จในวันเดียว set nai wan diao), tetapi baterainya habis (หมด mot) dan harus dipesan. รวมแล้วอีกสามวันถึงจะเสร็จ (ruam laeo ik sam wan thueng cha set) = semuanya baru selesai tiga hari lagi.",
      "ผู้ชายจะได้โทรศัพท์คืนเมื่อไร",
    ],
  ]),
];

// ---------- การฟัง: ประกาศ ----------

const ann = listen(L_ANN);
const listenAnnounce: Question[] = [
  ...ann(1, [
    [
      "สถานีต่อไป สถานีสยาม ผู้โดยสารสามารถเปลี่ยนขบวนได้ที่สถานีนี้",
      ["สยาม", "ชิดลม", "อโศก", "สีลม"],
      "สถานีต่อไป (sathani to pai) = stasiun berikutnya, lalu disebut nama สยาม (Siam).",
      "สถานีต่อไปคือสถานีอะไร",
    ],
    [
      "วันนี้ผลไม้ทุกอย่างลดราคาครึ่งหนึ่ง มะม่วงเหลือกิโลละห้าสิบบาท",
      ["กิโลละ 50 บาท", "กิโลละ 100 บาท", "กิโลละ 15 บาท", "กิโลละ 25 บาท"],
      "เหลือ (luea) = tinggal, yaitu harga setelah diskon: กิโลละห้าสิบบาท (kilo la ha sip bat) = 50 baht per kilo. 100 baht adalah harga sebelum diskon setengah (ครึ่งหนึ่ง khrueng nueng).",
      "ตอนนี้มะม่วงราคาเท่าไร",
    ],
    [
      "ผู้โดยสารเที่ยวบินไปภูเก็ต กรุณาขึ้นเครื่องที่ประตูหมายเลขห้า",
      ["ประตู 5", "ประตู 15", "ประตู 50", "ประตู 9"],
      "ประตูหมายเลขห้า (pratu mai lek ha) = gerbang nomor lima. สิบห้า (sip ha) = 15, ห้าสิบ (ha sip) = 50.",
      "ผู้โดยสารไปภูเก็ตต้องขึ้นเครื่องที่ประตูไหน",
    ],
    [
      "รถเมล์คันนี้ไปตลาดนัดจตุจักร ค่าโดยสารคนละสิบห้าบาทครับ",
      ["15 บาท", "50 บาท", "5 บาท", "25 บาท"],
      "ค่าโดยสาร (kha doisan) = ongkos. คนละสิบห้าบาท (khon la sip ha bat) = 15 baht per orang. ห้าสิบ (ha sip) = 50, jangan tertukar.",
      "ค่าโดยสารคนละเท่าไร",
    ],
    [
      "หมายเลขสามสิบสอง เชิญที่ช่องบริการหมายเลขสี่ค่ะ",
      ["ช่อง 4", "ช่อง 3", "ช่อง 2", "ช่อง 32"],
      "สามสิบสอง (sam sip song) = 32 adalah nomor antrean. Orang itu dipanggil ke ช่องบริการหมายเลขสี่ (chong borikan mai lek si) = loket nomor empat.",
      "คนที่ได้บัตรคิวหมายเลข 32 ต้องไปช่องไหน",
    ],
  ]),
  ...ann(2, [
    [
      "ประกาศจากโรงเรียน พรุ่งนี้นักเรียนทุกคนไม่ต้องมาโรงเรียน เพราะเป็นวันหยุดพิเศษ เปิดเรียนตามปกติวันจันทร์",
      ["ไม่ต้องไปโรงเรียน", "ไปโรงเรียนตามปกติ", "ไปโรงเรียนเช้ากว่าปกติ", "ไปสอบที่โรงเรียน"],
      "ไม่ต้อง (mai tong) = tidak perlu. Besok วันหยุดพิเศษ (wan yut phiset) = libur khusus; sekolah normal lagi hari Senin.",
      "พรุ่งนี้นักเรียนต้องทำอย่างไร",
    ],
    [
      "ขณะนี้ใกล้ถึงเวลาปิดห้างแล้ว ห้างจะปิดในอีกสิบห้านาที ขอบคุณทุกท่านที่มาใช้บริการ",
      ["อีก 15 นาที", "อีก 50 นาที", "อีก 1 ชั่วโมง", "พรุ่งนี้เช้า"],
      "อีกสิบห้านาที (ik sip ha nathi) = lima belas menit lagi. ห้าสิบ (ha sip) = 50, jangan tertukar.",
      "ห้างจะปิดเมื่อไร",
    ],
    [
      "ประกาศหาเจ้าของ มีผู้พบกระเป๋าสตางค์สีน้ำตาลที่หน้าห้องน้ำชั้นสาม เจ้าของกรุณาติดต่อที่จุดประชาสัมพันธ์ชั้นหนึ่ง",
      ["จุดประชาสัมพันธ์ชั้นหนึ่ง", "หน้าห้องน้ำชั้นสาม", "จุดประชาสัมพันธ์ชั้นสาม", "ห้องน้ำชั้นหนึ่ง"],
      "Dompet ditemukan di lantai tiga, tetapi pemiliknya diminta ติดต่อ (titto, menghubungi) จุดประชาสัมพันธ์ (chut prachasamphan, meja informasi) di ชั้นหนึ่ง (chan nueng, lantai satu).",
      "เจ้าของกระเป๋าต้องไปที่ไหน",
    ],
    [
      "ประกาศจากโรงพยาบาล วันเสาร์นี้มีบริการฉีดวัคซีนไข้หวัดใหญ่ฟรีสำหรับผู้สูงอายุ ตั้งแต่แปดโมงเช้าถึงเที่ยง ที่อาคารสอง",
      ["ผู้สูงอายุ", "เด็กนักเรียน", "ทุกคน", "พนักงานโรงพยาบาล"],
      "ฟรีสำหรับผู้สูงอายุ (fri samrap phu sung ayu) = gratis untuk lansia. สำหรับ (samrap) = untuk; kelompok lain tidak disebut.",
      "ใครฉีดวัคซีนฟรีได้",
    ],
    [
      "ลูกค้าที่ซื้อสินค้าครบห้าร้อยบาท รับถุงผ้าฟรีหนึ่งใบ ที่เคาน์เตอร์บริการชั้นหนึ่งค่ะ",
      ["ถุงผ้าหนึ่งใบ", "ส่วนลดห้าร้อยบาท", "ถุงผ้าสองใบ", "ไม่ได้อะไร"],
      "ครบห้าร้อยบาท (khrop ha roi bat) = mencapai 500 baht. Belanja 600 baht sudah melewati batas itu, jadi dapat ถุงผ้าหนึ่งใบ (thung pha nueng bai) = satu tas kain. Hadiahnya tidak menjadi dua.",
      "ถ้าซื้อของ 600 บาท จะได้อะไร",
    ],
    [
      "ประกาศจากมหาวิทยาลัย ห้องสมุดกลางจะเปิดยี่สิบสี่ชั่วโมงในช่วงสอบ ตั้งแต่วันที่หนึ่งถึงวันที่สิบห้าธันวาคม",
      ["ช่วงสอบ วันที่ 1–15 ธันวาคม", "ทุกวันตลอดปี", "เฉพาะวันที่ 15 ธันวาคม", "ช่วงปิดเทอม"],
      "ในช่วงสอบ (nai chuang sop) = selama masa ujian, ตั้งแต่…ถึง… (tang tae … thueng …) = dari tanggal 1 sampai 15 Desember. Jadi bukan sepanjang tahun.",
      "ห้องสมุดเปิดยี่สิบสี่ชั่วโมงเมื่อไร",
    ],
  ]),
  ...ann(3, [
    [
      "พยากรณ์อากาศวันนี้ กรุงเทพฯ ช่วงเช้าอากาศแจ่มใส แต่ช่วงบ่ายจะมีฝนตกหนักในหลายพื้นที่ ควรพกร่มติดตัวไว้ด้วย",
      ["พกร่มไปด้วย", "ใส่เสื้อกันหนาว", "ไม่ต้องเตรียมอะไร", "ทาครีมกันแดดอย่างเดียว"],
      "ช่วงบ่าย (chuang bai) = siang hari akan ฝนตกหนัก (fon tok nak, hujan deras). Pengumuman menyarankan พกร่ม (phok rom) = membawa payung. Cerah hanya di pagi hari.",
      "ถ้าจะออกจากบ้านตอนบ่าย ควรทำอย่างไร",
    ],
    [
      "ประกาศจากการรถไฟ รถไฟขบวนไปหัวหิน ซึ่งเดิมออกจากชานชาลาที่สาม วันนี้จะเปลี่ยนไปออกที่ชานชาลาที่หก เวลาออกเดินทางยังเหมือนเดิม",
      ["รถไฟออกจากชานชาลาที่หก ตรงเวลาเดิม", "รถไฟออกจากชานชาลาที่สาม ตรงเวลาเดิม", "รถไฟออกจากชานชาลาที่หก แต่ออกช้ากว่าเดิม", "รถไฟไปหัวหินถูกยกเลิก"],
      "เปลี่ยนไปออกที่ชานชาลาที่หก (plian pai ok thi chanchala thi hok) = pindah berangkat dari peron 6. ยังเหมือนเดิม (yang muean doem) = tetap sama, jadi jamnya tidak berubah.",
      "ข้อใดถูกต้อง",
    ],
    [
      "ขอความร่วมมือผู้เข้าชมทุกท่าน กรุณาอย่าถ่ายรูปโดยใช้แฟลช และห้ามนำอาหารและเครื่องดื่มเข้าไปในห้องจัดแสดง ท่านสามารถรับประทานอาหารได้ที่ร้านอาหารชั้นล่าง",
      ["ถ่ายรูปโดยไม่ใช้แฟลช", "ถ่ายรูปโดยใช้แฟลช", "ดื่มน้ำในห้องจัดแสดง", "กินขนมในห้องจัดแสดง"],
      "อย่าถ่ายรูปโดยใช้แฟลช (ya thai rup doi chai flaet) = jangan memotret dengan flash, jadi memotret tanpa flash boleh. Makan dan minum hanya di restoran ชั้นล่าง (chan lang, lantai bawah).",
      "ผู้เข้าชมทำอะไรได้",
    ],
    [
      "ประกาศจากสำนักงานเขต ตั้งแต่เดือนหน้า รถเก็บขยะจะมาสัปดาห์ละสองครั้ง คือวันจันทร์และวันพฤหัสบดี จากเดิมที่มาทุกวัน ขอให้ทุกบ้านแยกขวดพลาสติกไว้ต่างหากด้วย",
      ["เดือนหน้ารถเก็บขยะจะมาน้อยลง", "เดือนหน้ารถเก็บขยะจะมาทุกวัน", "ไม่ต้องแยกขวดพลาสติก", "รถเก็บขยะจะมาวันอังคารและวันศุกร์"],
      "จากเดิมที่มาทุกวัน (chak doem thi ma thuk wan) = dari semula setiap hari menjadi สัปดาห์ละสองครั้ง (sapda la song khrang, dua kali seminggu), jadi lebih jarang. Warga justru diminta แยก (yaek, memisahkan) botol plastik.",
      "ข้อใดถูกต้อง",
    ],
    [
      "สวัสดีค่ะทุกท่าน ตอนนี้เรามาถึงวัดพระแก้วแล้ว ทุกท่านมีเวลาเที่ยวชมหนึ่งชั่วโมงครึ่ง กรุณากลับมาที่รถตอนสิบเอ็ดโมงตรง และขอให้แต่งกายสุภาพ ห้ามใส่กางเกงขาสั้นเข้าไปในวัดนะคะ",
      ["กลับมาที่รถตอน 11.00 น.", "ใส่กางเกงขาสั้นเข้าไปในวัด", "กลับมาที่รถในอีก 11 นาที", "เที่ยวชมวัดสามชั่วโมง"],
      "กรุณากลับมาที่รถตอนสิบเอ็ดโมงตรง (karuna klap ma thi rot ton sip et mong trong) = mohon kembali ke bus tepat pukul 11.00. Waktu kunjungan hanya satu setengah jam, dan celana pendek ห้าม (ham, dilarang).",
      "นักท่องเที่ยวควรทำอย่างไร",
    ],
    [
      "แจ้งพนักงานทุกท่าน พรุ่งนี้ระบบคอมพิวเตอร์ของบริษัทจะปิดปรับปรุงตั้งแต่หกโมงเช้าถึงสิบโมงเช้า ระหว่างนี้จะส่งอีเมลไม่ได้ ถ้ามีงานด่วน กรุณาส่งให้เสร็จภายในวันนี้",
      ["ส่งให้เสร็จภายในวันนี้", "ส่งพรุ่งนี้ตอนแปดโมงเช้า", "ส่งพรุ่งนี้ตอนเจ็ดโมงเช้า", "รอส่งเดือนหน้า"],
      "ปิดปรับปรุง (pit prapprung) = ditutup untuk perbaikan pukul 06.00–10.00, jadi pukul 07.00 dan 08.00 email tidak bisa dikirim. Pekerjaan mendesak diminta ส่งให้เสร็จภายในวันนี้ (song hai set phainai wan ni) = dikirim hari ini juga.",
      "ถ้ามีงานด่วนที่ต้องส่งทางอีเมล ควรทำอย่างไร",
    ],
  ]),
];

// ---------- การอ่าน: ป้ายและประกาศ ----------

const sign = read(R_SIGN, "ป้ายนี้หมายความว่าอะไร");
const readSigns: Question[] = [
  ...sign(1, [
    ["ทางออก", ["Pintu keluar", "Pintu masuk", "Toilet", "Kasir"], "ทางออก (thang ok) = jalan keluar. Pintu masuk adalah ทางเข้า (thang khao)."],
    ["ห้องน้ำหญิง", ["Toilet perempuan", "Toilet laki-laki", "Ruang tunggu", "Kamar tidur"], "ห้องน้ำ (hong nam) = toilet, หญิง (ying) = perempuan. Laki-laki adalah ชาย (chai)."],
    ["ห้ามถ่ายรูป", ["Dilarang memotret", "Dilarang merokok", "Dilarang masuk", "Dilarang berbicara"], "ห้าม (ham) = dilarang, ถ่ายรูป (thai rup) = memotret. Merokok adalah สูบบุหรี่ (sup buri)."],
    ["ร้านขายยา", ["Apotek", "Rumah sakit", "Toko roti", "Toko pakaian"], "ร้าน (ran) = toko, ขายยา (khai ya) = menjual obat. Rumah sakit adalah โรงพยาบาล (rong phayaban)."],
    ["ดึง", ["Tarik", "Dorong", "Buka", "Tutup"], "ดึง (dueng) = tarik, biasa tertempel di pintu. Dorong adalah ผลัก (phlak)."],
    ["ระวังพื้นลื่น", ["Awas lantai licin", "Awas anjing galak", "Dilarang duduk di lantai", "Awas kepala terbentur"], "ระวัง (rawang) = hati-hati, พื้น (phuen) = lantai, ลื่น (luen) = licin."],
  ]),
  ...sign(2, [
    [
      "ลดราคา 20% ทุกชิ้น\nวันนี้ – วันอาทิตย์",
      ["สินค้าทุกชิ้นลดราคาจนถึงวันอาทิตย์", "สินค้าลดราคาเฉพาะวันอาทิตย์", "ร้านปิดวันอาทิตย์", "ซื้อหนึ่งชิ้นแถมหนึ่งชิ้น"],
      "ลดราคา (lot rakha) = diskon, ทุกชิ้น (thuk chin) = semua barang. Tanda – berarti dari hari ini sampai hari Minggu, bukan hanya hari Minggu.",
      "ป้ายนี้บอกอะไร",
    ],
    [
      "น้ำดื่ม ขวดละ 10 บาท\nน้ำผลไม้ ขวดละ 25 บาท",
      ["45 บาท", "35 บาท", "60 บาท", "70 บาท"],
      "ขวดละ (khuat la) = per botol. Dua botol air minum 2 × 10 = 20 baht, ditambah satu jus 25 baht = 45 baht.",
      "ถ้าซื้อน้ำดื่มสองขวดและน้ำผลไม้หนึ่งขวด ต้องจ่ายเท่าไร",
    ],
    [
      "เวลาทำการ\nจันทร์ – ศุกร์ 08.30 – 16.30 น.\nเสาร์ – อาทิตย์ ปิด",
      ["วันเสาร์และวันอาทิตย์ไม่เปิด", "เปิดทุกวัน", "วันจันทร์เปิดเก้าโมงเช้า", "วันศุกร์ปิดหกโมงเย็น"],
      "เวลาทำการ (wela thamkan) = jam kerja. Sabtu–Minggu ปิด (pit, tutup). Buka pukul 08.30 (แปดโมงครึ่ง paet mong khrueng) dan tutup 16.30, bukan 18.00.",
      "ข้อใดถูกต้อง",
    ],
    [
      "รถไฟฟ้า\nเที่ยวแรก 06.00 น.\nเที่ยวสุดท้าย 24.00 น.",
      ["ยังขึ้นรถไฟฟ้าไม่ได้", "ขึ้นรถไฟฟ้าเที่ยวแรกได้พอดี", "ขึ้นรถไฟฟ้าเที่ยวสุดท้ายได้", "รถไฟฟ้าวิ่งตลอดคืน ขึ้นได้ทุกเวลา"],
      "ตีห้าครึ่ง (ti ha khrueng) = 05.30, lebih awal dari เที่ยวแรก (thiao raek, perjalanan pertama) pukul 06.00. Jadi kereta belum beroperasi.",
      "ถ้าจะขึ้นรถไฟฟ้าตอนตีห้าครึ่ง จะเป็นอย่างไร",
    ],
    [
      "ยาแก้ไอ\nรับประทานครั้งละ 1 ช้อนชา วันละ 3 ครั้ง หลังอาหาร\nเด็กอายุต่ำกว่า 6 ปี ห้ามใช้",
      ["กินยานี้หลังอาหาร วันละสามครั้ง", "กินยานี้ก่อนอาหาร", "เด็กอายุสามขวบกินยานี้ได้", "กินครั้งละสามช้อนชา"],
      "รับประทาน (rapprathan) = makan atau minum (sopan). ครั้งละ 1 ช้อนชา (khrang la nueng chon cha) = satu sendok teh sekali minum, วันละ 3 ครั้ง หลังอาหาร = tiga kali sehari sesudah makan. Anak di bawah 6 tahun ห้ามใช้ (ham chai, dilarang memakai).",
      "ข้อใดถูกต้อง",
    ],
    [
      "ที่จอดรถสำหรับลูกค้า\nชั่วโมงแรก ฟรี\nชั่วโมงต่อไป ชั่วโมงละ 20 บาท",
      ["40 บาท", "60 บาท", "20 บาท", "ไม่ต้องจ่าย"],
      "ชั่วโมงแรกฟรี (chuamong raek fri) = jam pertama gratis. Dua jam berikutnya dibayar ชั่วโมงละ 20 บาท (chuamong la yi sip bat): 2 × 20 = 40 baht.",
      "ถ้าจอดรถ 3 ชั่วโมง ต้องจ่ายเท่าไร",
    ],
  ]),
  ...sign(3, [
    [
      "ประกาศ\nหอพักจะหยุดจ่ายน้ำประปาชั่วคราว วันพุธที่ 12 เวลา 09.00 – 15.00 น. เพื่อซ่อมท่อน้ำ ขออภัยในความไม่สะดวก\nสำนักงานหอพัก",
      ["เก็บน้ำไว้ใช้ก่อนเก้าโมงเช้าวันพุธ", "ย้ายออกจากหอพักวันพุธ", "จ่ายค่าน้ำก่อนวันที่ 12", "ไปซ่อมท่อน้ำเอง"],
      "หยุดจ่ายน้ำประปา (yut chai nam prapa) = aliran air ledeng dihentikan pukul 09.00–15.00, jadi yang masuk akal adalah menyimpan air sebelumnya. Perbaikan dilakukan pihak asrama, bukan penghuni.",
      "ผู้พักในหอพักควรทำอย่างไร",
    ],
    [
      "รับสมัครพนักงานร้านกาแฟ\n- ทำงานวันเสาร์ – อาทิตย์\n- พูดภาษาอังกฤษได้\n- ไม่ต้องมีประสบการณ์\nสนใจติดต่อคุณนิด",
      ["นักศึกษาที่ว่างวันเสาร์อาทิตย์และพูดภาษาอังกฤษได้", "คนที่ว่างเฉพาะวันจันทร์ถึงศุกร์", "คนที่พูดภาษาอังกฤษไม่ได้เลย", "คนที่อยากทำงานกลางคืนทุกวัน"],
      "รับสมัคร (rap samak) = menerima lamaran. Syaratnya kerja Sabtu–Minggu dan bisa berbahasa Inggris. ไม่ต้องมีประสบการณ์ (mai tong mi prasopkan) = tidak perlu pengalaman.",
      "ใครเหมาะกับงานนี้ที่สุด",
    ],
    [
      "ห้องสมุด\nยืมหนังสือได้ครั้งละไม่เกิน 5 เล่ม นาน 14 วัน\nส่งช้า ปรับวันละ 5 บาทต่อเล่ม",
      ["30 บาท", "15 บาท", "10 บาท", "25 บาท"],
      "ปรับ (prap) = denda, วันละ 5 บาทต่อเล่ม (wan la ha bat to lem) = 5 baht per hari per buku. Dua buku terlambat tiga hari: 5 × 2 × 3 = 30 baht.",
      "ถ้ายืมหนังสือ 2 เล่ม แล้วส่งช้า 3 วัน ต้องเสียค่าปรับเท่าไร",
    ],
    [
      "สระว่ายน้ำ\nเปิด 07.00 – 21.00 น. (ปิดทุกวันจันทร์เพื่อทำความสะอาด)\n- ต้องอาบน้ำก่อนลงสระ\n- เด็กอายุต่ำกว่า 12 ปี ต้องมีผู้ใหญ่ดูแล\nนิติบุคคลอาคารชุด",
      ["พาลูกอายุแปดขวบไปว่ายน้ำด้วยกันวันอังคารตอนเย็น", "ไปว่ายน้ำวันจันทร์ตอนเย็น", "ให้ลูกอายุแปดขวบไปว่ายน้ำคนเดียว", "ไปว่ายน้ำตอนสี่ทุ่ม"],
      "Anak di bawah 12 tahun ต้องมีผู้ใหญ่ดูแล (tong mi phu yai dulae) = harus diawasi orang dewasa, dan Selasa sore kolam buka. Senin tutup, dan สี่ทุ่ม (si thum, 22.00) sudah lewat jam tutup 21.00.",
      "ข้อใดทำได้ตามป้ายนี้",
    ],
    [
      "เปิดรับสมัคร\nคอร์สภาษาไทยสำหรับชาวต่างชาติ\nเรียนทุกวันเสาร์ 09.00 – 12.00 น. รวม 10 ครั้ง\nค่าเรียน 4,000 บาท (รวมหนังสือ)\nสมัครก่อนวันที่ 15 ลด 10%",
      ["3,600 บาท", "4,000 บาท", "400 บาท", "3,000 บาท"],
      "Mendaftar tanggal 10 berarti ก่อนวันที่ 15 (kon wan thi sip ha, sebelum tanggal 15), jadi dapat diskon 10%. 10% dari 4.000 = 400, maka 4.000 − 400 = 3.600 baht.",
      "ถ้าสมัครวันที่ 10 ต้องจ่ายค่าเรียนเท่าไร",
    ],
  ]),
];

// ---------- การอ่าน: ข้อความสั้น ----------

const NOTE_TON = "แม่ครับ วันนี้ผมกลับบ้านช้า ไม่ต้องรอกินข้าวเย็นนะครับ ผมกินที่ร้านกับเพื่อน\nต้น";

const NIDA = "ฉันชื่อนิดา อายุยี่สิบห้าปี ฉันเป็นพยาบาล ทำงานที่โรงพยาบาลใกล้บ้าน ฉันมีพี่ชายหนึ่งคนและน้องสาวหนึ่งคน";

const ANNA =
  "สวัสดีค่ะ คุณสมศักดิ์\nฉันขอเลื่อนนัดเรียนภาษาไทยจากวันอังคารนี้เป็นวันพฤหัสบดีได้ไหมคะ เพราะวันอังคารฉันต้องไปต่างจังหวัดกับบริษัท เวลาเหมือนเดิม คือหกโมงเย็นค่ะ\nขอบคุณค่ะ\nแอนนา";

const ROOM = "ให้เช่าห้องพัก ใกล้มหาวิทยาลัย เดินห้านาทีถึงรถไฟฟ้า ในห้องมีแอร์ เตียง และตู้เสื้อผ้า ค่าเช่าเดือนละ 6,500 บาท ไม่รวมค่าน้ำค่าไฟ";

const MARK =
  "เมื่อวานนี้มาร์คตั้งใจจะไปเที่ยวทะเลที่บางแสนกับเพื่อนคนไทย แต่ตอนเช้าฝนตกหนักมาก เขาเลยเปลี่ยนแผน ไปเดินดูของที่ห้างสรรพสินค้าในกรุงเทพฯ แทน ตอนเย็นฝนหยุดแล้ว เขากับเพื่อนจึงไปกินอาหารทะเลที่ร้านใกล้บ้าน มาร์คบอกว่าแม้จะไม่ได้ไปทะเล แต่ก็เป็นวันที่สนุกมาก";

const NOTE_SRI =
  "คุณเจนคะ พรุ่งนี้ป้าไม่อยู่บ้าน ไปเยี่ยมลูกสาวที่ขอนแก่นสามวัน ช่วยรดน้ำต้นไม้หน้าบ้านให้หน่อยได้ไหมคะ กุญแจอยู่ใต้กระถางสีเขียวค่ะ ขอบคุณมากค่ะ\nป้าศรี";

const WICHAI =
  "เมื่อเช้านี้คุณวิชัยไปหาหมอ เพราะไอและเจ็บคอมาสามวันแล้ว หมอบอกว่าเป็นหวัดธรรมดา ไม่ต้องกินยาฆ่าเชื้อ ให้ดื่มน้ำอุ่นมากๆ พักผ่อนให้เพียงพอ และงดดื่มน้ำเย็นสักหนึ่งอาทิตย์ หมอให้ใบรับรองแพทย์ไปยื่นที่บริษัท เพื่อหยุดงานสองวัน";

const RIVER =
  "หมู่บ้านของลุงสมพงษ์อยู่ริมแม่น้ำในจังหวัดน่าน เมื่อก่อนชาวบ้านทิ้งขยะลงแม่น้ำ น้ำจึงสกปรกและปลาก็น้อยลง เมื่อสามปีที่แล้ว ลุงสมพงษ์ชวนชาวบ้านตั้ง “ธนาคารขยะ” ทุกคนนำขวดพลาสติกและกระป๋องมาแลกเป็นเงินได้ เด็กๆ ชอบมาก เพราะได้เงินไปซื้อขนม ตอนนี้แม่น้ำสะอาดขึ้นมาก และนักท่องเที่ยวก็เริ่มมาพายเรือที่หมู่บ้าน";

const text = shared(R_TEXT);
const readText: Question[] = [
  ...text(1, NOTE_TON, [
    ["ใครเขียนข้อความนี้", ["ต้น", "แม่", "เพื่อนของต้น", "พ่อ"], "Nama penulis ada di bawah pesan: ต้น (Ton). Pesan ditujukan kepada แม่ (mae, ibu)."],
    ["ต้นจะกินข้าวเย็นที่ไหน", ["ที่ร้านกับเพื่อน", "ที่บ้านกับแม่", "ที่โรงเรียน", "ต้นจะไม่กินข้าวเย็น"], "ผมกินที่ร้านกับเพื่อน (phom kin thi ran kap phuean) = saya makan di warung bersama teman. ไม่ต้องรอ (mai tong ro) = tidak usah menunggu."],
  ]),
  ...text(1, NIDA, [
    ["นิดาทำงานอะไร", ["พยาบาล", "หมอ", "ครู", "แม่ค้า"], "พยาบาล (phayaban) = perawat. หมอ (mo) = dokter; ia memang bekerja di rumah sakit, tetapi sebagai perawat."],
    ["นิดามีพี่น้องกี่คน", ["สองคน", "หนึ่งคน", "สามคน", "ไม่มีพี่น้อง"], "พี่ชายหนึ่งคน (phi chai, kakak laki-laki) dan น้องสาวหนึ่งคน (nong sao, adik perempuan): jumlahnya dua orang."],
  ]),
  ...text(1, NOTE_SRI, [
    ["ป้าศรีขอให้คุณเจนทำอะไร", ["รดน้ำต้นไม้", "ไปขอนแก่นด้วยกัน", "ซื้อกระถางสีเขียว", "ไปเยี่ยมลูกสาวของป้า"], "ช่วยรดน้ำต้นไม้ให้หน่อย (chuai rot nam tonmai hai noi) = tolong siramkan tanaman. Yang pergi ke ขอนแก่น (Khon Kaen) menjenguk anak adalah ป้าศรี sendiri."],
    ["กุญแจอยู่ที่ไหน", ["ใต้กระถางสีเขียว", "ในกระเป๋าของป้าศรี", "หน้าประตูบ้าน", "ที่บ้านของคุณเจน"], "กุญแจ (kunchae) = kunci, ใต้ (tai) = di bawah, กระถาง (krathang) = pot tanaman."],
  ]),
  ...text(2, ANNA, [
    ["แอนนาเขียนข้อความนี้เพื่ออะไร", ["ขอเปลี่ยนวันเรียน", "ขอยกเลิกการเรียน", "ชวนคุณสมศักดิ์ไปต่างจังหวัด", "ขอเปลี่ยนเวลาเรียนเป็นหกโมงเย็น"], "ขอเลื่อนนัด (kho luean nat) = minta menggeser janji dari Selasa ke Kamis. Jamnya tetap: เวลาเหมือนเดิม (wela muean doem) = waktunya sama seperti semula."],
    ["ทำไมแอนนาเรียนวันอังคารไม่ได้", ["ต้องไปต่างจังหวัดกับบริษัท", "ไม่สบาย", "ต้องทำงานถึงหกโมงเย็น", "ต้องไปเรียนที่อื่น"], "เพราะ (phro) = karena: ต้องไปต่างจังหวัดกับบริษัท (tong pai tang changwat kap borisat) = harus ke luar kota bersama kantor."],
  ]),
  ...text(2, ROOM, [
    ["ข้อใดถูกต้อง", ["ค่าเช่าเดือนละ 6,500 บาท แต่ต้องจ่ายค่าไฟเพิ่ม", "ค่าเช่ารวมค่าน้ำค่าไฟแล้ว", "ห้องอยู่ไกลจากรถไฟฟ้า", "ในห้องไม่มีเฟอร์นิเจอร์"], "ไม่รวมค่าน้ำค่าไฟ (mai ruam kha nam kha fai) = belum termasuk biaya air dan listrik, jadi listrik dibayar terpisah. Stasiun hanya lima menit jalan kaki dan ada ranjang serta lemari."],
  ]),
  ...text(2, WICHAI, [
    ["คุณวิชัยไปหาหมอเพราะอะไร", ["ไอและเจ็บคอ", "ปวดท้อง", "ปวดหัวและมีไข้", "ตาแดง"], "เพราะไอและเจ็บคอ (phro ai lae chep kho) = karena batuk dan sakit tenggorokan, sudah tiga hari."],
    ["หมอแนะนำให้คุณวิชัยทำอะไร", ["ดื่มน้ำอุ่นและพักผ่อนให้เพียงพอ", "กินยาฆ่าเชื้อทุกวัน", "ดื่มน้ำเย็นมากๆ", "ไปทำงานตามปกติ"], "ให้ดื่มน้ำอุ่นมากๆ (hai duem nam un mak mak) = disuruh banyak minum air hangat dan พักผ่อน (phakphon, beristirahat). Antibiotik ไม่ต้อง (tidak perlu), dan air dingin justru งด (ngot, dihindari)."],
    ["คุณวิชัยจะหยุดงานกี่วัน", ["สองวัน", "สามวัน", "หนึ่งอาทิตย์", "ไม่ได้หยุดงาน"], "ใบรับรองแพทย์ (bai raprong phaet) = surat keterangan dokter untuk หยุดงานสองวัน (yut ngan song wan, libur kerja dua hari). Tiga hari adalah lama batuknya, satu minggu lama menghindari air dingin."],
  ]),
  ...text(3, MARK, [
    ["ทำไมมาร์คไม่ได้ไปบางแสน", ["ฝนตกหนัก", "เพื่อนไม่ว่าง", "รถเสีย", "ห้างลดราคา"], "ตอนเช้าฝนตกหนักมาก เขาเลยเปลี่ยนแผน (khao loei plian phaen) = pagi hujan deras, maka ia mengubah rencana."],
    ["ตอนเย็นมาร์คทำอะไร", ["กินอาหารทะเลที่ร้านใกล้บ้าน", "เดินดูของที่ห้างสรรพสินค้า", "เล่นน้ำทะเลที่บางแสน", "นอนพักอยู่ที่บ้าน"], "ตอนเย็น (ton yen) = sore hari: ไปกินอาหารทะเล (pai kin ahan thale) = makan hidangan laut. Ke mal terjadi sebelumnya, menggantikan rencana pagi."],
    ["มาร์ครู้สึกอย่างไรกับวันนั้น", ["สนุก แม้จะไม่ได้ไปทะเล", "เสียใจมากที่ไม่ได้ไปทะเล", "เบื่อเพราะฝนตกทั้งวัน", "เหนื่อยเพราะเดินทางไกล"], "แม้จะไม่ได้ไปทะเล แต่ก็เป็นวันที่สนุกมาก (mae cha mai dai pai thale tae ko pen wan thi sanuk mak) = walau tidak ke pantai, harinya sangat menyenangkan. Hujan pun berhenti sore hari."],
  ]),
  ...text(3, RIVER, [
    ["เมื่อก่อนทำไมแม่น้ำจึงสกปรก", ["ชาวบ้านทิ้งขยะลงแม่น้ำ", "นักท่องเที่ยวมาพายเรือ", "มีโรงงานอยู่ริมแม่น้ำ", "ปลาในแม่น้ำน้อยลง"], "ชาวบ้านทิ้งขยะลงแม่น้ำ น้ำจึงสกปรก (nam chueng sokkaprok) = warga membuang sampah ke sungai, karena itu airnya kotor. Ikan berkurang adalah akibatnya, bukan sebabnya."],
    ["“ธนาคารขยะ” คืออะไร", ["ที่ที่นำขวดและกระป๋องมาแลกเป็นเงินได้", "ธนาคารที่ให้ชาวบ้านกู้เงิน", "ที่ทิ้งขยะริมแม่น้ำ", "ร้านขายขนมของเด็กๆ"], "ธนาคารขยะ (thanakhan khaya) = bank sampah, dijelaskan langsung: นำขวดพลาสติกและกระป๋องมาแลกเป็นเงิน (nam khuat lae krapong ma laek pen ngoen) = membawa botol plastik dan kaleng untuk ditukar uang."],
    ["ข้อใดเป็นผลของธนาคารขยะ", ["แม่น้ำสะอาดขึ้นและมีนักท่องเที่ยวมาเที่ยว", "ปลาในแม่น้ำน้อยลง", "เด็กๆ ไม่อยากมาที่หมู่บ้าน", "ชาวบ้านทิ้งขยะลงแม่น้ำมากขึ้น"], "ตอนนี้แม่น้ำสะอาดขึ้นมาก (sa-at khuen mak) = sekarang sungai jauh lebih bersih, dan นักท่องเที่ยวก็เริ่มมา = wisatawan mulai datang berperahu. Ikan berkurang terjadi dulu, sebelum ada bank sampah."],
  ]),
];

// ---------- การอ่าน: เติมคำ ----------

const readGap: Question[] = [
  ...fill(1, [
    ["ผมมีพี่สาวสอง ___", ["คน", "ตัว", "เล่ม", "อัน"], "คน (khon) adalah kata penggolong untuk manusia. ตัว (tua) untuk hewan atau baju, เล่ม (lem) untuk buku."],
    ["คุณสบายดี ___ ครับ", ["ไหม", "อะไร", "ที่ไหน", "เท่าไร"], "ไหม (mai) = partikel tanya ya/tidak: คุณสบายดีไหมครับ = apa kabar? อะไร (apa), ที่ไหน (di mana), เท่าไร (berapa) tidak cocok."],
    ["นิดเป็นผู้หญิง เธอพูดกับครูว่า \"ขอบคุณ ___\"", ["ค่ะ", "ครับ", "คะ", "ไหม"], "Perempuan menutup pernyataan dengan ค่ะ (kha, nada turun). คะ (kha, nada tinggi) dipakai untuk pertanyaan, ครับ (khrap) oleh laki-laki."],
    ["ฉันดื่มกาแฟวันละสอง ___", ["แก้ว", "ตัว", "คัน", "เล่ม"], "แก้ว (kaeo) = gelas, dipakai untuk menghitung minuman: กาแฟสองแก้ว = dua gelas kopi. คัน (khan) untuk kendaraan."],
    ["บ้านของฉันมีแมวสาม ___", ["ตัว", "คน", "อัน", "แก้ว"], "ตัว (tua) adalah penggolong untuk hewan: แมวสามตัว (maeo sam tua) = tiga ekor kucing. คน (khon) hanya untuk manusia."],
    ["คุณอายุ ___ ปีคะ", ["กี่", "อะไร", "ไหน", "ใคร"], "กี่ (ki) = berapa, dipakai sebelum satuan atau penggolong: อายุกี่ปี (ayu ki pi) = umur berapa tahun. อะไร (apa), ไหน (mana), dan ใคร (siapa) tidak bisa diikuti ปี."],
  ]),
  ...fill(2, [
    ["เขา ___ มาถึงเลย รอสักครู่นะคะ", ["ยังไม่", "ไม่ได้", "เคย", "แล้ว"], "ยังไม่ (yang mai) = belum: ia belum tiba, jadi diminta menunggu. ไม่ได้ (mai dai) menyangkal kejadian lampau yang sudah selesai, tidak cocok dengan รอสักครู่ (tunggu sebentar)."],
    ["เมื่อวานฉัน ___ ไปทำงาน เพราะไม่สบาย", ["ไม่ได้", "ยังไม่", "กำลัง", "จะ"], "Untuk kejadian lampau (เมื่อวาน muea wan, kemarin) bentuk negatifnya ไม่ได้ + kata kerja (mai dai pai) = tidak pergi. ยังไม่ (belum) tidak cocok untuk kemarin."],
    ["พรุ่งนี้คุณว่าง ___ ครับ", ["หรือเปล่า", "อะไร", "ใคร", "ที่ไหน"], "หรือเปล่า (rue plao) = atau tidak, partikel tanya ya/tidak seperti ไหม: besok kamu senggang atau tidak? Kata tanya lain tidak masuk akal dengan ว่าง (wang)."],
    ["ตอนนี้สองทุ่ม คือเวลา ___", ["20.00 น.", "14.00 น.", "08.00 น.", "02.00 น."], "ทุ่ม (thum) menghitung jam malam mulai 19.00 (หนึ่งทุ่ม). สองทุ่ม (song thum) = 20.00. Pukul 14.00 adalah บ่ายสองโมง (bai song mong)."],
    ["ฉันชอบดื่มชา ___ พี่ชายชอบดื่มกาแฟ", ["ส่วน", "เพราะ", "ถ้า", "เลย"], "ส่วน (suan) = sedangkan, untuk membandingkan kebiasaan dua orang. เพราะ (karena), ถ้า (jika), dan เลย (maka) membuat kalimatnya tidak masuk akal."],
    ["ฉันไปตลาด ___ ซื้อผักและผลไม้", ["เพื่อ", "แต่", "หรือ", "ของ"], "เพื่อ (phuea) = untuk atau supaya, menyatakan tujuan pergi ke pasar. แต่ (tetapi), หรือ (atau), dan ของ (milik) tidak menunjukkan tujuan."],
  ]),
  ...fill(3, [
    ["ร่มที่ร้านนี้ราคา ___ ละ 150 บาท", ["คัน", "ตัว", "ใบ", "เล่ม"], "ร่ม (rom, payung) memakai penggolong คัน (khan), sama seperti mobil, karena bergagang: ร่มคันละ 150 บาท."],
    ["ฉันได้รับจดหมายจากแม่สอง ___", ["ฉบับ", "คัน", "เล่ม", "ตัว"], "ฉบับ (chabap) adalah penggolong untuk surat, koran, dan dokumen. เล่ม (lem) untuk buku, bukan surat."],
    ["ก: กินข้าว ___ ครับ\nข: ยังค่ะ กำลังจะไปกิน", ["หรือยัง", "ไหม", "หรือเปล่า", "แล้ว"], "…หรือยัง (rue yang) = sudah … belum? dan dijawab ยัง (yang, belum) atau แล้ว (laeo, sudah). Jawaban ยังค่ะ hanya cocok dengan หรือยัง; กินข้าวไหม berarti mengajak makan."],
    ["ฉันเรียนภาษาไทยมาสองปีแล้ว แต่ ___ พูดไม่ค่อยคล่อง", ["ยัง", "เคย", "จะ", "กำลัง"], "ยัง (yang) + bentuk negatif = masih belum: masih belum begitu lancar (คล่อง khlong) berbicara. เคย (pernah) dan กำลัง (sedang) tidak cocok dengan keadaan yang masih berlangsung ini."],
    ["วันนี้ 38 องศา เมื่อวาน 35 องศา วันนี้จึงร้อน ___ เมื่อวาน", ["กว่า", "เท่ากับ", "น้อยกว่า", "ที่สุด"], "38 lebih tinggi dari 35, jadi dipakai กว่า (kwa) = lebih … daripada: ร้อนกว่าเมื่อวาน. เท่ากับ (sama dengan) dan น้อยกว่า (kurang dari) bertentangan dengan angkanya, sedangkan ที่สุด (paling) tidak diikuti pembanding."],
    ["แม่ ___ ฉันไปซื้อน้ำปลาที่ร้านข้างบ้าน", ["ให้", "ของ", "ที่", "ถ้า"], "ให้ (hai) + orang + kata kerja berarti menyuruh: แม่ให้ฉันไปซื้อ… (mae hai chan pai sue) = ibu menyuruh saya membeli…. ของ (milik), ที่ (yang atau di), dan ถ้า (jika) tidak membentuk makna ini."],
  ]),
];

// ---------- การเขียน: เขียนข้อความสั้น ----------

const LEN: Record<Lv, { minWords: number; maxWords: number; minutes: number }> = {
  1: { minWords: 15, maxWords: 60, minutes: 10 },
  2: { minWords: 30, maxWords: 90, minutes: 15 },
  3: { minWords: 50, maxWords: 130, minutes: 20 },
};

const write = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "write",
  task: W_MSG,
  level,
  prompt,
  ...LEN[level],
  checklist: [...checklist, "Mengakhiri kalimat dengan ครับ/ค่ะ bila sopan diperlukan, dan ejaan aksara Thai (tanda nada, letak vokal) benar."],
  model,
});

const writing: Question[] = [
  write(
    1,
    "เขียนข้อความถึงเพื่อน บอกว่าคุณจะไปถึงช้า (Tulis pesan kepada teman: kamu terlambat sekitar 15 menit, sebutkan alasannya, dan minta ia menunggu di depan restoran.)",
    ["Menyebut terlambat berapa lama (สิบห้านาที).", "Memberi alasan dengan เพราะ atau kalimat sederhana.", "Meminta tolong dengan ช่วย…หน่อยนะ / รอ…ก่อนนะ."],
    "เมย์ ขอโทษนะ ฉันจะไปถึงช้าประมาณสิบห้านาที เพราะรถติดมาก ช่วยรอฉันที่หน้าร้านอาหารก่อนนะ ขอบคุณมาก",
  ),
  write(
    1,
    "เขียนเรื่องครอบครัวของคุณ 3–4 ประโยค (Tulis 3 sampai 4 kalimat tentang keluargamu: jumlah anggota, siapa saja, dan pekerjaan mereka.)",
    ["Menyebut jumlah dengan penggolong คน (สี่คน).", "Memakai kata keluarga: พ่อ แม่ พี่ชาย น้องสาว.", "Memakai เป็น + pekerjaan (พ่อเป็นครู)."],
    "ครอบครัวของผมมีสี่คน คือพ่อ แม่ น้องสาว และผม พ่อเป็นครู แม่ทำงานที่ธนาคาร น้องสาวยังเป็นนักเรียนอยู่ ผมรักครอบครัวมากครับ",
  ),
  write(
    1,
    "เขียนข้อความถึงเพื่อนร่วมห้อง (Tulis pesan kepada teman sekamar: kamu sedang pergi ke supermarket; sebutkan kapan kamu pulang dan tanyakan apakah ia mau titip sesuatu.)",
    ["Menyebut ke mana kamu pergi (ไป…).", "Menyebut jam pulang dengan จะกลับ… + โมง.", "Bertanya dengan อยากได้อะไรไหม."],
    "จอย ฉันไปซูเปอร์มาร์เก็ตใกล้หอนะ จะกลับประมาณหกโมงเย็น เธออยากได้อะไรไหม ถ้าอยากได้ ส่งข้อความมาบอกฉันได้เลยนะ",
  ),
  write(
    2,
    "เขียนข้อความถึงอาจารย์ บอกว่าพรุ่งนี้มาเรียนไม่ได้ (Tulis pesan kepada dosen: besok kamu tidak bisa masuk kelas karena sakit; jelaskan gejalanya dan minta informasi tugas.)",
    ["Salam pembuka formal (เรียนอาจารย์) dan nama di akhir.", "Memakai ไม่สามารถ…ได้ atau …ไม่ได้ untuk ketidakmampuan.", "Menjelaskan alasan dengan เพราะ.", "Permintaan sopan dengan รบกวน…ด้วยนะคะ/ครับ."],
    "เรียนอาจารย์ค่ะ พรุ่งนี้ดิฉันไม่สามารถมาเรียนได้ เพราะไม่สบาย มีไข้และปวดหัวตั้งแต่เมื่อวาน ดิฉันจะไปหาหมอตอนเช้า รบกวนอาจารย์ช่วยบอกการบ้านทางอีเมลด้วยนะคะ ขอบคุณมากค่ะ ลินดา",
  ),
  write(
    2,
    "เขียนข้อความถึงเจ้าของห้องเช่า (Tulis pesan kepada pemilik kamar sewa: AC di kamarmu rusak sejak kemarin malam; minta dikirimkan tukang dan sebutkan kapan kamu ada di kamar.)",
    ["Menyebut nomor kamar dan masalahnya (แอร์เสีย).", "Menyebut sejak kapan dengan ตั้งแต่.", "Permintaan sopan: รบกวน…ได้ไหมครับ/คะ.", "Menyebut waktu kamu ada di kamar."],
    "สวัสดีครับ คุณป้า ผมพักอยู่ห้อง 305 ครับ แอร์ในห้องเสียตั้งแต่เมื่อคืน เปิดแล้วไม่เย็นเลย รบกวนช่วยส่งช่างมาซ่อมได้ไหมครับ ผมอยู่ห้องทุกวันหลังห้าโมงเย็น วันเสาร์อยู่ทั้งวันครับ ขอบคุณครับ",
  ),
  write(
    2,
    "เขียนข้อความชวนเพื่อนร่วมงานไปกินข้าววันเกิด (Tulis pesan kepada rekan kerja untuk mengundang mereka makan malam di hari ulang tahunmu: sebutkan hari, jam, dan tempat, lalu minta mereka memberi kabar bisa datang atau tidak.)",
    ["Menyebut hari dan tanggal (วันศุกร์ที่…).", "Mengajak dengan อยากชวน… / ไป…ด้วยกัน.", "Menyebut jam dan tempat dengan jelas.", "Meminta jawaban dengan sopan: รบกวนบอก…ด้วยนะครับ/คะ."],
    "สวัสดีค่ะทุกคน วันศุกร์ที่ 20 นี้เป็นวันเกิดของฉันค่ะ ฉันอยากชวนทุกคนไปกินข้าวเย็นด้วยกันที่ร้านอาหารไทยใกล้บริษัท เวลาหกโมงครึ่งค่ะ ฉันจะจองโต๊ะไว้ให้ รบกวนบอกฉันภายในวันพุธด้วยนะคะว่ามาได้หรือเปล่า ขอบคุณค่ะ นุช",
  ),
  write(
    3,
    "เล่าเรื่องอาหารไทยที่คุณชอบที่สุด (Ceritakan makanan Thai favoritmu: rasanya, kapan pertama kali mencoba, dan bandingkan dengan makanan Indonesia.)",
    ["Menyebut alasan dengan เพราะ dan kata rasa (เปรี้ยว เผ็ด หวาน เค็ม).", "Menceritakan pengalaman lampau (ครั้งแรก… เมื่อปีที่แล้ว).", "Membandingkan dengan คล้ายกับ, เหมือนกัน, หรือ …มากกว่า.", "Paragraf runtut dengan penutup."],
    "อาหารไทยที่ฉันชอบที่สุดคือต้มยำกุ้ง เพราะมีรสเปรี้ยว เผ็ด และหอมสมุนไพร ฉันกินครั้งแรกที่กรุงเทพฯ เมื่อปีที่แล้ว ต้มยำกุ้งคล้ายกับอาหารอินโดนีเซียบางอย่าง เพราะใช้ตะไคร้และพริกเหมือนกัน แต่อาหารอินโดนีเซียมักใช้กะทิมากกว่า ตอนนี้ฉันทำต้มยำกุ้งเองที่บ้านได้แล้ว",
  ),
  write(
    3,
    "เขียนอีเมลถึงโรงแรมเพื่อจองห้องและสอบถามข้อมูล (Tulis email ke hotel: pesan kamar untuk dua orang selama dua malam, lalu tanyakan harga per malam, apakah termasuk sarapan, dan apakah ada antar-jemput dari bandara.)",
    ["Salam pembuka (เรียนเจ้าหน้าที่…) dan penutup dengan nama.", "Menyebut tanggal dan jumlah malam dengan jelas.", "Tiga pertanyaan: harga (เท่าไร), sarapan (…หรือเปล่า), antar-jemput (…ไหม).", "Memakai อยากทราบว่า… untuk bertanya dengan sopan."],
    "เรียนเจ้าหน้าที่โรงแรม ผมชื่อบุดีครับ ผมต้องการจองห้องพักสำหรับสองคน วันที่ 10 ถึง 12 ตุลาคม รวมสองคืน อยากทราบว่าห้องราคาคืนละเท่าไร รวมอาหารเช้าหรือเปล่า และโรงแรมมีบริการรถรับส่งจากสนามบินไหม ถ้ามี ค่าบริการเท่าไรครับ ขอบคุณครับ บุดี",
  ),
];

// ---------- การพูด ----------

const SEC: Record<Lv, number> = { 1: 30, 2: 45, 3: 60 };

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  prepSeconds: 15,
  speakSeconds: SEC[level],
  checklist: [...checklist, "Memakai ครับ/ค่ะ secara konsisten dan nada kata penting terdengar jelas."],
  model,
});

const speakIntro: Question[] = [
  speak(S_INTRO, 1, "Penguji bertanya: คุณชื่ออะไรครับ มาจากไหน — Sebutkan nama dan asalmu.", ["Memakai ผม/ฉัน + ชื่อ… dengan benar.", "Menyebut negara dan kota asal dengan มาจาก.", "Salam pembuka dan penutup (ยินดีที่ได้รู้จัก)."], "สวัสดีครับ ผมชื่ออารีฟ มาจากประเทศอินโดนีเซีย จากเมืองบันดุงครับ ยินดีที่ได้รู้จักครับ"),
  speak(S_INTRO, 1, "Penguji bertanya: คุณทำงานอะไร หรือเรียนอะไรคะ — Jawab tentang pekerjaan atau studimu.", ["Memakai เป็น + pekerjaan atau เรียน + bidang.", "Menyebut tempat dengan ที่.", "Satu informasi tambahan (tahun ke berapa, sejak kapan)."], "ฉันเป็นนักศึกษาค่ะ เรียนบริหารธุรกิจที่มหาวิทยาลัยในกรุงเทพฯ ปีนี้เป็นปีที่สองค่ะ"),
  speak(S_INTRO, 1, "Penguji bertanya: คุณอยู่ที่ไหนคะ ห้องของคุณเป็นอย่างไร. Ceritakan tempat tinggalmu dengan singkat.", ["Menyebut tempat dengan อยู่ที่….", "Satu atau dua kata sifat (ใหญ่, เล็ก, สะอาด, เงียบ).", "Menyebut kamu tinggal dengan siapa (อยู่คนเดียว / อยู่กับ…)."], "ฉันอยู่ที่คอนโดใกล้สถานีอโศกค่ะ ห้องของฉันไม่ใหญ่ แต่สะอาดและเงียบค่ะ ฉันอยู่คนเดียวค่ะ"),
  speak(S_INTRO, 2, "Penguji bertanya: ครอบครัวของคุณมีกี่คน แต่ละคนทำอะไรบ้างครับ — Ceritakan keluargamu.", ["Jumlah anggota dengan penggolong คน.", "Pekerjaan atau kegiatan tiap anggota.", "Menyebut tempat tinggal mereka sekarang."], "ครอบครัวของฉันมีห้าคนค่ะ มีพ่อ แม่ พี่ชาย น้องชาย และฉัน พ่อเป็นวิศวกร แม่เปิดร้านขายขนม พี่ชายทำงานที่จาการ์ตา ส่วนน้องชายยังเรียนมัธยมอยู่ค่ะ ตอนนี้ทุกคนอยู่ที่อินโดนีเซีย มีฉันคนเดียวที่อยู่เมืองไทยค่ะ"),
  speak(S_INTRO, 2, "Penguji bertanya: คุณมาอยู่เมืองไทยนานเท่าไรแล้ว ชอบอะไรที่เมืองไทยคะ — Jawab lama tinggal dan hal yang kamu sukai.", ["Lama tinggal dengan …มา…แล้ว (มาอยู่ได้หนึ่งปีแล้ว).", "Dua hal yang disukai dengan alasan (เพราะ).", "Kalimat tersambung, bukan kata lepas."], "ผมมาอยู่เมืองไทยได้หนึ่งปีแล้วครับ ผมชอบอาหารไทยมาก โดยเฉพาะผัดกะเพรา และชอบคนไทยเพราะใจดีและยิ้มเก่งครับ แต่ไม่ค่อยชอบรถติดในกรุงเทพฯ ครับ"),
  speak(S_INTRO, 2, "Penguji bertanya: ปกติวันหนึ่งคุณทำอะไรบ้างครับ. Ceritakan kegiatan harianmu dari pagi sampai malam.", ["Urutan waktu: ตอนเช้า, ตอนบ่าย, ตอนเย็น.", "Menyebut jam dengan โมง/ทุ่ม.", "Penghubung แล้วก็ / หลังจากนั้น."], "ปกติผมตื่นหกโมงครึ่งครับ แล้วก็อาบน้ำ กินข้าวเช้า เจ็ดโมงครึ่งผมนั่งรถไฟฟ้าไปทำงาน ทำงานถึงห้าโมงเย็น หลังจากนั้นไปออกกำลังกายที่ฟิตเนส ตอนสองทุ่มกินข้าวเย็น แล้วนอนประมาณห้าทุ่มครับ"),
  speak(S_INTRO, 3, "Penguji bertanya: ทำไมคุณถึงเรียนภาษาไทย แล้วเรียนอย่างไรบ้างครับ — Jelaskan alasan dan caramu belajar.", ["Dua alasan yang jelas (เพราะ…, และ…).", "Cara belajar sehari-hari (ดูละคร, คุยกับเพื่อน).", "Menyebut kesulitan (วรรณยุกต์) dan rencana ke depan (อยากจะ…)."], "ฉันเรียนภาษาไทยเพราะบริษัทของฉันมีลูกค้าคนไทยเยอะค่ะ และฉันอยากคุยกับเพื่อนร่วมงานได้เอง ทุกวันฉันเรียนกับครูหนึ่งชั่วโมง แล้วดูละครไทยที่มีซับไตเติล สิ่งที่ยากที่สุดคือวรรณยุกต์ค่ะ ปีหน้าฉันอยากจะสอบให้ได้ระดับที่สูงขึ้นค่ะ"),
  speak(S_INTRO, 3, "Penguji bertanya: วันหยุดคุณชอบทำอะไรคะ — Ceritakan hobimu dengan contoh akhir pekan lalu.", ["Menyebut hobi dan seberapa sering (ทุกอาทิตย์, บ่อยๆ).", "Contoh lampau: เมื่อวันเสาร์ที่แล้ว ผม/ฉันได้…", "Perasaan atau alasan (เพราะ…, รู้สึก…)."], "วันหยุดผมชอบปั่นจักรยานครับ เกือบทุกอาทิตย์ผมจะไปปั่นที่สวนลุมพินีตอนเช้า เพราะอากาศไม่ร้อนมาก เมื่อวันเสาร์ที่แล้ว ผมได้ไปปั่นกับเพื่อนคนไทยที่บางกระเจ้า สนุกมากครับ หลังจากนั้นเราก็ไปกินก๋วยเตี๋ยวเรือด้วยกันครับ"),
];

const speakSituation: Question[] = [
  speak(S_SIT, 1, "Situasi: kamu di restoran. Pesan satu makanan dan satu minuman, dan minta makanannya tidak pedas.", ["Memakai ขอ… + jumlah + penggolong (จาน, แก้ว, ขวด).", "Menyebut ไม่เผ็ด.", "Kalimat sopan diakhiri ครับ/ค่ะ."], "ขอข้าวผัดกุ้งหนึ่งจานครับ ไม่เผ็ดนะครับ แล้วก็ขอน้ำเปล่าหนึ่งขวดครับ"),
  speak(S_SIT, 1, "Situasi: kamu di pasar buah. Tanyakan harga jeruk, minta potongan harga, lalu beli dua kilo.", ["Bertanya harga: …กิโลละเท่าไร.", "Menawar: ลดได้ไหม.", "Menyebut jumlah yang dibeli."], "ส้มกิโลละเท่าไรคะ ลดหน่อยได้ไหมคะ ถ้าลดได้ ขอสองกิโลค่ะ"),
  speak(S_SIT, 2, "Situasi: kamu naik taksi. Sebutkan tujuan, minta sopir menyalakan argo, lalu minta berhenti di depan pintu masuk.", ["Tujuan dengan ไป… ครับ/ค่ะ.", "Permintaan: เปิดมิเตอร์ด้วยนะ.", "Minta berhenti: จอด…ได้เลย."], "ไปสยามพารากอนครับ เปิดมิเตอร์ด้วยนะครับ ถึงแล้ว จอดตรงหน้าทางเข้าได้เลยครับ ขอบคุณครับ"),
  speak(S_SIT, 2, "Situasi: kamu menelepon klinik gigi untuk membuat janji. Sebutkan nama, masalahmu, dan hari/jam yang kamu inginkan.", ["Membuka percakapan telepon (สวัสดีค่ะ ขอนัด…).", "Menyebut masalah (ปวดฟัน) dan sejak kapan.", "Mengusulkan hari dan jam; bertanya ว่างไหม."], "สวัสดีค่ะ ฉันชื่อเดวีค่ะ อยากนัดหมอฟันค่ะ ฉันปวดฟันมาสองวันแล้ว วันพฤหัสบดีตอนบ่ายสามโมงหมอว่างไหมคะ ถ้าไม่ว่าง วันศุกร์ตอนเช้าก็ได้ค่ะ"),
  speak(S_SIT, 2, "Situasi: kamu di salon. Minta potong rambut lebih pendek tetapi bagian depan jangan terlalu pendek, lalu tanyakan harga dan lama menunggu.", ["Menyatakan keinginan dengan อยาก….", "Memberi petunjuk: ขอ…, ไม่ต้อง…มากนะ.", "Bertanya harga (เท่าไร) dan lama menunggu (นานไหม)."], "สวัสดีค่ะ อยากตัดผมค่ะ ขอสั้นประมาณนี้นะคะ แต่ข้างหน้าไม่ต้องสั้นมากนะคะ ตัดผมราคาเท่าไรคะ ตอนนี้ต้องรอนานไหมคะ"),
  speak(S_SIT, 3, "Situasi: kemarin kamu membeli celana, tetapi ternyata terlalu kecil. Jelaskan masalahnya kepada penjual dan minta tukar dengan ukuran lebih besar.", ["Menceritakan kejadian lampau (เมื่อวาน…ซื้อ…).", "Menjelaskan masalah dengan เล็กเกินไป / ใส่ไม่ได้.", "Meminta dengan sopan: ขอเปลี่ยน…ได้ไหม; menyebut struk (ใบเสร็จ).", "Menanggapi bila ukuran tidak ada (ถ้าไม่มี…)."], "สวัสดีค่ะ เมื่อวานฉันซื้อกางเกงตัวนี้ที่ร้านนี้ค่ะ แต่กลับไปลองที่บ้านแล้วเล็กเกินไป ใส่ไม่ได้ค่ะ ขอเปลี่ยนเป็นไซซ์ใหญ่กว่านี้ได้ไหมคะ นี่ใบเสร็จค่ะ ถ้าไม่มีไซซ์ใหญ่ ขอเปลี่ยนเป็นสีอื่นก็ได้ค่ะ"),
  speak(S_SIT, 3, "Situasi: kamu tersesat. Tanyakan jalan ke stasiun kereta terdekat kepada orang di jalan, lalu ulangi petunjuknya untuk memastikan.", ["Membuka dengan ขอโทษครับ/ค่ะ.", "Bertanya: …ไปทางไหน / ไกลไหม.", "Mengulangi petunjuk (เดินตรงไป… แล้วเลี้ยว…ใช่ไหม).", "Berterima kasih di akhir."], "ขอโทษครับ สถานีรถไฟฟ้าที่ใกล้ที่สุดไปทางไหนครับ ไกลไหมครับ … เดินตรงไปจนถึงไฟแดง แล้วเลี้ยวขวา สถานีอยู่ทางซ้ายมือ ใช่ไหมครับ ขอบคุณมากครับ"),
  speak(S_SIT, 3, "Situasi: tetangga di kamar sebelah sering memutar musik keras sampai larut malam. Bicaralah dengan sopan kepadanya: jelaskan masalahnya, kenapa itu mengganggumu, dan usulkan jalan keluar.", ["Membuka dengan sopan (ขอโทษที่มารบกวน…).", "Menjelaskan masalah dan sejak kapan (ช่วงนี้…, บางวันถึง…).", "Alasan dengan เพราะ / เลย.", "Usul sopan: ช่วย…หน่อยได้ไหม / หรือ…ก็ได้."], "สวัสดีครับ ผมอยู่ห้องข้างๆ ครับ ขอโทษที่มารบกวนนะครับ ช่วงนี้ตอนกลางคืนผมได้ยินเสียงเพลงดังมาก บางวันถึงเที่ยงคืน ผมต้องตื่นตีห้าครึ่งไปทำงาน เลยนอนไม่ค่อยหลับครับ หลังสี่ทุ่มช่วยเปิดเบาลงหน่อยได้ไหมครับ หรือใช้หูฟังก็ได้ครับ ขอบคุณมากครับ"),
];

export const cuTflBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...listenDialog, ...listenAnnounce, ...readSigns, ...readText, ...readGap, ...writing, ...speakIntro, ...speakSituation],
  taskGroups: [
    { name: "การฟัง", tasks: [L_DLG, L_ANN] },
    { name: "การอ่าน", tasks: [R_SIGN, R_TEXT, R_GAP] },
    { name: "การเขียน", tasks: [W_MSG] },
    { name: "การพูด", tasks: [S_INTRO, S_SIT] },
  ],
  taskAlias: {
    // Bagian latihan utama (tanpa task): soal pertamanya pengumuman jam buka.
    "Menyimak dan membaca": L_ANN,
    การเขียน: W_MSG,
    การฟัง: L_DLG,
    "การฟัง: ประกาศ": L_ANN,
    การอ่าน: R_TEXT,
    "การอ่าน: ป้าย": R_SIGN,
    "การอ่าน: ประกาศ": R_SIGN,
    คำลักษณนาม: R_GAP,
    ลักษณนาม: R_GAP,
    ไวยากรณ์: R_GAP,
    คำศัพท์: R_GAP,
    ภาษาสุภาพ: R_GAP,
  },
};
