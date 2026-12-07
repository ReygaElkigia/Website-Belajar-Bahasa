/** Teks bacaan A1–B2 bahasa Jepang, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
こんにちは！わたしの名前はブディです。 | konnichiwa! watashi no namae wa Budi desu.
わたしはインドネシアから来ました。 | watashi wa Indoneshia kara kimashita.
スラバヤに住んでいます。 | Surabaya ni sunde imasu.
わたしは教師です。 | watashi wa kyōshi desu.
今、日本語を勉強しています。 | ima, nihongo o benkyō shite imasu.
どうぞよろしくお願いします！ | dōzo yoroshiku onegai shimasu!`,
  lina: `
今日はリナの誕生日です。 | kyō wa Rina no tanjōbi desu.
リナは七歳です。 | Rina wa nanasai desu.
リナのお兄さんは十歳です。 | Rina no onīsan wa jussai desu.
家に友達が八人います。 | ie ni tomodachi ga hachinin imasu.
みんなで大きいケーキを一つ食べます。 | minna de ōkii kēki o hitotsu tabemasu.
リナはプレゼントを三つもらいます。 | Rina wa purezento o mittsu moraimasu.`,
  ani: `
これはわたしの家族です。 | kore wa watashi no kazoku desu.
父は医者で、母は教師です。 | chichi wa isha de, haha wa kyōshi desu.
わたしには兄が一人と妹が一人います。 | watashi ni wa ani ga hitori to imōto ga hitori imasu.
兄は背が高くて、妹はまだ小さいです。 | ani wa se ga takakute, imōto wa mada chiisai desu.
うちには猫が一匹います。 | uchi ni wa neko ga ippiki imasu.
猫の名前はモチです。 | neko no namae wa Mochi desu.
わたしは家族が大好きです。 | watashi wa kazoku ga daisuki desu.`,
  kafe: `
いらっしゃいませ！ご注文は何になさいますか？ | irasshaimase! gochūmon wa nani ni nasaimasu ka?
ミルクコーヒーを一つお願いします。 | miruku kōhī o hitotsu onegai shimasu.
ホットとアイス、どちらになさいますか？ | hotto to aisu, dochira ni nasaimasu ka?
アイスでお願いします。パンはありますか？ | aisu de onegai shimasu. pan wa arimasu ka?
はい、チョコレートパンとチーズパンがございます。 | hai, chokorēto pan to chīzu pan ga gozaimasu.
じゃあ、チーズパンをお願いします。 | jā, chīzu pan o onegai shimasu.
かしこまりました。少々お待ちください。 | kashikomarimashita. shōshō omachi kudasai.
ありがとうございます！ | arigatō gozaimasu!`,
  jalan: `
すみません、駅はどこですか？ | sumimasen, eki wa doko desu ka?
駅ですか？信号までまっすぐ行ってください。 | eki desu ka? shingō made massugu itte kudasai.
それから、右に曲がってください。 | sorekara, migi ni magatte kudasai.
ここから遠いですか？ | koko kara tōi desu ka?
いいえ、歩いて十分ぐらいです。 | iie, aruite juppun gurai desu.
駅は大きい銀行の隣にあります。 | eki wa ōkii ginkō no tonari ni arimasu.
どうもありがとうございます！ | dōmo arigatō gozaimasu!
どういたしまして。気をつけて行ってくださいね！ | dō itashimashite. ki o tsukete itte kudasai ne!`,
  pasar: `
ワティさんは毎週土曜日の朝、市場へ行きます。 | Wati-san wa maishū doyōbi no asa, ichiba e ikimasu.
野菜と果物と魚を買います。 | yasai to kudamono to sakana o kaimasu.
ワティさんは、市場のトマトはスーパーより安いと思っています。 | Wati-san wa, ichiba no tomato wa sūpā yori yasui to omotte imasu.
ワティさんはいつもまず値段を聞きます。 | Wati-san wa itsumo mazu nedan o kikimasu.
値段が高すぎたら、丁寧に値切ります。 | nedan ga takasugitara, teinei ni negirimasu.
果物屋さんは昔からの友達なので、よくりんごを一つおまけにもらいます。 | kudamonoya-san wa mukashi kara no tomodachi na node, yoku ringo o hitotsu omake ni moraimasu.
ワティさんはビニール袋を使いたくないので、自分のバッグを持って行きます。 | Wati-san wa binīru bukuro o tsukaitakunai node, jibun no baggu o motte ikimasu.`,
  festival: `
シンタ、今週末、何か予定ある？ | Shinta, konshūmatsu, nanika yotei aru?
まだ決めてない。どうして？ | mada kimete nai. dōshite?
京都で音楽フェスがあるんだ。一緒に行かない？ | Kyōto de ongaku fesu ga aru n da. issho ni ikanai?
楽しそう！でも、チケットって高いよね？ | tanoshisō! demo, chiketto tte takai yo ne?
金曜日より前に買えば、三十パーセント割引になるよ。 | kin'yōbi yori mae ni kaeba, sanjuppāsento waribiki ni naru yo.
いいね。電車で行く？それともバス？ | ii ne. densha de iku? soretomo basu?
速くて渋滞に巻き込まれないから、電車のほうがいいよ。 | hayakute jūtai ni makikomarenai kara, densha no hō ga ii yo.
賛成。今夜、わたしが宿を予約しておくね。 | sansei. kon'ya, watashi ga yado o yoyaku shite oku ne.
よかった！それなら、チケットはぼくが買うよ。 | yokatta! sore nara, chiketto wa boku ga kau yo.`,
  surat: `
ティカ、元気にしてる？ | Tika, genki ni shiteru?
京都に住んで、もう三か月が経ったよ。話したいことがたくさんあるんだ。 | Kyōto ni sunde, mō sankagetsu ga tatta yo. hanashitai koto ga takusan aru n da.
最初はまだ友達がいなかったから、さびしかった。 | saisho wa mada tomodachi ga inakatta kara, sabishikatta.
日本語も、思っていたより難しかった。 | nihongo mo, omotte ita yori muzukashikatta.
でも今は写真クラブに入っていて、メンバーがみんなすごく優しいの。 | demo ima wa shashin kurabu ni haitte ite, menbā ga minna sugoku yasashii no.
言葉を学ぶいちばんの方法は、地元の人と話すことだと思う。 | kotoba o manabu ichiban no hōhō wa, jimoto no hito to hanasu koto da to omou.
今でも時々インドネシア料理が恋しくなるよ。特にお母さんの手料理。 | ima demo tokidoki Indoneshia ryōri ga koishiku naru yo. toku ni okāsan no teryōri.
来月時間があったら、ぜひこっちに遊びに来てね！ | raigetsu jikan ga attara, zehi kotchi ni asobi ni kite ne!
わたしのお気に入りの場所に、いろいろ連れて行ってあげるね。 | watashi no okiniiri no basho ni, iroiro tsurete itte ageru ne.
心を込めて、マヤより。 | kokoro o komete, Maya yori.`,
  nenek: `
わたしが子どものころ、村にはまだ電気がありませんでした。 | watashi ga kodomo no koro, mura ni wa mada denki ga arimasen deshita.
毎晩、石油ランプの明かりで勉強していました。 | maiban, sekiyu ranpu no akari de benkyō shite imashita.
学校までは毎日一時間歩いて通っていました。 | gakkō made wa mainichi ichijikan aruite kayotte imashita.
テレビがなかったので、よく祖父の話を聞いたものです。 | terebi ga nakatta node, yoku sofu no hanashi o kiita mono desu.
今では、すべてが変わりました。 | ima de wa, subete ga kawarimashita.
孫たちはバイクで学校に行き、ノートパソコンで勉強しています。 | magotachi wa baiku de gakkō ni iki, nōto pasokon de benkyō shite imasu.
確かに今の生活は昔より楽になりましたが、みんなで集まることは少なくなりました。 | tashika ni ima no seikatsu wa mukashi yori raku ni narimashita ga, minna de atsumaru koto wa sukunaku narimashita.
ときどき、あの静かな夜が懐かしくなります。 | tokidoki, ano shizuka na yoru ga natsukashiku narimasu.
だから、毎週日曜日には家族全員を招いて、一緒に食事をします。 | dakara, maishū nichiyōbi ni wa kazoku zen'in o maneite, issho ni shokuji o shimasu.`,
  medsos: `
十六歳未満の若者のSNS利用は禁止されるべきでしょうか？ | jūrokusai miman no wakamono no esuenuesu riyō wa kinshi sareru beki deshō ka?
わたしは賛成です。夜遅くまでスマホを使って、睡眠不足になっている生徒が多いからです。 | watashi wa sansei desu. yoru osoku made sumaho o tsukatte, suimin busoku ni natte iru seito ga ōi kara desu.
そのご心配はよくわかりますが、禁止は解決策ではないと思います。 | sono goshinpai wa yoku wakarimasu ga, kinshi wa kaiketsusaku de wa nai to omoimasu.
わたしたちはSNSを、勉強や友達との連絡にも使っています。 | watashitachi wa esuenuesu o, benkyō ya tomodachi to no renraku ni mo tsukatte imasu.
では、具体的な提案はありますか？ | de wa, gutaiteki na teian wa arimasu ka?
学校でSNSとの賢い付き合い方を教えたほうがいいと思います。 | gakkō de esuenuesu to no kashikoi tsukiaikata o oshieta hō ga ii to omoimasu.
保護者も一緒に見守るなら、いい考えだと思います。 | hogosha mo issho ni mimamoru nara, ii kangae da to omoimasu.
つまり、お二人とも、禁止より教育のほうが大切だという意見ですね？ | tsumari, ofutari tomo, kinshi yori kyōiku no hō ga taisetsu da to iu iken desu ne?
はい。とはいえ、はっきりしたルールはやはり必要です。 | hai. to wa ie, hakkiri shita rūru wa yahari hitsuyō desu.`,
  iklim: `
今年の夏は、京都でこの五十年間で最も暑い夏として記録された。 | kotoshi no natsu wa, Kyōto de kono gojūnenkan de mottomo atsui natsu to shite kiroku sareta.
専門家によると、原因の一つは都心部の緑地の減少だという。 | senmonka ni yoru to, gen'in no hitotsu wa toshinbu no ryokuchi no genshō da to iu.
コンクリートやアスファルトは昼間に熱をため込み、夜になるとそれを放出する。 | konkurīto ya asufaruto wa hiruma ni netsu o tamekomi, yoru ni naru to sore o hōshutsu suru.
その結果、都心部の気温は郊外より数度高くなることがある。 | sono kekka, toshinbu no kion wa kōgai yori sūdo takaku naru koto ga aru.
この問題に対処するため、市は三年間で一万本の木を植える計画だ。 | kono mondai ni taisho suru tame, shi wa sannenkan de ichimanbon no ki o ueru keikaku da.
また、新しく建てられる建物の屋上は、植物で覆うか白く塗ることが義務づけられる。 | mata, atarashiku taterareru tatemono no okujō wa, shokubutsu de ōu ka shiroku nuru koto ga gimuzukerareru.
この計画を歓迎する市民もいるが、効果を疑う声もある。 | kono keikaku o kangei suru shimin mo iru ga, kōka o utagau koe mo aru.
ある店の店主は、新しい木が育つには何年もかかると話している。 | aru mise no tenshu wa, atarashii ki ga sodatsu ni wa nannen mo kakaru to hanashite iru.
研究者たちは、小さな取り組みでも継続すれば効果があるという点で一致している。 | kenkyūshatachi wa, chiisa na torikumi demo keizoku sureba kōka ga aru to iu ten de itchi shite iru.
この計画が成功するかどうかは、数年後にならなければわからない。 | kono keikaku ga seikō suru ka dō ka wa, sūnengo ni naranakereba wakaranai.`,
  kerja: `
昨年、京都のあるソフトウェア会社が週四日勤務制を試験的に導入した。 | sakunen, Kyōto no aru sofutowea gaisha ga shū yokka kinmusei o shikenteki ni dōnyū shita.
社員は月曜日から木曜日まで一日八時間働き、給料は減らされなかった。 | shain wa getsuyōbi kara mokuyōbi made ichinichi hachijikan hataraki, kyūryō wa herasarenakatta.
六か月後、その結果は多くの人を驚かせた。 | rokkagetsu go, sono kekka wa ōku no hito o odorokaseta.
生産性は下がらず、むしろわずかに上がった。 | seisansei wa sagarazu, mushiro wazuka ni agatta.
病気休暇を取る社員の数も、四分の一近く減った。 | byōki kyūka o toru shain no kazu mo, yonbun no ichi chikaku hetta.
それでも、すべての社員が恩恵を受けたわけではない。 | soredemo, subete no shain ga onkei o uketa wake de wa nai.
一部のチームは同じ量の仕事をより短い時間で終えなければならず、以前より強いストレスを感じるようになった。 | ichibu no chīmu wa onaji ryō no shigoto o yori mijikai jikan de oenakereba narazu, izen yori tsuyoi sutoresu o kanjiru yō ni natta.
そこで経営陣は、各チームが自分たちでスケジュールを決めてよいことにした。 | soko de keieijin wa, kaku chīmu ga jibuntachi de sukejūru o kimete yoi koto ni shita.
現在、市内のほかの企業も同様の制度の導入を検討している。 | genzai, shinai no hoka no kigyō mo dōyō no seido no dōnyū o kentō shite iru.
しかし専門家は、この制度がすべての職種に合うわけではないと注意を呼びかけている。 | shikashi senmonka wa, kono seido ga subete no shokushu ni au wake de wa nai to chūi o yobikakete iru.`,
};

export default texts;
