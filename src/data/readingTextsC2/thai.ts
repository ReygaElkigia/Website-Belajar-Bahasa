/** Teks bacaan C2, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsC2.ts. */
const texts: Record<string, string> = {
  jam: `
นาฬิกาแขวนผนังที่คุณตาทิ้งไว้ให้หยุดเดินในคืนที่ท่านจากไปอย่างสงบ | nalika khwaen phanang thi khun ta thing wai hai yut doen nai khuen thi than chak pai yang sangop.
ไม่มีใครในบ้านกล้าไขลานมันอีก ราวกับว่าเวลาเองก็สมควรได้หยุดพักสักครู่ | mai mi khrai nai ban kla khai lan man ik, rao kap wa wela eng ko somkhuan dai yut phak sak khru.
คุณตาไม่ใช่คนช่างพูด ความรักของท่านถูกฝากไว้ในสิ่งเล็ก ๆ ที่ท่านซ่อมให้โดยไม่ต้องมีใครขอ | khun ta mai chai khon chang phut, khwam rak khong than thuk fak wai nai sing lek lek thi than som hai doi mai tong mi khrai kho.
จักรยานที่โซ่หลุด เก้าอี้ที่ขาโยก ร่มที่โครงหัก ทุกอย่างกลับมาสมบูรณ์อีกครั้งในมือของท่าน | chakkrayan thi so lut, kao i thi kha yok, rom thi khrong hak: thuk yang klap ma sombun ik khrang nai mue khong than.
จนกระทั่งท่านจากไปแล้ว ฉันจึงเข้าใจว่าการซ่อมแซมคือวิธีที่ท่านใช้บอกสิ่งที่ท่านไม่อาจเอ่ยออกมาเป็นคำพูด | chon krathang than chak pai laeo, chan chueng khao chai wa kan somsaem khue withi thi than chai bok sing thi than mai at oei ok ma pen kham phut.
หลายปีต่อมา ฉันนำนาฬิกาเรือนนั้นไปให้ช่างนาฬิกาชราคนหนึ่งที่ชานเมืองเชียงใหม่ดู | lai pi to ma, chan nam nalika ruean nan pai hai chang nalika chara khon nueng thi chan mueang Chiang Mai du.
เขาเปิดฝาออก ยิ้ม แล้วบอกว่าเครื่องไม่ได้เสียเลยสักนิด เพียงแต่ต้องไขลานเท่านั้น | khao poet fa ok, yim, laeo bok wa khrueang mai dai sia loei sak nit, phiang tae tong khai lan thao nan.
ฉันกลับบ้านพร้อมความรู้สึกที่ยากจะตั้งชื่อ ครึ่งหนึ่งคืออาย อีกครึ่งหนึ่งคือโล่งใจ | chan klap ban phrom khwam ru suek thi yak cha tang chue, khrueng nueng khue ai, ik khrueng nueng khue long chai.
คืนนั้น เป็นครั้งแรกในรอบสิบปี ที่เสียงติ๊กต่อกกลับมาดังก้องไปทั่วห้องนั่งเล่นอีกครั้ง | khuen nan, pen khrang raek nai rop sip pi thi siang tik tok klap ma dang kong pai thua hong nang len ik khrang.
ที่แท้ ความเศร้าบางอย่างไม่ได้รอการเยียวยา แต่เพียงรอการอนุญาตให้เดินต่อไปอีกครั้ง | thi thae, khwam sao bang yang mai dai ro kan yiaoya, tae phiang ro kan anuyat hai doen to pai ik khrang.`,
  algoritma: `
ทุกเช้า ผู้คนนับล้านเปิดโทรศัพท์ แล้วก็พบข่าว เพลง และสินค้าที่ว่ากันว่าคัดสรรมาเพื่อพวกเขาโดยเฉพาะวางรออยู่ตรงหน้า | thuk chao, phu khon nap lan poet thorasap, laeo ko phop khao, phleng, lae sinkha thi wa kan wa khatsan ma phuea phuak khao doi chapho wang ro yu trong na.
ความสะดวกสบายนี้ราบรื่นเสียจนเราแทบไม่เคยถามว่าแท้จริงแล้วใครเป็นคนเลือก | khwam saduak sabai ni rap ruen sia chon rao thaep mai khoei tham wa thae ching laeo khrai pen khon lueak.
อัลกอริทึมแนะนำเนื้อหาไม่ได้บังคับใคร มันเพียงแค่ยื่นให้ ย้ำซ้ำ และรออย่างอดทน | anlakorithuem naenam nuea ha mai dai bangkhap khrai, man phiang khae yuen hai, yam sam, lae ro yang otthon.
และเพราะมันไม่บังคับนี่เอง อิทธิพลของมันจึงยากที่จะรู้ตัว ไม่ต้องพูดถึงการต่อต้าน | lae phro man mai bangkhap ni eng, itthiphon khong man chueng yak thi cha ru tua, mai tong phut thueng kan totan.
ฝ่ายที่ปกป้องอัลกอริทึมให้เหตุผลว่า มันเพียงสะท้อนรสนิยมที่เรามีอยู่แล้ว | fai thi pokpong anlakorithuem hai hetphon wa, man phiang sathon rotniyom thi rao mi yu laeo.
ข้อโต้แย้งนี้มีส่วนถูกอยู่บ้าง แต่ก็มองข้ามไปเรื่องหนึ่ง นั่นคือรสนิยมไม่ใช่สิ่งที่หยุดนิ่ง หากเป็นสิ่งที่ถูกหล่อหลอมอยู่ตลอดเวลา | kho toyaeng ni mi suan thuk yu bang, tae ko mong kham pai rueang nueng: nan khue rotniyom mai chai sing thi yut ning, hak pen sing thi thuk lo lom yu talot wela.
สิ่งที่ถูกนำเสนอต่อเราซ้ำแล้วซ้ำเล่า ค่อย ๆ กลายเป็นสิ่งที่เราคิดว่าเราต้องการ | sing thi thuk nam sanoe to rao sam laeo sam lao, khoi khoi klai pen sing thi rao khit wa rao tongkan.
นั่นไม่ได้หมายความว่าเจตจำนงเสรีได้สูญสิ้นไปแล้ว แต่พื้นที่ของมันอาจแคบกว่าที่เราคิด | nan mai dai mai khwam wa chettachamnong seri dai sun sin pai laeo, tae phuen thi khong man at khaep kwa thi rao khit.
ทางออกจึงไม่ใช่การปฏิเสธเทคโนโลยี แต่คือการเรียกร้องความโปร่งใสว่ามันทำงานอย่างไร | thang ok chueng mai chai kan patiset theknoloyi, tae khue kan riakrong khwam prongsai wa man tham ngan yang rai.
เพราะเสรีภาพในการเลือกแทบไม่มีความหมาย หากเราไม่รู้ว่าใครเป็นผู้จัดรายการตัวเลือกให้เรา | phro seriphap nai kan lueak thaep mai mi khwam mai, hak rao mai ru wa khrai pen phu chat raikan tua lueak hai rao.`,
  pidato: `
เรียน ท่านรัฐมนตรี ท่านเอกอัครราชทูต และท่านผู้มีเกียรติทุกท่าน | rian than ratthamontri, than ekkaakkhraratchathut, lae than phu mi kiat thuk than.
นับเป็นเกียรติอย่างยิ่งสำหรับข้าพเจ้าที่ได้เปิดการประชุมนานาชาติว่าด้วยความมั่นคงทางอาหารในครั้งนี้ | nap pen kiat yang ying samrap khaphachao thi dai poet kan prachum nanachat wa duai khwam mankhong thang ahan nai khrang ni.
ก่อนอื่น ข้าพเจ้าขอแสดงความขอบคุณต่อคณะผู้จัดงาน ซึ่งได้ทำงานอย่างไม่รู้จักเหน็ดเหนื่อยมาตลอดหลายเดือน | kon uen, khaphachao kho sadaeng khwam khopkhun to khana phu chat ngan, sueng dai tham ngan yang mai ru chak netnueai ma talot lai duean.
ท่านผู้มีเกียรติทั้งหลาย ความท้าทายที่เราเผชิญอยู่นั้นไม่รู้จักพรมแดน | than phu mi kiat thang lai, khwam thathai thi rao phachoen yu nan mai ru chak phromdaen.
การเก็บเกี่ยวที่ล้มเหลวในซีกโลกหนึ่ง อาจทำให้ราคาขนมปังในอีกซีกโลกหนึ่งพุ่งสูงขึ้นได้ภายในไม่กี่สัปดาห์ | kan kep kiao thi lomlao nai sik lok nueng, at tham hai rakha khanompang nai ik sik lok nueng phung sung khuen dai phai nai mai ki sapda.
ด้วยเหตุนี้ จึงไม่มีประเทศใดที่จะแก้ไขปัญหานี้ได้เพียงลำพัง | duai het ni, chueng mai mi prathet dai thi cha kaekhai panha ni dai phiang lamphang.
เราไม่ได้มาที่นี่เพื่อกล่าวโทษกันและกัน หากแต่มาเพื่อแสวงหาจุดร่วม | rao mai dai ma thi ni phuea klao thot kan lae kan, hak tae ma phuea sawaengha chut ruam.
ข้าพเจ้าหวังว่าการประชุมครั้งนี้จะไม่จบลงเป็นเพียงสุนทรพจน์อันไพเราะชุดหนึ่ง แต่จะนำไปสู่พันธสัญญาที่เป็นรูปธรรมและวัดผลได้ | khaphachao wang wa kan prachum khrang ni cha mai chop long pen phiang sunthoraphot an phairo chut nueng, tae cha nam pai su phanthasanya thi pen rupatham lae wat phon dai.
ประวัติศาสตร์จะไม่จดจำสิ่งที่เรากล่าวในห้องนี้ แต่จะจดจำสิ่งที่เราลงมือทำหลังจากก้าวออกไป | prawattisat cha mai chotcham sing thi rao klao nai hong ni, tae cha chotcham sing thi rao long mue tham lang chak kao ok pai.
ณ บัดนี้ ข้าพเจ้าขอเปิดการประชุมครั้งนี้อย่างเป็นทางการ | na batni, khaphachao kho poet kan prachum khrang ni yang pen thangkan.`,
  seminar: `
เทศบาลมีแผนจะรื้อถอนอาคารตลาดเก่าแล้วสร้างศูนย์การค้าทันสมัยขึ้นแทน ท่านทั้งสองมีความเห็นอย่างไรครับ | thetsaban mi phaen cha rue thon akhan talat kao laeo sang sun kan kha thansamai khuen thaen. than thang song mi khwam hen yang rai khrap?
พูดตามตรงนะคะ อาคารนั้นไม่ปลอดภัยแล้ว หลังคารั่ว และโครงสร้างก็แตกร้าวหลายจุด | phut tam trong na kha, akhan nan mai plot phai laeo. langkha rua, lae khrong sang ko taek rao lai chut.
ผมไม่ปฏิเสธข้อนั้นครับ แต่อาคารที่ชำรุดไม่ใช่เหตุผลที่จะลบความทรงจำของเมืองทั้งเมือง | phom mai patiset kho nan khrap, tae akhan thi chamrut mai chai hetphon thi cha lop khwam songcham khong mueang thang mueang.
ด้วยความเคารพนะคะ ความทรงจำค้ำหลังคาที่กำลังจะถล่มไว้ไม่ได้หรอกค่ะ | duai khwam khaorop na kha, khwam songcham kham langkha thi kamlang cha thalom wai mai dai rok kha.
แน่นอนว่าไม่ได้ครับ เพราะอย่างนั้นผมจึงเสนอให้บูรณะ ไม่ใช่ปล่อยทิ้งไว้อย่างนี้ | nae non wa mai dai khrap. phro yang nan phom chueng sanoe hai burana, mai chai ploi thing wai yang ni.
แต่การบูรณะไม่ได้แพงกว่าการสร้างอาคารใหม่มากหรอกหรือครับ | tae kan burana mai dai phaeng kwa kan sang akhan mai mak rok rue khrap?
โดยทั่วไปก็ใช่ค่ะ แม้ว่าค่าใช้จ่ายระยะยาวมักไม่สูงอย่างที่คิดกัน | doi thua pai ko chai kha, mae wa kha chai chai raya yao mak mai sung yang thi khit kan.
อีกอย่าง ศูนย์การค้าแบบนี้มีอยู่ทุกหนทุกแห่ง แต่ตลาดแห่งนั้นมีเพียงแห่งเดียวครับ | ik yang, sun kan kha baep ni mi yu thuk hon thuk haeng, tae talat haeng nan mi phiang haeng diao khrap.
ก็ได้ค่ะ ดิฉันยอมรับว่าการบูรณะควรค่าแก่การพิจารณา ตราบใดที่อาคารยังมีชีวิตอยู่ในฐานะตลาด ไม่ใช่กลายเป็นแค่พิพิธภัณฑ์ | ko dai kha, dichan yom rap wa kan burana khuan kha kae kan phicharana, trap dai thi akhan yang mi chiwit yu nai thana talat, mai chai klai pen khae phiphitthaphan.
ถ้าอย่างนั้น ดูเหมือนเราจะเห็นตรงกันว่า สิ่งที่เดิมพันอยู่ไม่ใช่แค่ตัวอาคาร แต่รวมถึงจิตวิญญาณของเมืองนี้ด้วยครับ | tha yang nan, du muean rao cha hen trong kan wa, sing thi doemphan yu mai chai khae tua akhan, tae ruam thueng chit winyan khong mueang ni duai khrap.`,
};

export default texts;
