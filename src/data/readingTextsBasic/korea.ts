/** Teks bacaan A1–B2 bahasa Korea, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
안녕하세요! 제 이름은 부디예요. | annyeonghaseyo! je ireumeun Budiyeyo.
저는 인도네시아에서 왔어요. | jeoneun Indonesiaeseo wasseoyo.
저는 수라바야에 살아요. | jeoneun Surabayae sarayo.
저는 교사예요. | jeoneun gyosayeyo.
지금 한국어를 배우고 있어요. | jigeum hangugeoreul baeugo isseoyo.
만나서 반갑습니다! | mannaseo bangapseumnida!`,
  lina: `
오늘은 리나의 생일이에요. | oneureun Rinaui saengirieyo.
리나는 일곱 살이에요. | Rinaneun ilgop sarieyo.
리나의 오빠는 열 살이에요. | Rinaui oppaneun yeol sarieyo.
집에 친구가 여덟 명 있어요. | jibe chinguga yeodeol myeong isseoyo.
모두 함께 큰 케이크를 하나 먹어요. | modu hamkke keun keikeureul hana meogeoyo.
리나는 선물을 세 개 받아요. | Rinaneun seonmureul se gae badayo.`,
  ani: `
이건 우리 가족이에요. | igeon uri gajogieyo.
아버지는 의사이고, 어머니는 교사예요. | abeojineun uisaigo, eomeonineun gyosayeyo.
저는 오빠가 한 명, 여동생이 한 명 있어요. | jeoneun oppaga han myeong, yeodongsaengi han myeong isseoyo.
오빠는 키가 크고, 여동생은 아직 어려요. | oppaneun kiga keugo, yeodongsaengeun ajik eoryeoyo.
우리 집에는 고양이가 한 마리 있어요. | uri jibeneun goyangiga han mari isseoyo.
고양이 이름은 모치예요. | goyangi ireumeun Mochiyeyo.
저는 우리 가족을 사랑해요. | jeoneun uri gajogeul saranghaeyo.`,
  kafe: `
어서 오세요! 무엇을 주문하시겠어요? | eoseo oseyo! mueoseul jumunhasigesseoyo?
카페라테 한 잔 주세요. | kaperate han jan juseyo.
따뜻한 걸로 드릴까요, 아이스로 드릴까요? | ttatteutan geollo deurilkkayo, aiseuro deurilkkayo?
아이스로 주세요. 빵도 있어요? | aiseuro juseyo. ppangdo isseoyo?
네, 초콜릿 빵하고 치즈 빵이 있어요. | ne, chokollit ppanghago chijeu ppangi isseoyo.
그럼 치즈 빵으로 할게요. | geureom chijeu ppangeuro halgeyo.
알겠습니다. 잠시만 기다려 주세요. | algetseumnida. jamsiman gidaryeo juseyo.
감사합니다! | gamsahamnida!`,
  jalan: `
실례지만, 역이 어디에 있어요? | sillyejiman, yeogi eodie isseoyo?
역이요? 신호등까지 똑바로 가세요. | yeogiyo? sinhodeungkkaji ttokbaro gaseyo.
거기서 오른쪽으로 도세요. | geogiseo oreunjjogeuro doseyo.
여기서 멀어요? | yeogiseo meoreoyo?
아니요, 걸어서 십 분쯤 걸려요. | aniyo, georeoseo sip bunjjeum geollyeoyo.
역은 큰 은행 옆에 있어요. | yeogeun keun eunhaeng yeope isseoyo.
정말 감사합니다! | jeongmal gamsahamnida!
천만에요. 조심히 가세요! | cheonmaneyo. josimhi gaseyo!`,
  pasar: `
와티 씨는 매주 토요일 아침에 시장에 가요. | Wati ssineun maeju toyoil achime sijange gayo.
채소와 과일과 생선을 사요. | chaesowa gwailgwa saengseoneul sayo.
와티 씨는 시장 토마토가 슈퍼마켓보다 싸다고 생각해요. | Wati ssineun sijang tomatoga syupeomaketboda ssadago saenggakaeyo.
와티 씨는 항상 먼저 값을 물어봐요. | Wati ssineun hangsang meonjeo gapseul mureobwayo.
값이 너무 비싸면 공손하게 깎아 달라고 해요. | gapsi neomu bissamyeon gongsonhage kkakka dallago haeyo.
과일 가게 주인이 오랜 친구라서 사과 하나를 공짜로 받을 때가 많아요. | gwail gage juini oraen chinguraseo sagwa hanareul gongjjaro badeul ttaega manayo.
와티 씨는 비닐봉지를 쓰고 싶지 않아서 자기 장바구니를 가져가요. | Wati ssineun binilbongjireul sseugo sipji anaseo jagi jangbagunireul gajyeogayo.`,
  festival: `
신타야, 이번 주말에 무슨 계획 있어? | Sintaya, ibeon jumare museun gyehoek isseo?
아직 없어. 왜? | ajik eopseo. wae?
부산에서 음악 축제가 열려. 우리 같이 가는 게 어때? | Busaneseo eumak chukjega yeollyeo. uri gachi ganeun ge eottae?
재미있겠다! 근데 표가 비싸지 않아? | jaemiitgetda! geunde pyoga bissaji ana?
금요일 전에 사면 30% 할인을 받을 수 있어. | geumyoil jeone samyeon samsip peosenteu harineul badeul su isseo.
좋아. 기차 타고 갈까, 버스 타고 갈까? | joa. gicha tago galkka, beoseu tago galkka?
기차가 낫겠어. 더 빠르고 길이 막힐 걱정도 없으니까. | gichaga natgesseo. deo ppareugo giri makil geokjeongdo eopseunikka.
그래. 내가 오늘 밤에 숙소를 예약할게. | geurae. naega oneul bame suksoreul yeyakalge.
잘됐다! 그럼 표는 내가 살게. | jaldwaetda! geureom pyoneun naega salge.`,
  surat: `
티카야, 안녕! 잘 지내? | Tikaya, annyeong! jal jinae?
부산에서 산 지 벌써 석 달이 됐어. 그동안 있었던 일을 이야기하고 싶어. | Busaneseo san ji beolsseo seok dari dwaesseo. geudongan isseotdeon ireul iyagihago sipeo.
처음에는 아직 친구가 없어서 외로웠어. | cheoeumeneun ajik chinguga eopseoseo oerowosseo.
한국어도 생각했던 것보다 어려웠어. | hangugeodo saenggakaetdeon geotboda eoryeowosseo.
하지만 지금은 사진 동호회에 들어갔는데, 회원들이 정말 친절해. | hajiman jigeumeun sajin donghohoee deureoganneunde, hoewondeuri jeongmal chinjeolhae.
내 생각에 언어를 배우는 가장 좋은 방법은 현지 사람들과 이야기하는 거야. | nae saenggage eoneoreul baeuneun gajang joeun bangbeobeun hyeonji saramdeulgwa iyagihaneun geoya.
가끔은 아직도 인도네시아 음식이 그리워. 특히 우리 엄마 요리가. | gakkeumeun ajikdo Indonesia eumsigi geuriwo. teuki uri eomma yoriga.
다음 달에 시간 있으면 여기 놀러 와! | daeum dare sigan isseumyeon yeogi nolleo wa!
내가 좋아하는 곳들에 데려가 줄게. | naega joahaneun gotdeure deryeoga julge.
따뜻한 마음을 담아, 마야가. | ttatteutan maeumeul dama, Mayaga.`,
  nenek: `
제가 어렸을 때, 우리 마을에는 아직 전기가 없었어요. | jega eoryeosseul ttae, uri maeureneun ajik jeongiga eopseosseoyo.
매일 밤 석유 등잔 불빛 아래에서 공부했어요. | maeil bam seogyu deungjan bulbit araeeseo gongbuhaesseoyo.
저는 학교까지 한 시간씩 걸어 다니곤 했어요. | jeoneun hakgyokkaji han siganssik georeo danigon haesseoyo.
텔레비전이 없어서 할아버지의 이야기를 자주 들었어요. | tellebijeoni eopseoseo harabeojiui iyagireul jaju deureosseoyo.
지금은 모든 것이 변했어요. | jigeumeun modeun geosi byeonhaesseoyo.
우리 손주들은 오토바이를 타고 학교에 가고, 노트북으로 공부해요. | uri sonjudeureun otobaireul tago hakgyoe gago, noteubugeuro gongbuhaeyo.
사는 건 확실히 더 편해졌지만, 사람들이 모이는 일은 더 드물어졌어요. | saneun geon hwaksilhi deo pyeonhaejyeotjiman, saramdeuri moineun ireun deo deumureojyeosseoyo.
가끔 그 조용한 밤들이 그리워요. | gakkeum geu joyonghan bamdeuri geuriwoyo.
그래서 일요일마다 온 가족을 불러서 함께 밥을 먹어요. | geuraeseo iryoilmada on gajogeul bulleoseo hamkke babeul meogeoyo.`,
  medsos: `
16세 미만 청소년의 SNS 사용은 금지되어야 할까요? | simnyuk se miman cheongsonyeonui eseuenseu sayongeun geumjidoeeoya halkkayo?
저는 찬성합니다. 제 학생 중 많은 아이들이 밤늦게까지 휴대폰을 하느라 잠이 부족합니다. | jeoneun chanseonghamnida. je haksaeng jung maneun aideuri bamneutgekkaji hyudaeponeul haneura jami bujokamnida.
그 걱정은 이해하지만, 금지는 해결책이 아니라고 생각합니다. | geu geokjeongeun ihaehajiman, geumjineun haegyeolchaegi anirago saenggakamnida.
SNS는 저희가 공부하고 친구들과 소통하는 데에도 쓰입니다. | eseuenseuneun jeohuiga gongbuhago chingudeulgwa sotonghaneun deedo sseuimnida.
그렇다면 어떤 방법을 제안하시겠어요? | geureotamyeon eotteon bangbeobeul jeanhasigesseoyo?
학교에서 SNS를 현명하게 사용하는 방법을 가르치는 것이 좋겠습니다. | hakgyoeseo eseuenseureul hyeonmyeonghage sayonghaneun bangbeobeul gareuchineun geosi joketseumnida.
학부모도 함께 지켜보기만 한다면 좋은 생각입니다. | hakbumodo hamkke jikyeobogiman handamyeon joeun saenggagimnida.
그러니까 두 분 모두 금지보다 교육이 더 중요하다는 데 동의하시는 거죠? | geureonikka du bun modu geumjiboda gyoyugi deo jungyohadaneun de donguihasineun geojyo?
네, 물론 명확한 규칙은 여전히 필요하지만요. | ne, mullon myeonghwakan gyuchigeun yeojeonhi piryohajimanyo.`,
  iklim: `
올여름은 지난 50년 동안 부산에서 가장 더운 여름으로 기록되었다. | ollyeoreumeun jinan osip nyeon dongan Busaneseo gajang deoun yeoreumeuro girokdoeeotda.
전문가들에 따르면 그 원인 중 하나는 도심의 녹지가 줄어든 것이다. | jeonmungadeure ttareumyeon geu wonin jung hananeun dosimui nokjiga jureodeun geosida.
콘크리트와 아스팔트는 낮에 열을 흡수했다가 밤에 내보낸다. | konkeuriteuwa aseupalteuneun naje yeoreul heupsuhaetdaga bame naebonaenda.
그 결과 도심의 기온은 외곽보다 몇 도 더 높아질 수 있다. | geu gyeolgwa dosimui gioneun oegwakboda myeot do deo nopajil su itda.
이 문제를 해결하기 위해 시는 3년 동안 나무 만 그루를 심을 계획이다. | i munjereul haegyeolhagi wihae sineun samnyeon dongan namu man geurureul simeul gyehoegida.
또한 새로 짓는 건물의 옥상은 식물로 덮거나 흰색으로 칠하도록 의무화된다. | ttohan saero jinneun geonmurui oksangeun singmullo deopgeona huinsaegeuro chilhadorok uimuhwadoenda.
일부 시민들은 이 계획을 환영했지만, 효과를 의심하는 목소리도 있다. | ilbu simindeureun i gyehoegeul hwanyeonghaetjiman, hyogwareul uisimhaneun moksorido itda.
한 가게 주인은 새 나무가 자라려면 수년이 걸린다고 말했다. | han gage juineun sae namuga jararyeomyeon sunyeoni geollindago malhaetda.
연구자들은 작은 노력이라도 꾸준히 이어 가면 도움이 될 수 있다는 데 의견을 같이한다. | yeongujadeureun jageun noryeogirado kkujunhi ieo gamyeon doumi doel su itdaneun de uigyeoneul gachihanda.
이 계획의 성공 여부는 몇 년 뒤에야 알 수 있을 것이다. | i gyehoegui seonggong yeobuneun myeon nyeon dwieya al su isseul geosida.`,
  kerja: `
지난해 부산의 한 소프트웨어 회사가 주 4일 근무제를 시범 도입했다. | jinanhae Busanui han sopeuteuweeo hoesaga ju sail geunmujereul sibeom doipaetda.
직원들은 월요일부터 목요일까지 하루 8시간씩 일했고, 월급은 깎이지 않았다. | jigwondeureun woryoilbuteo mogyoilkkaji haru yeodeol siganssik ilhaetgo, wolgeubeun kkakkiji anatda.
6개월 후, 그 결과는 많은 사람들을 놀라게 했다. | yukgaewol hu, geu gyeolgwaneun maneun saramdeureul nollage haetda.
생산성은 떨어지지 않았고, 오히려 조금 올랐다. | saengsanseongeun tteoreojiji anatgo, ohiryeo jogeum ollatda.
병가를 내는 직원 수도 4분의 1 가까이 줄었다. | byeonggareul naeneun jigwon sudo sabunui il gakkai jureotda.
그렇다고 모든 직원이 혜택을 본 것은 아니었다. | geureotago modeun jigwoni hyetaegeul bon geoseun anieotda.
일부 팀은 같은 양의 일을 더 짧은 시간 안에 끝내야 해서 스트레스를 더 많이 받게 되었다. | ilbu timeun gateun yangui ireul deo jjalbeun sigan ane kkeunnaeya haeseo seuteureseureul deo mani batge doeeotda.
이에 경영진은 각 팀이 일정을 스스로 정해도 된다고 결정했다. | ie gyeongyeongjineun gak timi iljeongeul seuseuro jeonghaedo doendago gyeoljeonghaetda.
지금은 부산의 다른 회사들도 비슷한 제도를 검토하고 있다. | jigeumeun Busanui dareun hoesadeuldo biseutan jedoreul geomtohago itda.
그러나 전문가들은 이 제도가 모든 직종에 맞는 것은 아니라고 지적한다. | geureona jeonmungadeureun i jedoga modeun jikjonge manneun geoseun anirago jijeokanda.`,
};

export default texts;
