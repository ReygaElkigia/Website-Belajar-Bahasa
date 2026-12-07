/** Teks bacaan A1–B2 bahasa Rusia, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
Здравствуйте! Меня зовут Буди. | zdravstvuyte! menya zovut Budi.
Я из Индонезии. | ya iz Indonezii.
Я живу в Сурабае. | ya zhivu v Surabaye.
Я учитель. | ya uchitel'.
Сейчас я учу русский язык. | seychas ya uchu russkiy yazyk.
Рад с вами познакомиться! | rad s vami poznakomit'sya!`,
  lina: `
Сегодня у Лины день рождения. | segodnya u Liny den' rozhdeniya.
Ей семь лет. | yey sem' let.
Её старшему брату десять лет. | yeyo starshemu bratu desyat' let.
У неё дома восемь друзей. | u neyo doma vosem' druzey.
Они едят один большой торт. | oni yedyat odin bol'shoy tort.
Лина получает три подарка. | Lina poluchayet tri podarka.`,
  ani: `
Это моя семья. | eto moya sem'ya.
Мой папа работает врачом, а мама учительницей. | moy papa rabotayet vrachom, a mama uchitel'nitsey.
У меня есть старший брат и младшая сестра. | u menya yest' starshiy brat i mladshaya sestra.
Мой брат высокий, а сестра ещё маленькая. | moy brat vysokiy, a sestra yeshchyo malen'kaya.
У нас есть кошка. | u nas yest' koshka.
Нашу кошку зовут Мочи. | nashu koshku zovut Mochi.
Я очень люблю свою семью. | ya ochen' lyublyu svoyu sem'yu.`,
  kafe: `
Добрый день! Что будете заказывать? | dobryy den'! chto budete zakazyvat'?
Мне, пожалуйста, один кофе с молоком. | mne, pozhaluysta, odin kofe s molokom.
Горячий или холодный? | goryachiy ili kholodnyy?
Холодный, пожалуйста. А булочки у вас есть? | kholodnyy, pozhaluysta. a bulochki u vas yest'?
Есть, с шоколадом и с сыром. | yest', s shokoladom i s syrom.
Тогда я возьму булочку с сыром. | togda ya voz'mu bulochku s syrom.
Хорошо. Подождите минутку, пожалуйста. | khorosho. podozhdite minutku, pozhaluysta.
Спасибо! | spasibo!`,
  jalan: `
Извините, где здесь вокзал? | izvinite, gde zdes' vokzal?
Вокзал? Идите прямо до светофора. | vokzal? idite pryamo do svetofora.
Потом поверните направо. | potom povernite napravo.
Это далеко отсюда? | eto daleko otsyuda?
Нет, минут десять пешком. | net, minut desyat' peshkom.
Вокзал находится рядом с большим банком. | vokzal nakhoditsya ryadom s bol'shim bankom.
Большое спасибо! | bol'shoye spasibo!
Не за что. Счастливого пути! | ne za chto. schastlivogo puti!`,
  pasar: `
Каждую субботу утром госпожа Вати ходит на рынок. | kazhduyu subbotu utrom gospozha Vati khodit na rynok.
Она покупает овощи, фрукты и рыбу. | ona pokupayet ovoshchi, frukty i rybu.
По её мнению, помидоры на рынке дешевле, чем в супермаркете. | po yeyo mneniyu, pomidory na rynke deshevle, chem v supermarkete.
Госпожа Вати всегда сначала спрашивает цену. | gospozha Vati vsegda snachala sprashivayet tsenu.
Если цена слишком высокая, она вежливо торгуется. | yesli tsena slishkom vysokaya, ona vezhlivo torguyetsya.
Она давно дружит с продавцом фруктов, поэтому часто получает одно яблоко бесплатно. | ona davno druzhit s prodavtsom fruktov, poetomu chasto poluchayet odno yabloko besplatno.
Госпожа Вати берёт с собой свою сумку, потому что не хочет пользоваться пластиковыми пакетами. | gospozha Vati beryot s soboy svoyu sumku, potomu chto ne khochet pol'zovat'sya plastikovymi paketami.`,
  festival: `
Синта, у тебя есть планы на эти выходные? | Sinta, u tebya yest' plany na eti vykhodnyye?
Пока нет. А что? | poka net. a chto?
В Санкт-Петербурге будет музыкальный фестиваль. Как насчёт того, чтобы поехать вместе? | v Sankt-Peterburge budet muzykal'nyy festival'. kak naschyot togo, chtoby poyekhat' vmeste?
Звучит здорово! Но билеты ведь дорогие? | zvuchit zdorovo! no bilety ved' dorogiye?
Если мы купим их до пятницы, будет скидка тридцать процентов. | yesli my kupim ikh do pyatnitsy, budet skidka tridtsat' protsentov.
Хорошо. Поедем на поезде или на автобусе? | khorosho. poyedem na poyezde ili na avtobuse?
Лучше на поезде, потому что так быстрее и мы не застрянем в пробках. | luchshe na poyezde, potomu chto tak bystreye i my ne zastryanem v probkakh.
Согласна. Сегодня вечером я забронирую жильё. | soglasna. segodnya vecherom ya zabroniruyu zhil'yo.
Отлично! Тогда билеты куплю я. | otlichno! togda bilety kuplyu ya.`,
  surat: `
Привет, Тика! Как дела? | privet, Tika! kak dela?
Я живу в Санкт-Петербурге уже три месяца, и мне хочется многое тебе рассказать. | ya zhivu v Sankt-Peterburge uzhe tri mesyatsa, i mne khochetsya mnogoye tebe rasskazat'.
Сначала я чувствовала себя одинокой, потому что у меня ещё не было друзей. | snachala ya chuvstvovala sebya odinokoy, potomu chto u menya yeshchyo ne bylo druzey.
К тому же язык оказался труднее, чем я думала. | k tomu zhe yazyk okazalsya trudneye, chem ya dumala.
Но теперь я хожу в фотоклуб, и его участники очень дружелюбные. | no teper' ya khozhu v fotoklub, i yego uchastniki ochen' druzhelyubnyye.
По-моему, лучше всего учить язык, разговаривая с местными жителями. | po-moyemu, luchshe vsego uchit' yazyk, razgovarivaya s mestnymi zhitelyami.
Иногда я всё ещё скучаю по индонезийской еде, особенно по маминой кухне. | inogda ya vsyo yeshchyo skuchayu po indoneziyskoy yede, osobenno po maminoy kukhne.
Если в следующем месяце у тебя будет время, приезжай ко мне! | yesli v sleduyushchem mesyatse u tebya budet vremya, priyezzhay ko mne!
Я свожу тебя в свои любимые места. | ya svozhu tebya v svoi lyubimyye mesta.
Обнимаю, Майя. | obnimayu, Mayya.`,
  nenek: `
Когда я была маленькой, в нашей деревне ещё не было электричества. | kogda ya byla malen'koy, v nashey derevne yeshchyo ne bylo elektrichestva.
Каждый вечер мы занимались при керосиновой лампе. | kazhdyy vecher my zanimalis' pri kerosinovoy lampe.
В школу я обычно ходила пешком целый час. | v shkolu ya obychno khodila peshkom tselyy chas.
У нас не было телевизора, поэтому мы часто слушали рассказы дедушки. | u nas ne bylo televizora, poetomu my chasto slushali rasskazy dedushki.
Теперь всё изменилось. | teper' vsyo izmenilos'.
Мои внуки ездят в школу на мотоцикле и учатся с помощью ноутбуков. | moi vnuki yezdyat v shkolu na mototsikle i uchatsya s pomoshch'yu noutbukov.
Конечно, сейчас жить легче, но люди стали реже собираться вместе. | konechno, seychas zhit' legche, no lyudi stali rezhe sobirat'sya vmeste.
Иногда я скучаю по тем тихим вечерам. | inogda ya skuchayu po tem tikhim vecheram.
Поэтому каждое воскресенье я приглашаю всю семью пообедать вместе. | poetomu kazhdoye voskresen'ye ya priglashayu vsyu sem'yu poobedat' vmeste.`,
  medsos: `
Следует ли запретить подросткам младше шестнадцати лет пользоваться социальными сетями? | sleduyet li zapretit' podrostkam mladshe shestnadtsati let pol'zovat'sya sotsial'nymi setyami?
По-моему, да. Многие мои ученики не высыпаются, потому что сидят в телефоне до поздней ночи. | po-moyemu, da. mnogiye moi ucheniki ne vysypayutsya, potomu chto sidyat v telefone do pozdney nochi.
Я понимаю ваше беспокойство, но запрет не решение. | ya ponimayu vashe bespokoystvo, no zapret ne resheniye.
Социальные сети мы также используем для учёбы и общения с друзьями. | sotsial'nyye seti my takzhe ispol'zuyem dlya uchyoby i obshcheniya s druz'yami.
И что же ты предлагаешь? | i chto zhe ty predlagayesh'?
Школам следовало бы учить учеников разумно пользоваться социальными сетями. | shkolam sledovalo by uchit' uchenikov razumno pol'zovat'sya sotsial'nymi setyami.
Это хорошая идея, при условии, что родители тоже будут следить за детьми. | eto khoroshaya ideya, pri uslovii, chto roditeli tozhe budut sledit' za det'mi.
Итак, вы согласны, что образование важнее запретов? | itak, vy soglasny, chto obrazovaniye vazhneye zapretov?
Да, хотя чёткие правила всё равно нужны. | da, khotya chyotkiye pravila vsyo ravno nuzhny.`,
  iklim: `
Нынешнее лето было признано самым жарким в Санкт-Петербурге за последние пятьдесят лет. | nyneshneye leto bylo priznano samym zharkim v Sankt-Peterburge za posledniye pyat'desyat let.
По словам экспертов, одна из причин заключается в сокращении зелёных зон в центре города. | po slovam ekspertov, odna iz prichin zaklyuchayetsya v sokrashchenii zelyonykh zon v tsentre goroda.
Бетон и асфальт днём поглощают тепло, а ночью отдают его. | beton i asfal't dnyom pogloshchayut teplo, a noch'yu otdayut yego.
В результате температура в центре города может быть на несколько градусов выше, чем на окраинах. | v rezul'tate temperatura v tsentre goroda mozhet byt' na neskol'ko gradusov vyshe, chem na okrainakh.
Чтобы решить эту проблему, городские власти планируют посадить десять тысяч деревьев за три года. | chtoby reshit' etu problemu, gorodskiye vlasti planiruyut posadit' desyat' tysyach derev'yev za tri goda.
Кроме того, крыши новых зданий должны будут покрываться растениями или окрашиваться в белый цвет. | krome togo, kryshi novykh zdaniy dolzhny budut pokryvat'sya rasteniyami ili okrashivat'sya v belyy tsvet.
Часть жителей встретила этот план с одобрением, однако некоторые сомневаются в его результатах. | chast' zhiteley vstretila etot plan s odobreniyem, odnako nekotoryye somnevayutsya v yego rezul'tatakh.
Один владелец магазина сказал, что новым деревьям нужны годы, чтобы вырасти. | odin vladelets magazina skazal, chto novym derev'yam nuzhny gody, chtoby vyrasti.
Исследователи сходятся во мнении, что даже небольшие шаги могут помочь, если предпринимать их последовательно. | issledovateli skhodyatsya vo mnenii, chto dazhe nebol'shiye shagi mogut pomoch', yesli predprinimat' ikh posledovatel'no.
Удастся ли этот план, станет ясно лишь через несколько лет. | udastsya li etot plan, stanet yasno lish' cherez neskol'ko let.`,
  kerja: `
В прошлом году одна компания по разработке программного обеспечения в Санкт-Петербурге попробовала перейти на четырёхдневную рабочую неделю. | v proshlom godu odna kompaniya po razrabotke programmnogo obespecheniya v Sankt-Peterburge poprobovala pereyti na chetyryokhdnevnuyu rabochuyu nedelyu.
Сотрудники работали по восемь часов в день с понедельника по четверг, без сокращения зарплаты. | sotrudniki rabotali po vosem' chasov v den' s ponedel'nika po chetverg, bez sokrashcheniya zarplaty.
Через шесть месяцев результаты удивили многих. | cherez shest' mesyatsev rezul'taty udivili mnogikh.
Производительность не снизилась, а даже немного выросла. | proizvoditel'nost' ne snizilas', a dazhe nemnogo vyrosla.
Число сотрудников, бравших больничный, также сократилось почти на четверть. | chislo sotrudnikov, bravshikh bol'nichnyy, takzhe sokratilos' pochti na chetvert'.
Тем не менее не все сотрудники почувствовали себя в выигрыше. | tem ne meneye ne vse sotrudniki pochuvstvovali sebya v vyigryshe.
Некоторым командам приходилось выполнять тот же объём работы за меньшее время, так что они испытывали больше стресса. | nekotorym komandam prikhodilos' vypolnyat' tot zhe ob"yom raboty za men'sheye vremya, tak chto oni ispytyvali bol'she stressa.
Затем руководство решило, что каждая команда может сама составлять свой график. | zatem rukovodstvo reshilo, chto kazhdaya komanda mozhet sama sostavlyat' svoy grafik.
Сейчас другие компании города рассматривают похожую систему. | seychas drugiye kompanii goroda rassmatrivayut pokhozhuyu sistemu.
Однако эксперты предупреждают, что такая система подходит не для всех видов работы. | odnako eksperty preduprezhdayut, chto takaya sistema podkhodit ne dlya vsekh vidov raboty.`,
};

export default texts;
