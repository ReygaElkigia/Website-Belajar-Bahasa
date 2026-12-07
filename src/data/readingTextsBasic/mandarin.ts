/** Teks bacaan A1–B2 bahasa Mandarin, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
你好！我叫布迪。 | nǐ hǎo! wǒ jiào Bùdí.
我是印度尼西亚人。 | wǒ shì Yìndùníxīyà rén.
我住在泗水。 | wǒ zhù zài Sìshuǐ.
我是老师。 | wǒ shì lǎoshī.
我现在学习中文。 | wǒ xiànzài xuéxí Zhōngwén.
很高兴认识您！ | hěn gāoxìng rènshi nín!`,
  lina: `
今天是莉娜的生日。 | jīntiān shì Lìnà de shēngrì.
她七岁了。 | tā qī suì le.
她哥哥十岁。 | tā gēge shí suì.
家里有八个朋友。 | jiā lǐ yǒu bā ge péngyou.
他们一起吃一个大蛋糕。 | tāmen yìqǐ chī yí ge dà dàngāo.
莉娜收到了三个礼物。 | Lìnà shōudào le sān ge lǐwù.`,
  ani: `
这是我的家人。 | zhè shì wǒ de jiārén.
我爸爸是医生，我妈妈是老师。 | wǒ bàba shì yīshēng, wǒ māma shì lǎoshī.
我有一个哥哥和一个妹妹。 | wǒ yǒu yí ge gēge hé yí ge mèimei.
我哥哥很高，我妹妹还很小。 | wǒ gēge hěn gāo, wǒ mèimei hái hěn xiǎo.
我们有一只猫。 | wǒmen yǒu yì zhī māo.
我们的猫叫麻糬。 | wǒmen de māo jiào Máshǔ.
我爱我的家人。 | wǒ ài wǒ de jiārén.`,
  kafe: `
中午好！请问您要点什么？ | zhōngwǔ hǎo! qǐngwèn nín yào diǎn shénme?
请给我一杯牛奶咖啡。 | qǐng gěi wǒ yì bēi niúnǎi kāfēi.
要热的还是冰的？ | yào rè de háishi bīng de?
冰的吧。请问有面包吗？ | bīng de ba. qǐngwèn yǒu miànbāo ma?
有，有巧克力面包和奶酪面包。 | yǒu, yǒu qiǎokèlì miànbāo hé nǎilào miànbāo.
那我要一个奶酪面包。 | nà wǒ yào yí ge nǎilào miànbāo.
好的，请稍等。 | hǎo de, qǐng shāo děng.
谢谢！ | xièxie!`,
  jalan: `
请问，火车站在哪儿？ | qǐngwèn, huǒchēzhàn zài nǎr?
火车站吗？您一直往前走，走到红绿灯。 | huǒchēzhàn ma? nín yìzhí wǎng qián zǒu, zǒu dào hónglǜdēng.
然后往右拐。 | ránhòu wǎng yòu guǎi.
离这儿远吗？ | lí zhèr yuǎn ma?
不远，走路大概十分钟。 | bù yuǎn, zǒulù dàgài shí fēnzhōng.
火车站在一家大银行旁边。 | huǒchēzhàn zài yì jiā dà yínháng pángbiān.
太谢谢您了！ | tài xièxie nín le!
不客气。路上小心！ | bú kèqi. lùshang xiǎoxīn!`,
  pasar: `
每个星期六上午，瓦蒂阿姨都去市场。 | měi ge xīngqīliù shàngwǔ, Wǎdì āyí dōu qù shìchǎng.
她买蔬菜、水果和鱼。 | tā mǎi shūcài, shuǐguǒ hé yú.
她觉得市场的西红柿比超市的便宜。 | tā juéde shìchǎng de xīhóngshì bǐ chāoshì de piányi.
瓦蒂阿姨总是先问价格。 | Wǎdì āyí zǒngshì xiān wèn jiàgé.
如果价格太贵，她就很有礼貌地讲价。 | rúguǒ jiàgé tài guì, tā jiù hěn yǒu lǐmào de jiǎngjià.
卖水果的是她的老朋友，所以常常白送她一个苹果。 | mài shuǐguǒ de shì tā de lǎo péngyou, suǒyǐ chángcháng báisòng tā yí ge píngguǒ.
瓦蒂阿姨自己带袋子，因为她不想用塑料袋。 | Wǎdì āyí zìjǐ dài dàizi, yīnwèi tā bù xiǎng yòng sùliàodài.`,
  festival: `
辛塔，这个周末你有什么安排吗？ | Xīntǎ, zhège zhōumò nǐ yǒu shénme ānpái ma?
还没有。怎么了？ | hái méiyǒu. zěnme le?
西安有个音乐节。我们一起去怎么样？ | Xī'ān yǒu ge yīnyuèjié. wǒmen yìqǐ qù zěnmeyàng?
听起来很好玩！不过票很贵吧？ | tīng qǐlái hěn hǎowán! búguò piào hěn guì ba?
要是我们星期五以前买，能便宜百分之三十。 | yàoshi wǒmen xīngqīwǔ yǐqián mǎi, néng piányi bǎi fēn zhī sānshí.
好啊。我们坐火车还是坐大巴？ | hǎo a. wǒmen zuò huǒchē háishi zuò dàbā?
最好坐火车，因为火车更快，也不会堵车。 | zuìhǎo zuò huǒchē, yīnwèi huǒchē gèng kuài, yě bú huì dǔchē.
同意。我今天晚上就订住的地方。 | tóngyì. wǒ jīntiān wǎnshang jiù dìng zhù de dìfang.
太好了！那我来买票吧。 | tài hǎo le! nà wǒ lái mǎi piào ba.`,
  surat: `
蒂卡，你好吗？ | Dìkǎ, nǐ hǎo ma?
我在西安已经住了三个月了，想跟你聊聊我的生活。 | wǒ zài Xī'ān yǐjīng zhù le sān ge yuè le, xiǎng gēn nǐ liáoliao wǒ de shēnghuó.
刚开始，我觉得很孤单，因为还没有朋友。 | gāng kāishǐ, wǒ juéde hěn gūdān, yīnwèi hái méiyǒu péngyou.
中文也比我想的难。 | Zhōngwén yě bǐ wǒ xiǎng de nán.
不过现在我参加了一个摄影俱乐部，里面的人都很友好。 | búguò xiànzài wǒ cānjiā le yí ge shèyǐng jùlèbù, lǐmiàn de rén dōu hěn yǒuhǎo.
我觉得，学语言最好的办法就是跟当地人聊天。 | wǒ juéde, xué yǔyán zuì hǎo de bànfǎ jiù shì gēn dāngdì rén liáotiān.
有时候我还是很想念印尼菜，特别是我妈妈做的菜。 | yǒu shíhou wǒ háishi hěn xiǎngniàn Yìnní cài, tèbié shì wǒ māma zuò de cài.
如果你下个月有空，就来这儿玩吧！ | rúguǒ nǐ xià ge yuè yǒu kòng, jiù lái zhèr wán ba!
我会带你去我最喜欢的地方。 | wǒ huì dài nǐ qù wǒ zuì xǐhuan de dìfang.
想你的玛雅。 | xiǎng nǐ de Mǎyǎ.`,
  nenek: `
我小时候，我们村里还没有电。 | wǒ xiǎoshíhou, wǒmen cūn lǐ hái méiyǒu diàn.
每天晚上，我们都点着油灯学习。 | měi tiān wǎnshang, wǒmen dōu diǎnzhe yóudēng xuéxí.
那时候我每天要走一个小时的路去上学。 | nà shíhou wǒ měi tiān yào zǒu yí ge xiǎoshí de lù qù shàngxué.
我们没有电视，所以常常听爷爷讲故事。 | wǒmen méiyǒu diànshì, suǒyǐ chángcháng tīng yéye jiǎng gùshi.
现在一切都变了。 | xiànzài yíqiè dōu biàn le.
我的孙子孙女坐摩托车上学，用笔记本电脑学习。 | wǒ de sūnzi sūnnǚ zuò mótuōchē shàngxué, yòng bǐjìběn diànnǎo xuéxí.
现在的生活确实更方便了，但是人们聚在一起的时候更少了。 | xiànzài de shēnghuó quèshí gèng fāngbiàn le, dànshì rénmen jù zài yìqǐ de shíhou gèng shǎo le.
有时候，我很怀念那些安静的夜晚。 | yǒu shíhou, wǒ hěn huáiniàn nàxiē ānjìng de yèwǎn.
所以，每个星期天我都请全家人一起吃饭。 | suǒyǐ, měi ge xīngqītiān wǒ dōu qǐng quán jiā rén yìqǐ chīfàn.`,
  medsos: `
是否应该禁止未满十六岁的青少年使用社交媒体？ | shìfǒu yīnggāi jìnzhǐ wèi mǎn shíliù suì de qīngshàonián shǐyòng shèjiāo méitǐ?
我认为应该。我的很多学生因为玩手机玩到深夜，睡眠不足。 | wǒ rènwéi yīnggāi. wǒ de hěn duō xuésheng yīnwèi wán shǒujī wán dào shēnyè, shuìmián bùzú.
我理解您的担心，但是禁止并不是解决办法。 | wǒ lǐjiě nín de dānxīn, dànshì jìnzhǐ bìng bú shì jiějué bànfǎ.
我们也用社交媒体学习，和朋友交流。 | wǒmen yě yòng shèjiāo méitǐ xuéxí, hé péngyou jiāoliú.
那么，你的建议是什么呢？ | nàme, nǐ de jiànyì shì shénme ne?
我觉得学校最好教我们如何明智地使用社交媒体。 | wǒ juéde xuéxiào zuìhǎo jiāo wǒmen rúhé míngzhì de shǐyòng shèjiāo méitǐ.
这个主意不错，只要家长也一起监督。 | zhège zhǔyi búcuò, zhǐyào jiāzhǎng yě yìqǐ jiāndū.
所以，两位都同意教育比禁止更重要吗？ | suǒyǐ, liǎng wèi dōu tóngyì jiàoyù bǐ jìnzhǐ gèng zhòngyào ma?
是的，尽管明确的规则仍然是必要的。 | shì de, jǐnguǎn míngquè de guīzé réngrán shì bìyào de.`,
  iklim: `
今年夏天被记录为西安五十年来最热的夏天。 | jīnnián xiàtiān bèi jìlù wéi Xī'ān wǔshí nián lái zuì rè de xiàtiān.
专家认为，原因之一是市中心的绿地越来越少。 | zhuānjiā rènwéi, yuányīn zhī yī shì shì zhōngxīn de lǜdì yuè lái yuè shǎo.
混凝土和沥青白天吸收热量，晚上再释放出来。 | hùnníngtǔ hé lìqīng báitiān xīshōu rèliàng, wǎnshang zài shìfàng chūlái.
因此，市中心的温度可能比郊区高好几度。 | yīncǐ, shì zhōngxīn de wēndù kěnéng bǐ jiāoqū gāo hǎo jǐ dù.
为了解决这个问题，市政府计划在三年内种植一万棵树。 | wèile jiějué zhège wèntí, shì zhèngfǔ jìhuà zài sān nián nèi zhòngzhí yí wàn kē shù.
此外，按照新规定，新建筑的屋顶必须种上植物或者涂成白色。 | cǐwài, ànzhào xīn guīdìng, xīn jiànzhù de wūdǐng bìxū zhòng shang zhíwù huòzhě tú chéng báisè.
一些市民很欢迎这个计划，但也有人怀疑它的效果。 | yìxiē shìmín hěn huānyíng zhège jìhuà, dàn yě yǒu rén huáiyí tā de xiàoguǒ.
一位店主表示，新种的树需要很多年才能长大。 | yí wèi diànzhǔ biǎoshì, xīn zhòng de shù xūyào hěn duō nián cái néng zhǎngdà.
研究人员一致认为，只要坚持下去，即使是小小的措施也能起作用。 | yánjiū rényuán yízhì rènwéi, zhǐyào jiānchí xiàqù, jíshǐ shì xiǎoxiǎo de cuòshī yě néng qǐ zuòyòng.
这个计划能否成功，要等几年以后才能看出来。 | zhège jìhuà néngfǒu chénggōng, yào děng jǐ nián yǐhòu cái néng kàn chūlái.`,
  kerja: `
去年，西安一家软件公司尝试了每周工作四天的制度。 | qùnián, Xī'ān yì jiā ruǎnjiàn gōngsī chángshì le měi zhōu gōngzuò sì tiān de zhìdù.
员工从星期一到星期四每天工作八小时，工资不减。 | yuángōng cóng xīngqīyī dào xīngqīsì měi tiān gōngzuò bā xiǎoshí, gōngzī bù jiǎn.
六个月后，结果让很多人感到意外。 | liù ge yuè hòu, jiéguǒ ràng hěn duō rén gǎndào yìwài.
工作效率不但没有下降，反而略有提高。 | gōngzuò xiàolǜ búdàn méiyǒu xiàjiàng, fǎn'ér lüè yǒu tígāo.
请病假的员工人数也减少了将近四分之一。 | qǐng bìngjià de yuángōng rénshù yě jiǎnshǎo le jiāngjìn sì fēn zhī yī.
尽管如此，并不是所有员工都觉得自己受益。 | jǐnguǎn rúcǐ, bìng bú shì suǒyǒu yuángōng dōu juéde zìjǐ shòuyì.
有些团队必须在更短的时间内完成同样的工作，因此感到压力更大。 | yǒuxiē tuánduì bìxū zài gèng duǎn de shíjiān nèi wánchéng tóngyàng de gōngzuò, yīncǐ gǎndào yālì gèng dà.
后来，管理层决定让每个团队自己安排工作时间。 | hòulái, guǎnlǐcéng juédìng ràng měi ge tuánduì zìjǐ ānpái gōngzuò shíjiān.
现在，这座城市的其他公司也在考虑类似的制度。 | xiànzài, zhè zuò chéngshì de qítā gōngsī yě zài kǎolǜ lèisì de zhìdù.
然而，专家提醒说，这种制度并不适合所有类型的工作。 | rán'ér, zhuānjiā tíxǐng shuō, zhè zhǒng zhìdù bìng bú shìhé suǒyǒu lèixíng de gōngzuò.`,
};

export default texts;
