import arab from "./arab";
import hindi from "./hindi";
import inggris from "./inggris";
import italia from "./italia";
import jepang from "./jepang";
import jerman from "./jerman";
import korea from "./korea";
import mandarin from "./mandarin";
import prancis from "./prancis";
import rusia from "./rusia";
import spanyol from "./spanyol";
import thai from "./thai";

/** Teks bacaan C2 per bahasa: id cerita -> satu kalimat per baris (`teks | romanisasi`). */
export const READING_TEXTS_C2: Record<string, Record<string, string>> = { arab, hindi, inggris, italia, jepang, jerman, korea, mandarin, prancis, rusia, spanyol, thai };
