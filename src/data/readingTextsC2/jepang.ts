/** Teks bacaan C2, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsC2.ts. */
const texts: Record<string, string> = {
  jam: `
祖父の形見の掛け時計は、祖父が静かに息を引き取ったその夜、時を刻むのをやめた。 | sofu no katami no kakedokei wa, sofu ga shizuka ni iki o hikitotta sono yoru, toki o kizamu no o yameta.
家の中の誰ひとりとして、そのねじを巻き直す勇気はなかった。まるで時間にも、しばし休む資格があるとでもいうように。 | ie no naka no dare hitori to shite, sono neji o makinaosu yūki wa nakatta. marude jikan ni mo, shibashi yasumu shikaku ga aru to demo iu yō ni.
祖父は口下手な人だった。その愛情は、頼まれもしないのに黙って直してくれる、身の回りの小さな物たちに託されていた。 | sofu wa kuchibeta na hito datta. sono aijō wa, tanomare mo shinai no ni damatte naoshite kureru, mi no mawari no chiisa na monotachi ni takusarete ita.
チェーンの外れた自転車、脚のぐらつく椅子、骨の折れた傘。どれもみな、祖父の手にかかると元の姿を取り戻した。 | chēn no hazureta jitensha, ashi no guratsuku isu, hone no oreta kasa. dore mo mina, sofu no te ni kakaru to moto no sugata o torimodoshita.
祖父が亡くなって初めて、私は気づいた。直すことこそが、口にできない思いを伝える、祖父なりの言葉だったのだと。 | sofu ga nakunatte hajimete, watashi wa kizuita. naosu koto koso ga, kuchi ni dekinai omoi o tsutaeru, sofu nari no kotoba datta no da to.
それから何年も経って、私はその時計を、京都のはずれで店を営む年老いた時計職人のもとへ持ち込んだ。 | sorekara nannen mo tatte, watashi wa sono tokei o, Kyōto no hazure de mise o itonamu toshioita tokei shokunin no moto e mochikonda.
職人は蓋を開けて微笑むと、機械はどこも壊れていない、ただねじを巻けばいいだけだと言った。 | shokunin wa futa o akete hohoemu to, kikai wa doko mo kowarete inai, tada neji o makeba ii dake da to itta.
私は名づけようのない気持ちを抱えて家路についた。半分は恥ずかしさ、半分は安堵だった。 | watashi wa nazukeyō no nai kimochi o kakaete ieji ni tsuita. hanbun wa hazukashisa, hanbun wa ando datta.
その夜、十年ぶりに、時を刻むあの音がふたたび居間を満たした。 | sono yoru, jūnenburi ni, toki o kizamu ano oto ga futatabi ima o mitashita.
癒やされるのを待つのではなく、ただもう一度動き出すことを許されるのを待っている。そんな悲しみもあるのだと、私は知った。 | iyasareru no o matsu no de wa naku, tada mō ichido ugokidasu koto o yurusareru no o matte iru. sonna kanashimi mo aru no da to, watashi wa shitta.`,
  algoritma: `
毎朝、何百万もの人がスマートフォンを開くと、自分のために特別に選ばれたというニュースや音楽や商品がずらりと並んでいる。 | maiasa, nanbyakuman mo no hito ga sumātofon o hiraku to, jibun no tame ni tokubetsu ni erabareta to iu nyūsu ya ongaku ya shōhin ga zurari to narande iru.
この便利さはあまりに滑らかなので、実際に選んでいるのが誰なのか、私たちはめったに疑問に思わない。 | kono benrisa wa amari ni nameraka na node, jissai ni erande iru no ga dare na no ka, watashitachi wa mettani gimon ni omowanai.
推薦アルゴリズムは何も強制しない。ただ差し出し、繰り返し、辛抱強く待つだけだ。 | suisen arugorizumu wa nani mo kyōsei shinai. tada sashidashi, kurikaeshi, shinbōzuyoku matsu dake da.
強制しないからこそ、その影響は気づきにくく、抗うのはなおさら難しい。 | kyōsei shinai kara koso, sono eikyō wa kizukinikuku, aragau no wa naosara muzukashii.
アルゴリズムを擁護する人々は、それが私たちのもともと持っている好みを映し出しているにすぎないと主張する。 | arugorizumu o yōgo suru hitobito wa, sore ga watashitachi no motomoto motte iru konomi o utsushidashite iru ni suginai to shuchō suru.
その主張にも一理ある。だが、一つの点を見落としている。好みとは固定されたものではなく、絶えず形づくられていくものだということだ。 | sono shuchō ni mo ichiri aru. da ga, hitotsu no ten o miotoshite iru. konomi to wa kotei sareta mono de wa naku, taezu katachizukurarete iku mono da to iu koto da.
繰り返し見せられるものは、やがて自分が望んでいると思い込んでいるものになっていく。 | kurikaeshi miserareru mono wa, yagate jibun ga nozonde iru to omoikonde iru mono ni natte iku.
自由意志が消え去ったというわけではない。だが、その余地は私たちが思っているより狭いのかもしれない。 | jiyū ishi ga kiesatta to iu wake de wa nai. da ga, sono yochi wa watashitachi ga omotte iru yori semai no ka mo shirenai.
解決の道は技術を拒むことではなく、その仕組みについて透明性を求めることにある。 | kaiketsu no michi wa gijutsu o kobamu koto de wa naku, sono shikumi ni tsuite tōmeisei o motomeru koto ni aru.
選択肢の一覧を誰が作っているのかを知らなければ、選ぶ自由などほとんど意味をなさないのだから。 | sentakushi no ichiran o dare ga tsukutte iru no ka o shiranakereba, erabu jiyū nado hotondo imi o nasanai no da kara.`,
  pidato: `
ご臨席の大臣の皆様、大使の皆様、ならびにご来場の皆様。 | go-rinseki no daijin no minasama, taishi no minasama, narabi ni go-raijō no minasama.
食料安全保障に関するこの国際会議の開会にあたり、ご挨拶申し上げる機会をいただきましたことを、大変光栄に存じます。 | shokuryō anzen hoshō ni kansuru kono kokusai kaigi no kaikai ni atari, go-aisatsu mōshiageru kikai o itadakimashita koto o, taihen kōei ni zonjimasu.
まず初めに、数か月にわたり、たゆまぬ努力を重ねてこられた運営委員会の皆様に、心より御礼申し上げます。 | mazu hajime ni, sūkagetsu ni watari, tayumanu doryoku o kasanete korareta un'ei iinkai no minasama ni, kokoro yori o-rei mōshiagemasu.
ご来場の皆様、私たちが直面している課題に、国境はありません。 | go-raijō no minasama, watashitachi ga chokumen shite iru kadai ni, kokkyō wa arimasen.
世界のある地域の不作が、わずか数週間のうちに、地球の反対側でパンの値段を押し上げることもあるのです。 | sekai no aru chiiki no fusaku ga, wazuka sūshūkan no uchi ni, chikyū no hantaigawa de pan no nedan o oshiageru koto mo aru no desu.
したがって、いかなる国も、この問題を単独で解決することはできません。 | shitagatte, ikanaru kuni mo, kono mondai o tandoku de kaiketsu suru koto wa dekimasen.
私たちがここに集ったのは、互いを非難し合うためではなく、歩み寄れる点を探るためです。 | watashitachi ga koko ni tsudotta no wa, tagai o hinan shiau tame de wa naku, ayumiyoreru ten o saguru tame desu.
この会議が美しい演説を並べただけで終わることなく、具体的で、成果を測ることのできる約束を生み出すことを願っております。 | kono kaigi ga utsukushii enzetsu o narabeta dake de owaru koto naku, gutaiteki de, seika o hakaru koto no dekiru yakusoku o umidasu koto o negatte orimasu.
歴史が記憶するのは、私たちがこの会場で語った言葉ではなく、会場を後にしてから何を成し遂げたかなのです。 | rekishi ga kioku suru no wa, watashitachi ga kono kaijō de katatta kotoba de wa naku, kaijō o ato ni shite kara nani o nashitogeta ka na no desu.
それでは、ここに本会議の開会を宣言いたします。 | sore de wa, koko ni honkaigi no kaikai o sengen itashimasu.`,
  seminar: `
市は古い市場の建物を取り壊し、近代的なショッピングセンターに建て替える計画です。お二人はどうお考えですか。 | shi wa furui ichiba no tatemono o torikowashi, kindaiteki na shoppingu sentā ni tatekaeru keikaku desu. o-futari wa dō o-kangae desu ka.
率直に申し上げて、あの建物はもう安全ではありません。屋根は雨漏りし、構造のあちこちにひびが入っています。 | sotchoku ni mōshiagete, ano tatemono wa mō anzen de wa arimasen. yane wa amamori shi, kōzō no achikochi ni hibi ga haitte imasu.
その点は否定しません。ですが、建物が傷んでいることは、街の記憶を消し去る理由にはなりません。 | sono ten wa hitei shimasen. desu ga, tatemono ga itande iru koto wa, machi no kioku o keshisaru riyū ni wa narimasen.
お言葉ですが、記憶では崩れ落ちる屋根を支えられません。 | o-kotoba desu ga, kioku de wa kuzureochiru yane o sasaeraremasen.
もちろんです。だからこそ私は、放置ではなく修復を提案しているのです。 | mochiron desu. dakara koso watashi wa, hōchi de wa naku shūfuku o teian shite iru no desu.
とはいえ、修復は新しく建てるよりずっと費用がかかるのではありませんか。 | to wa ie, shūfuku wa atarashiku tateru yori zutto hiyō ga kakaru no de wa arimasen ka.
たいていはそうです。もっとも、長い目で見れば、費用は思われているほど高くないことも少なくありません。 | taitei wa sō desu. mottomo, nagai me de mireba, hiyō wa omowarete iru hodo takaku nai koto mo sukunaku arimasen.
それに、似たようなショッピングセンターはどこにでもありますが、あの市場は一つしかないのです。 | sore ni, nita yō na shoppingu sentā wa doko ni demo arimasu ga, ano ichiba wa hitotsu shika nai no desu.
わかりました。修復も検討に値することは認めます。ただし、あの建物が単なる博物館で終わらず、市場として生き続けることが条件です。 | wakarimashita. shūfuku mo kentō ni atai suru koto wa mitomemasu. tadashi, ano tatemono ga tan naru hakubutsukan de owarazu, ichiba to shite ikitsuzukeru koto ga jōken desu.
では、どうやら私たちは、懸かっているのが建物だけではなく、この街の魂でもあるという点で一致したようですね。 | de wa, dō yara watashitachi wa, kakatte iru no ga tatemono dake de wa naku, kono machi no tamashii de mo aru to iu ten de itchi shita yō desu ne.`,
};

export default texts;
