/** Teks bacaan A1–B2 bahasa Thai, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
สวัสดีครับ ผมชื่อบูดี | sawatdi khrap, phom chue Budi.
ผมมาจากประเทศอินโดนีเซีย | phom ma chak prathet Indonisia.
ผมอยู่ที่สุราบายา | phom yu thi Surabaya.
ผมเป็นครู | phom pen khru.
ตอนนี้ผมกำลังเรียนภาษาไทย | ton ni phom kamlang rian phasa Thai.
ยินดีที่ได้รู้จักครับ | yindi thi dai ru chak khrap.`,
  lina: `
วันนี้เป็นวันเกิดของลีนา | wan ni pen wan koet khong Lina.
เธออายุเจ็ดขวบ | thoe ayu chet khuap.
พี่ชายของเธออายุสิบขวบ | phi chai khong thoe ayu sip khuap.
ที่บ้านมีเพื่อนแปดคน | thi ban mi phuean paet khon.
พวกเขากินเค้กก้อนใหญ่หนึ่งก้อน | phuak khao kin khek kon yai nueng kon.
ลีนาได้ของขวัญสามชิ้น | Lina dai khong khwan sam chin.`,
  ani: `
นี่คือครอบครัวของฉันค่ะ | ni khue khrop khrua khong chan kha.
พ่อของฉันเป็นหมอ และแม่ของฉันเป็นครู | pho khong chan pen mo, lae mae khong chan pen khru.
ฉันมีพี่ชายหนึ่งคนและน้องสาวหนึ่งคน | chan mi phi chai nueng khon lae nong sao nueng khon.
พี่ชายของฉันตัวสูง และน้องสาวของฉันยังเล็กอยู่ | phi chai khong chan tua sung, lae nong sao khong chan yang lek yu.
พวกเรามีแมวหนึ่งตัว | phuak rao mi maeo nueng tua.
แมวของเราชื่อโมจิ | maeo khong rao chue Mochi.
ฉันรักครอบครัวของฉันค่ะ | chan rak khrop khrua khong chan kha.`,
  kafe: `
สวัสดีครับ รับอะไรดีครับ | sawatdi khrap, rap arai di khrap?
ขอกาแฟนมหนึ่งแก้วค่ะ | kho kafae nom nueng kaeo kha.
ร้อนหรือเย็นครับ | ron rue yen khrap?
เย็นค่ะ มีขนมปังไหมคะ | yen kha. mi khanom pang mai kha?
มีครับ มีขนมปังช็อกโกแลตกับขนมปังชีส | mi khrap, mi khanom pang chokkolaet kap khanom pang chit.
งั้นขอขนมปังชีสค่ะ | ngan kho khanom pang chit kha.
ได้ครับ กรุณารอสักครู่นะครับ | dai khrap, karuna ro sak khru na khrap.
ขอบคุณค่ะ | khop khun kha.`,
  jalan: `
ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ | kho thot khrap, sathani rot fai yu thi nai khrap?
สถานีรถไฟเหรอคะ เดินตรงไปจนถึงไฟแดงค่ะ | sathani rot fai roe kha? doen trong pai chon thueng fai daeng kha.
แล้วเลี้ยวขวาค่ะ | laeo liao khwa kha.
ไกลจากที่นี่ไหมครับ | klai chak thi ni mai khrap?
ไม่ไกลค่ะ เดินประมาณสิบนาที | mai klai kha, doen praman sip nathi.
สถานีอยู่ข้างธนาคารใหญ่ค่ะ | sathani yu khang thanakhan yai kha.
ขอบคุณมากครับ | khop khun mak khrap.
ไม่เป็นไรค่ะ เดินทางปลอดภัยนะคะ | mai pen rai kha, doen thang plot phai na kha.`,
  pasar: `
ทุกเช้าวันเสาร์ คุณวาตีจะไปตลาด | thuk chao wan sao, khun Wati cha pai talat.
เธอซื้อผัก ผลไม้ และปลา | thoe sue phak, phonlamai lae pla.
เธอคิดว่ามะเขือเทศที่ตลาดถูกกว่าที่ซูเปอร์มาร์เก็ต | thoe khit wa makhuea thet thi talat thuk kwa thi supoemaket.
คุณวาตีถามราคาก่อนเสมอ | khun Wati tham rakha kon samoe.
ถ้าราคาแพงเกินไป เธอจะต่อราคาอย่างสุภาพ | tha rakha phaeng koen pai, thoe cha to rakha yang suphap.
คนขายผลไม้เป็นเพื่อนเก่าของเธอ เธอจึงมักได้แอปเปิลฟรีหนึ่งลูก | khon khai phonlamai pen phuean kao khong thoe, thoe chueng mak dai aeppoen fri nueng luk.
คุณวาตีเอาถุงมาเอง เพราะเธอไม่อยากใช้ถุงพลาสติก | khun Wati ao thung ma eng, phro thoe mai yak chai thung phlatsatik.`,
  festival: `
ซินตา สุดสัปดาห์นี้มีแผนอะไรหรือยัง | Sinta, sut sapda ni mi phaen arai rue yang?
ยังเลย ทำไมเหรอ | yang loei. thammai roe?
ที่เชียงใหม่มีเทศกาลดนตรี ไปด้วยกันดีไหม | thi Chiang Mai mi thetsakan dontri. pai duai kan di mai?
ฟังดูสนุกดี แต่ตั๋วแพงไม่ใช่เหรอ | fang du sanuk di! tae tua phaeng mai chai roe?
ถ้าเราซื้อก่อนวันศุกร์ จะได้ส่วนลดสามสิบเปอร์เซ็นต์ | tha rao sue kon wan suk, cha dai suan lot sam sip poesen.
โอเค เราจะนั่งรถไฟหรือรถบัสดี | o khe. rao cha nang rot fai rue rot bat di?
นั่งรถไฟดีกว่า เพราะเร็วกว่าและไม่ติดรถ | nang rot fai di kwa, phro reo kwa lae mai tit rot.
ตกลง คืนนี้ฉันจะจองที่พักเอง | toklong. khuen ni chan cha chong thi phak eng.
เยี่ยมเลย งั้นเราซื้อตั๋วเองนะ | yiam loei! ngan rao sue tua eng na.`,
  surat: `
สวัสดี ติกา สบายดีไหม | sawatdi Tika, sabai di mai?
ฉันอยู่ที่เชียงใหม่มาสามเดือนแล้ว และอยากเล่าให้เธอฟัง | chan yu thi Chiang Mai ma sam duean laeo, lae yak lao hai thoe fang.
ตอนแรกฉันรู้สึกเหงา เพราะยังไม่มีเพื่อน | ton raek chan ru suek ngao, phro yang mai mi phuean.
ภาษาไทยก็ยากกว่าที่ฉันคิดไว้ | phasa Thai ko yak kwa thi chan khit wai.
แต่ตอนนี้ฉันเข้าชมรมถ่ายภาพแล้ว และสมาชิกทุกคนเป็นกันเองมาก | tae ton ni chan khao chomrom thai phap laeo, lae samachik thuk khon pen kan eng mak.
ฉันคิดว่าวิธีเรียนภาษาที่ดีที่สุดคือการคุยกับคนท้องถิ่น | chan khit wa withi rian phasa thi di thi sut khue kan khui kap khon thong thin.
บางครั้งฉันยังคิดถึงอาหารอินโดนีเซีย โดยเฉพาะอาหารฝีมือแม่ | bang khrang chan yang khit thueng ahan Indonisia, doi chapho ahan fi mue mae.
ถ้าเดือนหน้าเธอว่าง มาเที่ยวที่นี่นะ | tha duean na thoe wang, ma thiao thi ni na!
ฉันจะพาเธอไปเที่ยวสถานที่โปรดของฉัน | chan cha pha thoe pai thiao sathan thi prot khong chan.
คิดถึงนะ มายา | khit thueng na, Maya.`,
  nenek: `
ตอนฉันยังเด็ก หมู่บ้านของเรายังไม่มีไฟฟ้า | ton chan yang dek, mu ban khong rao yang mai mi fai fa.
ทุกคืน พวกเราอ่านหนังสือกันใต้ตะเกียงน้ำมัน | thuk khuen, phuak rao an nang sue kan tai takiang nam man.
สมัยนั้นฉันเดินไปโรงเรียนทุกวัน วันละหนึ่งชั่วโมง | samai nan chan doen pai rongrian thuk wan, wan la nueng chuamong.
เราไม่มีโทรทัศน์ จึงมักนั่งฟังคุณตาเล่านิทาน | rao mai mi thorathat, chueng mak nang fang khun ta lao nithan.
ตอนนี้ทุกอย่างเปลี่ยนไปหมดแล้ว | ton ni thuk yang plian pai mot laeo.
หลานๆ ของฉันนั่งมอเตอร์ไซค์ไปโรงเรียนและเรียนด้วยแล็ปท็อป | lan lan khong chan nang motoesai pai rongrian lae rian duai laepthop.
ชีวิตทุกวันนี้สะดวกขึ้นจริง แต่ผู้คนมารวมตัวกันน้อยลง | chiwit thuk wan ni saduak khuen ching, tae phu khon ma ruam tua kan noi long.
บางครั้งฉันก็คิดถึงค่ำคืนอันเงียบสงบเหล่านั้น | bang khrang chan ko khit thueng kham khuen an ngiap sangop lao nan.
เพราะอย่างนั้น ทุกวันอาทิตย์ฉันจึงชวนลูกหลานทั้งครอบครัวมากินข้าวด้วยกัน | phro yang nan, thuk wan athit chan chueng chuan luk lan thang khrop khrua ma kin khao duai kan.`,
  medsos: `
ควรห้ามวัยรุ่นอายุต่ำกว่าสิบหกปีใช้โซเชียลมีเดียหรือไม่ครับ | khuan ham wairun ayu tam kwa sip hok pi chai sochian midia rue mai khrap?
ดิฉันคิดว่าควรค่ะ นักเรียนของดิฉันหลายคนนอนไม่พอเพราะเล่นโทรศัพท์จนดึก | dichan khit wa khuan kha. nakrian khong dichan lai khon non mai pho phro len thorasap chon duek.
ผมเข้าใจความกังวลนั้นครับ แต่การห้ามไม่ใช่ทางแก้ | phom khao chai khwam kangwon nan khrap, tae kan ham mai chai thang kae.
พวกเราใช้โซเชียลมีเดียเพื่อเรียนและติดต่อกับเพื่อนด้วยครับ | phuak rao chai sochian midia phuea rian lae tit to kap phuean duai khrap.
ถ้าอย่างนั้น คุณมีข้อเสนออะไรครับ | tha yang nan, khun mi kho sanoe arai khrap?
โรงเรียนควรสอนวิธีใช้โซเชียลมีเดียอย่างชาญฉลาดครับ | rongrian khuan son withi chai sochian midia yang chan chalat khrap.
เป็นความคิดที่ดีค่ะ ตราบใดที่ผู้ปกครองช่วยดูแลด้วย | pen khwam khit thi di kha, trap dai thi phu pokkhrong chuai du lae duai.
สรุปว่าทั้งสองท่านเห็นตรงกันว่าการศึกษาสำคัญกว่าการห้าม ใช่ไหมครับ | sarup wa thang song than hen trong kan wa kan sueksa samkhan kwa kan ham, chai mai khrap?
ใช่ครับ แม้ว่ากฎที่ชัดเจนจะยังจำเป็นอยู่ก็ตาม | chai khrap, mae wa kot thi chatchen cha yang champen yu ko tam.`,
  iklim: `
ฤดูร้อนปีนี้ถูกบันทึกว่าเป็นฤดูร้อนที่ร้อนที่สุดของเชียงใหม่ในรอบห้าสิบปี | ruedu ron pi ni thuk banthuek wa pen ruedu ron thi ron thi sut khong Chiang Mai nai rop ha sip pi.
ผู้เชี่ยวชาญระบุว่า สาเหตุหนึ่งคือพื้นที่สีเขียวในใจกลางเมืองที่ลดลง | phu chiao chan rabu wa, sahet nueng khue phuen thi si khiao nai chai klang mueang thi lot long.
คอนกรีตและยางมะตอยดูดซับความร้อนในตอนกลางวัน แล้วปล่อยออกมาในตอนกลางคืน | khonkrit lae yang matoi dut sap khwam ron nai ton klang wan, laeo ploi ok ma nai ton klang khuen.
ส่งผลให้อุณหภูมิในใจกลางเมืองอาจสูงกว่าชานเมืองหลายองศา | song phon hai unhaphum nai chai klang mueang at sung kwa chan mueang lai ongsa.
เพื่อแก้ปัญหานี้ เทศบาลมีแผนจะปลูกต้นไม้หนึ่งหมื่นต้นภายในสามปี | phuea kae panha ni, thetsaban mi phaen cha pluk ton mai nueng muen ton phai nai sam pi.
นอกจากนี้ อาคารใหม่ยังถูกกำหนดให้ปกคลุมหลังคาด้วยพืชหรือทาสีขาว | nok chak ni, akhan mai yang thuk kamnot hai pok khlum langkha duai phuet rue tha si khao.
ประชาชนบางส่วนยินดีกับแผนนี้ แต่ก็มีบางคนที่สงสัยในผลลัพธ์ | prachachon bang suan yindi kap phaen ni, tae ko mi bang khon thi songsai nai phonlap.
เจ้าของร้านค้ารายหนึ่งกล่าวว่า ต้นไม้ที่ปลูกใหม่ต้องใช้เวลาหลายปีกว่าจะเติบโต | chao khong ran kha rai nueng klao wa, ton mai thi pluk mai tong chai wela lai pi kwa cha toep to.
นักวิจัยเห็นพ้องกันว่า แม้เป็นมาตรการเล็กๆ ก็ช่วยได้ หากทำอย่างสม่ำเสมอ | nak wichai hen phong kan wa, mae pen matrakan lek lek ko chuai dai, hak tham yang samamsoe.
แผนนี้จะสำเร็จหรือไม่ คงต้องรอดูอีกหลายปีข้างหน้า | phaen ni cha samret rue mai, khong tong ro du ik lai pi khang na.`,
  kerja: `
เมื่อปีที่แล้ว บริษัทซอฟต์แวร์แห่งหนึ่งในเชียงใหม่ได้ทดลองระบบทำงานสี่วันต่อสัปดาห์ | muea pi thi laeo, borisat sopwae haeng nueng nai Chiang Mai dai thotlong rabop tham ngan si wan to sapda.
พนักงานทำงานวันละแปดชั่วโมงตั้งแต่วันจันทร์ถึงวันพฤหัสบดี โดยไม่ถูกหักเงินเดือน | phanakngan tham ngan wan la paet chuamong tang tae wan chan thueng wan phruehatsabodi, doi mai thuk hak ngoen duean.
หลังจากหกเดือน ผลลัพธ์ทำให้หลายคนประหลาดใจ | lang chak hok duean, phonlap tham hai lai khon prahlat chai.
ประสิทธิภาพการทำงานไม่ได้ลดลง แต่กลับเพิ่มขึ้นเล็กน้อย | prasitthiphap kan tham ngan mai dai lot long, tae klap phoem khuen lek noi.
จำนวนพนักงานที่ลาป่วยก็ลดลงเกือบหนึ่งในสี่ | chamnuan phanakngan thi la puai ko lot long kueap nueng nai si.
ถึงอย่างนั้น ไม่ใช่พนักงานทุกคนที่รู้สึกว่าได้ประโยชน์ | thueng yang nan, mai chai phanakngan thuk khon thi ru suek wa dai prayot.
บางทีมต้องทำงานปริมาณเท่าเดิมในเวลาที่สั้นลง จนรู้สึกกดดันมากขึ้น | bang thim tong tham ngan parimam thao doem nai wela thi san long, chon ru suek kotdan mak khuen.
ต่อมาฝ่ายบริหารจึงตัดสินใจให้แต่ละทีมจัดตารางงานของตัวเองได้ | to ma fai borihan chueng tatsin chai hai tae la thim chat tarang ngan khong tua eng dai.
ตอนนี้บริษัทอื่นๆ ในเมืองนั้นกำลังพิจารณาระบบแบบเดียวกัน | ton ni borisat uen uen nai mueang nan kamlang phicharana rabop baep diao kan.
อย่างไรก็ตาม ผู้เชี่ยวชาญเตือนว่าระบบนี้ไม่เหมาะกับงานทุกประเภท | yang rai ko tam, phu chiao chan tuean wa rabop ni mai mo kap ngan thuk praphet.`,
};

export default texts;
