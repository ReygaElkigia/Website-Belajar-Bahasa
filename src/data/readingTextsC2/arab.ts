/** Teks bacaan C2, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsC2.ts. */
const texts: Record<string, string> = {
  jam: `
توقّفت ساعة الحائط التي تركها لي جدّي عن الدقّ في الليلة التي انتقل فيها إلى رحمة الله. | tawaqqafat sāʿat al-ḥāʾiṭ allatī tarakahā lī jaddī ʿan ad-daqq fī al-layla allatī intaqala fīhā ilā raḥmat Allāh.
لم يجرؤ أحد في البيت على تعبئتها من جديد، كأنّ الزمن نفسه كان يستحقّ أن يستريح قليلًا. | lam yajruʾ aḥad fī al-bayt ʿalā taʿbiʾatihā min jadīd, ka-anna az-zaman nafsahu kāna yastaḥiqqu an yastarīḥa qalīlan.
لم يكن جدّي رجلًا يُحسن الكلام؛ كان يودِع حنانه في أشياء صغيرة يصلحها دون أن يطلب منه أحد. | lam yakun jaddī rajulan yuḥsinu al-kalām; kāna yūdiʿu ḥanānahu fī ashyāʾ ṣaghīra yuṣliḥuhā dūna an yaṭluba minhu aḥad.
درّاجة انفلتت سلسلتها، وكرسيّ تخلخلت قوائمه، ومظلّة انكسرت أضلاعها: كلّها كانت تعود سليمة بين يديه. | darrāja infalatat silsilatuhā, wa-kursī takhalkhalat qawāʾimuhu, wa-miẓalla inkasarat aḍlāʿuhā: kulluhā kānat taʿūdu salīma bayna yadayh.
ولم أدرك إلا بعد رحيله أنّ الإصلاح كان طريقته في قول ما عجز لسانه عن قوله. | wa-lam udrik illā baʿda raḥīlihi anna al-iṣlāḥ kāna ṭarīqatahu fī qawl mā ʿajiza lisānuhu ʿan qawlih.
وبعد سنوات، حملتُ الساعة إلى ساعاتيّ عجوز في أطراف القاهرة. | wa-baʿda sanawāt, ḥamaltu as-sāʿa ilā sāʿātī ʿajūz fī aṭrāf al-Qāhira.
فتح غطاءها، وابتسم، ثم قال إنّ آليّتها ليست معطّلة على الإطلاق، وإنها لا تحتاج إلا إلى تعبئة. | fataḥa ghiṭāʾahā, wa-btasama, thumma qāla inna āliyyatahā laysat muʿaṭṭala ʿalā al-iṭlāq, wa-innahā lā taḥtāju illā ilā taʿbiʾa.
عدتُ إلى البيت بشعور يصعب أن أجد له اسمًا، نصفه خجل ونصفه ارتياح. | ʿudtu ilā al-bayt bi-shuʿūr yaṣʿubu an ajida lahu isman, niṣfuhu khajal wa-niṣfuhu irtiyāḥ.
وفي تلك الليلة، ولأول مرة منذ عشر سنوات، عادت دقّاتها تملأ غرفة المعيشة. | wa-fī tilka al-layla, wa-li-awwal marra mundhu ʿashr sanawāt, ʿādat daqqātuhā tamlaʾu ghurfat al-maʿīsha.
فثمّة أحزان، كما تبيّن لي، لا تنتظر أن تُشفى، بل تنتظر فقط أن يُؤذن لها بأن تمضي من جديد. | fa-thammata aḥzān, kamā tabayyana lī, lā tantaẓiru an tushfā, bal tantaẓiru faqaṭ an yuʾdhana lahā bi-an tamḍiya min jadīd.`,
  algoritma: `
في كل صباح، يفتح ملايين الناس هواتفهم فتُعرض عليهم أخبار وأغانٍ وسلع يُقال إنها اختيرت لهم خصيصًا. | fī kull ṣabāḥ, yaftaḥu malāyīn an-nās hawātifahum fa-tuʿraḍu ʿalayhim akhbār wa-aghānin wa-silaʿ yuqālu innahā ukhtīrat lahum khiṣṣīṣan.
وهذه الراحة سلسة إلى حدّ أننا قلّما نتساءل عمّن يختار في الحقيقة. | wa-hādhihi ar-rāḥa salisa ilā ḥaddi annanā qallamā natasāʾalu ʿamman yakhtāru fī al-ḥaqīqa.
فخوارزمية التوصية لا تُكره أحدًا؛ إنها تعرض فحسب، وتكرّر، وتنتظر بصبر. | fa-khawārizmiyyat at-tawṣiya lā tukrihu aḥadan; innahā taʿriḍu faḥasb, wa-tukarriru, wa-tantaẓiru bi-ṣabr.
وبالتحديد لأنها لا تُكره أحدًا، يصعب الانتباه إلى تأثيرها، فضلًا عن مقاومته. | wa-bi-t-taḥdīd li-annahā lā tukrihu aḥadan, yaṣʿubu al-intibāh ilā taʾthīrihā, faḍlan ʿan muqāwamatih.
ويرى المدافعون عنها أنها لا تفعل سوى أن تعكس أذواقًا نملكها أصلًا. | wa-yarā al-mudāfiʿūn ʿanhā annahā lā tafʿalu siwā an taʿkisa adhwāqan namlikuhā aṣlan.
في هذه الحجة شيء من الصحة، لكنها تغفل أمرًا واحدًا: فالذوق ليس شيئًا جامدًا، بل هو شيء يُعاد تشكيله باستمرار. | fī hādhihi al-ḥujja shayʾ min aṣ-ṣiḥḥa, lākinnahā tughfilu amran wāḥidan: fa-dh-dhawq laysa shayʾan jāmidan, bal huwa shayʾ yuʿādu tashkīluhu bi-stimrār.
فما يُعرض علينا مرارًا وتكرارًا يصبح شيئًا فشيئًا ما نظنّ أننا نريده. | fa-mā yuʿraḍu ʿalaynā mirāran wa-tikrāran yuṣbiḥu shayʾan fa-shayʾan mā naẓunnu annanā nurīduh.
ولا يعني ذلك أن الإرادة الحرة قد تلاشت، لكنّ مجالها ربما كان أضيق مما نحسب. | wa-lā yaʿnī dhālika anna al-irāda al-ḥurra qad talāshat, lākinna majālahā rubbamā kāna aḍyaq mimmā naḥsab.
والمخرج ليس في رفض التكنولوجيا، بل في المطالبة بالشفافية بشأن طريقة عملها. | wa-l-makhraj laysa fī rafḍ at-tiknūlūjiyā, bal fī al-muṭālaba bi-sh-shafāfiyya bi-shaʾn ṭarīqat ʿamalihā.
إذ لا تكاد حرية الاختيار تعني شيئًا إذا كنا لا نعرف من يضع قائمة الخيارات. | idh lā takādu ḥurriyyat al-ikhtiyār taʿnī shayʾan idhā kunnā lā naʿrifu man yaḍaʿu qāʾimat al-khiyārāt.`,
  pidato: `
أصحاب المعالي الوزراء، أصحاب السعادة السفراء، الحضور الكرام. | aṣḥāb al-maʿālī al-wuzarāʾ, aṣḥāb as-saʿāda as-sufarāʾ, al-ḥuḍūr al-kirām.
إنه لشرف كبير لي أن أفتتح هذا المؤتمر الدولي حول الأمن الغذائي. | innahu la-sharaf kabīr lī an aftatiḥa hādhā al-muʾtamar ad-dawlī ḥawla al-amn al-ghidhāʾī.
واسمحوا لي بدايةً أن أتوجّه بالشكر إلى اللجنة المنظِّمة التي عملت بلا كلل طوال أشهر. | wa-smaḥū lī bidāyatan an atawajjaha bi-sh-shukr ilā al-lajna al-munaẓẓima allatī ʿamilat bi-lā kalal ṭawāla ashhur.
أيها الحضور الكرام، إن التحديات التي نواجهها لا تعرف حدودًا. | ayyuhā al-ḥuḍūr al-kirām, inna at-taḥaddiyāt allatī nuwājihuhā lā taʿrifu ḥudūdan.
فإخفاق موسم الحصاد في بقعة من العالم قد يرفع أسعار الخبز في بقعة أخرى في غضون أسابيع. | fa-ikhfāq mawsim al-ḥaṣād fī buqʿa min al-ʿālam qad yarfaʿu asʿār al-khubz fī buqʿa ukhrā fī ghuḍūn asābīʿ.
ولذلك، لا يمكن لأي دولة أن تحلّ هذه المشكلة بمفردها. | wa-li-dhālika, lā yumkinu li-ayy dawla an taḥulla hādhihi al-mushkila bi-mufradihā.
لم نأتِ إلى هنا لنتبادل الاتهامات، بل لنبحث عن أرضية مشتركة. | lam naʾti ilā hunā li-natabādala al-ittihāmāt, bal li-nabḥatha ʿan arḍiyya mushtaraka.
وآمل ألّا ينتهي هذا المؤتمر مجرد مجموعة من الخطب البليغة، بل أن يثمر التزامات ملموسة وقابلة للقياس. | wa-āmulu allā yantahiya hādhā al-muʾtamar mujarrad majmūʿa min al-khuṭab al-balīgha, bal an yuthmira iltizāmāt malmūsa wa-qābila li-l-qiyās.
فالتاريخ لن يذكر ما نقوله في هذه القاعة، بل ما نفعله بعد أن نغادرها. | fa-t-tārīkh lan yadhkura mā naqūluhu fī hādhihi al-qāʿa, bal mā nafʿaluhu baʿda an nughādirahā.
وعلى بركة الله، أعلن افتتاح أعمال هذا المؤتمر رسميًا. | wa-ʿalā barakat Allāh, uʿlinu iftitāḥ aʿmāl hādhā al-muʾtamar rasmiyyan.`,
  seminar: `
تعتزم بلدية المدينة هدم مبنى السوق القديم واستبداله بمركز تسوّق حديث. ما رأي ضيفينا الكريمين؟ | taʿtazimu baladiyyat al-madīna hadm mabnā as-sūq al-qadīm wa-stibdālahu bi-markaz tasawwuq ḥadīth. mā raʾy ḍayfaynā al-karīmayn?
بصراحة، لم يعد المبنى آمنًا؛ فسقفه يسرّب الماء، وهيكله متصدّع في مواضع كثيرة. | bi-ṣarāḥa, lam yaʿud al-mabnā āminan; fa-saqfuhu yusarribu al-māʾ, wa-haykaluhu mutaṣaddiʿ fī mawāḍiʿ kathīra.
لا أنكر ذلك، لكنّ تضرّر المبنى ليس مبرّرًا لمحو ذاكرة مدينة بأكملها. | lā unkiru dhālika, lākinna taḍarrur al-mabnā laysa mubarriran li-maḥw dhākirat madīna bi-akmalihā.
مع كامل احترامي، الذاكرة لا تستطيع أن تسند سقفًا ينهار. | maʿa kāmil iḥtirāmī, adh-dhākira lā tastaṭīʿu an tasnuda saqfan yanhār.
بالطبع لا. ولهذا بالذات أقترح الترميم، لا تركه للإهمال. | bi-ṭ-ṭabʿ lā. wa-li-hādhā bi-dh-dhāt aqtariḥu at-tarmīm, lā tarkahu li-l-ihmāl.
ألا يكلّف الترميم أكثر بكثير من بناء مبنى جديد؟ | a-lā yukallifu at-tarmīm akthar bi-kathīr min bināʾ mabnā jadīd?
عادةً نعم، وإن كانت تكلفته على المدى البعيد كثيرًا ما تكون أقل مما يُتصوَّر. | ʿādatan naʿam, wa-in kānat taklifatuhu ʿalā al-madā al-baʿīd kathīran mā takūnu aqall mimmā yutaṣawwar.
ثم إنّ مراكز التسوق المماثلة موجودة في كل مكان، أما ذلك السوق فهو واحد لا ثاني له. | thumma inna marākiz at-tasawwuq al-mumāthila mawjūda fī kull makān, ammā dhālika as-sūq fa-huwa wāḥid lā thāniya lah.
حسنًا، أعترف بأن الترميم جدير بالدراسة، شريطة أن يبقى المبنى حيًّا بوصفه سوقًا، لا أن يتحوّل إلى مجرد متحف. | ḥasanan, aʿtarifu bi-anna at-tarmīm jadīr bi-d-dirāsa, sharīṭata an yabqā al-mabnā ḥayyan bi-waṣfihi sūqan, lā an yataḥawwala ilā mujarrad matḥaf.
إذن، يبدو أننا متفقون على أن ما على المحكّ ليس مجرد مبنى، بل روح هذه المدينة أيضًا. | idhan, yabdū annanā muttafiqūn ʿalā anna mā ʿalā al-miḥakk laysa mujarrad mabnā, bal rūḥ hādhihi al-madīna ayḍan.`,
};

export default texts;
