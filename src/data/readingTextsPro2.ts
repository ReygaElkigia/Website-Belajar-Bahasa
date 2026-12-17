/**
 * Dialog lanjutan: gangguan server (C1, teknologi) dan diskusi panel (C2).
 * Format sama dengan readingTextsPro.ts: `teks | romanisasi`, satu giliran per baris.
 */

export const readingTextsPro2: Record<string, { server: string; panel: string }> = {
  inggris: {
    server: `
The website has been down since nine o'clock. What happened?
The main server is overloaded because traffic tripled after the promotion.
Has any customer data been lost or leaked?
No. The data is safe, and the last backup was made last night.
How long until the site is back up?
We're moving part of the load to cloud servers; it should take about thirty more minutes.
All right. I'll let our customers know on social media.
After this, we need to test the system under a heavier load before the next promotion.`,
    panel: `
Will machine translation make learning foreign languages unnecessary?
I doubt it. Translating words is not the same as understanding how other people think.
Still, it has to be said that for most everyday needs, machines are more than adequate.
That is precisely the problem: what is "adequate" is slowly replacing what is "profound".
So, in your view, that convenience comes at a price?
Certainly. Language is not merely a tool, but a door to a culture.
I partly agree, but technology can also be the first door for people who have never dared to start learning.
Perhaps the answer is not to choose one, but to use both wisely.`,
  },
  jepang: {
    server: `
九時からサイトにアクセスできない状態です。何があったんですか。 | kuji kara saito ni akusesu dekinai jōtai desu. nani ga atta n desu ka.
キャンペーンの後、アクセスが三倍に増えて、メインサーバーに負荷がかかりすぎています。 | kyanpēn no ato, akusesu ga sanbai ni fuete, mein sābā ni fuka ga kakarisugite imasu.
顧客データが消えたり、漏れたりしていませんか。 | kokyaku dēta ga kietari, moretari shite imasen ka.
いいえ。データは無事で、最新のバックアップは昨夜取ってあります。 | iie. dēta wa buji de, saishin no bakkuappu wa sakuya totte arimasu.
サイトが復旧するまで、どのくらいかかりますか。 | saito ga fukkyū suru made, dono kurai kakarimasu ka.
負荷の一部をクラウドのサーバーに移しているところで、あと三十分ほどです。 | fuka no ichibu o kuraudo no sābā ni utsushite iru tokoro de, ato sanjuppun hodo desu.
わかりました。お客様にはSNSでお知らせします。 | wakarimashita. o-kyakusama ni wa esu-enu-esu de o-shirase shimasu.
今回のことを踏まえて、次のキャンペーンの前に、もっと大きな負荷でシステムをテストする必要があります。 | konkai no koto o fumaete, tsugi no kyanpēn no mae ni, motto ōki na fuka de shisutemu o tesuto suru hitsuyō ga arimasu.`,
    panel: `
機械翻訳によって、外国語を学ぶ必要はなくなるのでしょうか。 | kikai hon'yaku ni yotte, gaikokugo o manabu hitsuyō wa nakunaru no deshō ka.
それは疑問です。言葉を訳すことと、相手の考え方を理解することは別のものですから。 | sore wa gimon desu. kotoba o yakusu koto to, aite no kangaekata o rikai suru koto wa betsu no mono desu kara.
とはいえ、日常的な用途の大半には、機械で十分だと認めざるを得ません。 | to wa ie, nichijōteki na yōto no taihan ni wa, kikai de jūbun da to mitomezaru o emasen.
まさにそこが問題なのです。「十分」なものが、少しずつ「深い」ものに取って代わっていくのですから。 | masa ni soko ga mondai na no desu. "jūbun" na mono ga, sukoshi zutsu "fukai" mono ni totte kawatte iku no desu kara.
つまり、その便利さには代償があるということですね。 | tsumari, sono benrisa ni wa daishō ga aru to iu koto desu ne.
もちろんです。言語は単なる道具ではなく、文化への扉なのです。 | mochiron desu. gengo wa tan naru dōgu de wa naku, bunka e no tobira na no desu.
一部は同感ですが、技術は、これまで学ぶ勇気がなかった人にとっての最初の扉にもなり得ます。 | ichibu wa dōkan desu ga, gijutsu wa, kore made manabu yūki ga nakatta hito ni totte no saisho no tobira ni mo nariemasu.
おそらく答えは、どちらかを選ぶことではなく、両方を賢く使うことなのでしょう。 | osoraku kotae wa, dochiraka o erabu koto de wa naku, ryōhō o kashikoku tsukau koto na no deshō.`,
  },
  korea: {
    server: `
아홉 시부터 사이트에 접속이 안 돼요. 무슨 일이에요? | ahop sibuteo saiteue jeopsogi an dwaeyo. museun irieyo?
프로모션 이후 접속량이 세 배로 늘어서 메인 서버에 과부하가 걸렸습니다. | peuromosyeon ihu jeopsongnyangi se baero neureoseo mein seobeoe gwabuhaga geollyeotseumnida.
고객 데이터가 손실되거나 유출되지는 않았나요? | gogaek deiteoga sonsildoegeona yuchuldoejineun anannayo?
아니요. 데이터는 안전하고, 마지막 백업은 어젯밤에 해 두었습니다. | aniyo. deiteoneun anjeonhago, majimak baegeobeun eojetbame hae dueotseumnida.
사이트가 복구되려면 얼마나 걸릴까요? | saiteuga bokgudoeryeomyeon eolmana geollilkkayo?
부하 일부를 클라우드 서버로 옮기는 중이라 30분 정도 더 걸릴 것 같습니다. | buha ilbureul keullaudeu seobeoro omgineun jungira samsip bun jeongdo deo geollil geot gatseumnida.
알겠어요. 고객들에게는 SNS로 공지할게요. | algesseoyo. gogaekdeuregeneun eseuenesseuro gongjihalgeyo.
이번 일을 계기로 다음 프로모션 전에 더 큰 부하로 시스템을 테스트해야 합니다. | ibeon ireul gyegiro daeum peuromosyeon jeone deo keun buharo siseutemeul teseuteuhaeya hamnida.`,
    panel: `
기계 번역 때문에 외국어를 배울 필요가 없어질까요? | gigye beonyeok ttaemune oegugeoreul baeul piryoga eopseojilkkayo?
저는 회의적입니다. 단어를 번역하는 것과 상대의 사고방식을 이해하는 것은 다르니까요. | jeoneun hoeuijeogimnida. daneoreul beonyeokaneun geotgwa sangdaeui sagobangsigeul ihaehaneun geoseun dareunikkayo.
그래도 일상적인 용도 대부분에는 기계로 충분하다는 점은 인정해야 합니다. | geuraedo ilsangjeogin yongdo daebubuneneun gigyero chungbunhadaneun jeomeun injeonghaeya hamnida.
바로 그게 문제입니다. '충분한' 것이 조금씩 '깊은' 것을 대신하게 되니까요. | baro geuge munjeimnida. 'chungbunhan' geosi jogeumssik 'gipeun' geoseul daesinhage doenikkayo.
그러니까 그 편리함에는 대가가 따른다는 말씀이시군요. | geureonikka geu pyeollihameneun daegaga ttareundaneun malsseumisigunyo.
물론입니다. 언어는 단순한 도구가 아니라 문화로 들어가는 문입니다. | mullonimnida. eoneoneun dansunhan doguga anira munhwaro deureoganeun munimnida.
부분적으로는 동의하지만, 기술은 배울 엄두를 내지 못했던 사람들에게 첫 번째 문이 될 수도 있습니다. | bubunjeogeuroneun donguihajiman, gisureun baeul eomdureul naeji motaetdeon saramdeurege cheot beonjjae muni doel sudo itseumnida.
어쩌면 답은 둘 중 하나를 고르는 것이 아니라, 둘 다 현명하게 쓰는 것일지도 모릅니다. | eojjeomyeon dabeun dul jung hanareul goreuneun geosi anira, dul da hyeonmyeonghage sseuneun geosiljido moreumnida.`,
  },
  mandarin: {
    server: `
网站从九点开始就无法访问了，出什么事了？ | wǎngzhàn cóng jiǔ diǎn kāishǐ jiù wúfǎ fǎngwèn le, chū shénme shì le?
促销之后访问量增加到原来的三倍，主服务器负载过高。 | cùxiāo zhīhòu fǎngwènliàng zēngjiā dào yuánlái de sān bèi, zhǔ fúwùqì fùzài guò gāo.
有没有客户数据丢失或泄露？ | yǒu méiyǒu kèhù shùjù diūshī huò xièlòu?
没有。数据是安全的，最近一次备份是昨晚做的。 | méiyǒu. shùjù shì ānquán de, zuìjìn yí cì bèifèn shì zuówǎn zuò de.
网站多久能恢复？ | wǎngzhàn duō jiǔ néng huīfù?
我们正在把一部分负载转移到云服务器上，大概还需要三十分钟。 | wǒmen zhèngzài bǎ yí bùfen fùzài zhuǎnyí dào yún fúwùqì shang, dàgài hái xūyào sānshí fēnzhōng.
好的。我会通过社交媒体通知客户。 | hǎo de. wǒ huì tōngguò shèjiāo méitǐ tōngzhī kèhù.
这次之后，我们需要在下次促销之前用更大的负载测试系统。 | zhè cì zhīhòu, wǒmen xūyào zài xià cì cùxiāo zhīqián yòng gèng dà de fùzài cèshì xìtǒng.`,
    panel: `
机器翻译会不会让学习外语变得没有必要？ | jīqì fānyì huì bu huì ràng xuéxí wàiyǔ biàn de méiyǒu bìyào?
我对此表示怀疑。翻译词语和理解别人的思维方式是两回事。 | wǒ duì cǐ biǎoshì huáiyí. fānyì cíyǔ hé lǐjiě biérén de sīwéi fāngshì shì liǎng huí shì.
不过必须承认，对于大多数日常需求来说，机器已经绰绰有余了。 | búguò bìxū chéngrèn, duìyú dàduōshù rìcháng xūqiú lái shuō, jīqì yǐjīng chuòchuò yǒu yú le.
问题恰恰就在这里：“够用”的东西正在慢慢取代“深刻”的东西。 | wèntí qiàqià jiù zài zhèlǐ: "gòuyòng" de dōngxi zhèngzài mànmàn qǔdài "shēnkè" de dōngxi.
也就是说，您认为这种便利是有代价的？ | yě jiù shì shuō, nín rènwéi zhè zhǒng biànlì shì yǒu dàijià de?
当然。语言不仅仅是工具，更是通往一种文化的大门。 | dāngrán. yǔyán bù jǐnjǐn shì gōngjù, gèng shì tōngwǎng yì zhǒng wénhuà de dàmén.
我部分同意，但对于那些从来不敢开始学习的人来说，技术也可以成为第一扇门。 | wǒ bùfen tóngyì, dàn duìyú nàxiē cónglái bù gǎn kāishǐ xuéxí de rén lái shuō, jìshù yě kěyǐ chéngwéi dì-yī shàn mén.
也许答案不是二选一，而是明智地同时使用两者。 | yěxǔ dá'àn bú shì èr xuǎn yī, ér shì míngzhì de tóngshí shǐyòng liǎngzhě.`,
  },
  jerman: {
    server: `
Die Website ist seit neun Uhr nicht erreichbar. Was ist passiert?
Der Hauptserver ist überlastet, weil sich der Traffic nach der Werbeaktion verdreifacht hat.
Sind Kundendaten verloren gegangen oder abgeflossen?
Nein. Die Daten sind sicher, und das letzte Backup wurde gestern Abend erstellt.
Wie lange dauert es, bis die Seite wieder läuft?
Wir verlagern gerade einen Teil der Last auf Cloud-Server; noch etwa dreißig Minuten.
Gut. Ich informiere die Kunden über die sozialen Medien.
Danach müssen wir das System vor der nächsten Aktion unter höherer Last testen.`,
    panel: `
Wird maschinelle Übersetzung das Erlernen von Fremdsprachen überflüssig machen?
Das bezweifle ich. Wörter zu übersetzen ist nicht dasselbe, wie zu verstehen, wie andere denken.
Man muss allerdings zugeben, dass Maschinen für die meisten Alltagszwecke mehr als ausreichen.
Genau darin liegt das Problem: Das „Ausreichende“ verdrängt allmählich das „Tiefgründige“.
Diese Bequemlichkeit hat also Ihrer Ansicht nach ihren Preis?
Gewiss. Sprache ist nicht bloß ein Werkzeug, sondern eine Tür zu einer Kultur.
Dem stimme ich teilweise zu, doch Technik kann auch die erste Tür für Menschen sein, die sich nie ans Lernen gewagt haben.
Vielleicht liegt die Antwort nicht darin, sich für eines zu entscheiden, sondern beides klug zu nutzen.`,
  },
  prancis: {
    server: `
Le site est inaccessible depuis neuf heures. Que s'est-il passé ?
Le serveur principal est surchargé : le trafic a triplé après la promotion.
Des données clients ont-elles été perdues ou divulguées ?
Non. Les données sont intactes, et la dernière sauvegarde date d'hier soir.
Combien de temps avant que le site soit rétabli ?
Nous transférons une partie de la charge vers des serveurs cloud ; encore une trentaine de minutes.
Très bien. Je vais prévenir les clients sur les réseaux sociaux.
Ensuite, il faudra tester le système sous une charge plus forte avant la prochaine promotion.`,
    panel: `
La traduction automatique rendra-t-elle inutile l'apprentissage des langues étrangères ?
J'en doute. Traduire des mots n'est pas la même chose que comprendre la manière de penser d'autrui.
Force est pourtant de reconnaître que, pour la plupart des besoins quotidiens, la machine suffit amplement.
C'est précisément là que le bât blesse : le « suffisant » supplante peu à peu le « profond ».
Selon vous, cette facilité a donc un prix ?
Assurément. La langue n'est pas un simple outil, mais une porte ouverte sur une culture.
J'en conviens en partie, mais la technologie peut aussi être une première porte pour ceux qui n'ont jamais osé apprendre.
Peut-être la réponse n'est-elle pas de choisir l'un ou l'autre, mais d'utiliser les deux avec discernement.`,
  },
  spanyol: {
    server: `
La web no funciona desde las nueve. ¿Qué ha pasado?
El servidor principal está sobrecargado porque el tráfico se triplicó después de la promoción.
¿Se han perdido o filtrado datos de clientes?
No. Los datos están a salvo, y la última copia de seguridad se hizo anoche.
¿Cuánto tardará en volver a funcionar?
Estamos trasladando parte de la carga a servidores en la nube; unos treinta minutos más.
De acuerdo. Avisaré a los clientes por las redes sociales.
Después, tendremos que probar el sistema con una carga mayor antes de la próxima promoción.`,
    panel: `
¿Hará la traducción automática que aprender idiomas extranjeros sea innecesario?
Lo dudo. Traducir palabras no es lo mismo que comprender cómo piensan los demás.
Hay que reconocer, sin embargo, que para la mayoría de las necesidades cotidianas la máquina basta y sobra.
Ahí está precisamente el problema: lo «suficiente» va sustituyendo poco a poco a lo «profundo».
Entonces, a su juicio, ¿esa comodidad tiene un precio?
Sin duda. La lengua no es una mera herramienta, sino una puerta a una cultura.
Coincido en parte, pero la tecnología también puede ser la primera puerta para quien nunca se atrevió a aprender.
Quizá la respuesta no sea elegir una cosa u otra, sino usar ambas con sensatez.`,
  },
  italia: {
    server: `
Il sito non è raggiungibile dalle nove. Che cosa è successo?
Il server principale è sovraccarico perché il traffico è triplicato dopo la promozione.
Sono andati persi o sono trapelati dati dei clienti?
No. I dati sono al sicuro, e l'ultimo backup è stato fatto ieri sera.
Quanto ci vorrà perché il sito torni online?
Stiamo spostando parte del carico sui server cloud; ancora una trentina di minuti.
Va bene. Avviserò i clienti sui social.
Dopo, dovremo testare il sistema con un carico maggiore prima della prossima promozione.`,
    panel: `
La traduzione automatica renderà inutile imparare le lingue straniere?
Ne dubito. Tradurre parole non equivale a capire come pensano gli altri.
Bisogna però ammettere che, per la maggior parte delle esigenze quotidiane, la macchina basta e avanza.
È proprio questo il punto: ciò che è «sufficiente» sta pian piano soppiantando ciò che è «profondo».
Quindi, secondo Lei, questa comodità ha un prezzo?
Certamente. La lingua non è un semplice strumento, ma una porta verso una cultura.
In parte sono d'accordo, ma la tecnologia può anche essere la prima porta per chi non ha mai osato imparare.
Forse la risposta non sta nello scegliere l'una o l'altra, ma nell'usarle entrambe con giudizio.`,
  },
  rusia: {
    server: `
Сайт недоступен с девяти часов. Что случилось? | sayt nedostupen s devyati chasov. chto sluchilos'?
Основной сервер перегружен: после акции трафик вырос втрое. | osnovnoy server peregruzhen: posle aktsii trafik vyros vtroye.
Данные клиентов не пропали и не утекли? | dannyye kliyentov ne propali i ne utekli?
Нет. Данные в сохранности, последняя резервная копия сделана вчера вечером. | net. dannyye v sokhrannosti, poslednyaya rezervnaya kopiya sdelana vchera vecherom.
Сколько времени нужно, чтобы сайт снова заработал? | skol'ko vremeni nuzhno, chtoby sayt snova zarabotal?
Мы переносим часть нагрузки на облачные серверы; ещё минут тридцать. | my perenosim chast' nagruzki na oblachnyye servery; yeshchyo minut tridtsat'.
Хорошо. Я сообщу клиентам в соцсетях. | khorosho. ya soobshchu kliyentam v sotssetyakh.
После этого нужно протестировать систему под большей нагрузкой перед следующей акцией. | posle etogo nuzhno protestirovat' sistemu pod bol'shey nagruzkoy pered sleduyushchey aktsiyey.`,
    panel: `
Сделает ли машинный перевод изучение иностранных языков ненужным? | sdelayet li mashinnyy perevod izucheniye inostrannykh yazykov nenuzhnym?
Сомневаюсь. Переводить слова — не то же самое, что понимать, как думают другие. | somnevayus'. perevodit' slova — ne to zhe samoye, chto ponimat', kak dumayut drugiye.
Однако надо признать, что для большинства повседневных задач машины более чем достаточно. | odnako nado priznat', chto dlya bol'shinstva povsednevnykh zadach mashiny boleye chem dostatochno.
В этом-то и проблема: «достаточное» постепенно вытесняет «глубокое». | v etom-to i problema: "dostatochnoye" postepenno vytesnyayet "glubokoye".
То есть, по-вашему, у этого удобства есть своя цена? | to yest', po-vashemu, u etogo udobstva yest' svoya tsena?
Безусловно. Язык — не просто инструмент, а дверь в культуру. | bezuslovno. yazyk — ne prosto instrument, a dver' v kul'turu.
Отчасти соглашусь, но технологии могут стать и первой дверью для тех, кто никогда не решался учиться. | otchasti soglashus', no tekhnologii mogut stat' i pervoy dver'yu dlya tekh, kto nikogda ne reshalsya uchit'sya.
Возможно, ответ не в том, чтобы выбрать одно, а в том, чтобы разумно пользоваться и тем и другим. | vozmozhno, otvet ne v tom, chtoby vybrat' odno, a v tom, chtoby razumno pol'zovat'sya i tem i drugim.`,
  },
  arab: {
    server: `
الموقع متوقف منذ الساعة التاسعة. ماذا حدث؟ | al-mawqiʿ mutawaqqif mundhu as-sāʿa at-tāsiʿa. mādhā ḥadath?
الخادم الرئيسي يعاني من ضغط زائد، لأن عدد الزيارات تضاعف ثلاث مرات بعد العرض الترويجي. | al-khādim ar-raʾīsī yuʿānī min ḍaghṭ zāʾid, li-anna ʿadad az-ziyārāt taḍāʿafa thalātha marrāt baʿda al-ʿarḍ at-tarwījī.
هل فُقدت بيانات العملاء أو تسرّبت؟ | hal fuqidat bayānāt al-ʿumalāʾ aw tasarrabat?
لا. البيانات آمنة، وآخر نسخة احتياطية أُجريت مساء أمس. | lā. al-bayānāt āmina, wa-ākhir nuskha iḥtiyāṭiyya ujriyat masāʾa ams.
كم من الوقت يلزم حتى يعود الموقع إلى العمل؟ | kam min al-waqt yalzam ḥattā yaʿūda al-mawqiʿ ilā al-ʿamal?
ننقل الآن جزءًا من الضغط إلى خوادم سحابية، وسيستغرق ذلك نحو ثلاثين دقيقة أخرى. | nanqulu al-ān juzʾan min aḍ-ḍaghṭ ilā khawādim saḥābiyya, wa-sa-yastaghriqu dhālika naḥwa thalāthīna daqīqa ukhrā.
حسنًا. سأُبلغ العملاء عبر وسائل التواصل الاجتماعي. | ḥasanan. sa-ubalighu al-ʿumalāʾ ʿabra wasāʾil at-tawāṣul al-ijtimāʿī.
بعد ذلك، علينا اختبار النظام تحت ضغط أكبر قبل العرض القادم. | baʿda dhālik, ʿalaynā ikhtibār an-niẓām taḥta ḍaghṭ akbar qabla al-ʿarḍ al-qādim.`,
    panel: `
هل ستجعل الترجمة الآلية تعلّم اللغات الأجنبية أمرًا غير ضروري؟ | hal sa-tajʿalu at-tarjama al-āliyya taʿallum al-lughāt al-ajnabiyya amran ghayra ḍarūrī?
أشكّ في ذلك. فترجمة الكلمات ليست كفهم طريقة تفكير الآخرين. | ashukku fī dhālik. fa-tarjamat al-kalimāt laysat ka-fahm ṭarīqat tafkīr al-ākharīn.
ولكن لا بدّ من الاعتراف بأن الآلة تكفي وتزيد لمعظم الاحتياجات اليومية. | wa-lākin lā budda min al-iʿtirāf bi-anna al-āla takfī wa-tazīd li-muʿẓam al-iḥtiyājāt al-yawmiyya.
وهنا بالضبط تكمن المشكلة: فما هو "كافٍ" يحلّ شيئًا فشيئًا محلّ ما هو "عميق". | wa-hunā biḍ-ḍabṭ takmunu al-mushkila: fa-mā huwa "kāfin" yaḥillu shayʾan fa-shayʾan maḥalla mā huwa "ʿamīq".
أي أن لهذه السهولة ثمنًا في رأيك؟ | ay anna li-hādhihi as-suhūla thamanan fī raʾyik?
بالتأكيد. فاللغة ليست مجرد أداة، بل باب إلى ثقافة. | bit-taʾkīd. fal-lugha laysat mujarrad adāt, bal bāb ilā thaqāfa.
أوافق جزئيًا، لكن التقنية قد تكون أيضًا الباب الأول لمن لم يجرؤ قط على التعلّم. | uwāfiqu juzʾiyyan, lākin at-tiqniyya qad takūnu ayḍan al-bāb al-awwal li-man lam yajruʾ qaṭṭu ʿalā at-taʿallum.
لعلّ الجواب ليس في اختيار أحدهما، بل في استخدام الاثنين بحكمة. | laʿalla al-jawāb laysa fī ikhtiyār aḥadihimā, bal fī istikhdām al-ithnayn bi-ḥikma.`,
  },
  thai: {
    server: `
เว็บไซต์เข้าไม่ได้ตั้งแต่เก้าโมง เกิดอะไรขึ้นคะ | websai khao mai dai tang tae kao mong, koet arai khuen kha?
เซิร์ฟเวอร์หลักรับภาระเกินกำลังครับ เพราะหลังโปรโมชั่นมีผู้เข้าชมเพิ่มขึ้นสามเท่า | soefwoe lak rap phara koen kamlang khrap, phro lang promochan mi phu khao chom phoem khuen sam thao.
ข้อมูลลูกค้าสูญหายหรือรั่วไหลไหมคะ | khomun luk kha sun hai rue rua lai mai kha?
ไม่ครับ ข้อมูลปลอดภัย และสำรองข้อมูลครั้งล่าสุดไว้เมื่อคืนนี้ | mai khrap, khomun plot phai lae samrong khomun khrang lasut wai muea khuen ni.
อีกนานแค่ไหนเว็บไซต์จะกลับมาใช้ได้คะ | ik nan khae nai websai cha klap ma chai dai kha?
เรากำลังย้ายภาระบางส่วนไปที่เซิร์ฟเวอร์คลาวด์ครับ อีกประมาณสามสิบนาที | rao kamlang yai phara bang suan pai thi soefwoe khlao khrap, ik praman sam sip nathi.
ได้ค่ะ ดิฉันจะแจ้งลูกค้าทางโซเชียลมีเดีย | dai kha, dichan cha chaeng luk kha thang sochian midia.
หลังจากนี้ เราต้องทดสอบระบบด้วยภาระที่หนักกว่านี้ก่อนโปรโมชั่นครั้งหน้าครับ | lang chak ni, rao tong thotsop rabop duai phara thi nak kwa ni kon promochan khrang na khrap.`,
    panel: `
เครื่องแปลภาษาจะทำให้การเรียนภาษาต่างประเทศไม่จำเป็นอีกต่อไปหรือไม่คะ | khrueang plae phasa cha tham hai kan rian phasa tang prathet mai champen ik to pai rue mai kha?
ผมไม่แน่ใจครับ การแปลคำไม่เหมือนกับการเข้าใจวิธีคิดของผู้อื่น | phom mai nae chai khrap. kan plae kham mai muean kap kan khao chai withi khit khong phu uen.
ถึงอย่างนั้นก็ต้องยอมรับว่า สำหรับความต้องการในชีวิตประจำวันส่วนใหญ่ เครื่องก็เพียงพอแล้วค่ะ | thueng yang nan ko tong yom rap wa samrap khwam tongkan nai chiwit pracham wan suan yai, khrueang ko phiangpho laeo kha.
นั่นแหละคือปัญหาครับ สิ่งที่ "เพียงพอ" ค่อย ๆ เข้ามาแทนที่สิ่งที่ "ลึกซึ้ง" | nan lae khue panha khrap. sing thi "phiangpho" khoi khoi khao ma thaen thi sing thi "luek sueng".
แปลว่าความสะดวกนี้มีราคาที่ต้องจ่ายใช่ไหมคะ | plae wa khwam saduak ni mi rakha thi tong chai chai mai kha?
แน่นอนครับ ภาษาไม่ได้เป็นเพียงเครื่องมือ แต่เป็นประตูสู่วัฒนธรรม | naenon khrap. phasa mai dai pen phiang khrueang mue tae pen pratu su watthanatham.
ดิฉันเห็นด้วยบางส่วนค่ะ แต่เทคโนโลยีก็อาจเป็นประตูบานแรกสำหรับคนที่ไม่เคยกล้าเริ่มเรียน | dichan hen duai bang suan kha, tae theknoloyi ko at pen pratu ban raek samrap khon thi mai khoei kla roem rian.
บางทีคำตอบอาจไม่ใช่การเลือกอย่างใดอย่างหนึ่ง แต่คือการใช้ทั้งสองอย่างอย่างชาญฉลาดค่ะ | bang thi kham top at mai chai kan lueak yang dai yang nueng, tae khue kan chai thang song yang yang chan chalat kha.`,
  },
  hindi: {
    server: `
वेबसाइट नौ बजे से नहीं खुल रही है। क्या हुआ? | vebsāiṭ nau baje se nahīṃ khul rahī hai. kyā huā?
प्रमोशन के बाद ट्रैफ़िक तीन गुना हो गया, इसलिए मुख्य सर्वर पर ज़रूरत से ज़्यादा लोड है। | pramoshan ke bād ṭraifik tīn gunā ho gayā, islie mukhya sarvar par zarūrat se zyādā loḍ hai.
क्या ग्राहकों का कोई डेटा खोया या लीक हुआ है? | kyā grāhakoṃ kā koī ḍeṭā khoyā yā līk huā hai?
नहीं। डेटा सुरक्षित है, और आख़िरी बैकअप कल रात लिया गया था। | nahīṃ. ḍeṭā surakṣit hai, aur ākhirī baikap kal rāt liyā gayā thā.
वेबसाइट को फिर से चालू होने में कितना समय लगेगा? | vebsāiṭ ko phir se chālū hone meṃ kitnā samay lagegā?
हम लोड का कुछ हिस्सा क्लाउड सर्वर पर भेज रहे हैं; लगभग तीस मिनट और लगेंगे। | ham loḍ kā kuchh hissā klāuḍ sarvar par bhej rahe haiṃ; lagbhag tīs minaṭ aur lageṃge.
ठीक है। मैं सोशल मीडिया पर ग्राहकों को सूचित कर देती हूँ। | ṭhīk hai. maiṃ soshal mīḍiyā par grāhakoṃ ko sūchit kar detī hūṃ.
इसके बाद, अगले प्रमोशन से पहले हमें सिस्टम को ज़्यादा लोड पर टेस्ट करना होगा। | iske bād, agle pramoshan se pahle hameṃ sisṭam ko zyādā loḍ par ṭesṭ karnā hogā.`,
    panel: `
क्या मशीनी अनुवाद विदेशी भाषाएँ सीखने को अनावश्यक बना देगा? | kyā mashīnī anuvād videshī bhāṣāeṃ sīkhne ko anāvashyak banā degā?
मुझे संदेह है। शब्दों का अनुवाद करना दूसरों के सोचने के ढंग को समझने जैसा नहीं है। | mujhe sandeh hai. shabdoṃ kā anuvād karnā dūsroṃ ke sochne ke ḍhaṅg ko samajhne jaisā nahīṃ hai.
फिर भी यह मानना पड़ेगा कि रोज़मर्रा की ज़्यादातर ज़रूरतों के लिए मशीन काफ़ी से ज़्यादा है। | phir bhī yah mānnā paṛegā ki rozmarrā kī zyādātar zarūratoṃ ke lie mashīn kāfī se zyādā hai.
समस्या ठीक यहीं है: जो "काफ़ी" है, वह धीरे-धीरे "गहरे" की जगह ले रहा है। | samasyā ṭhīk yahīṃ hai: jo "kāfī" hai, vah dhīre-dhīre "gahre" kī jagah le rahā hai.
यानी आपके हिसाब से इस सुविधा की एक क़ीमत है? | yānī āpke hisāb se is suvidhā kī ek qīmat hai?
बिल्कुल। भाषा सिर्फ़ एक औज़ार नहीं, बल्कि किसी संस्कृति का दरवाज़ा है। | bilkul. bhāṣā sirf ek auzār nahīṃ, balki kisī saṃskṛti kā darvāzā hai.
मैं कुछ हद तक सहमत हूँ, लेकिन तकनीक उन लोगों के लिए पहला दरवाज़ा भी बन सकती है जिन्होंने सीखने की कभी हिम्मत नहीं की। | maiṃ kuchh had tak sahmat hūṃ, lekin taknīk un logoṃ ke lie pahlā darvāzā bhī ban saktī hai jinhoṃne sīkhne kī kabhī himmat nahīṃ kī.
शायद जवाब किसी एक को चुनने में नहीं, बल्कि दोनों का समझदारी से इस्तेमाल करने में है। | shāyad javāb kisī ek ko chunne meṃ nahīṃ, balki donoṃ kā samajhdārī se istemāl karne meṃ hai.`,
  },
};
