/**
 * Tanggapan singkat Ikana di latihan Tanya jawab, per bahasa.
 * Tiap baris: [tulisan, cara baca atau romanisasi (boleh kosong untuk bahasa beraksara Latin)].
 *
 *   great  jawaban sangat mirip contoh atau memakai kata kunci yang diharapkan
 *   good   jawaban dalam bahasa target dengan kalimat sendiri
 *   short  jawaban terlalu pendek (satu kata)
 *   lang   jawaban masih dalam bahasa Indonesia atau aksara lain
 */

export type ReactKind = "great" | "good" | "short" | "lang";
export type ReactLine = readonly [text: string, reading: string];

export const CHAT_REACTIONS: Record<string, Record<ReactKind, readonly ReactLine[]>> = {
  inggris: {
    great: [["Great!", ""], ["Perfect!", ""], ["Excellent!", ""]],
    good: [["Nice!", ""], ["I see.", ""], ["Good answer!", ""]],
    short: [["Good try!", ""], ["Almost!", ""]],
    lang: [["In English, please!", ""]],
  },
  jepang: {
    great: [["すごい！", "sugoi!"], ["完璧！", "kanpeki!"], ["上手！", "jōzu!"]],
    good: [["いいですね！", "ii desu ne!"], ["なるほど。", "naruhodo."], ["いい答えです！", "ii kotae desu!"]],
    short: [["おしい！", "oshii!"], ["がんばって！", "ganbatte!"]],
    lang: [["日本語でどうぞ！", "nihongo de dōzo!"]],
  },
  korea: {
    great: [["대단해요!", "daedanhaeyo!"], ["완벽해요!", "wanbyeokhaeyo!"], ["잘했어요!", "jalhaesseoyo!"]],
    good: [["좋아요!", "joayo!"], ["그렇군요.", "geureokunyo."], ["좋은 대답이에요!", "joeun daedabieyo!"]],
    short: [["아까워요!", "akkawoyo!"], ["거의 다 왔어요!", "geoui da wasseoyo!"]],
    lang: [["한국어로 말해 보세요!", "hangugeoro malhae boseyo!"]],
  },
  mandarin: {
    great: [["太棒了！", "tài bàng le!"], ["完美！", "wánměi!"], ["说得真好！", "shuō de zhēn hǎo!"]],
    good: [["很好！", "hěn hǎo!"], ["原来如此。", "yuánlái rúcǐ."], ["不错！", "búcuò!"]],
    short: [["差一点！", "chà yìdiǎn!"], ["加油！", "jiāyóu!"]],
    lang: [["请用中文说！", "qǐng yòng Zhōngwén shuō!"]],
  },
  arab: {
    great: [["ممتاز!", "mumtāz!"], ["رائع!", "rāʾiʿ!"], ["أحسنت!", "aḥsanta!"]],
    good: [["جيد!", "jayyid!"], ["فهمت.", "fahimtu."], ["إجابة جيدة!", "ijāba jayyida!"]],
    short: [["محاولة جيدة!", "muḥāwala jayyida!"], ["قريب جدا!", "qarīb jiddan!"]],
    lang: [["بالعربية من فضلك!", "bil-ʿarabiyya min faḍlik!"]],
  },
  jerman: {
    great: [["Super!", ""], ["Perfekt!", ""], ["Sehr gut!", ""]],
    good: [["Gut!", ""], ["Verstehe.", ""], ["Gute Antwort!", ""]],
    short: [["Guter Versuch!", ""], ["Fast!", ""]],
    lang: [["Bitte auf Deutsch!", ""]],
  },
  prancis: {
    great: [["Super !", ""], ["Parfait !", ""], ["Excellent !", ""]],
    good: [["Très bien !", ""], ["Je vois.", ""], ["Bonne réponse !", ""]],
    short: [["Bel essai !", ""], ["Presque !", ""]],
    lang: [["En français, s'il te plaît !", ""]],
  },
  spanyol: {
    great: [["¡Genial!", ""], ["¡Perfecto!", ""], ["¡Excelente!", ""]],
    good: [["¡Muy bien!", ""], ["Ya veo.", ""], ["¡Buena respuesta!", ""]],
    short: [["¡Buen intento!", ""], ["¡Casi!", ""]],
    lang: [["¡En español, por favor!", ""]],
  },
  rusia: {
    great: [["Отлично!", "otlichno!"], ["Идеально!", "ideal'no!"], ["Молодец!", "molodets!"]],
    good: [["Хорошо!", "khorosho!"], ["Понятно.", "ponyatno."], ["Хороший ответ!", "khoroshiy otvet!"]],
    short: [["Хорошая попытка!", "khoroshaya popytka!"], ["Почти!", "pochti!"]],
    lang: [["По-русски, пожалуйста!", "po-russki, pozhaluysta!"]],
  },
  italia: {
    great: [["Fantastico!", ""], ["Perfetto!", ""], ["Bravissimo!", ""]],
    good: [["Bene!", ""], ["Capisco.", ""], ["Bella risposta!", ""]],
    short: [["Bel tentativo!", ""], ["Quasi!", ""]],
    lang: [["In italiano, per favore!", ""]],
  },
  thai: {
    great: [["เยี่ยมมาก!", "yîam mâak!"], ["สมบูรณ์แบบ!", "sǒm-buun bàep!"], ["เก่งมาก!", "gèng mâak!"]],
    good: [["ดีมาก!", "dii mâak!"], ["เข้าใจแล้ว", "khâo jai láew"], ["ตอบได้ดี!", "tɔ̀ɔp dâai dii!"]],
    short: [["พยายามได้ดี!", "phá-yaa-yaam dâai dii!"], ["เกือบแล้ว!", "gʉ̀ap láew!"]],
    lang: [["พูดภาษาไทยนะ!", "phûut phaa-sǎa thai ná!"]],
  },
  hindi: {
    great: [["बहुत बढ़िया!", "bahut baṛhiyā!"], ["एकदम सही!", "ekdam sahī!"], ["शाबाश!", "shābāsh!"]],
    good: [["अच्छा!", "acchā!"], ["समझ गई।", "samajh gaī."], ["अच्छा जवाब!", "acchā javāb!"]],
    short: [["अच्छी कोशिश!", "acchī koshish!"], ["लगभग सही!", "lagbhag sahī!"]],
    lang: [["हिंदी में बोलिए!", "hindī meṃ boliye!"]],
  },
};
