/**
 * Bacaan dialog profesi tingkat C1, satu baris per giliran bicara: `teks | romanisasi`.
 * Urutan dan pembicaranya sama dengan dialog bahasa Indonesia di readings.ts.
 */

type ProTexts = { klinik: string; hotel: string; rapat: string };

export const readingTextsPro: Record<string, ProTexts> = {
  inggris: {
    klinik: `
Good morning. What brings you in today?
I've had a fever for three days, and my throat is really sore.
Are you allergic to any medication?
Not that I know of, but I once got a rash after taking antibiotics.
In that case, I'll prescribe something else that's safer for you.
Take this twice a day after meals, and get plenty of rest.
Do I need a blood test as well?
Yes. The results will be ready tomorrow, and if your fever hasn't gone down, please come back.`,
    hotel: `
Excuse me, I booked a room for two with a sea view.
Good evening. May I see your booking confirmation?
Here it is. But the room I was given overlooks the car park, and the air conditioning doesn't work.
I do apologise for the inconvenience. I'll look into it right away.
We're fully booked tonight, but tomorrow morning we can move you to the room you reserved.
By way of apology, breakfast will be complimentary for the rest of your stay.
All right, but please have the air conditioning fixed tonight.
Of course. Our technician will be with you in ten minutes.`,
    rapat: `
Let's get started. How are the sales figures this quarter?
Sales are up ten percent, mainly thanks to our online promotions.
However, our market share outside the city has actually dropped slightly.
What do you think is behind that?
Our competitors offer free delivery, but we don't yet.
In that case, we need to work out whether free delivery would still be profitable for us.
I'll have the analysis ready before Friday's presentation.
Good. Remember, our goal this year is to become the number one brand in the region.`,
  },
  jepang: {
    klinik: `
おはようございます。今日はどうされましたか。 | ohayō gozaimasu. kyō wa dō saremashita ka.
三日前から熱があって、のどがとても痛いんです。 | mikka mae kara netsu ga atte, nodo ga totemo itain desu.
何か薬のアレルギーはありますか。 | nanika kusuri no arerugī wa arimasu ka.
特にないと思いますが、以前、抗生物質を飲んで発疹が出たことがあります。 | toku ni nai to omoimasu ga, izen, kōseibusshitsu o nonde hosshin ga deta koto ga arimasu.
では、もっと安全な別の薬を処方しますね。 | dewa, motto anzen na betsu no kusuri o shohō shimasu ne.
この薬を一日二回、食後に飲んで、ゆっくり休んでください。 | kono kusuri o ichinichi nikai, shokugo ni nonde, yukkuri yasunde kudasai.
血液検査も必要ですか。 | ketsueki kensa mo hitsuyō desu ka.
はい。結果は明日出ます。熱が下がらなければ、また来てください。 | hai. kekka wa ashita demasu. netsu ga sagaranakereba, mata kite kudasai.`,
    hotel: `
すみません、海の見える二名用の部屋を予約したのですが。 | sumimasen, umi no mieru nimei-yō no heya o yoyaku shita no desu ga.
こんばんは。ご予約の確認書を拝見してもよろしいでしょうか。 | konbanwa. go-yoyaku no kakuninsho o haiken shite mo yoroshii deshō ka.
これです。でも、案内された部屋は駐車場側で、エアコンも動かないんです。 | kore desu. demo, annai sareta heya wa chūshajō-gawa de, eakon mo ugokanain desu.
ご不便をおかけして申し訳ございません。すぐに確認いたします。 | go-fuben o okake shite mōshiwake gozaimasen. sugu ni kakunin itashimasu.
本日は満室でございますが、明朝、ご予約のお部屋へお移りいただけます。 | honjitsu wa manshitsu de gozaimasu ga, myōchō, go-yoyaku no o-heya e o-utsuri itadakemasu.
お詫びとして、ご滞在中の朝食は無料とさせていただきます。 | o-wabi to shite, go-taizai-chū no chōshoku wa muryō to sasete itadakimasu.
わかりました。でも、エアコンは今夜中に直してください。 | wakarimashita. demo, eakon wa kon'ya-jū ni naoshite kudasai.
かしこまりました。十分ほどで係の者が参ります。 | kashikomarimashita. juppun hodo de kakari no mono ga mairimasu.`,
    rapat: `
では、始めましょう。今期の売上はどうですか。 | dewa, hajimemashō. konki no uriage wa dō desu ka.
売上は10パーセント増えました。主にオンライン販促のおかげです。 | uriage wa juppāsento fuemashita. omo ni onrain hansoku no okage desu.
ただ、地方での市場シェアはむしろ少し下がっています。 | tada, chihō de no shijō shea wa mushiro sukoshi sagatte imasu.
原因は何だと思いますか。 | gen'in wa nan da to omoimasu ka.
競合他社は送料無料にしていますが、うちはまだです。 | kyōgō tasha wa sōryō muryō ni shite imasu ga, uchi wa mada desu.
それなら、送料無料にしても利益が出るか、計算する必要がありますね。 | sore nara, sōryō muryō ni shite mo rieki ga deru ka, keisan suru hitsuyō ga arimasu ne.
金曜日のプレゼンまでに分析を用意します。 | kin'yōbi no purezen made ni bunseki o yōi shimasu.
いいですね。今年の目標は、この地域でナンバーワンのブランドになることですよ。 | ii desu ne. kotoshi no mokuhyō wa, kono chiiki de nanbā wan no burando ni naru koto desu yo.`,
  },
  korea: {
    klinik: `
안녕하세요. 어디가 불편해서 오셨어요? | annyeonghaseyo. eodiga bulpyeonhaeseo osyeosseoyo?
사흘 전부터 열이 나고 목이 너무 아파요. | saheul jeonbuteo yeori nago mogi neomu apayo.
혹시 알레르기가 있는 약이 있으세요? | hoksi allereugiga inneun yagi isseuseyo?
제가 알기로는 없는데, 전에 항생제를 먹고 발진이 난 적이 있어요. | jega algironeun eomneunde, jeone hangsaengjereul meokgo baljini nan jeogi isseoyo.
그럼 더 안전한 다른 약으로 처방해 드릴게요. | geureom deo anjeonhan dareun yageuro cheobanghae deurilgeyo.
이 약은 하루 두 번 식후에 드시고, 푹 쉬세요. | i yageun haru du beon sikhue deusigo, puk swiseyo.
피검사도 해야 하나요? | pigeomsado haeya hanayo?
네. 결과는 내일 나오고, 열이 안 내리면 다시 오세요. | ne. gyeolgwaneun naeil naogo, yeori an naerimyeon dasi oseyo.`,
    hotel: `
실례합니다. 바다가 보이는 2인실을 예약했는데요. | sillyehamnida. badaga boineun iinsireul yeyakaenneundeyo.
안녕하세요. 예약 확인서를 보여 주시겠어요? | annyeonghaseyo. yeyak hwaginseoreul boyeo jusigesseoyo?
여기요. 그런데 배정받은 방은 주차장 쪽이고, 에어컨도 안 돼요. | yeogiyo. geureonde baejeongbadeun bangeun juchajang jjogigo, eeokeondo an dwaeyo.
불편을 드려 정말 죄송합니다. 바로 확인해 보겠습니다. | bulpyeoneul deuryeo jeongmal joesonghamnida. baro hwaginhae bogetseumnida.
오늘 밤은 객실이 모두 찼지만, 내일 아침에 예약하신 방으로 옮겨 드릴 수 있습니다. | oneul bameun gaeksiri modu chatjiman, naeil achime yeyakasin bangeuro omgyeo deuril su itseumnida.
사과의 뜻으로 숙박 기간 동안 조식을 무료로 제공해 드리겠습니다. | sagwaui tteuseuro sukbak gigan dongan josigeul muryoro jegonghae deurigetseumnida.
알겠어요. 하지만 에어컨은 오늘 밤 안에 고쳐 주세요. | algesseoyo. hajiman eeokeoneun oneul bam ane gochyeo juseyo.
물론입니다. 기사가 10분 안에 찾아갈 겁니다. | mullonimnida. gisaga sip bun ane chajagal geomnida.`,
    rapat: `
시작하죠. 이번 분기 매출은 어떻습니까? | sijakajyo. ibeon bungi maechureun eotteoseumnikka?
매출은 10퍼센트 올랐습니다. 주로 온라인 판촉 덕분입니다. | maechureun sip peosenteu ollatseumnida. juro onlain panchok deokbunimnida.
다만 지방 시장 점유율은 오히려 조금 떨어졌습니다. | daman jibang sijang jeomyuyureun ohiryeo jogeum tteoreojeotseumnida.
원인이 뭐라고 생각해요? | wonini mworago saenggakaeyo?
경쟁사들은 무료 배송을 하는데, 우리는 아직 안 합니다. | gyeongjaengsadeureun muryo baesongeul haneunde, urineun ajik an hamnida.
그렇다면 무료 배송을 해도 수익이 나는지 계산해 봐야겠네요. | geureotamyeon muryo baesongeul haedo suigi naneunji gyesanhae bwayagenneyo.
금요일 발표 전까지 분석을 준비하겠습니다. | geumyoil balpyo jeonkkaji bunseogeul junbihagetseumnida.
좋아요. 올해 목표는 이 지역 1위 브랜드가 되는 거라는 걸 잊지 마세요. | joayo. olhae mokpyoneun i jiyeok irwi beuraendeuga doeneun georaneun geol itji maseyo.`,
  },
  mandarin: {
    klinik: `
早上好。您哪里不舒服？ | zǎoshang hǎo. nín nǎlǐ bù shūfu?
我发烧三天了，嗓子特别疼。 | wǒ fāshāo sān tiān le, sǎngzi tèbié téng.
您对什么药物过敏吗？ | nín duì shénme yàowù guòmǐn ma?
好像没有，不过我以前吃抗生素后起过皮疹。 | hǎoxiàng méiyǒu, búguò wǒ yǐqián chī kàngshēngsù hòu qǐ guo pízhěn.
那我给您开另一种更安全的药。 | nà wǒ gěi nín kāi lìng yì zhǒng gèng ānquán de yào.
这种药每天吃两次，饭后服用，多休息。 | zhè zhǒng yào měitiān chī liǎng cì, fàn hòu fúyòng, duō xiūxi.
我还需要验血吗？ | wǒ hái xūyào yànxiě ma?
需要。结果明天出来，如果烧还没退，请再来复诊。 | xūyào. jiéguǒ míngtiān chūlái, rúguǒ shāo hái méi tuì, qǐng zài lái fùzhěn.`,
    hotel: `
您好，我预订的是一间海景双人房。 | nín hǎo, wǒ yùdìng de shì yì jiān hǎijǐng shuāngrénfáng.
晚上好。可以看一下您的预订确认单吗？ | wǎnshang hǎo. kěyǐ kàn yíxià nín de yùdìng quèrèndān ma?
给您。可是给我的房间对着停车场，空调也坏了。 | gěi nín. kěshì gěi wǒ de fángjiān duìzhe tíngchēchǎng, kōngtiáo yě huài le.
给您带来不便，非常抱歉。我马上帮您查一下。 | gěi nín dàilái búbiàn, fēicháng bàoqiàn. wǒ mǎshàng bāng nín chá yíxià.
今晚客满了，不过明天早上可以为您换到您预订的房间。 | jīnwǎn kèmǎn le, búguò míngtiān zǎoshang kěyǐ wèi nín huàn dào nín yùdìng de fángjiān.
为表歉意，您入住期间的早餐免费。 | wèi biǎo qiànyì, nín rùzhù qījiān de zǎocān miǎnfèi.
好吧，不过空调请今晚就修好。 | hǎo ba, búguò kōngtiáo qǐng jīnwǎn jiù xiūhǎo.
没问题。维修人员十分钟内就到。 | méi wèntí. wéixiū rényuán shí fēnzhōng nèi jiù dào.`,
    rapat: `
我们开始吧。这个季度的销售情况怎么样？ | wǒmen kāishǐ ba. zhège jìdù de xiāoshòu qíngkuàng zěnmeyàng?
销售额增长了百分之十，主要得益于线上促销。 | xiāoshòu'é zēngzhǎng le bǎi fēn zhī shí, zhǔyào déyì yú xiànshàng cùxiāo.
不过，我们在外地的市场份额反而略有下降。 | búguò, wǒmen zài wàidì de shìchǎng fèn'é fǎn'ér lüè yǒu xiàjiàng.
你觉得原因是什么？ | nǐ juéde yuányīn shì shénme?
竞争对手提供免费配送，而我们还没有。 | jìngzhēng duìshǒu tígōng miǎnfèi pèisòng, ér wǒmen hái méiyǒu.
那我们得算一算，免费配送对我们来说还能不能盈利。 | nà wǒmen děi suàn yi suàn, miǎnfèi pèisòng duì wǒmen lái shuō hái néng bu néng yínglì.
我会在周五的汇报之前准备好分析。 | wǒ huì zài zhōuwǔ de huìbào zhīqián zhǔnbèi hǎo fēnxī.
很好。记住，我们今年的目标是成为本地区第一品牌。 | hěn hǎo. jìzhu, wǒmen jīnnián de mùbiāo shì chéngwéi běn dìqū dì-yī pǐnpái.`,
  },
  jerman: {
    klinik: `
Guten Morgen. Was führt Sie zu mir?
Ich habe seit drei Tagen Fieber, und mein Hals tut sehr weh.
Sind Sie gegen bestimmte Medikamente allergisch?
Nicht dass ich wüsste, aber nach einem Antibiotikum hatte ich einmal einen Hautausschlag.
Dann verschreibe ich Ihnen ein anderes Medikament, das für Sie sicherer ist.
Nehmen Sie es zweimal täglich nach dem Essen, und ruhen Sie sich viel aus.
Brauche ich auch eine Blutuntersuchung?
Ja. Die Ergebnisse liegen morgen vor, und wenn das Fieber nicht sinkt, kommen Sie bitte wieder.`,
    hotel: `
Entschuldigung, ich habe ein Doppelzimmer mit Meerblick gebucht.
Guten Abend. Darf ich bitte Ihre Buchungsbestätigung sehen?
Hier, bitte. Aber mein Zimmer geht auf den Parkplatz, und die Klimaanlage funktioniert nicht.
Bitte entschuldigen Sie die Unannehmlichkeiten. Ich kümmere mich sofort darum.
Heute Nacht sind wir ausgebucht, aber morgen früh können wir Sie in das gebuchte Zimmer verlegen.
Als Entschuldigung ist das Frühstück während Ihres gesamten Aufenthalts kostenlos.
Na gut, aber bitte lassen Sie die Klimaanlage noch heute Abend reparieren.
Selbstverständlich. Unser Techniker ist in zehn Minuten bei Ihnen.`,
    rapat: `
Fangen wir an. Wie sehen die Verkaufszahlen in diesem Quartal aus?
Der Umsatz ist um zehn Prozent gestiegen, vor allem dank unserer Online-Aktionen.
Unser Marktanteil außerhalb der Stadt ist allerdings sogar leicht gesunken.
Woran liegt das deiner Meinung nach?
Die Konkurrenz bietet kostenlose Lieferung an, wir noch nicht.
Dann müssen wir durchrechnen, ob sich kostenlose Lieferung für uns noch lohnt.
Ich bereite die Analyse bis zur Präsentation am Freitag vor.
Gut. Denk daran: Unser Ziel für dieses Jahr ist, die führende Marke in der Region zu werden.`,
  },
  prancis: {
    klinik: `
Bonjour. Qu'est-ce qui vous amène aujourd'hui ?
J'ai de la fièvre depuis trois jours, et j'ai très mal à la gorge.
Êtes-vous allergique à certains médicaments ?
Pas à ma connaissance, mais j'ai déjà eu une éruption cutanée après des antibiotiques.
Dans ce cas, je vais vous prescrire un autre médicament, plus sûr pour vous.
Prenez-le deux fois par jour après les repas, et reposez-vous bien.
Est-ce que j'ai aussi besoin d'une prise de sang ?
Oui. Les résultats seront prêts demain, et si la fièvre ne baisse pas, revenez me voir.`,
    hotel: `
Excusez-moi, j'ai réservé une chambre pour deux avec vue sur la mer.
Bonsoir. Puis-je voir votre confirmation de réservation ?
La voici. Mais la chambre qu'on m'a donnée donne sur le parking, et la climatisation ne marche pas.
Veuillez nous excuser pour la gêne occasionnée. Je vérifie tout de suite.
Nous sommes complets ce soir, mais demain matin, nous pourrons vous installer dans la chambre réservée.
Pour nous excuser, le petit-déjeuner vous est offert pendant tout votre séjour.
D'accord, mais faites réparer la climatisation dès ce soir, s'il vous plaît.
Bien sûr. Notre technicien sera là dans dix minutes.`,
    rapat: `
Commençons. Où en sont les ventes ce trimestre ?
Les ventes ont progressé de dix pour cent, surtout grâce aux promotions en ligne.
En revanche, notre part de marché en dehors de la ville a même légèrement baissé.
À ton avis, qu'est-ce qui l'explique ?
Nos concurrents proposent la livraison gratuite, et nous pas encore.
Dans ce cas, il faut calculer si la livraison gratuite resterait rentable pour nous.
Je préparerai l'analyse avant la présentation de vendredi.
Très bien. N'oublie pas : notre objectif cette année, c'est de devenir la marque numéro un de la région.`,
  },
  spanyol: {
    klinik: `
Buenos días. ¿Qué le trae por aquí?
Llevo tres días con fiebre y me duele mucho la garganta.
¿Es usted alérgico a algún medicamento?
Que yo sepa, no, pero una vez me salió un sarpullido después de tomar antibióticos.
En ese caso, le voy a recetar otro medicamento más seguro para usted.
Tómelo dos veces al día después de las comidas y descanse mucho.
¿También necesito un análisis de sangre?
Sí. Los resultados estarán mañana, y si no le baja la fiebre, vuelva por aquí.`,
    hotel: `
Perdone, reservé una habitación para dos con vistas al mar.
Buenas noches. ¿Me permite ver la confirmación de su reserva?
Aquí tiene. Pero la habitación que me han dado da al aparcamiento, y el aire acondicionado no funciona.
Disculpe las molestias. Lo compruebo ahora mismo.
Esta noche estamos completos, pero mañana por la mañana podemos trasladarle a la habitación que reservó.
Para compensarle, el desayuno será gratuito durante toda su estancia.
De acuerdo, pero, por favor, que arreglen el aire acondicionado esta misma noche.
Por supuesto. Nuestro técnico estará con usted en diez minutos.`,
    rapat: `
Empecemos. ¿Cómo van las ventas este trimestre?
Las ventas han subido un diez por ciento, sobre todo gracias a las promociones en línea.
Sin embargo, nuestra cuota de mercado fuera de la ciudad incluso ha bajado un poco.
¿A qué crees que se debe?
La competencia ofrece envío gratuito y nosotros todavía no.
Entonces tenemos que calcular si el envío gratuito seguiría siendo rentable para nosotros.
Tendré el análisis listo antes de la presentación del viernes.
Muy bien. Recuerda que nuestro objetivo este año es ser la marca número uno de la región.`,
  },
  italia: {
    klinik: `
Buongiorno. Che cosa la porta qui oggi?
Ho la febbre da tre giorni e mi fa molto male la gola.
È allergico a qualche farmaco?
Che io sappia no, ma una volta mi è venuta un'eruzione cutanea dopo aver preso degli antibiotici.
In questo caso le prescrivo un altro farmaco, più sicuro per lei.
Lo prenda due volte al giorno dopo i pasti e si riposi molto.
Devo fare anche le analisi del sangue?
Sì. I risultati saranno pronti domani, e se la febbre non scende, torni pure qui.`,
    hotel: `
Mi scusi, ho prenotato una camera per due con vista mare.
Buonasera. Posso vedere la conferma della prenotazione?
Eccola. Ma la camera che mi avete dato dà sul parcheggio, e l'aria condizionata non funziona.
Ci scusiamo per il disagio. Controllo subito.
Stanotte siamo al completo, ma domattina possiamo spostarla nella camera che ha prenotato.
Per scusarci, la colazione sarà gratuita per tutto il soggiorno.
Va bene, ma per favore fate riparare l'aria condizionata stasera stessa.
Certamente. Il nostro tecnico sarà da lei tra dieci minuti.`,
    rapat: `
Cominciamo. Come vanno le vendite in questo trimestre?
Le vendite sono aumentate del dieci per cento, soprattutto grazie alle promozioni online.
La nostra quota di mercato fuori città, invece, è calata un po'.
Secondo te, qual è la causa?
I concorrenti offrono la consegna gratuita, noi ancora no.
Allora dobbiamo calcolare se la consegna gratuita sarebbe ancora redditizia per noi.
Preparerò l'analisi prima della presentazione di venerdì.
Bene. Ricorda: il nostro obiettivo quest'anno è diventare il marchio numero uno della regione.`,
  },
  rusia: {
    klinik: `
Доброе утро. На что жалуетесь? | dobroye utro. na chto zhaluyetes'?
Уже три дня у меня температура, и очень болит горло. | uzhe tri dnya u menya temperatura, i ochen' bolit gorlo.
У вас есть аллергия на какие-нибудь лекарства? | u vas yest' allergiya na kakiye-nibud' lekarstva?
Насколько я знаю, нет, но однажды после антибиотиков у меня была сыпь. | naskol'ko ya znayu, net, no odnazhdy posle antibiotikov u menya byla syp'.
Тогда я выпишу вам другое лекарство, более безопасное для вас. | togda ya vypishu vam drugoye lekarstvo, boleye bezopasnoye dlya vas.
Принимайте его два раза в день после еды и побольше отдыхайте. | prinimayte yego dva raza v den' posle yedy i pobol'she otdykhayte.
Мне нужно сдать ещё и анализ крови? | mne nuzhno sdat' yeshchyo i analiz krovi?
Да. Результаты будут завтра, а если температура не спадёт, приходите снова. | da. rezul'taty budut zavtra, a yesli temperatura ne spadyot, prikhodite snova.`,
    hotel: `
Извините, я бронировал номер на двоих с видом на море. | izvinite, ya broniroval nomer na dvoikh s vidom na more.
Добрый вечер. Можно посмотреть подтверждение бронирования? | dobryy vecher. mozhno posmotret' podtverzhdeniye bronirovaniya?
Вот, пожалуйста. Но мой номер выходит окнами на парковку, и кондиционер не работает. | vot, pozhaluysta. no moy nomer vykhodit oknami na parkovku, i konditsioner ne rabotayet.
Приносим извинения за неудобства. Сейчас же всё проверю. | prinosim izvineniya za neudobstva. seychas zhe vsyo proveryu.
Сегодня у нас всё занято, но завтра утром мы переселим вас в забронированный номер. | segodnya u nas vsyo zanyato, no zavtra utrom my pereselim vas v zabronirovannyy nomer.
В качестве извинения завтрак на всё время проживания будет бесплатным. | v kachestve izvineniya zavtrak na vsyo vremya prozhivaniya budet besplatnym.
Хорошо, но, пожалуйста, почините кондиционер сегодня же. | khorosho, no, pozhaluysta, pochinite konditsioner segodnya zhe.
Конечно. Наш техник подойдёт через десять минут. | konechno. nash tekhnik podoydyot cherez desyat' minut.`,
    rapat: `
Давайте начнём. Как продажи в этом квартале? | davayte nachnyom. kak prodazhi v etom kvartale?
Продажи выросли на десять процентов, в основном благодаря онлайн-акциям. | prodazhi vyrosli na desyat' protsentov, v osnovnom blagodarya onlayn-aktsiyam.
Однако наша доля рынка за пределами города даже немного снизилась. | odnako nasha dolya rynka za predelami goroda dazhe nemnogo snizilas'.
Как ты думаешь, в чём причина? | kak ty dumayesh', v chyom prichina?
Конкуренты предлагают бесплатную доставку, а мы пока нет. | konkurenty predlagayut besplatnuyu dostavku, a my poka net.
Тогда нужно посчитать, будет ли бесплатная доставка для нас по-прежнему выгодной. | togda nuzhno poschitat', budet li besplatnaya dostavka dlya nas po-prezhnemu vygodnoy.
Я подготовлю анализ до презентации в пятницу. | ya podgotovlyu analiz do prezentatsii v pyatnitsu.
Отлично. Помни: наша цель в этом году — стать брендом номер один в регионе. | otlichno. pomni: nasha tsel' v etom godu — stat' brendom nomer odin v regione.`,
  },
  arab: {
    klinik: `
صباح الخير. ممَّ تشكو اليوم؟ | ṣabāḥ al-khayr. mimma tashkū al-yawm?
أعاني من الحمّى منذ ثلاثة أيام، وحلقي يؤلمني كثيرًا. | uʿānī min al-ḥummā mundhu thalāthati ayyām, wa-ḥalqī yuʾlimunī kathīran.
هل لديك حساسية من أي دواء؟ | hal ladayka ḥasāsiyya min ayy dawāʾ?
لا على حدّ علمي، لكن ظهر عندي طفح جلدي مرةً بعد تناول المضادات الحيوية. | lā ʿalā ḥaddi ʿilmī, lākin ẓahara ʿindī ṭafḥ jildī marratan baʿda tanāwul al-muḍāddāt al-ḥayawiyya.
إذن سأصف لك دواءً آخر أكثر أمانًا لك. | idhan sa-aṣifu laka dawāʾan ākhara akthara amānan lak.
تناوله مرتين يوميًا بعد الأكل، وخذ قسطًا كافيًا من الراحة. | tanāwalhu marratayni yawmiyyan baʿda al-akl, wa-khudh qisṭan kāfiyan min ar-rāḥa.
هل أحتاج إلى تحليل دم أيضًا؟ | hal aḥtāju ilā taḥlīl dam ayḍan?
نعم. ستظهر النتائج غدًا، وإذا لم تنخفض الحرارة فعُد إلينا. | naʿam. sa-taẓharu an-natāʾiju ghadan, wa-idhā lam tankhafiḍ al-ḥarāra fa-ʿud ilaynā.`,
    hotel: `
عفوًا، حجزت غرفة لشخصين مطلّة على البحر. | ʿafwan, ḥajaztu ghurfatan li-shakhṣayn muṭillatan ʿalā al-baḥr.
مساء الخير. هل يمكنني رؤية تأكيد الحجز؟ | masāʾ al-khayr. hal yumkinunī ruʾyat taʾkīd al-ḥajz?
تفضّل. لكن الغرفة التي أُعطيتُها تطلّ على موقف السيارات، والمكيّف لا يعمل. | tafaḍḍal. lākin al-ghurfa allatī uʿṭītuhā tuṭillu ʿalā mawqif as-sayyārāt, wal-mukayyif lā yaʿmal.
نعتذر عن الإزعاج. سأتحقق من الأمر فورًا. | naʿtadhiru ʿan al-izʿāj. sa-ataḥaqqaqu min al-amr fawran.
الفندق ممتلئ الليلة، لكن يمكننا نقلك صباح الغد إلى الغرفة التي حجزتها. | al-funduq mumtaliʾ al-layla, lākin yumkinunā naqluka ṣabāḥa al-ghad ilā al-ghurfa allatī ḥajaztahā.
وتعبيرًا عن اعتذارنا، سيكون الفطور مجانيًا طوال إقامتك. | wa-taʿbīran ʿan iʿtidhārinā, sa-yakūnu al-fuṭūr majjāniyyan ṭawāla iqāmatik.
حسنًا، لكن أرجو إصلاح المكيّف الليلة. | ḥasanan, lākin arjū iṣlāḥ al-mukayyif al-layla.
بالتأكيد. سيصل الفنّي خلال عشر دقائق. | bit-taʾkīd. sa-yaṣilu al-fannī khilāla ʿashr daqāʾiq.`,
    rapat: `
لنبدأ. كيف هي المبيعات في هذا الربع؟ | li-nabdaʾ. kayfa hiya al-mabīʿāt fī hādhā ar-rubʿ?
ارتفعت المبيعات بنسبة عشرة في المئة، بفضل العروض الترويجية عبر الإنترنت خاصةً. | irtafaʿat al-mabīʿāt bi-nisbat ʿashara fī al-miʾa, bi-faḍl al-ʿurūḍ at-tarwījiyya ʿabra al-intarnit khāṣṣatan.
لكن حصتنا السوقية خارج المدينة انخفضت قليلًا. | lākin ḥiṣṣatunā as-sūqiyya khārij al-madīna inkhafaḍat qalīlan.
برأيك، ما السبب؟ | bi-raʾyik, mā as-sabab?
المنافسون يقدّمون توصيلًا مجانيًا، ونحن لا نقدّمه بعد. | al-munāfisūn yuqaddimūna tawṣīlan majjāniyyan, wa-naḥnu lā nuqaddimuhu baʿd.
إذن علينا أن نحسب هل سيبقى التوصيل المجاني مربحًا لنا. | idhan ʿalaynā an naḥsuba hal sa-yabqā at-tawṣīl al-majjānī murbiḥan lanā.
سأُعدّ التحليل قبل العرض التقديمي يوم الجمعة. | sa-uʿiddu at-taḥlīl qabla al-ʿarḍ at-taqdīmī yawm al-jumuʿa.
ممتاز. تذكّر أن هدفنا هذا العام أن نصبح العلامة التجارية الأولى في المنطقة. | mumtāz. tadhakkar anna hadafanā hādhā al-ʿām an nuṣbiḥa al-ʿalāma at-tijāriyya al-ūlā fī al-minṭaqa.`,
  },
  thai: {
    klinik: `
สวัสดีค่ะ วันนี้มีอาการอะไรมาคะ | sawatdi kha. wan ni mi akan arai ma kha?
ผมมีไข้มาสามวันแล้ว และเจ็บคอมากครับ | phom mi khai ma sam wan laeo lae chep kho mak khrap.
แพ้ยาอะไรไหมคะ | phae ya arai mai kha?
เท่าที่ทราบไม่แพ้ครับ แต่เคยมีผื่นขึ้นหลังกินยาปฏิชีวนะ | thao thi sap mai phae khrap, tae khoei mi phuen khuen lang kin ya patichiwana.
ถ้าอย่างนั้น หมอจะสั่งยาตัวอื่นที่ปลอดภัยกว่าให้นะคะ | tha yang nan, mo cha sang ya tua uen thi plot phai kwa hai na kha.
ทานยานี้วันละสองครั้งหลังอาหาร และพักผ่อนเยอะ ๆ นะคะ | than ya ni wan la song khrang lang ahan lae phakphon yoe yoe na kha.
ต้องตรวจเลือดด้วยไหมครับ | tong truat lueat duai mai khrap?
ค่ะ ผลจะออกพรุ่งนี้ ถ้าไข้ยังไม่ลด กลับมาพบหมออีกครั้งนะคะ | kha. phon cha ok phrung ni, tha khai yang mai lot, klap ma phop mo ik khrang na kha.`,
    hotel: `
ขอโทษค่ะ ฉันจองห้องสำหรับสองคนแบบวิวทะเลไว้ | kho thot kha, chan chong hong samrap song khon baep wio thale wai.
สวัสดีครับ ขอดูใบยืนยันการจองหน่อยได้ไหมครับ | sawatdi khrap. kho du bai yuenyan kan chong noi dai mai khrap?
นี่ค่ะ แต่ห้องที่ได้หันไปทางที่จอดรถ แล้วแอร์ก็เสียด้วย | ni kha. tae hong thi dai han pai thang thi chot rot, laeo ae ko sia duai.
ขออภัยในความไม่สะดวกครับ ผมจะตรวจสอบให้ทันทีครับ | kho aphai nai khwam mai saduak khrap. phom cha truatsop hai thanthi khrap.
คืนนี้ห้องเต็มครับ แต่พรุ่งนี้เช้าเราย้ายคุณไปห้องที่จองไว้ได้ครับ | khuen ni hong tem khrap, tae phrung ni chao rao yai khun pai hong thi chong wai dai khrap.
เพื่อเป็นการขออภัย อาหารเช้าตลอดการเข้าพักไม่มีค่าใช้จ่ายครับ | phuea pen kan kho aphai, ahan chao talot kan khao phak mai mi kha chai chai khrap.
ก็ได้ค่ะ แต่ช่วยซ่อมแอร์ให้เสร็จคืนนี้เลยนะคะ | ko dai kha, tae chuai som ae hai set khuen ni loei na kha.
ได้ครับ ช่างจะไปถึงภายในสิบนาทีครับ | dai khrap. chang cha pai thueng phai nai sip nathi khrap.`,
    rapat: `
เริ่มกันเลยครับ ยอดขายไตรมาสนี้เป็นอย่างไรบ้าง | roem kan loei khrap. yot khai trai mat ni pen yang rai bang?
ยอดขายเพิ่มขึ้นสิบเปอร์เซ็นต์ค่ะ ส่วนใหญ่เป็นเพราะโปรโมชั่นออนไลน์ | yot khai phoem khuen sip poesen kha, suan yai pen phro promochan onlai.
แต่ส่วนแบ่งตลาดนอกเมืองของเรากลับลดลงเล็กน้อยค่ะ | tae suan baeng talat nok mueang khong rao klap lot long lek noi kha.
คุณคิดว่าสาเหตุคืออะไรครับ | khun khit wa sahet khue arai khrap?
คู่แข่งมีบริการจัดส่งฟรี แต่เรายังไม่มีค่ะ | khu khaeng mi borikan chat song fri, tae rao yang mai mi kha.
ถ้าอย่างนั้น เราต้องคำนวณว่าการจัดส่งฟรียังคุ้มสำหรับเราหรือเปล่า | tha yang nan, rao tong khamnuan wa kan chat song fri yang khum samrap rao rue plao.
ดิฉันจะเตรียมบทวิเคราะห์ให้เสร็จก่อนการนำเสนอวันศุกร์ค่ะ | dichan cha triam bot wikhro hai set kon kan nam sanoe wan suk kha.
ดีมากครับ อย่าลืมว่าเป้าหมายปีนี้คือการเป็นแบรนด์อันดับหนึ่งในภูมิภาคนี้ | di mak khrap. ya luem wa pao mai pi ni khue kan pen braen andap nueng nai phumiphak ni.`,
  },
  hindi: {
    klinik: `
नमस्ते। बताइए, आज क्या तकलीफ़ है? | namaste. batāie, āj kyā taklīf hai?
तीन दिन से बुख़ार है, और गले में बहुत दर्द है। | tīn din se bukhār hai, aur gale meṃ bahut dard hai.
क्या आपको किसी दवा से एलर्जी है? | kyā āpko kisī davā se elarjī hai?
जहाँ तक मुझे पता है, नहीं; पर एक बार एंटीबायोटिक लेने के बाद मुझे दाने निकल आए थे। | jahāṃ tak mujhe patā hai, nahīṃ; par ek bār ainṭībāyoṭik lene ke bād mujhe dāne nikal āe the.
तो मैं आपको कोई दूसरी, ज़्यादा सुरक्षित दवा लिख देता हूँ। | to maiṃ āpko koī dūsrī, zyādā surakṣit davā likh detā hūṃ.
इसे दिन में दो बार खाने के बाद लीजिए, और ख़ूब आराम कीजिए। | ise din meṃ do bār khāne ke bād lījie, aur khūb ārām kījie.
क्या मुझे ख़ून की जाँच भी करानी होगी? | kyā mujhe khūn kī jāṃch bhī karānī hogī?
हाँ। रिपोर्ट कल आएगी, और अगर बुख़ार न उतरे तो फिर से आइए। | hāṃ. riporṭ kal āegī, aur agar bukhār na utre to phir se āie.`,
    hotel: `
माफ़ कीजिए, मैंने दो लोगों के लिए समुद्र के नज़ारे वाला कमरा बुक किया था। | māf kījie, maiṃne do logoṃ ke lie samudra ke nazāre vālā kamrā buk kiyā thā.
गुड ईवनिंग। क्या मैं आपकी बुकिंग का कन्फ़र्मेशन देख सकता हूँ? | guḍ īvniṅg. kyā maiṃ āpkī bukiṅg kā kanfarmeshan dekh saktā hūṃ?
यह लीजिए। लेकिन मुझे जो कमरा मिला है, वह पार्किंग की तरफ़ है, और एसी भी काम नहीं कर रहा। | yah lījie. lekin mujhe jo kamrā milā hai, vah pārkiṅg kī taraf hai, aur esī bhī kām nahīṃ kar rahā.
असुविधा के लिए हमें खेद है। मैं अभी देखता हूँ। | asuvidhā ke lie hameṃ khed hai. maiṃ abhī dekhtā hūṃ.
आज रात सारे कमरे भरे हुए हैं, पर कल सुबह हम आपको आपके बुक किए हुए कमरे में शिफ़्ट कर देंगे। | āj rāt sāre kamre bhare hue haiṃ, par kal subah ham āpko āpke buk kie hue kamre meṃ shifṭ kar deṃge.
माफ़ी के तौर पर, आपके ठहरने तक नाश्ता मुफ़्त रहेगा। | māfī ke taur par, āpke ṭhaharne tak nāshtā muft rahegā.
ठीक है, लेकिन एसी आज रात ही ठीक करवा दीजिए। | ṭhīk hai, lekin esī āj rāt hī ṭhīk karvā dījie.
ज़रूर। हमारा टेक्नीशियन दस मिनट में पहुँच जाएगा। | zarūr. hamārā ṭeknīshiyan das minaṭ meṃ pahuṃch jāegā.`,
    rapat: `
चलिए, शुरू करते हैं। इस तिमाही में बिक्री कैसी रही? | chalie, shurū karte haiṃ. is timāhī meṃ bikrī kaisī rahī?
बिक्री दस प्रतिशत बढ़ी है, ख़ासकर ऑनलाइन प्रचार की वजह से। | bikrī das pratishat baṛhī hai, khāskar ônlāin prachār kī vajah se.
लेकिन शहर के बाहर हमारी बाज़ार हिस्सेदारी उल्टे थोड़ी घटी है। | lekin shahar ke bāhar hamārī bāzār hissedārī ulṭe thoṛī ghaṭī hai.
तुम्हारे हिसाब से इसकी वजह क्या है? | tumhāre hisāb se iskī vajah kyā hai?
प्रतिस्पर्धी मुफ़्त डिलीवरी दे रहे हैं, और हम अभी नहीं देते। | pratispardhī muft ḍilīvarī de rahe haiṃ, aur ham abhī nahīṃ dete.
तो हमें हिसाब लगाना होगा कि मुफ़्त डिलीवरी हमारे लिए फ़ायदेमंद रहेगी या नहीं। | to hameṃ hisāb lagānā hogā ki muft ḍilīvarī hamāre lie fāydemand rahegī yā nahīṃ.
मैं शुक्रवार के प्रेज़ेंटेशन से पहले विश्लेषण तैयार कर दूँगी। | maiṃ shukravār ke prezeṇṭeshan se pahle vishleṣaṇ taiyār kar dūṃgī.
बढ़िया। याद रखना, इस साल हमारा लक्ष्य इस क्षेत्र का नंबर एक ब्रांड बनना है। | baṛhiyā. yād rakhnā, is sāl hamārā lakṣya is kṣetra kā nambar ek brāṇḍ bannā hai.`,
  },
};
