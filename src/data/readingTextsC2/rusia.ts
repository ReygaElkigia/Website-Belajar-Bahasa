/** Teks bacaan C2, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsC2.ts. */
const texts: Record<string, string> = {
  jam: `
Настенные часы, доставшиеся мне от дедушки, остановились в ту ночь, когда его не стало. | nastennyye chasy, dostavshiyesya mne ot dedushki, ostanovilis' v tu noch', kogda yego ne stalo.
Никто в доме не решался завести их снова, словно и время заслужило небольшую передышку. | nikto v dome ne reshalsya zavesti ikh snova, slovno i vremya zasluzhilo nebol'shuyu peredyshku.
Дедушка был не из тех, кто умеет красиво говорить; свою любовь он вкладывал в мелочи, которые чинил, не дожидаясь просьб. | dedushka byl ne iz tekh, kto umeyet krasivo govorit'; svoyu lyubov' on vkladyval v melochi, kotoryye chinil, ne dozhidayas' pros'b.
Велосипед со слетевшей цепью, стул с расшатанной ножкой, зонт со сломанными спицами — всё в его руках снова становилось целым. | velosiped so sletevshey tsep'yu, stul s rasshatannoy nozhkoy, zont so slomannymi spitsami — vsyo v yego rukakh snova stanovilos' tselym.
Лишь после его ухода мне стало ясно, что чинить было для него способом сказать то, что он не в силах был произнести. | lish' posle yego ukhoda mne stalo yasno, chto chinit' bylo dlya nego sposobom skazat' to, chto on ne v silakh byl proiznesti.
Много лет спустя у меня наконец дошли руки отнести часы к старому часовщику на окраине Санкт-Петербурга. | mnogo let spustya u menya nakonets doshli ruki otnesti chasy k staromu chasovshchiku na okraine Sankt-Peterburga.
Он открыл крышку, улыбнулся и сказал, что механизм вовсе не сломан — его нужно лишь завести. | on otkryl kryshku, ulybnulsya i skazal, chto mekhanizm vovse ne sloman — yego nuzhno lish' zavesti.
По дороге домой меня не покидало чувство, которому трудно подобрать название: наполовину стыд, наполовину облегчение. | po doroge domoy menya ne pokidalo chuvstvo, kotoromu trudno podobrat' nazvaniye: napolovinu styd, napolovinu oblegcheniye.
В ту ночь впервые за десять лет его тиканье снова наполнило гостиную. | v tu noch' vpervyye za desyat' let yego tikan'ye snova napolnilo gostinuyu.
Оказывается, бывает горе, которое ждёт не исцеления, а лишь позволения снова пойти. | okazyvayetsya, byvayet gore, kotoroye zhdyot ne istseleniya, a lish' pozvoleniya snova poyti.`,
  algoritma: `
Каждое утро миллионы людей заглядывают в телефон и находят там новости, песни и товары, якобы подобранные специально для них. | kazhdoye utro milliony lyudey zaglyadyvayut v telefon i nakhodyat tam novosti, pesni i tovary, yakoby podobrannyye spetsial'no dlya nikh.
Это удобство настолько безупречно, что мы редко задаёмся вопросом, кто же на самом деле выбирает. | eto udobstvo nastol'ko bezuprechno, chto my redko zadayomsya voprosom, kto zhe na samom dele vybirayet.
Рекомендательный алгоритм ни к чему не принуждает; он лишь предлагает, повторяет и терпеливо ждёт. | rekomendatel'nyy algoritm ni k chemu ne prinuzhdayet; on lish' predlagayet, povtoryayet i terpelivo zhdyot.
Именно потому, что он не принуждает, его влияние трудно заметить, а тем более ему противостоять. | imenno potomu, chto on ne prinuzhdayet, yego vliyaniye trudno zametit', a tem boleye yemu protivostoyat'.
Его защитники утверждают, что алгоритм лишь отражает вкусы, которые у нас уже есть. | yego zashchitniki utverzhdayut, chto algoritm lish' otrazhayet vkusy, kotoryye u nas uzhe yest'.
В этом доводе есть доля правды, но он упускает одно: вкус — не нечто застывшее, а то, что постоянно формируется. | v etom dovode yest' dolya pravdy, no on upuskayet odno: vkus — ne nechto zastyvsheye, a to, chto postoyanno formiruyetsya.
То, что нам показывают снова и снова, постепенно становится тем, чего, как нам кажется, мы хотим сами. | to, chto nam pokazyvayut snova i snova, postepenno stanovitsya tem, chego, kak nam kazhetsya, my khotim sami.
Это не значит, что свобода воли исчезла, однако пространства для манёвра у неё, пожалуй, меньше, чем мы полагаем. | eto ne znachit, chto svoboda voli ischezla, odnako prostranstva dlya manyovra u neyo, pozhaluy, men'she, chem my polagayem.
Выход — не в отказе от технологий, а в том, чтобы требовать прозрачности их работы. | vykhod — ne v otkaze ot tekhnologiy, a v tom, chtoby trebovat' prozrachnosti ikh raboty.
Ведь свобода выбора почти ничего не стоит, если мы не знаем, кто составляет список вариантов. | ved' svoboda vybora pochti nichego ne stoit, yesli my ne znayem, kto sostavlyayet spisok variantov.`,
  pidato: `
Уважаемые министры, уважаемые послы, дамы и господа! | uvazhayemyye ministry, uvazhayemyye posly, damy i gospoda!
Для меня большая честь открыть эту международную конференцию по продовольственной безопасности. | dlya menya bol'shaya chest' otkryt' etu mezhdunarodnuyu konferentsiyu po prodovol'stvennoy bezopasnosti.
Позвольте мне прежде всего поблагодарить организационный комитет, который на протяжении многих месяцев работал не покладая рук. | pozvol'te mne prezhde vsego poblagodarit' organizatsionnyy komitet, kotoryy na protyazhenii mnogikh mesyatsev rabotal ne pokladaya ruk.
Уважаемые участники конференции! Вызовы, с которыми мы сталкиваемся, не знают государственных границ. | uvazhayemyye uchastniki konferentsii! vyzovy, s kotorymi my stalkivayemsya, ne znayut gosudarstvennykh granits.
Неурожай в одной части света может за считаные недели поднять цены на хлеб в другой. | neurozhay v odnoy chasti sveta mozhet za schitanyye nedeli podnyat' tseny na khleb v drugoy.
Поэтому ни одна страна не в состоянии решить эту проблему в одиночку. | poetomu ni odna strana ne v sostoyanii reshit' etu problemu v odinochku.
Мы собрались здесь не для того, чтобы искать виноватых, а для того, чтобы найти точки соприкосновения. | my sobralis' zdes' ne dlya togo, chtoby iskat' vinovatykh, a dlya togo, chtoby nayti tochki soprikosnoveniya.
Я надеюсь, что эта конференция не сведётся к набору красивых речей, а приведёт к реальным и измеримым обязательствам. | ya nadeyus', chto eta konferentsiya ne svedyotsya k naboru krasivykh rechey, a privedyot k real'nym i izmerimym obyazatel'stvam.
История запомнит не то, что мы скажем в этом зале, а то, что мы сделаем, покинув его. | istoriya zapomnit ne to, chto my skazhem v etom zale, a to, chto my sdelayem, pokinuv yego.
Итак, объявляю конференцию официально открытой. | itak, ob"yavlyayu konferentsiyu ofitsial'no otkrytoy.`,
  seminar: `
Городские власти планируют снести здание старого рынка и построить на его месте современный торговый центр. Каково ваше мнение, уважаемые эксперты? | gorodskiye vlasti planiruyut snesti zdaniye starogo rynka i postroit' na yego meste sovremennyy torgovyy tsentr. kakovo vashe mneniye, uvazhayemyye eksperty?
Честно говоря, здание уже небезопасно: крыша протекает, а конструкции во многих местах дали трещины. | chestno govorya, zdaniye uzhe nebezopasno: krysha protekayet, a konstruktsii vo mnogikh mestakh dali treshchiny.
Я этого не отрицаю, но ветхое здание — не повод стирать память города. | ya etogo ne otritsayu, no vetkhoye zdaniye — ne povod stirat' pamyat' goroda.
При всём уважении, память не удержит рушащуюся крышу. | pri vsyom uvazhenii, pamyat' ne uderzhit rushashchuyusya kryshu.
Разумеется, нет. Именно поэтому я предлагаю реставрацию, а не бездействие. | razumeyetsya, net. imenno poetomu ya predlagayu restavratsiyu, a ne bezdeystviye.
Но разве реставрация не обходится гораздо дороже, чем строительство нового здания? | no razve restavratsiya ne obkhoditsya gorazdo dorozhe, chem stroitel'stvo novogo zdaniya?
Как правило, да, хотя в долгосрочной перспективе затраты часто оказываются не такими большими, как кажется. | kak pravilo, da, khotya v dolgosrochnoy perspektive zatraty chasto okazyvayutsya ne takimi bol'shimi, kak kazhetsya.
К тому же подобные торговые центры есть повсюду, а этот рынок — единственный. | k tomu zhe podobnyye torgovyye tsentry yest' povsyudu, a etot rynok — yedinstvennyy.
Хорошо, признаю: реставрацию стоит рассмотреть, но при условии, что здание останется живым рынком, а не превратится просто в музей. | khorosho, priznayu: restavratsiyu stoit rassmotret', no pri uslovii, chto zdaniye ostanetsya zhivym rynkom, a ne prevratitsya prosto v muzey.
Что ж, похоже, мы сходимся в том, что на кону не только здание, но и душа этого города. | chto zh, pokhozhe, my skhodimsya v tom, chto na konu ne tol'ko zdaniye, no i dusha etogo goroda.`,
};

export default texts;
