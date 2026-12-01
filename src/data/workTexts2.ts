/**
 * Contoh jawaban latihan wawancara kerja dan negosiasi per bahasa.
 * Pembicara contoh: Rina (perempuan), melamar posisi staf pemasaran.
 * Pilihan ganda: opsi pertama selalu yang tepat.
 */

export interface WorkTexts2 {
  /** Wawancara: memperkenalkan diri */
  intro: string;
  /** Wawancara: kelemahan terbesar */
  weakness: string;
  /** Alasan ingin bekerja di perusahaan */
  why: string[];
  /** Negosiasi: menawar jalan tengah */
  nego: string;
  /** Menolak tawaran dengan diplomatis */
  decline: string[];
  /** Mengusulkan jalan tengah */
  compromise: string[];
}

export const workTexts2: Record<string, WorkTexts2> = {
  inggris: {
    intro: "I graduated in communications and have spent the last three years at a digital agency. There, I led a campaign that increased a client's sales by twenty percent. I enjoy turning data into ideas that people actually remember, and I believe that combination of creativity and analysis would make me a good fit for your marketing team.",
    weakness: "In the past, I found it hard to delegate; I wanted to do everything myself to make sure it was perfect. I've learned that this slows the whole team down. Now I share tasks based on each person's strengths and use a project management tool to keep track of progress.",
    why: ["I admire your eco-friendly products and would like to help bring them to a wider market.", "The salary is higher than at my current job.", "The office is close to my house.", "I'm not sure yet; I've applied to lots of places."],
    nego: "Thank you for your offer. A five percent discount is a little below what we had hoped for. However, we're keen to build a long-term relationship. What if we met halfway: an eight percent discount, in return for payment in advance and a one-year contract? That would give you security and help us stay within budget.",
    decline: ["Thank you for the offer, but that price is still above our budget.", "That price is ridiculous.", "No. Full stop.", "You must be joking."],
    compromise: ["How about meeting halfway: eight percent with payment in advance?", "Ten percent or we walk away.", "Whatever you like.", "We're not discussing the price."],
  },
  jepang: {
    intro: "大学ではコミュニケーション学を専攻し、卒業後の三年間はデジタル広告代理店で働いてまいりました。そこでは、あるお客様の売上を二十パーセント伸ばしたキャンペーンを担当いたしました。データをもとに、人の心に残るアイデアを考えることが得意です。この創造力と分析力を、御社のマーケティングチームで生かせると考えております。",
    weakness: "以前は、仕事を人に任せるのが苦手で、完璧にしたいあまり、何でも自分でやろうとしていました。しかし、それがチーム全体の効率を下げると気づきました。今は、それぞれの強みに合わせて仕事を分担し、プロジェクト管理ツールで進み具合を確認するようにしています。",
    why: ["御社の環境に優しい製品に共感しており、その魅力をより多くの市場に広める力になりたいと考えております。", "今の会社より給料が高いからです。", "会社が家から近いからです。", "まだよくわかりません。いろいろな会社に応募しているので。"],
    nego: "ご提案ありがとうございます。五パーセントの値引きは、正直なところ、こちらの希望を少し下回っております。ただ、弊社としては長くお取引を続けたいと考えております。そこで、前払いと一年間の契約を条件に、八パーセントの値引きでご検討いただけないでしょうか。御社にとっても安定したお取引になるかと存じます。",
    decline: ["ご提案ありがとうございます。ただ、そのお値段ですと、まだ予算を上回ってしまいます。", "その値段はありえません。", "無理です。以上。", "冗談でしょう？"],
    compromise: ["間を取って、前払いを条件に八パーセントではいかがでしょうか。", "十パーセントでなければ、この話はなかったことにします。", "どちらでもいいです。", "値段の話はしません。"],
  },
  korea: {
    intro: "저는 대학에서 커뮤니케이션을 전공했고, 지난 3년 동안 디지털 광고 대행사에서 일했습니다. 그곳에서 한 고객사의 매출을 20퍼센트 높인 캠페인을 이끌었습니다. 저는 데이터를 바탕으로 사람들이 기억하는 아이디어를 만드는 일을 좋아합니다. 이러한 창의성과 분석력이 귀사의 마케팅팀에 잘 맞는다고 생각합니다.",
    weakness: "예전에는 일을 다른 사람에게 맡기는 것이 어려웠습니다. 완벽하게 하고 싶어서 모든 일을 혼자 하려고 했습니다. 하지만 그것이 팀 전체의 속도를 늦춘다는 것을 깨달았습니다. 지금은 각자의 강점에 맞게 업무를 나누고, 프로젝트 관리 도구로 진행 상황을 확인하고 있습니다.",
    why: ["귀사의 친환경 제품에 공감하고 있으며, 그 제품을 더 넓은 시장에 알리는 데 기여하고 싶습니다.", "지금 회사보다 월급이 많아서요.", "회사가 집에서 가까워서요.", "아직 잘 모르겠어요. 여러 곳에 지원했거든요."],
    nego: "제안해 주셔서 감사합니다. 5퍼센트 할인은 저희가 기대했던 것보다 조금 낮습니다. 다만 저희는 귀사와 장기적인 관계를 맺고 싶습니다. 그래서 선결제와 1년 계약을 조건으로 8퍼센트 할인을 제안드리고 싶습니다. 귀사에도 안정적인 거래가 될 것이라고 생각합니다.",
    decline: ["제안 감사합니다만, 그 가격은 아직 저희 예산을 넘습니다.", "그 가격은 말도 안 돼요.", "안 됩니다. 끝.", "농담하시는 거죠?"],
    compromise: ["중간에서 맞춰서, 선결제 조건으로 8퍼센트는 어떠십니까?", "10퍼센트가 아니면 거래 안 합니다.", "알아서 하세요.", "가격 얘기는 안 하겠습니다."],
  },
  mandarin: {
    intro: "我大学学的是传播学，毕业后在一家数字营销公司工作了三年。在那里，我负责的一个推广活动让客户的销售额提高了百分之二十。我擅长根据数据想出让人印象深刻的创意。我相信这种创意和分析能力的结合，能让我很好地融入贵公司的市场团队。",
    weakness: "以前我不太善于把工作交给别人，总想自己把每件事都做到完美。后来我发现，这样反而拖慢了整个团队的进度。现在我会根据每个人的长处分配任务，并用项目管理工具跟进进度。",
    why: ["我很认同贵公司的环保产品，希望能帮助它们进入更广阔的市场。", "因为这里的工资比我现在的公司高。", "因为公司离我家近。", "我还不太清楚，我投了很多家公司。"],
    nego: "感谢您的报价。百分之五的折扣比我们预期的略低一些。不过，我们很希望和贵公司建立长期合作。我们能不能各让一步：如果我们预付货款并签一年的合同，您给我们打九二折？这样对贵公司来说也是一笔稳定的生意。",
    decline: ["感谢您的报价，不过这个价格还是超出了我们的预算。", "这个价格太离谱了。", "不行，就这样。", "您是在开玩笑吧？"],
    compromise: ["我们各让一步吧：预付货款，打九二折，您看怎么样？", "要么打九折，要么就不谈了。", "随便你们。", "价格我们不谈。"],
  },
  jerman: {
    intro: "Ich habe Kommunikationswissenschaft studiert und arbeite seit drei Jahren in einer Digitalagentur. Dort habe ich eine Kampagne geleitet, die den Umsatz eines Kunden um zwanzig Prozent gesteigert hat. Mir liegt es, aus Daten Ideen zu entwickeln, die im Gedächtnis bleiben. Diese Verbindung von Kreativität und Analyse passt meiner Meinung nach gut zu Ihrem Marketingteam.",
    weakness: "Früher fiel es mir schwer, Aufgaben abzugeben; ich wollte alles selbst machen, damit es perfekt wird. Inzwischen habe ich gemerkt, dass das das ganze Team ausbremst. Heute verteile ich Aufgaben nach den Stärken der einzelnen Kollegen und behalte den Fortschritt mit einem Projektmanagement-Tool im Blick.",
    why: ["Ich schätze Ihre umweltfreundlichen Produkte und möchte dazu beitragen, sie auf neuen Märkten bekannt zu machen.", "Das Gehalt ist höher als bei meiner jetzigen Stelle.", "Das Büro liegt in der Nähe meiner Wohnung.", "Weiß ich noch nicht, ich habe mich überall beworben."],
    nego: "Vielen Dank für Ihr Angebot. Ein Rabatt von fünf Prozent liegt etwas unter unseren Erwartungen. Wir sind allerdings an einer langfristigen Zusammenarbeit interessiert. Wie wäre es, wenn wir uns in der Mitte treffen: acht Prozent Rabatt, wenn wir im Voraus zahlen und einen Vertrag über ein Jahr abschließen? Das gäbe auch Ihnen Planungssicherheit.",
    decline: ["Vielen Dank für das Angebot, aber dieser Preis liegt noch über unserem Budget.", "Der Preis ist lächerlich.", "Nein. Punkt.", "Das ist wohl ein Witz."],
    compromise: ["Wie wäre es, wenn wir uns in der Mitte treffen: acht Prozent bei Vorauszahlung?", "Zehn Prozent oder wir steigen aus.", "Machen Sie, was Sie wollen.", "Über den Preis reden wir nicht."],
  },
  prancis: {
    intro: "J'ai fait des études de communication et je travaille depuis trois ans dans une agence digitale. J'y ai dirigé une campagne qui a fait progresser de vingt pour cent les ventes d'un client. J'aime transformer des données en idées dont les gens se souviennent. Je pense que cette alliance de créativité et d'analyse correspond bien à votre équipe marketing.",
    weakness: "Auparavant, j'avais du mal à déléguer : je voulais tout faire moi-même pour que ce soit parfait. Je me suis rendu compte que cela ralentissait toute l'équipe. Aujourd'hui, je répartis les tâches selon les points forts de chacun et je suis l'avancement grâce à un outil de gestion de projet.",
    why: ["J'apprécie vos produits écologiques et j'aimerais contribuer à les faire connaître sur de nouveaux marchés.", "Le salaire est plus élevé que dans mon poste actuel.", "Les bureaux sont près de chez moi.", "Je ne sais pas encore, j'ai postulé un peu partout."],
    nego: "Merci pour votre offre. Une remise de cinq pour cent est un peu en deçà de nos attentes. Cela dit, nous souhaitons construire une relation durable avec vous. Et si nous coupions la poire en deux : huit pour cent de remise, en échange d'un paiement anticipé et d'un contrat d'un an ? Vous y gagneriez en visibilité.",
    decline: ["Merci pour votre offre, mais ce prix dépasse encore notre budget.", "Ce prix est ridicule.", "Non. Point final.", "Vous plaisantez ?"],
    compromise: ["Et si nous coupions la poire en deux : huit pour cent avec paiement anticipé ?", "C'est dix pour cent ou rien.", "Faites comme vous voulez.", "Nous ne discutons pas du prix."],
  },
  spanyol: {
    intro: "Estudié Comunicación y llevo tres años trabajando en una agencia digital. Allí dirigí una campaña que aumentó un veinte por ciento las ventas de un cliente. Me gusta convertir los datos en ideas que la gente recuerda. Creo que esa combinación de creatividad y análisis encaja bien con su equipo de marketing.",
    weakness: "Antes me costaba delegar: quería hacerlo todo yo para que saliera perfecto. Me di cuenta de que eso frenaba a todo el equipo. Ahora reparto las tareas según los puntos fuertes de cada persona y sigo el avance con una herramienta de gestión de proyectos.",
    why: ["Admiro sus productos ecológicos y me gustaría ayudar a llevarlos a nuevos mercados.", "El sueldo es más alto que en mi trabajo actual.", "La oficina está cerca de mi casa.", "Todavía no lo sé; he enviado currículums a muchos sitios."],
    nego: "Gracias por su oferta. Un descuento del cinco por ciento está algo por debajo de lo que esperábamos. Aun así, nos interesa una relación a largo plazo. ¿Qué le parece si nos encontramos a mitad de camino: un ocho por ciento de descuento a cambio del pago por adelantado y un contrato de un año? Así ustedes también ganan estabilidad.",
    decline: ["Gracias por la oferta, pero ese precio sigue estando por encima de nuestro presupuesto.", "Ese precio es ridículo.", "No. Y punto.", "¿Me está tomando el pelo?"],
    compromise: ["¿Qué tal si nos encontramos a mitad de camino: un ocho por ciento con pago por adelantado?", "O el diez por ciento o nos vamos.", "Haga lo que quiera.", "No vamos a hablar del precio."],
  },
  italia: {
    intro: "Mi sono laureata in Scienze della comunicazione e da tre anni lavoro in un'agenzia digitale. Lì ho guidato una campagna che ha aumentato del venti per cento le vendite di un cliente. Mi piace trasformare i dati in idee che restano impresse. Credo che questo mix di creatività e capacità di analisi sia adatto al vostro team marketing.",
    weakness: "In passato facevo fatica a delegare: volevo fare tutto da sola perché il risultato fosse perfetto. Mi sono resa conto che così rallentavo tutta la squadra. Ora divido i compiti in base ai punti di forza di ciascuno e seguo l'avanzamento con uno strumento di gestione dei progetti.",
    why: ["Apprezzo i vostri prodotti ecosostenibili e vorrei contribuire a portarli su nuovi mercati.", "Lo stipendio è più alto rispetto al mio lavoro attuale.", "L'ufficio è vicino a casa mia.", "Non lo so ancora, ho mandato il curriculum un po' ovunque."],
    nego: "Grazie per la vostra offerta. Uno sconto del cinque per cento è un po' al di sotto delle nostre aspettative. Detto questo, ci interessa costruire un rapporto a lungo termine. Che ne dite di venirci incontro: l'otto per cento di sconto, in cambio del pagamento anticipato e di un contratto di un anno? Anche per voi sarebbe una garanzia.",
    decline: ["Grazie per l'offerta, ma quel prezzo supera ancora il nostro budget.", "Quel prezzo è ridicolo.", "No. Punto.", "Sta scherzando?"],
    compromise: ["Che ne dite di venirci incontro: l'otto per cento con pagamento anticipato?", "O il dieci per cento o niente.", "Fate come volete.", "Del prezzo non parliamo."],
  },
  rusia: {
    intro: "Я окончила факультет коммуникаций и уже три года работаю в диджитал-агентстве. Там я руководила кампанией, которая увеличила продажи клиента на двадцать процентов. Мне нравится превращать данные в идеи, которые люди запоминают. Думаю, такое сочетание креативности и аналитики хорошо подойдёт вашей маркетинговой команде.",
    weakness: "Раньше мне было трудно делегировать: я хотела всё делать сама, чтобы результат был идеальным. Потом я поняла, что это тормозит всю команду. Теперь я распределяю задачи с учётом сильных сторон каждого и отслеживаю ход работы в системе управления проектами.",
    why: ["Мне близки ваши экологичные продукты, и я хотела бы помочь вывести их на новые рынки.", "Здесь зарплата выше, чем на моей нынешней работе.", "Офис рядом с моим домом.", "Пока не знаю, я отправила резюме во много мест."],
    nego: "Спасибо за ваше предложение. Скидка в пять процентов немного ниже, чем мы рассчитывали. Тем не менее мы заинтересованы в долгосрочном сотрудничестве. Давайте найдём компромисс: скидка восемь процентов при условии предоплаты и договора на один год. Для вас это тоже будет гарантией стабильности.",
    decline: ["Спасибо за предложение, но эта цена всё ещё превышает наш бюджет.", "Это смешная цена.", "Нет. И точка.", "Вы шутите?"],
    compromise: ["Давайте встретимся на полпути: восемь процентов при предоплате?", "Десять процентов, или мы уходим.", "Делайте что хотите.", "О цене мы говорить не будем."],
  },
  arab: {
    intro: "درستُ الإعلام والاتصال، وأعمل منذ ثلاث سنوات في وكالة للتسويق الرقمي. قدتُ هناك حملة رفعت مبيعات أحد العملاء بنسبة عشرين في المئة. أحب تحويل البيانات إلى أفكار تبقى في أذهان الناس، وأعتقد أن هذا المزيج من الإبداع والتحليل يجعلني مناسبة لفريق التسويق لديكم.",
    weakness: "في السابق كان من الصعب عليّ تفويض المهام، فقد كنت أريد إنجاز كل شيء بنفسي ليكون مثاليًا. ثم أدركت أن ذلك يبطئ الفريق كله. أما الآن فأوزّع المهام وفق نقاط قوة كل شخص، وأتابع التقدم باستخدام أداة لإدارة المشاريع.",
    why: ["أقدّر منتجاتكم الصديقة للبيئة، وأودّ أن أسهم في إيصالها إلى أسواق جديدة.", "لأن الراتب هنا أعلى من راتبي الحالي.", "لأن المكتب قريب من بيتي.", "لا أعرف بعد، فقد قدّمت طلبات في أماكن كثيرة."],
    nego: "شكرًا على عرضكم. خصم خمسة في المئة أقل قليلًا مما كنا نأمل. ومع ذلك، فنحن حريصون على بناء علاقة طويلة الأمد معكم. فما رأيكم أن نلتقي في منتصف الطريق: خصم ثمانية في المئة مقابل الدفع المسبق وعقد لمدة سنة؟ وهذا يضمن لكم أيضًا تعاملًا مستقرًا.",
    decline: ["شكرًا على العرض، لكن هذا السعر لا يزال أعلى من ميزانيتنا.", "هذا السعر سخيف.", "لا. انتهى.", "أنت تمزح بالتأكيد."],
    compromise: ["ما رأيكم أن نلتقي في منتصف الطريق: ثمانية في المئة مع الدفع المسبق؟", "إما عشرة في المئة أو ننسحب.", "افعلوا ما تريدون.", "لن نناقش السعر."],
  },
  thai: {
    intro: "ดิฉันจบการศึกษาด้านนิเทศศาสตร์ และทำงานที่เอเจนซีดิจิทัลมาสามปีค่ะ ที่นั่นดิฉันเป็นผู้นำแคมเปญที่ช่วยเพิ่มยอดขายของลูกค้ารายหนึ่งได้ยี่สิบเปอร์เซ็นต์ ดิฉันชอบเปลี่ยนข้อมูลให้เป็นไอเดียที่คนจดจำได้ และเชื่อว่าความคิดสร้างสรรค์ควบคู่กับการวิเคราะห์นี้จะเหมาะกับทีมการตลาดของบริษัทค่ะ",
    weakness: "เมื่อก่อนดิฉันไม่ค่อยกล้ามอบหมายงานให้คนอื่น เพราะอยากทำทุกอย่างเองให้สมบูรณ์แบบ แต่ต่อมาก็พบว่าวิธีนี้ทำให้ทั้งทีมทำงานช้าลง ตอนนี้ดิฉันแบ่งงานตามจุดแข็งของแต่ละคน และติดตามความคืบหน้าด้วยโปรแกรมบริหารโครงการค่ะ",
    why: ["ดิฉันชื่นชมผลิตภัณฑ์ที่เป็นมิตรต่อสิ่งแวดล้อมของบริษัท และอยากมีส่วนช่วยขยายตลาดให้กว้างขึ้นค่ะ", "เพราะเงินเดือนสูงกว่าที่ทำงานปัจจุบัน", "เพราะออฟฟิศอยู่ใกล้บ้าน", "ยังไม่แน่ใจเลย สมัครไว้หลายที่"],
    nego: "ขอบคุณสำหรับข้อเสนอค่ะ ส่วนลดห้าเปอร์เซ็นต์ยังต่ำกว่าที่เราคาดไว้เล็กน้อย อย่างไรก็ตาม เราอยากสร้างความร่วมมือระยะยาวกับบริษัทของคุณ เราขอเสนอแบบพบกันครึ่งทาง คือส่วนลดแปดเปอร์เซ็นต์ โดยเราจะชำระเงินล่วงหน้าและทำสัญญาหนึ่งปี ซึ่งจะเป็นการค้าที่มั่นคงสำหรับทั้งสองฝ่ายค่ะ",
    decline: ["ขอบคุณสำหรับข้อเสนอค่ะ แต่ราคานี้ยังสูงกว่างบประมาณของเรา", "ราคานี้ไร้สาระมาก", "ไม่ จบนะ", "ล้อเล่นหรือเปล่า"],
    compromise: ["พบกันครึ่งทางดีไหมคะ ส่วนลดแปดเปอร์เซ็นต์ โดยเราชำระเงินล่วงหน้า", "สิบเปอร์เซ็นต์ ไม่งั้นเลิกคุย", "แล้วแต่คุณเลย", "เราจะไม่คุยเรื่องราคา"],
  },
  hindi: {
    intro: "मैंने संचार में पढ़ाई की है और पिछले तीन साल से एक डिजिटल एजेंसी में काम कर रही हूँ। वहाँ मैंने एक ऐसे अभियान का नेतृत्व किया जिससे एक क्लाइंट की बिक्री बीस प्रतिशत बढ़ी। मुझे आँकड़ों को ऐसे विचारों में बदलना अच्छा लगता है जो लोगों को याद रहें। मुझे लगता है कि रचनात्मकता और विश्लेषण का यह मेल आपकी मार्केटिंग टीम के लिए उपयुक्त है।",
    weakness: "पहले मुझे काम दूसरों को सौंपने में मुश्किल होती थी; मैं सब कुछ ख़ुद करना चाहती थी ताकि काम एकदम सही हो। बाद में मुझे एहसास हुआ कि इससे पूरी टीम की रफ़्तार धीमी हो जाती है। अब मैं हर व्यक्ति की ख़ूबियों के हिसाब से काम बाँटती हूँ और प्रोजेक्ट मैनेजमेंट टूल से प्रगति पर नज़र रखती हूँ।",
    why: ["मैं आपके पर्यावरण-अनुकूल उत्पादों की सराहना करती हूँ और उन्हें नए बाज़ारों तक पहुँचाने में मदद करना चाहती हूँ।", "क्योंकि यहाँ तनख़्वाह मेरी मौजूदा नौकरी से ज़्यादा है।", "क्योंकि दफ़्तर मेरे घर के पास है।", "अभी पता नहीं, मैंने कई जगह आवेदन किया है।"],
    nego: "आपके प्रस्ताव के लिए धन्यवाद। पाँच प्रतिशत की छूट हमारी उम्मीद से थोड़ी कम है। फिर भी, हम आपके साथ लंबे समय तक काम करना चाहते हैं। क्यों न हम बीच का रास्ता निकालें: अग्रिम भुगतान और एक साल के अनुबंध के बदले आठ प्रतिशत की छूट? इससे आपको भी एक स्थिर कारोबार मिलेगा।",
    decline: ["प्रस्ताव के लिए धन्यवाद, लेकिन यह क़ीमत अभी भी हमारे बजट से ज़्यादा है।", "यह क़ीमत बेतुकी है।", "नहीं। बस।", "आप मज़ाक़ कर रहे हैं?"],
    compromise: ["क्यों न बीच का रास्ता निकालें: अग्रिम भुगतान पर आठ प्रतिशत?", "दस प्रतिशत, वरना हम पीछे हट जाएँगे।", "जो मर्ज़ी करें।", "हम क़ीमत पर बात नहीं करेंगे।"],
  },
};
