/** Teks bacaan C2, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsC2.ts. */
const texts: Record<string, string> = {
  jam: `
祖父留下的那座挂钟，在他辞世的那天夜里停摆了。 | zǔfù liúxià de nà zuò guàzhōng, zài tā císhì de nà tiān yèlǐ tíngbǎi le.
家里没有一个人敢去给它上发条，仿佛时间也理应暂且歇一歇。 | jiā lǐ méiyǒu yí ge rén gǎn qù gěi tā shàng fātiáo, fǎngfú shíjiān yě lǐyīng zànqiě xiē yi xiē.
祖父不善言辞；他的疼爱，都寄托在那些没人开口、他便默默修好的小物件上。 | zǔfù bú shàn yáncí; tā de téng'ài, dōu jìtuō zài nàxiē méi rén kāikǒu, tā biàn mòmò xiūhǎo de xiǎo wùjiàn shang.
掉了链子的自行车、腿松了的椅子、折了伞骨的雨伞：到了他手里，全都完好如初。 | diào le liànzi de zìxíngchē, tuǐ sōng le de yǐzi, zhé le sǎngǔ de yǔsǎn: dào le tā shǒu lǐ, quándōu wánhǎo rú chū.
直到他不在了，我才明白：修理东西，正是他诉说那些说不出口的话的方式。 | zhídào tā bú zài le, wǒ cái míngbai: xiūlǐ dōngxi, zhèng shì tā sùshuō nàxiē shuō bu chūkǒu de huà de fāngshì.
多年以后，我把那座钟带到了西安城郊一位年迈的钟表匠那里。 | duō nián yǐhòu, wǒ bǎ nà zuò zhōng dài dào le Xī'ān chéngjiāo yí wèi niánmài de zhōngbiǎojiàng nàlǐ.
他打开后盖，笑了笑，说机芯一点儿也没坏，只是需要上发条而已。 | tā dǎkāi hòugài, xiào le xiào, shuō jīxīn yìdiǎnr yě méi huài, zhǐshì xūyào shàng fātiáo éryǐ.
回家的路上，我心里有一种难以名状的感觉：一半是羞愧，一半是释然。 | huíjiā de lù shang, wǒ xīnli yǒu yì zhǒng nányǐ míngzhuàng de gǎnjué: yíbàn shì xiūkuì, yíbàn shì shìrán.
那天夜里，十年来头一回，那滴答声重新充满了客厅。 | nà tiān yèlǐ, shí nián lái tóu yì huí, nà dīdā shēng chóngxīn chōngmǎn le kètīng.
原来，有些悲伤并不是在等待被治愈，而只是在等待被允许重新走下去。 | yuánlái, yǒuxiē bēishāng bìng bú shì zài děngdài bèi zhìyù, ér zhǐshì zài děngdài bèi yǔnxǔ chóngxīn zǒu xiàqù.`,
  algoritma: `
每天早上，数以百万计的人打开手机，迎面而来的是据说专门为他们挑选的新闻、歌曲和商品。 | měi tiān zǎoshang, shù yǐ bǎiwàn jì de rén dǎkāi shǒujī, yíngmiàn ér lái de shì jùshuō zhuānmén wèi tāmen tiāoxuǎn de xīnwén, gēqǔ hé shāngpǐn.
这种便利如此顺滑，以至于我们很少追问：究竟是谁在做选择？ | zhè zhǒng biànlì rúcǐ shùnhuá, yǐzhìyú wǒmen hěn shǎo zhuīwèn: jiūjìng shì shéi zài zuò xuǎnzé?
推荐算法从不强迫；它只是把东西摆到我们面前，一遍又一遍，然后耐心地等待。 | tuījiàn suànfǎ cóng bù qiǎngpò; tā zhǐshì bǎ dōngxi bǎi dào wǒmen miànqián, yí biàn yòu yí biàn, ránhòu nàixīn de děngdài.
正因为它不强迫，它的影响才难以察觉，更谈不上抵抗。 | zhèng yīnwèi tā bù qiǎngpò, tā de yǐngxiǎng cái nányǐ chájué, gèng tán bu shàng dǐkàng.
为算法辩护的人认为，算法不过是反映了我们本来就有的喜好。 | wèi suànfǎ biànhù de rén rènwéi, suànfǎ búguò shì fǎnyìng le wǒmen běnlái jiù yǒu de xǐhào.
这种说法不无道理，却忽略了一点：喜好并非一成不变，而是不断被塑造的东西。 | zhè zhǒng shuōfǎ bù wú dàolǐ, què hūlüè le yì diǎn: xǐhào bìngfēi yìchéng-búbiàn, ér shì búduàn bèi sùzào de dōngxi.
那些反复呈现在我们眼前的东西，久而久之，就成了我们以为自己想要的东西。 | nàxiē fǎnfù chéngxiàn zài wǒmen yǎnqián de dōngxi, jiǔ ér jiǔ zhī, jiù chéng le wǒmen yǐwéi zìjǐ xiǎng yào de dōngxi.
这并不意味着自由意志已经消失，但它的回旋余地或许比我们想象的要小。 | zhè bìng bú yìwèizhe zìyóu yìzhì yǐjīng xiāoshī, dàn tā de huíxuán yúdì huòxǔ bǐ wǒmen xiǎngxiàng de yào xiǎo.
出路不在于拒绝技术，而在于要求它的运作方式公开透明。 | chūlù bú zàiyú jùjué jìshù, ér zàiyú yāoqiú tā de yùnzuò fāngshì gōngkāi tòumíng.
毕竟，倘若不知道选项清单是由谁排定的，选择的自由便几乎毫无意义。 | bìjìng, tǎngruò bù zhīdào xuǎnxiàng qīngdān shì yóu shéi páidìng de, xuǎnzé de zìyóu biàn jīhū háo wú yìyì.`,
  pidato: `
尊敬的各位部长、各位大使，女士们，先生们： | zūnjìng de gèwèi bùzhǎng, gèwèi dàshǐ, nǚshìmen, xiānshengmen:
能够为本次粮食安全国际会议致开幕辞，我深感荣幸。 | nénggòu wèi běn cì liángshí ānquán guójì huìyì zhì kāimùcí, wǒ shēn gǎn róngxìng.
首先，请允许我向数月来不辞辛劳、精心筹备的组委会表示衷心的感谢。 | shǒuxiān, qǐng yǔnxǔ wǒ xiàng shù yuè lái bù cí xīnláo, jīngxīn chóubèi de zǔwěihuì biǎoshì zhōngxīn de gǎnxiè.
尊敬的各位来宾，我们所面临的挑战是不分国界的。 | zūnjìng de gèwèi láibīn, wǒmen suǒ miànlín de tiǎozhàn shì bù fēn guójiè de.
世界某一地区的歉收，可能在短短几周之内推高地球另一端的面包价格。 | shìjiè mǒu yí dìqū de qiànshōu, kěnéng zài duǎnduǎn jǐ zhōu zhī nèi tuīgāo dìqiú lìng yì duān de miànbāo jiàgé.
因此，没有任何一个国家能够单独解决这一问题。 | yīncǐ, méiyǒu rènhé yí ge guójiā nénggòu dāndú jiějué zhè yí wèntí.
我们来到这里，不是为了相互指责，而是为了寻求共识。 | wǒmen láidào zhèlǐ, bú shì wèile xiānghù zhǐzé, ér shì wèile xúnqiú gòngshí.
我希望本次会议不会止步于一篇篇动听的演讲，而能催生切实、可衡量的承诺。 | wǒ xīwàng běn cì huìyì bú huì zhǐbù yú yì piānpiān dòngtīng de yǎnjiǎng, ér néng cuīshēng qièshí, kě héngliáng de chéngnuò.
历史不会记住我们在这个会场里说了什么，而会记住我们离开之后做了什么。 | lìshǐ bú huì jìzhu wǒmen zài zhège huìchǎng lǐ shuō le shénme, ér huì jìzhu wǒmen líkāi zhīhòu zuò le shénme.
现在，我宣布，本次会议正式开幕。 | xiànzài, wǒ xuānbù, běn cì huìyì zhèngshì kāimù.`,
  seminar: `
市政府计划拆除老市场大楼，改建成现代化的购物中心。两位对此有何看法？ | shì zhèngfǔ jìhuà chāichú lǎo shìchǎng dàlóu, gǎijiàn chéng xiàndàihuà de gòuwù zhōngxīn. liǎng wèi duì cǐ yǒu hé kànfǎ?
坦白说，那栋楼已经不安全了；屋顶漏水，结构上到处都有裂缝。 | tǎnbái shuō, nà dòng lóu yǐjīng bù ānquán le; wūdǐng lòushuǐ, jiégòu shang dàochù dōu yǒu lièfèng.
这一点我不否认，但建筑破损不能成为抹去一座城市记忆的理由。 | zhè yì diǎn wǒ bù fǒurèn, dàn jiànzhù pòsǔn bù néng chéngwéi mǒqù yí zuò chéngshì jìyì de lǐyóu.
恕我直言，记忆可撑不住要塌下来的屋顶。 | shù wǒ zhíyán, jìyì kě chēng bu zhù yào tā xiàlái de wūdǐng.
当然撑不住。正因如此，我主张的是修缮，而不是放任不管。 | dāngrán chēng bu zhù. zhèng yīn rúcǐ, wǒ zhǔzhāng de shì xiūshàn, ér bú shì fàngrèn bù guǎn.
可是，修缮难道不比新建要贵得多吗？ | kěshì, xiūshàn nándào bù bǐ xīnjiàn yào guì de duō ma?
通常是这样，不过从长远来看，成本往往没有想象的那么高。 | tōngcháng shì zhèyàng, búguò cóng chángyuǎn lái kàn, chéngběn wǎngwǎng méiyǒu xiǎngxiàng de nàme gāo.
再说，类似的购物中心到处都是，而那座市场却只有一个。 | zàishuō, lèisì de gòuwù zhōngxīn dàochù dōu shì, ér nà zuò shìchǎng què zhǐyǒu yí ge.
好吧，我承认修缮值得考虑，前提是那栋楼要继续作为市场活下去，而不只是变成一座博物馆。 | hǎo ba, wǒ chéngrèn xiūshàn zhíde kǎolǜ, qiántí shì nà dòng lóu yào jìxù zuòwéi shìchǎng huó xiàqù, ér bù zhǐshì biànchéng yí zuò bówùguǎn.
这么说来，我们似乎达成了共识：这件事关乎的不仅是一栋建筑，更是这座城市的灵魂。 | zhème shuō lái, wǒmen sìhū dáchéng le gòngshí: zhè jiàn shì guānhū de bù jǐn shì yí dòng jiànzhù, gèng shì zhè zuò chéngshì de línghún.`,
};

export default texts;
