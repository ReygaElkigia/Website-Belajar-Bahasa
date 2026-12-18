/**
 * Teks bacaan per bahasa, satu kalimat per baris: `teks | romanisasi`.
 * Urutannya sama dengan kalimat bahasa Indonesia di readings.ts.
 * Dimas laki-laki dan Rina perempuan; bentuk kata mengikuti itu.
 */

export const readingTexts: Record<string, { city: string; dimas: string; rina: string; sari?: string; kota?: string; bahasa?: string }> = {
  inggris: {
    city: "London",
    dimas: `
My name is Dimas, and I live in Bandung.
I'm busy on weekdays, so I like weekends.
Every Saturday morning, I go swimming with my older sister.
At noon, I cook fried rice for my family.
On Sundays, we usually watch a movie at home.
I like comedies because they're funny.
Next week, I want to play football with my friends.`,
    rina: `
Last year, Rina went to London for the first time.
Before she left, she was worried because she had never been on a plane.
In the end, the flight was more comfortable than she had imagined.
On the first day, she got lost and asked an old woman for directions.
The woman was very friendly and walked her all the way to the station.
For a week, she visited museums, parks and traditional markets.
In Rina's opinion, the food at the market was the best.
Every evening, she wrote about her experiences in her diary.
Before going home, she bought souvenirs for her family.
She will go back next year, so now she studies English every day.`,
    sari: `
Last month, Sari applied for a data analyst position at a tech company in London.
Her application was accepted, and she was invited to an interview on Monday.
The interviewer asked why she wanted to leave her current job.
Sari replied that she was looking for greater responsibility and room to grow.
Then she was asked to describe a project that had failed.
Although she was nervous, she admitted her mistake and explained what she had learned.
A week later, the company told her that the position had been filled by someone else.
However, they offered her a six-month contract in another team.
If she hadn't been honest about her failure, she might not have received that offer.
Sari accepted the offer and now sees the interview as a valuable experience.`,
    kota: `
Since remote work became the norm, many office buildings in central London have been left half-empty.
For the owners of nearby restaurants and shops, the decline in office workers has meant the loss of much of their income.
What is often overlooked, however, is the opportunity this change presents.
Several cities have converted empty offices into flats, bringing residents back to the city centre.
Such policies are admittedly expensive and require changes to building regulations.
Moreover, not every building is suitable for conversion into housing.
Critics argue that the government should be encouraging workers to return to the office.
Forcing people back into old patterns, however, hardly seems a long-term solution.
What is needed is urban planning that combines housing, work and public space.
Only then will city centres survive in an era of more flexible work.`,
    bahasa: `
People often say that learning a new language means gaining a new soul.
It is a beautiful phrase, but perhaps a little too simple.
After ten years in London, I began to dream in English.
Yet every time I call my mother, certain words suddenly feel foreign on my tongue.
Rarely did I realise how closely language is bound to memory until those memories began to fade.
My second language gave me the freedom to be someone different: more direct, at times braver.
That freedom, however, came at a price: a distance slowly growing from the language of my childhood.
Perhaps identity is not something we possess, but something we keep translating.
Between two languages there is a space that belongs entirely to neither.
It is in that space that I have, at last, learned to feel at home.`,
  },

  jepang: {
    city: "Kyoto",
    dimas: `
ぼくの名前はディマスです。バンドンに住んでいます。 | boku no namae wa Dimasu desu. Bandon ni sunde imasu.
平日は忙しいので、週末が好きです。 | heijitsu wa isogashii node, shūmatsu ga suki desu.
毎週土曜日の朝、姉と泳ぎます。 | maishū doyōbi no asa, ane to oyogimasu.
昼は家族のためにナシゴレンを作ります。 | hiru wa kazoku no tame ni nashigoren o tsukurimasu.
日曜日は、たいてい家で映画を見ます。 | nichiyōbi wa, taitei ie de eiga o mimasu.
面白いので、コメディー映画が好きです。 | omoshiroi node, komedī eiga ga suki desu.
来週は友達とサッカーをしたいです。 | raishū wa tomodachi to sakkā o shitai desu.`,
    rina: `
去年、リナさんは初めて京都へ行きました。 | kyonen, Rina-san wa hajimete Kyōto e ikimashita.
出発する前は、飛行機に乗ったことがなかったので心配でした。 | shuppatsu suru mae wa, hikōki ni notta koto ga nakatta node shinpai deshita.
でも、フライトは想像していたより快適でした。 | demo, furaito wa sōzō shite ita yori kaiteki deshita.
一日目に道に迷って、おばあさんに道を聞きました。 | ichinichime ni michi ni mayotte, obāsan ni michi o kikimashita.
おばあさんはとても親切で、駅まで連れて行ってくれました。 | obāsan wa totemo shinsetsu de, eki made tsurete itte kuremashita.
一週間、博物館や公園や昔ながらの市場を回りました。 | isshūkan, hakubutsukan ya kōen ya mukashinagara no ichiba o mawarimashita.
リナさんによると、市場の食べ物がいちばんおいしかったそうです。 | Rina-san ni yoru to, ichiba no tabemono ga ichiban oishikatta sō desu.
毎晩、その日の経験を日記に書きました。 | maiban, sono hi no keiken o nikki ni kakimashita.
帰る前に、家族へのお土産を買いました。 | kaeru mae ni, kazoku e no omiyage o kaimashita.
来年また行くつもりなので、今は毎日日本語を勉強しています。 | rainen mata iku tsumori na node, ima wa mainichi nihongo o benkyō shite imasu.`,
    sari: `
先月、サリさんは京都のIT企業のデータアナリストの職に応募した。 | sengetsu, Sari-san wa Kyōto no aitī kigyō no dēta anarisuto no shoku ni ōbo shita.
書類選考に通り、月曜日の面接に呼ばれた。 | shorui senkō ni tōri, getsuyōbi no mensetsu ni yobareta.
面接官は、なぜ今の仕事を辞めたいのかと尋ねた。 | mensetsukan wa, naze ima no shigoto o yametai no ka to tazuneta.
サリさんは、より大きな責任と成長の機会を求めていると答えた。 | Sari-san wa, yori ōki na sekinin to seichō no kikai o motomete iru to kotaeta.
次に、失敗したプロジェクトについて説明するよう求められた。 | tsugi ni, shippai shita purojekuto ni tsuite setsumei suru yō motomerareta.
緊張していたものの、彼女は自分の失敗を認め、そこから学んだことを説明した。 | kinchō shite ita mono no, kanojo wa jibun no shippai o mitome, soko kara manda koto o setsumei shita.
一週間後、そのポジションはすでに別の人に決まったと知らされた。 | isshūkan go, sono pojishon wa sude ni betsu no hito ni kimatta to shirasareta.
しかし、別のチームで六か月の契約を提案された。 | shikashi, betsu no chīmu de rokkagetsu no keiyaku o teian sareta.
もし失敗について正直に話していなかったら、その提案はなかったかもしれない。 | moshi shippai ni tsuite shōjiki ni hanashite inakattara, sono teian wa nakatta ka mo shirenai.
サリさんはその提案を受け入れ、今ではあの面接を貴重な経験だと考えている。 | Sari-san wa sono teian o ukeire, ima de wa ano mensetsu o kichō na keiken da to kangaete iru.`,
    kota: `
在宅勤務が当たり前になって以来、京都の中心部では多くのオフィスビルが半ば空いている。 | zaitaku kinmu ga atarimae ni natte irai, Kyōto no chūshinbu de wa ōku no ofisu biru ga nakaba aite iru.
周辺の飲食店や商店の経営者にとって、会社員の減少は収入の大部分を失うことを意味する。 | shūhen no inshokuten ya shōten no keieisha ni totte, kaishain no genshō wa shūnyū no daibubun o ushinau koto o imi suru.
しかし、見落とされがちなのは、この変化がもたらす機会である。 | shikashi, miotosaregachi na no wa, kono henka ga motarasu kikai de aru.
いくつかの都市では空きオフィスを住宅に転換し、中心部に住民を呼び戻している。 | ikutsu ka no toshi de wa aki ofisu o jūtaku ni tenkan shi, chūshinbu ni jūmin o yobimodoshite iru.
こうした政策は確かに費用がかかり、建築規制の変更も必要となる。 | kōshita seisaku wa tashika ni hiyō ga kakari, kenchiku kisei no henkō mo hitsuyō to naru.
さらに、すべての建物が住宅への転換に適しているわけではない。 | sarani, subete no tatemono ga jūtaku e no tenkan ni tekishite iru wake de wa nai.
批判的な人々は、政府は社員の出社を促すべきだと主張する。 | hihanteki na hitobito wa, seifu wa shain no shussha o unagasu beki da to shuchō suru.
だが、人々を古い働き方に無理に戻すことが長期的な解決策になるとは思えない。 | da ga, hitobito o furui hatarakikata ni muri ni modosu koto ga chōkiteki na kaiketsusaku ni naru to wa omoenai.
求められているのは、住まいと仕事と公共空間を組み合わせた都市計画である。 | motomerarete iru no wa, sumai to shigoto to kōkyō kūkan o kumiawaseta toshi keikaku de aru.
そうして初めて、都市の中心部は柔軟な働き方の時代を生き抜くことができるだろう。 | sōshite hajimete, toshi no chūshinbu wa jūnan na hatarakikata no jidai o ikinuku koto ga dekiru darō.`,
    bahasa: `
新しい言語を学ぶことは新しい魂を得ることだ、とよく言われる。 | atarashii gengo o manabu koto wa atarashii tamashii o eru koto da, to yoku iwareru.
美しい言葉だが、少し単純すぎるのかもしれない。 | utsukushii kotoba da ga, sukoshi tanjun sugiru no ka mo shirenai.
京都に住んで十年が経ち、私は日本語で夢を見るようになった。 | Kyōto ni sunde jūnen ga tachi, watashi wa Nihongo de yume o miru yō ni natta.
けれども母に電話をするたび、ある言葉が急に舌の上でよそよそしく感じられる。 | keredomo haha ni denwa o suru tabi, aru kotoba ga kyū ni shita no ue de yosoyososhiku kanjirareru.
言葉がいかに記憶と深く結びついているか、その記憶が薄れ始めるまで気づかなかった。 | kotoba ga ika ni kioku to fukaku musubitsuite iru ka, sono kioku ga usurehajimeru made kizukanakatta.
第二の言語は、別の自分になる自由を与えてくれた。より率直で、時にはより大胆な自分に。 | daini no gengo wa, betsu no jibun ni naru jiyū o ataete kureta. yori sotchoku de, toki ni wa yori daitan na jibun ni.
だがその自由には代償があった。幼いころの言葉から、少しずつ距離が生まれていったのだ。 | da ga sono jiyū ni wa daishō ga atta. osanai koro no kotoba kara, sukoshi zutsu kyori ga umarete itta no da.
アイデンティティとは持っているものではなく、絶えず翻訳し続けるものなのかもしれない。 | aidentiti to wa motte iru mono de wa naku, taezu hon'yaku shitsuzukeru mono na no ka mo shirenai.
二つの言語のあいだには、どちらにも完全には属さない空間がある。 | futatsu no gengo no aida ni wa, dochira ni mo kanzen ni wa zokusanai kūkan ga aru.
その空間でこそ、私はようやく居場所を見つけたのだ。 | sono kūkan de koso, watashi wa yōyaku ibasho o mitsuketa no da.`,
  },

  korea: {
    city: "Busan",
    dimas: `
제 이름은 디마스이고, 반둥에 살아요. | je ireumeun Dimaseuigo, Bandunge sarayo.
평일에는 바빠서 주말을 좋아해요. | pyeongireneun bappaseo jumareul joahaeyo.
매주 토요일 아침에 누나와 수영해요. | maeju toyoil achime nunawa suyeonghaeyo.
점심에는 가족을 위해 나시고렝을 만들어요. | jeomsimeneun gajogeul wihae nasigorengeul mandeureoyo.
일요일에는 보통 집에서 영화를 봐요. | iryoireneun botong jibeseo yeonghwareul bwayo.
코미디 영화는 재미있어서 좋아해요. | komidi yeonghwaneun jaemiisseoseo joahaeyo.
다음 주에는 친구들과 축구를 하고 싶어요. | daeum jueneun chingudeulgwa chukgureul hago sipeoyo.`,
    rina: `
작년에 리나는 처음으로 부산에 갔어요. | jangnyeone Rinaneun cheoeumeuro Busane gasseoyo.
출발하기 전에는 비행기를 타 본 적이 없어서 걱정했어요. | chulbalhagi jeoneneun bihaenggireul ta bon jeogi eopseoseo geokjeonghaesseoyo.
그런데 비행은 생각했던 것보다 편했어요. | geureonde bihaengeun saenggakhaetdeon geotboda pyeonhaesseoyo.
첫날 길을 잃어서 할머니께 길을 물어봤어요. | cheonnal gireul ireoseo halmeonikke gireul mureobwasseoyo.
할머니는 아주 친절하셔서 역까지 데려다주셨어요. | halmeonineun aju chinjeolhasyeoseo yeokkkaji deryeodajusyeosseoyo.
일주일 동안 박물관, 공원, 전통 시장을 방문했어요. | iljuil dongan bangmulgwan, gongwon, jeontong sijangeul bangmunhaesseoyo.
리나는 시장 음식이 제일 맛있었다고 해요. | Rinaneun sijang eumsigi jeil masisseotdago haeyo.
매일 밤 그날의 경험을 일기에 썼어요. | maeil bam geunarui gyeongheomeul ilgie sseosseoyo.
돌아가기 전에 가족에게 줄 기념품을 샀어요. | doragagi jeone gajogege jul ginyeompumeul sasseoyo.
내년에 다시 갈 거라서 지금은 매일 한국어를 공부해요. | naenyeone dasi gal georaseo jigeumeun maeil hangugeoreul gongbuhaeyo.`,
    sari: `
지난달 사리 씨는 부산에 있는 IT 회사의 데이터 분석가 자리에 지원했다. | jinandal Sari ssineun Busane inneun aiti hoesaui deiteo bunseokga jarie jiwonhaetda.
서류 전형에 합격해서 월요일 면접에 오라는 연락을 받았다. | seoryu jeonhyeonge hapgyeokaeseo woryoil myeonjeobe oraneun yeollageul badatda.
면접관은 왜 지금 직장을 그만두려고 하는지 물었다. | myeonjeopgwaneun wae jigeum jikjangeul geumanduryeogo haneunji mureotda.
사리 씨는 더 큰 책임과 성장할 기회를 찾고 있다고 대답했다. | Sari ssineun deo keun chaegimgwa seongjanghal gihoereul chatgo itdago daedaphaetda.
이어서 실패한 프로젝트에 대해 설명해 달라는 요청을 받았다. | ieoseo silpaehan peurojekteue daehae seolmyeonghae dallaneun yocheongeul badatda.
긴장했지만 사리 씨는 자신의 실수를 인정하고 그 경험에서 배운 점을 설명했다. | ginjanghaetjiman Sari ssineun jasinui silsureul injeonghago geu gyeongheomeseo baeun jeomeul seolmyeonghaetda.
일주일 후 회사는 그 자리가 이미 다른 사람으로 채워졌다고 알려 왔다. | iljuil hu hoesaneun geu jariga imi dareun sarameuro chaewojyeotdago allyeo watda.
하지만 다른 팀에서 6개월 계약을 제안했다. | hajiman dareun timeseo yukgaewol gyeyageul jeanhaetda.
실패에 대해 솔직하게 말하지 않았더라면 그 제안을 받지 못했을지도 모른다. | silpaee daehae soljikage malhaji anatdeoramyeon geu jeaneul batji motaesseuljido moreunda.
사리 씨는 그 제안을 받아들였고, 지금은 그 면접을 소중한 경험으로 여긴다. | Sari ssineun geu jeaneul badadeuryeotgo, jigeumeun geu myeonjeobeul sojunghan gyeongheomeuro yeoginda.`,
    kota: `
재택근무가 일상이 된 이후로 부산 도심의 많은 사무실 건물이 반쯤 비어 있다. | jaetaekgeunmuga ilsangi doen ihuro Busan dosimui maneun samusil geonmuri banjjeum bieo itda.
주변 식당과 가게 주인들에게 직장인의 감소는 수입의 상당 부분을 잃는 것을 의미한다. | jubyeon sikdanggwa gage juindeurege jikjanginui gamsoneun suibui sangdang bubuneul illeun geoseul uimihanda.
그러나 흔히 간과되는 것은 이 변화가 가져오는 기회이다. | geureona heunhi ganggwadoeneun geoseun i byeonhwaga gajyeooneun gihoeida.
몇몇 도시는 빈 사무실을 주택으로 바꾸어 도심에 다시 주민을 불러들이고 있다. | myeonmyeot dosineun bin samusireul jutaegeuro bakkueo dosime dasi jumineul bulleodeurigo itda.
이러한 정책은 물론 비용이 많이 들고 건축 규제의 변경도 필요하다. | ireohan jeongchaegeun mullon biyongi mani deulgo geonchuk gyujeui byeongyeongdo piryohada.
게다가 모든 건물이 주택으로 전환하기에 적합한 것도 아니다. | gedaga modeun geonmuri jutaegeuro jeonhwanhagie jeokapan geotdo anida.
비판적인 사람들은 정부가 직원들의 출근을 장려해야 한다고 주장한다. | bipanjeogin saramdeureun jeongbuga jigwondeurui chulgeuneul jangnyeohaeya handago jujanghanda.
그러나 사람들을 억지로 예전 방식으로 되돌리는 것이 장기적인 해결책이 되기는 어려워 보인다. | geureona saramdeureul eokjiro yejeon bangsigeuro doedollineun geosi janggijeogin haegyeolchaegi doegineun eoryeowo boinda.
필요한 것은 주거와 일, 공공 공간을 결합한 도시 계획이다. | piryohan geoseun jugeowa il, gonggong gongganeul gyeolhapan dosi gyehoegida.
그래야만 도심은 유연한 근무의 시대에도 살아남을 수 있을 것이다. | geuraeyaman dosimeun yuyeonhan geunmuui sidaeedo saranameul su isseul geosida.`,
    bahasa: `
새로운 언어를 배우는 것은 새로운 영혼을 얻는 것이라는 말이 있다. | saeroun eoneoreul baeuneun geoseun saeroun yeonghoneul eonneun geosiraneun mari itda.
아름다운 말이지만, 어쩌면 조금 지나치게 단순한지도 모른다. | areumdaun marijiman, eojjeomyeon jogeum jinachige dansunhanjido moreunda.
부산에서 산 지 십 년이 지나자, 나는 한국어로 꿈을 꾸기 시작했다. | Busaneseo san ji sip nyeoni jinaja, naneun hangugeoro kkumeul kkugi sijakaetda.
그런데 어머니께 전화할 때마다 어떤 단어들이 갑자기 혀끝에서 낯설게 느껴진다. | geureonde eomeonikke jeonhwahal ttaemada eotteon daneodeuri gapjagi hyeokkeuteseo natseolge neukkyeojinda.
언어가 기억과 얼마나 깊이 얽혀 있는지, 그 기억이 흐려지기 전까지는 미처 몰랐다. | eoneoga gieokgwa eolmana gipi eolkyeo inneunji, geu gieogi heuryeojigi jeonkkajineun micheo mollatda.
두 번째 언어는 내게 다른 사람이 될 자유를 주었다. 더 솔직하고, 때로는 더 대담한 사람이. | du beonjjae eoneoneun naege dareun sarami doel jayureul jueotda. deo soljikago, ttaeroneun deo daedamhan sarami.
하지만 그 자유에는 대가가 있었다. 어린 시절의 언어와 조금씩 멀어진 것이다. | hajiman geu jayueneun daegaga isseotda. eorin sijeorui eoneowa jogeumssik meoreojin geosida.
어쩌면 정체성이란 가지고 있는 것이 아니라 끊임없이 번역해 가는 것인지도 모른다. | eojjeomyeon jeongcheseongiran gajigo inneun geosi anira kkeunimeopsi beonyeokae ganeun geosinjido moreunda.
두 언어 사이에는 어느 쪽에도 온전히 속하지 않는 공간이 있다. | du eoneo saieneun eoneu jjogedo onjeonhi sokaji anneun gonggani itda.
바로 그 공간에서 나는 마침내 내 자리를 찾았다. | baro geu gongganeseo naneun machimnae nae jarireul chajatda.`,
  },

  mandarin: {
    city: "Xi'an",
    dimas: `
我叫迪马斯，我住在万隆。 | wǒ jiào Dímǎsī, wǒ zhù zài Wànlóng.
平时我很忙，所以我喜欢周末。 | píngshí wǒ hěn máng, suǒyǐ wǒ xǐhuan zhōumò.
每个星期六早上，我和姐姐去游泳。 | měi ge xīngqīliù zǎoshang, wǒ hé jiějie qù yóuyǒng.
中午，我给家人做炒饭。 | zhōngwǔ, wǒ gěi jiārén zuò chǎofàn.
星期天我们一般在家看电影。 | xīngqītiān wǒmen yìbān zài jiā kàn diànyǐng.
我喜欢喜剧片，因为很好笑。 | wǒ xǐhuan xǐjùpiàn, yīnwèi hěn hǎoxiào.
下个星期，我想和朋友们踢足球。 | xià ge xīngqī, wǒ xiǎng hé péngyoumen tī zúqiú.`,
    rina: `
去年，丽娜第一次去了西安。 | qùnián, Lìnà dì yī cì qù le Xī'ān.
出发前她很担心，因为她从来没坐过飞机。 | chūfā qián tā hěn dānxīn, yīnwèi tā cónglái méi zuò guo fēijī.
没想到，飞行比她想象的舒服多了。 | méi xiǎngdào, fēixíng bǐ tā xiǎngxiàng de shūfu duō le.
第一天她迷路了，就向一位老奶奶问路。 | dì yī tiān tā mílù le, jiù xiàng yí wèi lǎo nǎinai wèn lù.
老奶奶非常热情，一直把她送到了车站。 | lǎo nǎinai fēicháng rèqíng, yìzhí bǎ tā sòng dào le chēzhàn.
一个星期里，她去了博物馆、公园和传统市场。 | yí ge xīngqī lǐ, tā qù le bówùguǎn, gōngyuán hé chuántǒng shìchǎng.
丽娜觉得市场里的东西最好吃。 | Lìnà juéde shìchǎng lǐ de dōngxi zuì hǎochī.
每天晚上，她都把自己的经历写在日记里。 | měi tiān wǎnshang, tā dōu bǎ zìjǐ de jīnglì xiě zài rìjì lǐ.
回国前，她给家人买了纪念品。 | huíguó qián, tā gěi jiārén mǎi le jìniànpǐn.
她明年还要再去，所以现在每天都学习中文。 | tā míngnián hái yào zài qù, suǒyǐ xiànzài měi tiān dōu xuéxí Zhōngwén.`,
    sari: `
上个月，萨丽在西安一家科技公司申请了数据分析师的职位。 | shàng ge yuè, Sàlì zài Xī'ān yì jiā kējì gōngsī shēnqǐng le shùjù fēnxīshī de zhíwèi.
她的申请通过了，公司请她周一去面试。 | tā de shēnqǐng tōngguò le, gōngsī qǐng tā zhōuyī qù miànshì.
面试官问她为什么想离开现在的工作。 | miànshìguān wèn tā wèishénme xiǎng líkāi xiànzài de gōngzuò.
萨丽回答说，她在寻找能承担更大责任、获得成长的机会。 | Sàlì huídá shuō, tā zài xúnzhǎo néng chéngdān gèng dà zérèn, huòdé chéngzhǎng de jīhuì.
接着，她被要求讲一个失败的项目。 | jiēzhe, tā bèi yāoqiú jiǎng yí ge shībài de xiàngmù.
尽管很紧张，她还是承认了自己的错误，并说明了从中学到的东西。 | jǐnguǎn hěn jǐnzhāng, tā háishi chéngrèn le zìjǐ de cuòwù, bìng shuōmíng le cóng zhōng xuédào de dōngxi.
一周后，公司通知她这个职位已经招到别人了。 | yì zhōu hòu, gōngsī tōngzhī tā zhège zhíwèi yǐjīng zhāodào biérén le.
不过，他们为她提供了另一个团队的六个月合同。 | búguò, tāmen wèi tā tígōng le lìng yí ge tuánduì de liù ge yuè hétong.
要不是她坦诚地谈了自己的失败，也许就不会得到这个机会。 | yàobúshì tā tǎnchéng de tán le zìjǐ de shībài, yěxǔ jiù bú huì dédào zhège jīhuì.
萨丽接受了这个机会，现在她把那次面试看作一次宝贵的经历。 | Sàlì jiēshòu le zhège jīhuì, xiànzài tā bǎ nà cì miànshì kànzuò yí cì bǎoguì de jīnglì.`,
    kota: `
自从远程办公变得普遍以来，西安市中心的许多写字楼都空了一半。 | zìcóng yuǎnchéng bàngōng biàn de pǔbiàn yǐlái, Xī'ān shì zhōngxīn de xǔduō xiězìlóu dōu kōng le yíbàn.
对附近餐馆和商店的老板来说，上班族的减少意味着失去大部分收入。 | duì fùjìn cānguǎn hé shāngdiàn de lǎobǎn lái shuō, shàngbānzú de jiǎnshǎo yìwèizhe shīqù dà bùfen shōurù.
然而，常常被忽视的是这一变化所带来的机遇。 | rán'ér, chángcháng bèi hūshì de shì zhè yí biànhuà suǒ dàilái de jīyù.
一些城市把空置的写字楼改造成住宅，让居民重新回到市中心。 | yìxiē chéngshì bǎ kòngzhì de xiězìlóu gǎizào chéng zhùzhái, ràng jūmín chóngxīn huídào shì zhōngxīn.
这类政策固然成本高，也需要修改建筑法规。 | zhè lèi zhèngcè gùrán chéngběn gāo, yě xūyào xiūgǎi jiànzhù fǎguī.
此外，并非所有建筑都适合改造成住房。 | cǐwài, bìngfēi suǒyǒu jiànzhù dōu shìhé gǎizào chéng zhùfáng.
批评者认为，政府应该鼓励员工回到办公室。 | pīpíngzhě rènwéi, zhèngfǔ yīnggāi gǔlì yuángōng huídào bàngōngshì.
但是，强迫人们回到旧的工作模式，恐怕难以成为长久之计。 | dànshì, qiǎngpò rénmen huídào jiù de gōngzuò móshì, kǒngpà nányǐ chéngwéi chángjiǔ zhī jì.
真正需要的，是把居住、工作和公共空间结合起来的城市规划。 | zhēnzhèng xūyào de, shì bǎ jūzhù, gōngzuò hé gōnggòng kōngjiān jiéhé qǐlái de chéngshì guīhuà.
只有这样，市中心才能在更加灵活的工作时代生存下去。 | zhǐyǒu zhèyàng, shì zhōngxīn cái néng zài gèngjiā línghuó de gōngzuò shídài shēngcún xiàqù.`,
    bahasa: `
人们常说，学会一门新语言，就是得到一个新的灵魂。 | rénmen cháng shuō, xuéhuì yì mén xīn yǔyán, jiù shì dédào yí ge xīn de línghún.
这话很美，但或许有些过于简单。 | zhè huà hěn měi, dàn huòxǔ yǒuxiē guòyú jiǎndān.
在西安生活了十年以后，我开始用中文做梦。 | zài Xī'ān shēnghuó le shí nián yǐhòu, wǒ kāishǐ yòng Zhōngwén zuò mèng.
可是每次给母亲打电话时，有些词会突然在舌尖上变得陌生。 | kěshì měi cì gěi mǔqīn dǎ diànhuà shí, yǒuxiē cí huì tūrán zài shéjiān shang biàn de mòshēng.
直到那些记忆开始淡去，我才意识到语言与记忆联系得多么紧密。 | zhídào nàxiē jìyì kāishǐ dànqù, wǒ cái yìshí dào yǔyán yǔ jìyì liánxì de duōme jǐnmì.
第二语言给了我成为另一个人的自由：更直接，有时也更大胆。 | dì-èr yǔyán gěi le wǒ chéngwéi lìng yí ge rén de zìyóu: gèng zhíjiē, yǒushí yě gèng dàdǎn.
然而这份自由是有代价的：我与童年的语言渐渐有了距离。 | rán'ér zhè fèn zìyóu shì yǒu dàijià de: wǒ yǔ tóngnián de yǔyán jiànjiàn yǒu le jùlí.
也许身份认同并不是我们拥有的东西，而是我们不断翻译的东西。 | yěxǔ shēnfèn rèntóng bìng bú shì wǒmen yōngyǒu de dōngxi, ér shì wǒmen búduàn fānyì de dōngxi.
在两种语言之间，有一个不完全属于任何一方的空间。 | zài liǎng zhǒng yǔyán zhī jiān, yǒu yí ge bù wánquán shǔyú rènhé yì fāng de kōngjiān.
正是在那个空间里，我终于找到了归属感。 | zhèng shì zài nàge kōngjiān lǐ, wǒ zhōngyú zhǎodào le guīshǔgǎn.`,
  },

  arab: {
    city: "Kairo",
    dimas: `
اسمي ديماس، وأسكن في باندونغ. | ismī Dīmās, wa-askunu fī Bāndūng.
أنا مشغول في أيام العمل، لذلك أحب عطلة نهاية الأسبوع. | anā mashghūl fī ayyām al-ʿamal, li-dhālika uḥibbu ʿuṭlat nihāyat al-usbūʿ.
كل يوم سبت صباحا، أسبح مع أختي الكبرى. | kulla yawmi sabtin ṣabāḥan, asbaḥu maʿa ukhtī al-kubrā.
عند الظهر، أطبخ الأرز المقلي لعائلتي. | ʿinda aẓ-ẓuhr, aṭbukhu al-aruzz al-maqlī li-ʿāʾilatī.
يوم الأحد، نشاهد عادة فيلما في البيت. | yawma al-aḥad, nushāhidu ʿādatan fīlman fī al-bayt.
أحب الأفلام الكوميدية لأنها مضحكة. | uḥibbu al-aflām al-kūmīdiyya li-annahā muḍḥika.
في الأسبوع القادم، أريد أن ألعب كرة القدم مع أصدقائي. | fī al-usbūʿ al-qādim, urīdu an alʿaba kurat al-qadam maʿa aṣdiqāʾī.`,
    rina: `
في السنة الماضية، سافرت رينا إلى القاهرة لأول مرة. | fī as-sana al-māḍiya, sāfarat Rīnā ilā al-Qāhira li-awwal marra.
قبل السفر، كانت قلقة لأنها لم تركب طائرة من قبل. | qabla as-safar, kānat qaliqa li-annahā lam tarkab ṭāʾira min qabl.
لكن الرحلة كانت أكثر راحة مما تخيلت. | lākinna ar-riḥla kānat akthar rāḥa mimmā takhayyalat.
في اليوم الأول، ضلت الطريق وسألت امرأة مسنة عن الطريق. | fī al-yawm al-awwal, ḍallat aṭ-ṭarīq wa-saʾalat imraʾa musinna ʿan aṭ-ṭarīq.
كانت المرأة لطيفة جدا، ورافقتها حتى المحطة. | kānat al-marʾa laṭīfa jiddan, wa-rāfaqathā ḥattā al-maḥaṭṭa.
خلال أسبوع، زارت المتاحف والحدائق والأسواق الشعبية. | khilāla usbūʿ, zārat al-matāḥif wa-l-ḥadāʾiq wa-l-aswāq ash-shaʿbiyya.
في رأي رينا، كان طعام السوق هو الألذ. | fī raʾy Rīnā, kāna ṭaʿām as-sūq huwa al-aladhdh.
كل مساء، كانت تكتب تجاربها في مذكراتها. | kulla masāʾ, kānat taktubu tajāribahā fī mudhakkirātihā.
قبل العودة، اشترت هدايا تذكارية لعائلتها. | qabla al-ʿawda, ishtarat hadāyā tidhkāriyya li-ʿāʾilatihā.
ستعود في السنة القادمة، لذلك تدرس العربية الآن كل يوم. | sa-taʿūdu fī as-sana al-qādima, li-dhālika tadrusu al-ʿarabiyya al-āna kulla yawm.`,
    sari: `
في الشهر الماضي، تقدمت ساري لوظيفة محللة بيانات في شركة تقنية في القاهرة. | fī ash-shahr al-māḍī, taqaddamat Sārī li-waẓīfat muḥallilat bayānāt fī sharika tiqniyya fī al-qāhira.
قُبل طلبها، ودُعيت إلى مقابلة يوم الإثنين. | qubila ṭalabuhā, wa-duʿiyat ilā muqābala yawm al-ithnayn.
سألها المحاور لماذا تريد ترك عملها الحالي. | saʾalahā al-muḥāwir limādhā turīd tark ʿamalihā al-ḥālī.
أجابت ساري بأنها تبحث عن مسؤولية أكبر وفرصة للنمو. | ajābat Sārī bi-annahā tabḥath ʿan masʾūliyya akbar wa-furṣa li-n-numuww.
ثم طُلب منها أن تشرح مشروعا فشل. | thumma ṭuliba minhā an tashraḥa mashrūʿan fashil.
على الرغم من توترها، اعترفت بخطئها وشرحت ما تعلمته منه. | ʿalā ar-raghm min tawatturihā, iʿtarafat bi-khaṭaʾihā wa-sharaḥat mā taʿallamathu minh.
بعد أسبوع، أبلغتها الشركة بأن الوظيفة قد شغلها شخص آخر. | baʿda usbūʿ, ablaghat-hā ash-sharika bi-anna al-waẓīfa qad shaghalahā shakhṣ ākhar.
لكنهم عرضوا عليها عقدا لمدة ستة أشهر في فريق آخر. | lākinnahum ʿaraḍū ʿalayhā ʿaqdan li-muddat sittat ashhur fī farīq ākhar.
لو لم تكن صادقة بشأن فشلها، لربما لم تحصل على ذلك العرض. | law lam takun ṣādiqa bi-shaʾn fashalihā, la-rubbamā lam taḥṣul ʿalā dhālika al-ʿarḍ.
قبلت ساري العرض، وهي الآن ترى تلك المقابلة تجربة قيّمة. | qabilat Sārī al-ʿarḍ, wa-hiya al-āna tarā tilka al-muqābala tajriba qayyima.`,
    kota: `
منذ أن أصبح العمل عن بعد أمرا عاديا، صارت مبانٍ مكتبية كثيرة في وسط القاهرة نصف فارغة. | mundhu an aṣbaḥa al-ʿamal ʿan buʿd amran ʿādiyyan, ṣārat mabānin maktabiyya kathīra fī wasaṭ al-qāhira niṣf fārigha.
بالنسبة لأصحاب المطاعم والمتاجر المجاورة، يعني تراجع عدد الموظفين فقدان جزء كبير من دخلهم. | bi-n-nisba li-aṣḥāb al-maṭāʿim wa-l-matājir al-mujāwira, yaʿnī tarājuʿ ʿadad al-muwaẓẓafīn fuqdān juzʾ kabīr min dakhlihim.
غير أنّ ما يُغفَل عنه كثيرا هو الفرص التي يحملها هذا التغيير. | ghayra anna mā yughfal ʿanhu kathīran huwa al-furaṣ allatī yaḥmiluhā hādhā at-taghyīr.
فقد حوّلت بعض المدن المكاتب الفارغة إلى شقق سكنية، فأعادت السكان إلى وسط المدينة. | fa-qad ḥawwalat baʿḍ al-mudun al-makātib al-fārigha ilā shuqaq sakaniyya, fa-aʿādat as-sukkān ilā wasaṭ al-madīna.
لا شك أن هذه السياسات مكلفة، وتتطلب تعديل أنظمة البناء. | lā shakka anna hādhihi as-siyāsāt mukallifa, wa-tataṭallab taʿdīl anẓimat al-bināʾ.
بالإضافة إلى ذلك، ليست كل المباني صالحة للتحويل إلى مساكن. | bi-l-iḍāfa ilā dhālika, laysat kull al-mabānī ṣāliḥa li-t-taḥwīl ilā masākin.
ويرى المنتقدون أن على الحكومة تشجيع الموظفين على العودة إلى المكاتب. | wa-yarā al-muntaqidūn anna ʿalā al-ḥukūma tashjīʿ al-muwaẓẓafīn ʿalā al-ʿawda ilā al-makātib.
إلا أنّ إجبار الناس على العودة إلى الأنماط القديمة لا يبدو حلا طويل الأمد. | illā anna ijbār an-nās ʿalā al-ʿawda ilā al-anmāṭ al-qadīma lā yabdū ḥallan ṭawīl al-amad.
إنّ ما نحتاج إليه هو تخطيط عمراني يجمع بين السكن والعمل والفضاء العام. | inna mā naḥtāju ilayhi huwa takhṭīṭ ʿumrānī yajmaʿ bayna as-sakan wa-l-ʿamal wa-l-faḍāʾ al-ʿāmm.
وبهذا وحده يمكن لوسط المدينة أن يصمد في عصر العمل المرن. | wa-bi-hādhā waḥdahu yumkin li-wasaṭ al-madīna an yaṣmuda fī ʿaṣr al-ʿamal al-marin.`,
    bahasa: `
يقال كثيرا إن تعلم لغة جديدة يمنحك روحا جديدة. | yuqālu kathīran inna taʿallum lugha jadīda yamnaḥuka rūḥan jadīda.
إنها عبارة جميلة، لكنها ربما بسيطة أكثر من اللازم. | innahā ʿibāra jamīla, lākinnahā rubbamā basīṭa akthar min al-lāzim.
بعد عشر سنوات في القاهرة، بدأت أحلم بالعربية. | baʿda ʿashr sanawāt fī al-qāhira, badaʾtu aḥlumu bi-l-ʿarabiyya.
ومع ذلك، كلما اتصلت بأمي بدت لي بعض الكلمات غريبة على لساني فجأة. | wa-maʿa dhālika, kullamā ittaṣaltu bi-ummī badat lī baʿḍ al-kalimāt gharība ʿalā lisānī fajʾa.
لم أدرك مدى ارتباط اللغة بالذاكرة إلا حين بدأت تلك الذكريات تتلاشى. | lam udrik madā irtibāṭ al-lugha bi-dh-dhākira illā ḥīna badaʾat tilka adh-dhikrayāt tatalāshā.
منحتني لغتي الثانية حرية أن أكون شخصا آخر: أكثر صراحة، وأحيانا أكثر جرأة. | manaḥatnī lughatī ath-thāniya ḥurriyyat an akūna shakhṣan ākhar: akthar ṣarāḥa, wa-aḥyānan akthar juraʾa.
لكن لتلك الحرية ثمنا: مسافة تنمو ببطء بيني وبين لغة طفولتي. | lākin li-tilka al-ḥurriyya thamanan: masāfa tanmū bi-buṭʾ baynī wa-bayna lughat ṭufūlatī.
لعل الهوية ليست شيئا نملكه، بل شيئا نواصل ترجمته. | laʿalla al-huwiyya laysat shayʾan namlikuh, bal shayʾan nuwāṣilu tarjamatah.
بين لغتين، ثمة مساحة لا تنتمي كليا إلى أي منهما. | bayna lughatayn, thamma misāḥa lā tantamī kulliyyan ilā ayyin minhumā.
وفي تلك المساحة تحديدا تعلمت أخيرا أن أشعر بأنني في بيتي. | wa-fī tilka al-misāḥa taḥdīdan taʿallamtu akhīran an ashʿura bi-annanī fī baytī.`,
  },

  jerman: {
    city: "München",
    dimas: `
Ich heiße Dimas und wohne in Bandung.
Unter der Woche bin ich beschäftigt, deshalb mag ich das Wochenende.
Jeden Samstagmorgen gehe ich mit meiner älteren Schwester schwimmen.
Mittags koche ich Nasi Goreng für meine Familie.
Am Sonntag schauen wir meistens zu Hause einen Film.
Ich mag Komödien, weil sie lustig sind.
Nächste Woche möchte ich mit meinen Freunden Fußball spielen.`,
    rina: `
Letztes Jahr ist Rina zum ersten Mal nach München gereist.
Vor der Abreise war sie nervös, weil sie noch nie geflogen war.
Der Flug war aber bequemer, als sie gedacht hatte.
Am ersten Tag hat sie sich verlaufen und eine ältere Frau nach dem Weg gefragt.
Die Frau war sehr freundlich und hat sie bis zum Bahnhof begleitet.
Eine Woche lang hat sie Museen, Parks und traditionelle Märkte besucht.
Rina findet, dass das Essen auf dem Markt am besten war.
Jeden Abend hat sie ihre Erlebnisse in ihr Tagebuch geschrieben.
Vor der Heimreise hat sie Souvenirs für ihre Familie gekauft.
Nächstes Jahr fährt sie wieder hin, deshalb lernt sie jetzt jeden Tag Deutsch.`,
    sari: `
Letzten Monat bewarb sich Sari bei einem Technologieunternehmen in München um eine Stelle als Datenanalystin.
Ihre Bewerbung wurde angenommen, und sie wurde am Montag zu einem Vorstellungsgespräch eingeladen.
Der Interviewer fragte, warum sie ihre jetzige Stelle verlassen wolle.
Sari antwortete, sie suche mehr Verantwortung und die Möglichkeit, sich weiterzuentwickeln.
Dann wurde sie gebeten, ein gescheitertes Projekt zu beschreiben.
Obwohl sie nervös war, gab sie ihren Fehler zu und erklärte, was sie daraus gelernt hatte.
Eine Woche später teilte ihr die Firma mit, die Stelle sei bereits anderweitig vergeben worden.
Allerdings bot man ihr einen Sechsmonatsvertrag in einem anderen Team an.
Wäre sie nicht ehrlich mit ihrem Misserfolg umgegangen, hätte sie dieses Angebot vielleicht nicht bekommen.
Sari nahm das Angebot an und betrachtet das Gespräch heute als wertvolle Erfahrung.`,
    kota: `
Seit Homeoffice zum Alltag geworden ist, stehen viele Bürogebäude in der Münchner Innenstadt halb leer.
Für die Besitzer nahe gelegener Restaurants und Geschäfte bedeutet der Rückgang der Büroangestellten den Verlust eines Großteils ihrer Einnahmen.
Was dabei jedoch oft übersehen wird, sind die Chancen, die dieser Wandel mit sich bringt.
Einige Städte haben leere Büros in Wohnungen umgewandelt und so wieder Bewohner ins Zentrum geholt.
Solche Maßnahmen sind natürlich teuer und erfordern Änderungen der Bauvorschriften.
Darüber hinaus eignet sich nicht jedes Gebäude für eine Umwandlung in Wohnraum.
Kritiker meinen, die Regierung solle die Beschäftigten zur Rückkehr ins Büro bewegen.
Menschen in alte Muster zurückzuzwingen, scheint jedoch kaum eine dauerhafte Lösung zu sein.
Was gebraucht wird, ist eine Stadtplanung, die Wohnen, Arbeiten und öffentlichen Raum verbindet.
Nur so werden die Innenstädte im Zeitalter flexibler Arbeit bestehen können.`,
    bahasa: `
Man sagt oft, wer eine neue Sprache lernt, gewinne eine neue Seele.
Ein schöner Satz, aber vielleicht ein wenig zu einfach.
Nach zehn Jahren in München begann ich, auf Deutsch zu träumen.
Doch jedes Mal, wenn ich meine Mutter anrufe, fühlen sich manche Wörter plötzlich fremd auf der Zunge an.
Selten war mir bewusst, wie eng Sprache mit Erinnerung verbunden ist, bis diese Erinnerungen zu verblassen begannen.
Meine zweite Sprache gab mir die Freiheit, jemand anderes zu sein: direkter, manchmal mutiger.
Doch diese Freiheit hatte ihren Preis: eine langsam wachsende Distanz zur Sprache meiner Kindheit.
Vielleicht ist Identität nichts, was wir besitzen, sondern etwas, das wir unaufhörlich übersetzen.
Zwischen zwei Sprachen gibt es einen Raum, der keiner von beiden ganz gehört.
Gerade in diesem Raum habe ich schließlich gelernt, mich zu Hause zu fühlen.`,
  },

  prancis: {
    city: "Lyon",
    dimas: `
Je m'appelle Dimas et j'habite à Bandung.
En semaine, je suis occupé, alors j'aime le week-end.
Tous les samedis matin, je vais nager avec ma grande sœur.
À midi, je prépare du nasi goreng pour ma famille.
Le dimanche, nous regardons généralement un film à la maison.
J'aime les comédies parce qu'elles sont drôles.
La semaine prochaine, je veux jouer au foot avec mes amis.`,
    rina: `
L'année dernière, Rina est allée à Lyon pour la première fois.
Avant le départ, elle était inquiète parce qu'elle n'avait jamais pris l'avion.
Finalement, le vol a été plus confortable qu'elle ne l'imaginait.
Le premier jour, elle s'est perdue et a demandé son chemin à une vieille dame.
La dame était très gentille et l'a accompagnée jusqu'à la gare.
Pendant une semaine, elle a visité des musées, des parcs et des marchés traditionnels.
Pour Rina, la nourriture du marché était la meilleure.
Chaque soir, elle racontait ses expériences dans son journal.
Avant de rentrer, elle a acheté des souvenirs pour sa famille.
Elle y retournera l'année prochaine, donc maintenant elle apprend le français tous les jours.`,
    sari: `
Le mois dernier, Sari a postulé à un poste d'analyste de données dans une entreprise technologique à Lyon.
Sa candidature a été retenue, et elle a été invitée à un entretien le lundi.
Le recruteur lui a demandé pourquoi elle voulait quitter son poste actuel.
Sari a répondu qu'elle cherchait davantage de responsabilités et des perspectives d'évolution.
On lui a ensuite demandé de décrire un projet qui avait échoué.
Même si elle était nerveuse, elle a reconnu son erreur et expliqué ce qu'elle en avait appris.
Une semaine plus tard, l'entreprise l'a informée que le poste avait déjà été pourvu.
Cependant, on lui a proposé un contrat de six mois dans une autre équipe.
Si elle n'avait pas été honnête au sujet de son échec, elle n'aurait peut-être pas reçu cette offre.
Sari a accepté l'offre et considère aujourd'hui cet entretien comme une expérience précieuse.`,
    kota: `
Depuis que le télétravail s'est généralisé, de nombreux immeubles de bureaux du centre de Lyon sont à moitié vides.
Pour les propriétaires des restaurants et commerces voisins, la baisse du nombre d'employés signifie la perte d'une grande partie de leurs revenus.
Ce que l'on oublie souvent, en revanche, ce sont les possibilités qu'offre ce changement.
Plusieurs villes ont transformé des bureaux vides en logements, ramenant ainsi des habitants au centre-ville.
Certes, de telles politiques coûtent cher et exigent de modifier les règles d'urbanisme.
En outre, tous les bâtiments ne se prêtent pas à une conversion en logements.
Les détracteurs estiment que le gouvernement devrait inciter les salariés à revenir au bureau.
Or, contraindre les gens à retrouver leurs anciennes habitudes ne semble guère une solution durable.
Ce dont nous avons besoin, c'est d'un urbanisme qui associe logement, travail et espace public.
Ce n'est qu'à cette condition que les centres-villes survivront à l'ère du travail flexible.`,
    bahasa: `
On dit souvent qu'apprendre une nouvelle langue, c'est acquérir une nouvelle âme.
La formule est belle, mais peut-être un peu trop simple.
Après dix ans à Lyon, j'ai commencé à rêver en français.
Pourtant, chaque fois que j'appelle ma mère, certains mots me paraissent soudain étrangers sur la langue.
Je n'avais guère mesuré à quel point la langue est liée à la mémoire, jusqu'à ce que ces souvenirs commencent à s'estomper.
Ma deuxième langue m'a donné la liberté d'être quelqu'un d'autre : plus direct, parfois plus audacieux.
Mais cette liberté avait un prix : une distance qui grandissait lentement avec la langue de mon enfance.
Peut-être l'identité n'est-elle pas une chose que l'on possède, mais une chose que l'on ne cesse de traduire.
Entre deux langues, il existe un espace qui n'appartient tout à fait à aucune des deux.
C'est dans cet espace, finalement, que j'ai appris à me sentir chez moi.`,
  },

  spanyol: {
    city: "Sevilla",
    dimas: `
Me llamo Dimas y vivo en Bandung.
Entre semana estoy ocupado, así que me gustan los fines de semana.
Todos los sábados por la mañana, nado con mi hermana mayor.
Al mediodía, cocino nasi goreng para mi familia.
Los domingos, normalmente vemos una película en casa.
Me gustan las comedias porque son divertidas.
La semana que viene quiero jugar al fútbol con mis amigos.`,
    rina: `
El año pasado, Rina fue a Sevilla por primera vez.
Antes de salir, estaba preocupada porque nunca había viajado en avión.
Al final, el vuelo fue más cómodo de lo que había imaginado.
El primer día se perdió y le preguntó el camino a una señora mayor.
La señora fue muy amable y la acompañó hasta la estación.
Durante una semana, visitó museos, parques y mercados tradicionales.
Según Rina, la comida del mercado era la más rica.
Cada noche escribía sus experiencias en su diario.
Antes de volver, compró recuerdos para su familia.
Volverá el año que viene, así que ahora estudia español todos los días.`,
    sari: `
El mes pasado, Sari solicitó un puesto de analista de datos en una empresa tecnológica de Sevilla.
Su candidatura fue aceptada y la invitaron a una entrevista el lunes.
El entrevistador le preguntó por qué quería dejar su trabajo actual.
Sari respondió que buscaba más responsabilidad y oportunidades de crecer.
Después le pidieron que describiera un proyecto que había fracasado.
Aunque estaba nerviosa, reconoció su error y explicó lo que había aprendido de él.
Una semana más tarde, la empresa le comunicó que el puesto ya se había cubierto.
Sin embargo, le ofrecieron un contrato de seis meses en otro equipo.
Si no hubiera sido sincera sobre su fracaso, quizá no habría recibido esa oferta.
Sari aceptó la oferta y hoy considera aquella entrevista una experiencia valiosa.`,
    kota: `
Desde que el teletrabajo se generalizó, muchos edificios de oficinas del centro de Sevilla están medio vacíos.
Para los dueños de los restaurantes y comercios cercanos, la disminución de oficinistas supone la pérdida de buena parte de sus ingresos.
Lo que a menudo se pasa por alto, sin embargo, son las oportunidades que trae este cambio.
Algunas ciudades han convertido oficinas vacías en viviendas, devolviendo así residentes al centro.
Es cierto que estas políticas son caras y exigen modificar la normativa urbanística.
Además, no todos los edificios son aptos para convertirse en viviendas.
Los críticos sostienen que el gobierno debería animar a los empleados a volver a la oficina.
No obstante, obligar a la gente a recuperar viejas costumbres difícilmente parece una solución duradera.
Lo que se necesita es un urbanismo que combine vivienda, trabajo y espacio público.
Solo así podrán sobrevivir los centros urbanos en la era del trabajo flexible.`,
    bahasa: `
Se suele decir que aprender un idioma nuevo es ganar un alma nueva.
Es una frase hermosa, pero quizá demasiado simple.
Tras diez años en Sevilla, empecé a soñar en español.
Sin embargo, cada vez que llamo a mi madre, algunas palabras de repente me resultan ajenas en la lengua.
Pocas veces me había dado cuenta de lo unida que está la lengua a la memoria, hasta que esos recuerdos empezaron a desvanecerse.
Mi segundo idioma me dio la libertad de ser otra persona: más directa, a veces más valiente.
Pero esa libertad tuvo un precio: una distancia que crecía despacio con la lengua de mi infancia.
Tal vez la identidad no sea algo que poseemos, sino algo que no dejamos de traducir.
Entre dos lenguas existe un espacio que no pertenece del todo a ninguna.
Fue en ese espacio, por fin, donde aprendí a sentirme en casa.`,
  },

  rusia: {
    city: "Sankt Peterburg",
    dimas: `
Меня зовут Димас, я живу в Бандунге. | menya zovut Dimas, ya zhivu v Bandunge.
В будни я занят, поэтому люблю выходные. | v budni ya zanyat, poetomu lyublyu vykhodnyye.
Каждую субботу утром я плаваю со старшей сестрой. | kazhduyu subbotu utrom ya plavayu so starshey sestroy.
Днём я готовлю наси горенг для семьи. | dnyom ya gotovlyu nasi goreng dlya sem'i.
В воскресенье мы обычно смотрим фильм дома. | v voskresen'ye my obychno smotrim fil'm doma.
Я люблю комедии, потому что они смешные. | ya lyublyu komedii, potomu chto oni smeshnyye.
На следующей неделе я хочу поиграть в футбол с друзьями. | na sleduyushchey nedele ya khochu poigrat' v futbol s druz'yami.`,
    rina: `
В прошлом году Рина впервые поехала в Санкт-Петербург. | v proshlom godu Rina vpervyye poyekhala v Sankt-Peterburg.
Перед отъездом она волновалась, потому что никогда не летала на самолёте. | pered ot"yezdom ona volnovalas', potomu chto nikogda ne letala na samolyote.
Но полёт оказался удобнее, чем она представляла. | no polyot okazalsya udobneye, chem ona predstavlyala.
В первый день она заблудилась и спросила дорогу у пожилой женщины. | v pervyy den' ona zabludilas' i sprosila dorogu u pozhiloy zhenshchiny.
Женщина была очень доброй и проводила её до самого вокзала. | zhenshchina byla ochen' dobroy i provodila yeyo do samogo vokzala.
За неделю она посетила музеи, парки и традиционные рынки. | za nedelyu ona posetila muzei, parki i traditsionnyye rynki.
По мнению Рины, еда на рынке была самой вкусной. | po mneniyu Riny, yeda na rynke byla samoy vkusnoy.
Каждый вечер она записывала свои впечатления в дневник. | kazhdyy vecher ona zapisyvala svoi vpechatleniya v dnevnik.
Перед возвращением она купила сувениры для семьи. | pered vozvrashcheniyem ona kupila suveniry dlya sem'i.
В следующем году она поедет туда снова, поэтому сейчас каждый день учит русский. | v sleduyushchem godu ona poyedet tuda snova, poetomu seychas kazhdyy den' uchit russkiy.`,
    sari: `
В прошлом месяце Сари подала заявку на должность аналитика данных в технологической компании в Санкт-Петербурге. | v proshlom mesyatse Sari podala zayavku na dolzhnost' analitika dannykh v tekhnologicheskoy kompanii v Sankt-Peterburge.
Её заявку одобрили и пригласили её на собеседование в понедельник. | yeyo zayavku odobrili i priglasili yeyo na sobesedovaniye v ponedel'nik.
Интервьюер спросил, почему она хочет уйти с нынешней работы. | interv'yuer sprosil, pochemu ona khochet uyti s nyneshney raboty.
Сари ответила, что ищет больше ответственности и возможностей для роста. | Sari otvetila, chto ishchet bol'she otvetstvennosti i vozmozhnostey dlya rosta.
Затем её попросили рассказать о проекте, который провалился. | zatem yeyo poprosili rasskazat' o proyekte, kotoryy provalilsya.
Хотя она волновалась, она признала свою ошибку и объяснила, чему научилась. | khotya ona volnovalas', ona priznala svoyu oshibku i ob"yasnila, chemu nauchilas'.
Через неделю компания сообщила, что вакансия уже занята. | cherez nedelyu kompaniya soobshchila, chto vakansiya uzhe zanyata.
Однако ей предложили шестимесячный контракт в другой команде. | odnako yey predlozhili shestimesyachnyy kontrakt v drugoy komande.
Если бы она не рассказала честно о своей неудаче, она, возможно, не получила бы это предложение. | yesli by ona ne rasskazala chestno o svoyey neudache, ona, vozmozhno, ne poluchila by eto predlozheniye.
Сари приняла предложение и теперь считает то собеседование ценным опытом. | Sari prinyala predlozheniye i teper' schitayet to sobesedovaniye tsennym opytom.`,
    kota: `
С тех пор как удалённая работа стала нормой, многие офисные здания в центре Санкт-Петербурга наполовину пустуют. | s tekh por kak udalyonnaya rabota stala normoy, mnogiye ofisnyye zdaniya v tsentre Sankt-Peterburga napolovinu pustuyut.
Для владельцев соседних ресторанов и магазинов сокращение числа офисных работников означает потерю значительной части дохода. | dlya vladel'tsev sosednikh restoranov i magazinov sokrashcheniye chisla ofisnykh rabotnikov oznachayet poteryu znachitel'noy chasti dokhoda.
Однако часто упускают из виду возможности, которые открывает эта перемена. | odnako chasto upuskayut iz vidu vozmozhnosti, kotoryye otkryvayet eta peremena.
Некоторые города превратили пустующие офисы в жильё и тем самым вернули жителей в центр. | nekotoryye goroda prevratili pustuyushchiye ofisy v zhil'yo i tem samym vernuli zhiteley v tsentr.
Разумеется, такая политика обходится дорого и требует изменения строительных норм. | razumeyetsya, takaya politika obkhoditsya dorogo i trebuyet izmeneniya stroitel'nykh norm.
Кроме того, не каждое здание подходит для переоборудования под жильё. | krome togo, ne kazhdoye zdaniye podkhodit dlya pereoborudovaniya pod zhil'yo.
Критики утверждают, что правительство должно побуждать сотрудников возвращаться в офисы. | kritiki utverzhdayut, chto pravitel'stvo dolzhno pobuzhdat' sotrudnikov vozvrashchat'sya v ofisy.
Тем не менее принуждение людей к старым привычкам вряд ли станет долгосрочным решением. | tem ne meneye prinuzhdeniye lyudey k starym privychkam vryad li stanet dolgosrochnym resheniyem.
Нужно городское планирование, объединяющее жильё, работу и общественное пространство. | nuzhno gorodskoye planirovaniye, ob"yedinyayushcheye zhil'yo, rabotu i obshchestvennoye prostranstvo.
Только так центры городов смогут выжить в эпоху гибкой работы. | tol'ko tak tsentry gorodov smogut vyzhit' v epokhu gibkoy raboty.`,
    bahasa: `
Часто говорят, что выучить новый язык — значит обрести новую душу. | chasto govoryat, chto vyuchit' novyy yazyk — znachit obresti novuyu dushu.
Красивая мысль, но, пожалуй, слишком простая. | krasivaya mysl', no, pozhaluy, slishkom prostaya.
Прожив десять лет в Санкт-Петербурге, я начала видеть сны по-русски. | prozhiv desyat' let v Sankt-Peterburge, ya nachala videt' sny po-russki.
Но каждый раз, когда я звоню маме, некоторые слова вдруг кажутся мне чужими. | no kazhdyy raz, kogda ya zvonyu mame, nekotoryye slova vdrug kazhutsya mne chuzhimi.
Я и не подозревала, насколько язык связан с памятью, пока эти воспоминания не начали тускнеть. | ya i ne podozrevala, naskol'ko yazyk svyazan s pamyat'yu, poka eti vospominaniya ne nachali tusknet'.
Второй язык дал мне свободу быть другим человеком: более прямым, порой более смелым. | vtoroy yazyk dal mne svobodu byt' drugim chelovekom: boleye pryamym, poroy boleye smelym.
Но у этой свободы была цена — медленно растущее расстояние до языка моего детства. | no u etoy svobody byla tsena — medlenno rastushcheye rasstoyaniye do yazyka moyego detstva.
Быть может, идентичность — это не то, чем мы владеем, а то, что мы непрестанно переводим. | byt' mozhet, identichnost' — eto ne to, chem my vladeyem, a to, chto my neprestanno perevodim.
Между двумя языками есть пространство, которое не принадлежит целиком ни одному из них. | mezhdu dvumya yazykami yest' prostranstvo, kotoroye ne prinadlezhit tselikom ni odnomu iz nikh.
Именно в этом пространстве я наконец научилась чувствовать себя дома. | imenno v etom prostranstve ya nakonets nauchilas' chuvstvovat' sebya doma.`,
  },

  italia: {
    city: "Firenze",
    dimas: `
Mi chiamo Dimas e abito a Bandung.
Durante la settimana sono impegnato, quindi mi piace il fine settimana.
Ogni sabato mattina vado a nuotare con mia sorella maggiore.
A pranzo cucino il nasi goreng per la mia famiglia.
La domenica di solito guardiamo un film a casa.
Mi piacciono le commedie perché sono divertenti.
La settimana prossima voglio giocare a calcio con i miei amici.`,
    rina: `
L'anno scorso Rina è andata a Firenze per la prima volta.
Prima di partire era preoccupata, perché non aveva mai preso l'aereo.
Invece il volo è stato più comodo di quanto immaginasse.
Il primo giorno si è persa e ha chiesto la strada a una signora anziana.
La signora era molto gentile e l'ha accompagnata fino alla stazione.
Per una settimana ha visitato musei, parchi e mercati tradizionali.
Secondo Rina, il cibo del mercato era il più buono.
Ogni sera scriveva le sue esperienze nel diario.
Prima di tornare a casa ha comprato dei souvenir per la sua famiglia.
Ci tornerà l'anno prossimo, quindi adesso studia l'italiano ogni giorno.`,
    sari: `
Il mese scorso Sari si è candidata per un posto di analista di dati in un'azienda tecnologica di Firenze.
La sua candidatura è stata accettata ed è stata invitata a un colloquio lunedì.
Il selezionatore le ha chiesto perché volesse lasciare il suo lavoro attuale.
Sari ha risposto che cercava maggiori responsabilità e opportunità di crescita.
Poi le hanno chiesto di descrivere un progetto che era fallito.
Benché fosse nervosa, ha ammesso il suo errore e ha spiegato che cosa ne aveva imparato.
Una settimana dopo, l'azienda le ha comunicato che il posto era già stato assegnato.
Tuttavia, le hanno offerto un contratto di sei mesi in un altro team.
Se non fosse stata sincera sul suo fallimento, forse non avrebbe ricevuto quell'offerta.
Sari ha accettato l'offerta e oggi considera quel colloquio un'esperienza preziosa.`,
    kota: `
Da quando il lavoro da remoto è diventato la norma, molti edifici per uffici del centro di Firenze sono semivuoti.
Per i proprietari dei ristoranti e dei negozi vicini, il calo degli impiegati significa la perdita di gran parte delle entrate.
Ciò che spesso si trascura, tuttavia, sono le opportunità offerte da questo cambiamento.
Alcune città hanno trasformato uffici vuoti in abitazioni, riportando così residenti in centro.
Certo, misure del genere sono costose e richiedono modifiche ai regolamenti edilizi.
Inoltre, non tutti gli edifici si prestano a essere trasformati in abitazioni.
I critici sostengono che il governo dovrebbe incoraggiare i dipendenti a tornare in ufficio.
Costringere le persone a tornare alle vecchie abitudini, però, difficilmente sembra una soluzione duratura.
Ciò di cui c'è bisogno è un'urbanistica che unisca abitazioni, lavoro e spazio pubblico.
Solo così i centri urbani potranno sopravvivere nell'era del lavoro flessibile.`,
    bahasa: `
Si dice spesso che imparare una nuova lingua significhi acquistare una nuova anima.
È una bella frase, ma forse un po' troppo semplice.
Dopo dieci anni a Firenze, ho cominciato a sognare in italiano.
Eppure, ogni volta che chiamo mia madre, certe parole mi sembrano all'improvviso estranee sulla lingua.
Raramente mi ero resa conto di quanto la lingua sia legata alla memoria, finché quei ricordi non hanno cominciato a sbiadire.
La mia seconda lingua mi ha dato la libertà di essere un'altra persona: più diretta, a volte più coraggiosa.
Ma quella libertà ha avuto un prezzo: una distanza che cresceva lentamente dalla lingua della mia infanzia.
Forse l'identità non è qualcosa che possediamo, ma qualcosa che continuiamo a tradurre.
Tra due lingue esiste uno spazio che non appartiene del tutto a nessuna delle due.
È proprio in quello spazio che, alla fine, ho imparato a sentirmi a casa.`,
  },

  thai: {
    city: "Chiang Mai",
    dimas: `
ผมชื่อดิมัส ผมอยู่ที่บันดุง | phom chue Dimat, phom yu thi Bandung.
วันธรรมดาผมยุ่ง ผมเลยชอบวันหยุดสุดสัปดาห์ | wan thammada phom yung, phom loei chop wan yut sut sapda.
ทุกเช้าวันเสาร์ ผมไปว่ายน้ำกับพี่สาว | thuk chao wan sao, phom pai wai nam kap phi sao.
ตอนเที่ยง ผมทำข้าวผัดให้ครอบครัว | ton thiang, phom tham khao phat hai khrop khrua.
วันอาทิตย์ พวกเรามักดูหนังที่บ้าน | wan athit, phuak rao mak du nang thi ban.
ผมชอบหนังตลกเพราะดูแล้วขำ | phom chop nang talok phro du laeo kham.
สัปดาห์หน้า ผมอยากเล่นฟุตบอลกับเพื่อนๆ | sapda na, phom yak len futbon kap phuean phuean.`,
    rina: `
ปีที่แล้ว รีนาไปเชียงใหม่เป็นครั้งแรก | pi thi laeo, Rina pai Chiang Mai pen khrang raek.
ก่อนออกเดินทาง เธอกังวลเพราะไม่เคยนั่งเครื่องบินมาก่อน | kon ok doen thang, thoe kangwon phro mai khoei nang khrueang bin ma kon.
แต่ปรากฏว่าเที่ยวบินสบายกว่าที่เธอคิดไว้ | tae prakot wa thiao bin sabai kwa thi thoe khit wai.
วันแรก เธอหลงทางและถามทางคุณยายคนหนึ่ง | wan raek, thoe long thang lae tham thang khun yai khon nueng.
คุณยายใจดีมากและพาเธอไปส่งถึงสถานี | khun yai chai di mak lae pha thoe pai song thueng sathani.
ตลอดหนึ่งสัปดาห์ เธอไปเที่ยวพิพิธภัณฑ์ สวนสาธารณะ และตลาดพื้นเมือง | talot nueng sapda, thoe pai thiao phiphitthaphan, suan satharana lae talat phuen mueang.
รีนาคิดว่าอาหารที่ตลาดอร่อยที่สุด | Rina khit wa ahan thi talat aroi thi sut.
ทุกคืน เธอเขียนเล่าประสบการณ์ลงในสมุดบันทึก | thuk khuen, thoe khian lao prasopkan long nai samut banthuek.
ก่อนกลับบ้าน เธอซื้อของฝากให้ครอบครัว | kon klap ban, thoe sue khong fak hai khrop khrua.
ปีหน้าเธอจะกลับไปอีก ตอนนี้เธอจึงเรียนภาษาไทยทุกวัน | pi na thoe cha klap pai ik, ton ni thoe chueng rian phasa thai thuk wan.`,
    sari: `
เมื่อเดือนที่แล้ว สาริสมัครตำแหน่งนักวิเคราะห์ข้อมูลที่บริษัทเทคโนโลยีแห่งหนึ่งในเชียงใหม่ | muea duean thi laeo, Sari samak tamnaeng nak wikhro kho mun thi borisat theknoloyi haeng nueng nai Chiang Mai.
ใบสมัครของเธอผ่าน และเธอได้รับเชิญไปสัมภาษณ์ในวันจันทร์ | bai samak khong thoe phan, lae thoe dai rap choen pai samphat nai wan chan.
ผู้สัมภาษณ์ถามว่าทำไมเธอถึงอยากลาออกจากงานปัจจุบัน | phu samphat tham wa thammai thoe thueng yak la ok chak ngan patchuban.
สาริตอบว่าเธอกำลังมองหาความรับผิดชอบที่มากขึ้นและโอกาสในการเติบโต | Sari top wa thoe kamlang mong ha khwam rap phit chop thi mak khuen lae okat nai kan toep to.
จากนั้นเธอถูกขอให้เล่าถึงโครงการที่ล้มเหลว | chak nan thoe thuk kho hai lao thueng khrongkan thi lom leo.
ถึงแม้จะตื่นเต้น เธอก็ยอมรับความผิดพลาดและอธิบายสิ่งที่ได้เรียนรู้ | thueng mae cha tuen ten, thoe ko yom rap khwam phit phlat lae athibai sing thi dai rian ru.
หนึ่งสัปดาห์ต่อมา บริษัทแจ้งว่าตำแหน่งนั้นมีคนอื่นได้ไปแล้ว | nueng sapda to ma, borisat chaeng wa tamnaeng nan mi khon uen dai pai laeo.
อย่างไรก็ตาม พวกเขาเสนอสัญญาหกเดือนในอีกทีมหนึ่งให้เธอ | yang rai ko tam, phuak khao sanoe sanya hok duean nai ik thim nueng hai thoe.
ถ้าเธอไม่ได้พูดถึงความล้มเหลวอย่างตรงไปตรงมา เธออาจไม่ได้รับข้อเสนอนั้น | tha thoe mai dai phut thueng khwam lom leo yang trong pai trong ma, thoe at mai dai rap kho sanoe nan.
สาริรับข้อเสนอ และตอนนี้มองว่าการสัมภาษณ์ครั้งนั้นเป็นประสบการณ์ที่มีค่า | Sari rap kho sanoe, lae ton ni mong wa kan samphat khrang nan pen prasopkan thi mi kha.`,
    kota: `
ตั้งแต่การทำงานจากที่บ้านกลายเป็นเรื่องปกติ อาคารสำนักงานหลายแห่งในใจกลางเชียงใหม่ก็ว่างไปครึ่งหนึ่ง | tang tae kan tham ngan chak thi ban klai pen rueang pakati, akhan samnakngan lai haeng nai chai klang Chiang Mai ko wang pai khrueng nueng.
สำหรับเจ้าของร้านอาหารและร้านค้าใกล้เคียง พนักงานออฟฟิศที่ลดลงหมายถึงรายได้ส่วนใหญ่ที่หายไป | samrap chao khong ran ahan lae ran kha klai khiang, phanakngan ofit thi lot long mai thueng rai dai suan yai thi hai pai.
อย่างไรก็ตาม สิ่งที่มักถูกมองข้ามคือโอกาสที่มาพร้อมกับการเปลี่ยนแปลงนี้ | yang rai ko tam, sing thi mak thuk mong kham khue okat thi ma phrom kap kan plianplaeng ni.
บางเมืองได้เปลี่ยนสำนักงานที่ว่างเป็นที่อยู่อาศัย ทำให้ผู้คนกลับมาอยู่ใจกลางเมืองอีกครั้ง | bang mueang dai plian samnakngan thi wang pen thi yu asai, tham hai phu khon klap ma yu chai klang mueang ik khrang.
แน่นอนว่านโยบายเช่นนี้มีค่าใช้จ่ายสูงและต้องแก้ไขกฎหมายควบคุมอาคาร | nae non wa nayobai chen ni mi kha chai chai sung lae tong kaekhai kotmai khuapkhum akhan.
นอกจากนี้ ไม่ใช่ทุกอาคารที่เหมาะจะดัดแปลงเป็นที่พักอาศัย | nok chak ni, mai chai thuk akhan thi mo cha datplaeng pen thi phak asai.
ผู้วิจารณ์มองว่ารัฐบาลควรจูงใจให้พนักงานกลับไปทำงานที่สำนักงาน | phu wichan mong wa ratthaban khuan chung chai hai phanakngan klap pai tham ngan thi samnakngan.
แต่การบังคับให้ผู้คนกลับไปใช้ชีวิตแบบเดิมดูไม่น่าจะเป็นทางออกระยะยาว | tae kan bangkhap hai phu khon klap pai chai chiwit baep doem du mai na cha pen thang ok raya yao.
สิ่งที่จำเป็นคือการวางผังเมืองที่ผสานที่อยู่อาศัย การทำงาน และพื้นที่สาธารณะเข้าด้วยกัน | sing thi champen khue kan wang phang mueang thi phasan thi yu asai, kan tham ngan, lae phuen thi satharana khao duai kan.
มีเพียงวิธีนี้เท่านั้นที่ใจกลางเมืองจะอยู่รอดในยุคของการทำงานที่ยืดหยุ่น | mi phiang withi ni thao nan thi chai klang mueang cha yu rot nai yuk khong kan tham ngan thi yuet yun.`,
    bahasa: `
มีคนกล่าวว่า การเรียนภาษาใหม่คือการได้รับจิตวิญญาณใหม่ | mi khon klao wa, kan rian phasa mai khue kan dai rap chit winyan mai.
เป็นคำพูดที่งดงาม แต่บางทีอาจเรียบง่ายเกินไป | pen kham phut thi ngot ngam, tae bang thi at riap ngai koen pai.
หลังจากอยู่เชียงใหม่มาสิบปี ฉันเริ่มฝันเป็นภาษาไทย | lang chak yu Chiang Mai ma sip pi, chan roem fan pen phasa Thai.
แต่ทุกครั้งที่โทรหาแม่ คำบางคำกลับรู้สึกแปลกหน้าบนลิ้นขึ้นมาทันที | tae thuk khrang thi tho ha mae, kham bang kham klap ru suek plaek na bon lin khuen ma thanthi.
ฉันแทบไม่เคยตระหนักว่าภาษาผูกพันกับความทรงจำมากเพียงใด จนกระทั่งความทรงจำเหล่านั้นเริ่มเลือนลาง | chan thaep mai khoei tranak wa phasa phuk phan kap khwam song cham mak phiang dai, chon krathang khwam song cham lao nan roem luean lang.
ภาษาที่สองให้อิสระแก่ฉันที่จะเป็นอีกคนหนึ่ง ตรงไปตรงมามากขึ้น และบางครั้งกล้ามากขึ้น | phasa thi song hai itsara kae chan thi cha pen ik khon nueng, trong pai trong ma mak khuen, lae bang khrang kla mak khuen.
แต่อิสระนั้นมีราคา คือระยะห่างที่ค่อยๆ เพิ่มขึ้นจากภาษาในวัยเด็กของฉัน | tae itsara nan mi rakha, khue raya hang thi khoi khoi phoem khuen chak phasa nai wai dek khong chan.
บางทีอัตลักษณ์อาจไม่ใช่สิ่งที่เราครอบครอง แต่เป็นสิ่งที่เราแปลอยู่ไม่รู้จบ | bang thi attalak at mai chai sing thi rao khrop khrong, tae pen sing thi rao plae yu mai ru chop.
ระหว่างสองภาษา มีพื้นที่หนึ่งที่ไม่ได้เป็นของภาษาใดภาษาหนึ่งโดยสมบูรณ์ | rawang song phasa, mi phuen thi nueng thi mai dai pen khong phasa dai phasa nueng doi sombun.
และในพื้นที่นั้นเอง ในที่สุดฉันก็ได้เรียนรู้ที่จะรู้สึกเหมือนอยู่บ้าน | lae nai phuen thi nan eng, nai thi sut chan ko dai rian ru thi cha ru suek muean yu ban.`,
  },

  hindi: {
    city: "Jaipur",
    dimas: `
मेरा नाम दिमास है, और मैं बांडुंग में रहता हूँ। | merā nām Dimās hai, aur maiṃ Bāṇḍuṅg meṃ rahtā hūṃ.
हफ़्ते के दिनों में मैं व्यस्त रहता हूँ, इसलिए मुझे वीकेंड पसंद है। | hafte ke dinoṃ meṃ maiṃ vyast rahtā hūṃ, islie mujhe vīkeṇḍ pasand hai.
हर शनिवार सुबह मैं अपनी बड़ी बहन के साथ तैरने जाता हूँ। | har shanivār subah maiṃ apnī baṛī bahan ke sāth tairne jātā hūṃ.
दोपहर में मैं अपने परिवार के लिए नासी गोरेंग बनाता हूँ। | dopahar meṃ maiṃ apne parivār ke lie nāsī goreṅg banātā hūṃ.
रविवार को हम आमतौर पर घर पर फ़िल्म देखते हैं। | ravivār ko ham āmtaur par ghar par film dekhte haiṃ.
मुझे कॉमेडी फ़िल्में पसंद हैं क्योंकि वे मज़ेदार होती हैं। | mujhe kômeḍī filmeṃ pasand haiṃ kyoṃki ve mazedār hotī haiṃ.
अगले हफ़्ते मैं दोस्तों के साथ फ़ुटबॉल खेलना चाहता हूँ। | agle hafte maiṃ dostoṃ ke sāth fuṭbôl khelnā chāhtā hūṃ.`,
    rina: `
पिछले साल रीना पहली बार जयपुर गई। | pichhle sāl Rīnā pahlī bār Jaypur gaī.
जाने से पहले वह चिंतित थी, क्योंकि वह कभी हवाई जहाज़ में नहीं बैठी थी। | jāne se pahle vah chintit thī, kyoṃki vah kabhī havāī jahāz meṃ nahīṃ baiṭhī thī.
लेकिन उड़ान उसकी सोच से ज़्यादा आरामदायक थी। | lekin uṛān uskī soch se zyādā ārāmdāyak thī.
पहले दिन वह रास्ता भटक गई और उसने एक बूढ़ी अम्मा से रास्ता पूछा। | pahle din vah rāstā bhaṭak gaī aur usne ek būṛhī ammā se rāstā pūchhā.
अम्मा बहुत दयालु थीं और उसे स्टेशन तक छोड़ आईं। | ammā bahut dayālu thīṃ aur use sṭeshan tak chhoṛ āīṃ.
एक हफ़्ते में उसने म्यूज़ियम, बाग़ और पारंपरिक बाज़ार देखे। | ek hafte meṃ usne myūziyam, bāg aur pāramparik bāzār dekhe.
रीना के अनुसार बाज़ार का खाना सबसे स्वादिष्ट था। | Rīnā ke anusār bāzār kā khānā sabse svādiṣṭ thā.
हर रात वह अपने अनुभव डायरी में लिखती थी। | har rāt vah apne anubhav ḍāyrī meṃ likhtī thī.
लौटने से पहले उसने परिवार के लिए सुवेनियर ख़रीदे। | lauṭne se pahle usne parivār ke lie suveniyar kharīde.
वह अगले साल फिर जाएगी, इसलिए अब वह रोज़ हिंदी सीखती है। | vah agle sāl phir jāegī, islie ab vah roz hindī sīkhtī hai.`,
    sari: `
पिछले महीने सारी ने जयपुर की एक टेक्नोलॉजी कंपनी में डेटा विश्लेषक के पद के लिए आवेदन किया। | pichhle mahīne sārī ne jaypur kī ek ṭeknolôjī kampanī meṃ ḍeṭā vishleṣak ke pad ke lie āvedan kiyā.
उसका आवेदन स्वीकार हो गया और उसे सोमवार को इंटरव्यू के लिए बुलाया गया। | uskā āvedan svīkār ho gayā aur use somvār ko iṇṭarvyū ke lie bulāyā gayā.
इंटरव्यू लेने वाले ने पूछा कि वह अपनी मौजूदा नौकरी क्यों छोड़ना चाहती है। | iṇṭarvyū lene vāle ne pūchhā ki vah apnī maujūdā naukrī kyoṃ chhoṛnā chāhtī hai.
सारी ने जवाब दिया कि वह ज़्यादा ज़िम्मेदारी और आगे बढ़ने के मौक़े चाहती है। | sārī ne javāb diyā ki vah zyādā zimmedārī aur āge baṛhne ke mauqe chāhtī hai.
फिर उससे एक असफल प्रोजेक्ट के बारे में बताने को कहा गया। | phir usse ek asaphal projekṭ ke bāre meṃ batāne ko kahā gayā.
घबराहट के बावजूद उसने अपनी ग़लती मानी और बताया कि उससे क्या सीखा। | ghabrāhaṭ ke bāvjūd usne apnī galtī mānī aur batāyā ki usse kyā sīkhā.
एक हफ़्ते बाद कंपनी ने बताया कि वह पद किसी और को दे दिया गया है। | ek hafte bād kampanī ne batāyā ki vah pad kisī aur ko de diyā gayā hai.
लेकिन उन्होंने उसे दूसरी टीम में छह महीने का अनुबंध देने का प्रस्ताव रखा। | lekin unhoṃne use dūsrī ṭīm meṃ chhah mahīne kā anubandh dene kā prastāv rakhā.
अगर वह अपनी असफलता के बारे में ईमानदार न होती, तो शायद उसे यह प्रस्ताव न मिलता। | agar vah apnī asaphaltā ke bāre meṃ īmāndār na hotī, to shāyad use yah prastāv na miltā.
सारी ने प्रस्ताव स्वीकार कर लिया और अब वह उस इंटरव्यू को एक क़ीमती अनुभव मानती है। | sārī ne prastāv svīkār kar liyā aur ab vah us iṇṭarvyū ko ek qīmtī anubhav māntī hai.`,
    kota: `
जब से घर से काम करना आम हुआ है, जयपुर के केंद्र की कई दफ़्तर इमारतें आधी ख़ाली पड़ी हैं। | jab se ghar se kām karnā ām huā hai, jaypur ke kendra kī kaī daftar imārateṃ ādhī khālī paṛī haiṃ.
आसपास के रेस्तराँ और दुकानों के मालिकों के लिए कर्मचारियों की कमी का मतलब आमदनी का बड़ा हिस्सा खोना है। | āspās ke restarāṃ aur dukānoṃ ke mālikoṃ ke lie karmachāriyoṃ kī kamī kā matlab āmdanī kā baṛā hissā khonā hai.
परंतु जिस बात को अक्सर अनदेखा किया जाता है, वह है इस बदलाव से मिलने वाले अवसर। | parantu jis bāt ko aksar andekhā kiyā jātā hai, vah hai is badlāv se milne vāle avsar.
कुछ शहरों ने ख़ाली दफ़्तरों को घरों में बदल दिया है और लोगों को फिर से शहर के केंद्र में बसाया है। | kuchh shahroṃ ne khālī daftaroṃ ko gharoṃ meṃ badal diyā hai aur logoṃ ko phir se shahar ke kendra meṃ basāyā hai.
निस्संदेह ऐसी नीतियाँ महँगी हैं और इनके लिए भवन नियमों में बदलाव ज़रूरी है। | nissandeh aisī nītiyāṃ mahaṃgī haiṃ aur inke lie bhavan niyamoṃ meṃ badlāv zarūrī hai.
इसके अलावा, हर इमारत घरों में बदलने योग्य नहीं होती। | iske alāvā, har imārat gharoṃ meṃ badalne yogya nahīṃ hotī.
आलोचकों का मानना है कि सरकार को कर्मचारियों को दफ़्तर लौटने के लिए प्रेरित करना चाहिए। | ālochakoṃ kā mānnā hai ki sarkār ko karmachāriyoṃ ko daftar lauṭne ke lie prerit karnā chāhie.
फिर भी, लोगों को ज़बरदस्ती पुराने ढर्रे पर लौटाना शायद ही कोई स्थायी समाधान हो। | phir bhī, logoṃ ko zabardastī purāne ḍharre par lauṭānā shāyad hī koī sthāyī samādhān ho.
ज़रूरत ऐसी नगर योजना की है जो आवास, काम और सार्वजनिक स्थान को एक साथ जोड़े। | zarūrat aisī nagar yojnā kī hai jo āvās, kām aur sārvajanik sthān ko ek sāth joṛe.
केवल इसी तरह शहरों के केंद्र लचीले काम के इस युग में टिक पाएँगे। | keval isī tarah shahroṃ ke kendra lachīle kām ke is yug meṃ ṭik pāeṃge.`,
    bahasa: `
अक्सर कहा जाता है कि नई भाषा सीखना एक नई आत्मा पाने जैसा है। | aksar kahā jātā hai ki naī bhāṣā sīkhnā ek naī ātmā pāne jaisā hai.
यह सुंदर बात है, पर शायद कुछ ज़्यादा ही सरल। | yah sundar bāt hai, par shāyad kuchh zyādā hī saral.
जयपुर में दस साल रहने के बाद मैं हिंदी में सपने देखने लगी। | jaypur meṃ das sāl rahne ke bād maiṃ hindī meṃ sapne dekhne lagī.
फिर भी, जब भी मैं माँ को फ़ोन करती हूँ, कुछ शब्द अचानक ज़ुबान पर पराए लगने लगते हैं। | phir bhī, jab bhī maiṃ māṃ ko fon kartī hūṃ, kuchh shabd achānak zubān par parāe lagne lagte haiṃ.
मुझे कभी अहसास नहीं हुआ था कि भाषा यादों से कितनी गहराई से जुड़ी है, जब तक वे यादें धुँधली नहीं होने लगीं। | mujhe kabhī ahsās nahīṃ huā thā ki bhāṣā yādoṃ se kitnī gahrāī se juṛī hai, jab tak ve yādeṃ dhuṃdhlī nahīṃ hone lagīṃ.
दूसरी भाषा ने मुझे कोई और बनने की आज़ादी दी: ज़्यादा स्पष्ट, कभी-कभी ज़्यादा साहसी। | dūsrī bhāṣā ne mujhe koī aur banne kī āzādī dī: zyādā spaṣṭ, kabhī-kabhī zyādā sāhasī.
पर इस आज़ादी की एक क़ीमत थी: बचपन की भाषा से धीरे-धीरे बढ़ती दूरी। | par is āzādī kī ek qīmat thī: bachpan kī bhāṣā se dhīre-dhīre baṛhtī dūrī.
शायद पहचान कोई ऐसी चीज़ नहीं जो हमारे पास हो, बल्कि ऐसी चीज़ है जिसका हम लगातार अनुवाद करते रहते हैं। | shāyad pahchān koī aisī chīz nahīṃ jo hamāre pās ho, balki aisī chīz hai jiskā ham lagātār anuvād karte rahte haiṃ.
दो भाषाओं के बीच एक ऐसा स्थान है जो पूरी तरह किसी का नहीं है। | do bhāṣāoṃ ke bīch ek aisā sthān hai jo pūrī tarah kisī kā nahīṃ hai.
उसी स्थान में आख़िरकार मैंने अपनापन महसूस करना सीखा। | usī sthān meṃ ākhirkār maiṃne apnāpan mahsūs karnā sīkhā.`,
  },
};
