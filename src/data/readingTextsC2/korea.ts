/** Teks bacaan C2, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsC2.ts. */
const texts: Record<string, string> = {
  jam: `
할아버지가 남기신 벽시계는 그분이 세상을 떠나신 날 밤, 똑딱이기를 멈추었다. | harabeojiga namgisin byeoksigyeneun geubuni sesangeul tteonasin nal bam, ttokttagigireul meomchueotda.
집안의 누구도 감히 태엽을 다시 감지 못했다. 마치 시간도 잠시 쉬어 갈 자격이 있다는 듯이. | jibanui nugudo gamhi taeyeobeul dasi gamji motaetda. machi sigando jamsi swieo gal jagyeogi itdaneun deusi.
할아버지는 말주변이 좋은 분이 아니었다. 그 사랑은 누가 부탁하지 않아도 묵묵히 고쳐 주던 작은 물건들 속에 담겨 있었다. | harabeojineun maljubyeoni joeun buni anieotda. geu sarangeun nuga butakaji anado mungmuki gochyeo judeon jageun mulgeondeul soge damgyeo isseotda.
체인이 빠진 자전거, 다리가 흔들리는 의자, 살이 부러진 우산. 무엇이든 할아버지 손을 거치면 다시 온전해졌다. | cheini ppajin jajeongeo, dariga heundeullineun uija, sari bureojin usan. mueosideun harabeoji soneul geochimyeon dasi onjeonhaejyeotda.
할아버지가 떠나신 뒤에야 나는 깨달았다. 고치는 일이야말로 차마 입 밖에 내지 못한 말을 전하는 그분만의 방식이었다는 것을. | harabeojiga tteonasin dwieya naneun kkaedaratda. gochineun iriyamallo chama ip bakke naeji motan mareul jeonhaneun geubunmanui bangsigieotdaneun geoseul.
몇 년이 흐른 뒤, 나는 그 시계를 들고 부산 변두리에 사는 나이 지긋한 시계 수리공을 찾아갔다. | myeot nyeoni heureun dwi, naneun geu sigyereul deulgo Busan byeondurie saneun nai jigeutan sigye surigongeul chajagatda.
그는 뚜껑을 열어 보더니 빙그레 웃으며, 기계는 전혀 고장 나지 않았고 태엽만 감아 주면 된다고 말했다. | geuneun ttukkeongeul yeoreo bodeoni binggeure useumyeo, gigyeneun jeonhyeo gojang naji anatgo taeyeomman gama jumyeon doendago malhaetda.
나는 이름 붙이기 어려운 마음을 안고 집으로 돌아왔다. 반은 부끄러움이었고, 반은 안도감이었다. | naneun ireum buchigi eoryeoun maeumeul ango jibeuro dorawatda. baneun bukkeureoumieotgo, baneun andogamieotda.
그날 밤, 십 년 만에 처음으로 똑딱이는 소리가 다시 거실을 가득 채웠다. | geunal bam, sip nyeon mane cheoeumeuro ttokttagineun soriga dasi geosireul gadeuk chaewotda.
어떤 슬픔은 치유를 기다리는 것이 아니라, 다시 흘러가도 좋다는 허락을 기다릴 뿐이었던 것이다. | eotteon seulpeumeun chiyureul gidarineun geosi anira, dasi heulleogado jotaneun heorageul gidaril ppunieotdeon geosida.`,
  algoritma: `
매일 아침 수백만 명이 휴대폰을 켜고, 자신만을 위해 특별히 골랐다는 뉴스와 음악과 상품을 받아 본다. | maeil achim subaengman myeongi hyudaeponeul kyeogo, jasinmaneul wihae teukbyeolhi gollatdaneun nyuseuwa eumakgwa sangpumeul bada bonda.
그 편리함이 너무나 매끄러워서, 우리는 정작 누가 고르고 있는지 좀처럼 묻지 않는다. | geu pyeollihami neomuna maekkeureowoseo, urineun jeongjak nuga goreugo inneunji jomcheoreom mutji anneunda.
추천 알고리즘은 강요하지 않는다. 그저 내밀고, 되풀이하고, 참을성 있게 기다릴 뿐이다. | chucheon algorijeumeun gangyohaji anneunda. geujeo naemilgo, doepurihago, chameulseong itge gidaril ppunida.
강요하지 않기 때문에 오히려 그 영향은 알아차리기 어렵고, 맞서기는 더더욱 어렵다. | gangyohaji anki ttaemune ohiryeo geu yeonghyangeun aracharigi eoryeopgo, matseogineun deodeouk eoryeopda.
옹호하는 이들은 알고리즘이 우리가 이미 지닌 취향을 비출 뿐이라고 주장한다. | onghohaneun ideureun algorijeumi uriga imi jinin chwihyangeul bichul ppunirago jujanghanda.
일리 있는 주장이지만, 한 가지를 놓치고 있다. 취향은 고정된 것이 아니라 끊임없이 빚어지는 것이라는 점이다. | illi inneun jujangijiman, han gajireul nochigo itda. chwihyangeun gojeongdoen geosi anira kkeunimeopsi bijeojineun geosiraneun jeomida.
우리 눈앞에 거듭 펼쳐지는 것은 서서히 우리가 원한다고 믿는 것이 되어 간다. | uri nunape geodeup pyeolchyeojineun geoseun seoseohi uriga wonhandago minneun geosi doeeo ganda.
그렇다고 자유 의지가 사라졌다는 뜻은 아니지만, 그 운신의 폭은 어쩌면 우리 생각보다 좁을지도 모른다. | geureotago jayu uijiga sarajyeotdaneun tteuseun anijiman, geu unsinui pogeun eojjeomyeon uri saenggakboda jobeuljido moreunda.
해법은 기술을 거부하는 것이 아니라, 그것이 어떻게 작동하는지 투명하게 공개하라고 요구하는 것이다. | haebeobeun gisureul geobuhaneun geosi anira, geugeosi eotteoke jakdonghaneunji tumyeonghage gonggaeharago yoguhaneun geosida.
누가 선택지 목록을 짜는지 모른다면, 선택의 자유란 거의 무의미하기 때문이다. | nuga seontaekji mongnogeul jjaneunji moreundamyeon, seontaegui jayuran geoui muuimihagi ttaemunida.`,
  pidato: `
존경하는 장관 여러분, 대사 여러분, 그리고 내외 귀빈 여러분. | jongyeonghaneun janggwan yeoreobun, daesa yeoreobun, geurigo naeoe gwibin yeoreobun.
식량 안보에 관한 이번 국제회의의 문을 여는 자리에 서게 되어 더없는 영광입니다. | singnyang anboe gwanhan ibeon gukjehoeuiui muneul yeoneun jarie seoge doeeo deoeomneun yeonggwangimnida.
먼저 수개월 동안 쉼 없이 애써 주신 조직위원회 여러분께 감사의 말씀을 드리고자 합니다. | meonjeo sugaewol dongan swim eopsi aesseo jusin jojigwiwonhoe yeoreobunkke gamsaui malsseumeul deurigoja hamnida.
존경하는 여러분, 우리가 마주한 도전은 국경을 가리지 않습니다. | jongyeonghaneun yeoreobun, uriga majuhan dojeoneun gukgyeongeul gariji anseumnida.
세계 어느 한 곳의 흉작이 불과 몇 주 만에 지구 반대편의 빵값을 끌어올릴 수 있습니다. | segye eoneu han gosui hyungjagi bulgwa myeot ju mane jigu bandaepyeonui ppanggapseul kkeureoollil su itseumnida.
그렇기에 어느 나라도 이 문제를 혼자서 해결할 수는 없습니다. | geureokie eoneu narado i munjereul honjaseo haegyeolhal suneun eopseumnida.
우리는 서로를 탓하려고 이 자리에 모인 것이 아니라, 접점을 찾기 위해 모였습니다. | urineun seororeul tataryeogo i jarie moin geosi anira, jeopjeomeul chatgi wihae moyeotseumnida.
저는 이번 회의가 아름다운 연설만 남기고 끝나지 않고, 실질적이고 측정 가능한 약속으로 이어지기를 바랍니다. | jeoneun ibeon hoeuiga areumdaun yeonseolman namgigo kkeunnaji anko, siljiljeogigo cheukjeong ganeunghan yaksogeuro ieojigireul baramnida.
역사는 우리가 이 회의장에서 한 말이 아니라, 회의장을 나선 뒤에 한 일을 기억할 것입니다. | yeoksaneun uriga i hoeuijangeseo han mari anira, hoeuijangeul naseon dwie han ireul gieokal geosimnida.
이로써 본 회의가 공식적으로 개회되었음을 선언합니다. | irosseo bon hoeuiga gongsikjeogeuro gaehoedoeeosseumeul seoneonhamnida.`,
  seminar: `
시 당국은 오래된 시장 건물을 철거하고 현대식 쇼핑센터를 짓겠다는 계획을 세웠습니다. 두 분께서는 어떻게 보십니까? | si danggugeun oraedoen sijang geonmureul cheolgeohago hyeondaesik syopingsenteoreul jitgetdaneun gyehoegeul sewotseumnida. du bunkkeseoneun eotteoke bosimnikka?
솔직히 말씀드리면, 그 건물은 이미 안전하지 않습니다. 지붕은 새고 구조물 곳곳에 금이 가 있습니다. | soljiki malsseumdeurimyeon, geu geonmureun imi anjeonhaji anseumnida. jibungeun saego gujomul gotgose geumi ga itseumnida.
그 점은 부정하지 않습니다. 하지만 건물이 망가졌다고 해서 한 도시의 기억을 지워 버려도 되는 것은 아닙니다. | geu jeomeun bujeonghaji anseumnida. hajiman geonmuri manggajyeotdago haeseo han dosiui gieogeul jiwo beoryeodo doeneun geoseun animnida.
외람된 말씀이지만, 기억으로는 무너지는 지붕을 떠받칠 수 없습니다. | oeramdoen malsseumijiman, gieogeuroneun muneojineun jibungeul tteobachil su eopseumnida.
물론입니다. 바로 그래서 저는 방치가 아니라 복원을 제안하는 겁니다. | mullonimnida. baro geuraeseo jeoneun bangchiga anira bogwoneul jeanhaneun geomnida.
그런데 복원은 새 건물을 짓는 것보다 훨씬 비용이 많이 들지 않습니까? | geureonde bogwoneun sae geonmureul jinneun geotboda hwolssin biyongi mani deulji anseumnikka?
대개는 그렇습니다. 다만 장기적인 비용은 생각만큼 크지 않은 경우가 많습니다. | daegaeneun geureoseumnida. daman janggijeogin biyongeun saenggangmankeum keuji aneun gyeonguga manseumnida.
게다가 비슷한 쇼핑센터는 어디에나 있지만, 그 시장은 단 하나뿐입니다. | gedaga biseutan syopingsenteoneun eodiena itjiman, geu sijangeun dan hanappunimnida.
좋습니다. 복원도 검토할 만하다는 점은 인정하겠습니다. 다만 그 건물이 단순한 박물관에 그치지 않고, 시장으로서 계속 살아 있어야 한다는 전제에서입니다. | joseumnida. bogwondo geomtohal manhadaneun jeomeun injeonghagetseumnida. daman geu geonmuri dansunhan bangmulgwane geuchiji anko, sijangeuroseo gyesok sara isseoya handaneun jeonjeeseoimnida.
그렇다면 걸려 있는 것은 건물만이 아니라 이 도시의 영혼이기도 하다는 데에는 우리 모두 뜻을 같이하는 것 같군요. | geureotamyeon geollyeo inneun geoseun geonmulmani anira i dosiui yeonghonigido hadaneun deeneun uri modu tteuseul gachihaneun geot gatgunyo.`,
};

export default texts;
