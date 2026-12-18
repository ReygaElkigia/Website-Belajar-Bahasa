/** Teks bacaan A1–B2 bahasa Arab, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
مرحبا! اسمي بودي. | marḥaban! ismī Būdī.
أنا من إندونيسيا. | anā min Indūnīsiyā.
أسكن في سورابايا. | askunu fī Sūrābāyā.
أنا معلم. | anā muʿallim.
الآن أتعلم اللغة العربية. | al-āna ataʿallamu al-lugha al-ʿarabiyya.
تشرفت بمعرفتك! | tasharraftu bi-maʿrifatik!`,
  lina: `
اليوم عيد ميلاد لينا. | al-yawm ʿīd mīlād Līnā.
عمرها سبع سنوات. | ʿumruhā sabʿ sanawāt.
أخوها الكبير عمره عشر سنوات. | akhūhā al-kabīr ʿumruhu ʿashr sanawāt.
في البيت ثمانية أصدقاء. | fī al-bayt thamāniyat aṣdiqāʾ.
هم يأكلون كعكة كبيرة واحدة. | hum yaʾkulūna kaʿka kabīra wāḥida.
تحصل لينا على ثلاث هدايا. | taḥṣulu Līnā ʿalā thalāth hadāyā.`,
  ani: `
هذه عائلتي. | hādhihi ʿāʾilatī.
أبي طبيب، وأمي معلمة. | abī ṭabīb, wa-ummī muʿallima.
عندي أخ كبير وأخت صغيرة. | ʿindī akh kabīr wa-ukht ṣaghīra.
أخي طويل، وأختي ما زالت صغيرة. | akhī ṭawīl, wa-ukhtī mā zālat ṣaghīra.
عندنا قطة. | ʿindanā qiṭṭa.
اسم قطتنا موتشي. | ism qiṭṭatinā Mūtshī.
أحب عائلتي. | uḥibbu ʿāʾilatī.`,
  kafe: `
أهلا وسهلا! ماذا تحبين أن تطلبي؟ | ahlan wa-sahlan! mādhā tuḥibbīna an taṭlubī?
أريد فنجان قهوة بالحليب، من فضلك. | urīdu finjān qahwa bi-l-ḥalīb, min faḍlak.
ساخنة أم باردة؟ | sākhina am bārida?
باردة، من فضلك. هل عندكم خبز؟ | bārida, min faḍlak. hal ʿindakum khubz?
نعم، عندنا خبز بالشوكولاتة وخبز بالجبن. | naʿam, ʿindanā khubz bi-sh-shūkūlāta wa-khubz bi-l-jubn.
سآخذ خبزا بالجبن إذن. | sa-ākhudhu khubzan bi-l-jubn idhan.
حسنا. انتظري قليلا من فضلك. | ḥasanan. intaẓirī qalīlan min faḍlik.
شكرا! | shukran!`,
  jalan: `
عفوا، أين المحطة من فضلك؟ | ʿafwan, ayna al-maḥaṭṭa min faḍlik?
المحطة؟ امش إلى الأمام حتى إشارة المرور. | al-maḥaṭṭa? imshi ilā al-amām ḥattā ishārat al-murūr.
ثم انعطف يمينا. | thumma inʿaṭif yamīnan.
هل هي بعيدة عن هنا؟ | hal hiya baʿīda ʿan hunā?
لا، حوالي عشر دقائق مشيا. | lā, ḥawālī ʿashr daqāʾiq mashyan.
المحطة بجانب بنك كبير. | al-maḥaṭṭa bi-jānib bank kabīr.
شكرا جزيلا! | shukran jazīlan!
العفو. مع السلامة! | al-ʿafw. maʿa as-salāma!`,
  pasar: `
كل يوم سبت صباحا، تذهب السيدة واتي إلى السوق. | kulla yawmi sabtin ṣabāḥan, tadhhabu as-sayyida Wātī ilā as-sūq.
تشتري الخضار والفواكه والسمك. | tashtarī al-khuḍār wa-l-fawākih wa-s-samak.
في رأيها، الطماطم في السوق أرخص منها في السوبرماركت. | fī raʾyihā, aṭ-ṭamāṭim fī as-sūq arkhaṣ minhā fī as-sūbarmārkit.
تسأل السيدة واتي دائما عن السعر أولا. | tasʾalu as-sayyida Wātī dāʾiman ʿan as-siʿr awwalan.
إذا كان السعر غاليا جدا، تفاصل بأدب. | idhā kāna as-siʿr ghāliyan jiddan, tufāṣilu bi-adab.
بائع الفواكه صديقها القديم، لذلك تحصل كثيرا على تفاحة مجانية. | bāʾiʿ al-fawākih ṣadīquhā al-qadīm, li-dhālika taḥṣulu kathīran ʿalā tuffāḥa majjāniyya.
تحمل السيدة واتي حقيبتها الخاصة لأنها لا تريد استخدام الأكياس البلاستيكية. | taḥmilu as-sayyida Wātī ḥaqībatahā al-khāṣṣa li-annahā lā turīdu istikhdām al-akyās al-blāstīkiyya.`,
  festival: `
سينتا، هل عندك خطط لنهاية هذا الأسبوع؟ | Sīntā, hal ʿindaki khiṭaṭ li-nihāyat hādhā al-usbūʿ?
ليس بعد. لماذا؟ | laysa baʿd. limādhā?
هناك مهرجان موسيقي في القاهرة. ما رأيك أن نذهب معا؟ | hunāka mahrajān mūsīqī fī al-Qāhira. mā raʾyuki an nadhhaba maʿan?
يبدو ممتعا! لكن التذاكر غالية، أليس كذلك؟ | yabdū mumtiʿan! lākinna at-tadhākir ghāliya, a-laysa kadhālik?
إذا اشتريناها قبل يوم الجمعة، نحصل على خصم ثلاثين في المئة. | idhā ishtaraynāhā qabla yawm al-jumuʿa, naḥṣulu ʿalā khaṣm thalāthīn fī al-miʾa.
حسنا. نسافر بالقطار أم بالحافلة؟ | ḥasanan. nusāfiru bi-l-qiṭār am bi-l-ḥāfila?
القطار أفضل، لأنه أسرع ولا يعلق في الزحام. | al-qiṭār afḍal, li-annahu asraʿ wa-lā yaʿlaqu fī az-ziḥām.
موافقة. سأحجز مكانا للإقامة الليلة. | muwāfiqa. sa-aḥjizu makānan li-l-iqāma al-layla.
رائع! إذن أنا سأشتري التذاكر. | rāʾiʿ! idhan anā sa-ashtarī at-tadhākir.`,
  surat: `
مرحبا يا تيكا، كيف حالك؟ | marḥaban yā Tīkā, kayfa ḥāluki?
أعيش في القاهرة منذ ثلاثة أشهر، وأريد أن أحكي لك عن حياتي هنا. | aʿīshu fī al-Qāhira mundhu thalāthat ashhur, wa-urīdu an aḥkiya laki ʿan ḥayātī hunā.
في البداية شعرت بالوحدة لأنه لم يكن عندي أصدقاء بعد. | fī al-bidāya shaʿartu bi-l-waḥda li-annahu lam yakun ʿindī aṣdiqāʾ baʿd.
وكانت اللغة أيضا أصعب مما توقعت. | wa-kānat al-lugha ayḍan aṣʿab mimmā tawaqqaʿtu.
لكنني انضممت الآن إلى نادي التصوير، وأعضاؤه ودودون جدا. | lākinnanī inḍamamtu al-āna ilā nādī at-taṣwīr, wa-aʿḍāʾuhu wadūdūn jiddan.
في رأيي، أفضل طريقة لتعلم اللغة هي التحدث مع أهل البلد. | fī raʾyī, afḍal ṭarīqa li-taʿallum al-lugha hiya at-taḥadduth maʿa ahl al-balad.
أحيانا ما زلت أشتاق إلى الطعام الإندونيسي، وخاصة طبخ أمي. | aḥyānan mā ziltu ashtāqu ilā aṭ-ṭaʿām al-indūnīsī, wa-khāṣṣatan ṭabkh ummī.
إذا كان عندك وقت في الشهر القادم، تعالي إلى هنا! | idhā kāna ʿindaki waqt fī ash-shahr al-qādim, taʿālay ilā hunā!
سآخذك إلى أماكني المفضلة. | sa-ākhudhuki ilā amākinī al-mufaḍḍala.
مع محبتي، مايا. | maʿa maḥabbatī, Māyā.`,
  nenek: `
عندما كنت صغيرة، لم تكن في قريتنا كهرباء. | ʿindamā kuntu ṣaghīra, lam takun fī qaryatinā kahrabāʾ.
كل ليلة، كنا ندرس على ضوء مصباح الزيت. | kulla layla, kunnā nadrusu ʿalā ḍawʾ miṣbāḥ az-zayt.
كنت أمشي ساعة كاملة إلى المدرسة. | kuntu amshī sāʿa kāmila ilā al-madrasa.
لم يكن عندنا تلفزيون، لذلك كنا نستمع كثيرا إلى حكايات جدي. | lam yakun ʿindanā tilfizyūn, li-dhālika kunnā nastamiʿu kathīran ilā ḥikāyāt jaddī.
الآن تغير كل شيء. | al-āna taghayyara kull shayʾ.
أحفادي يذهبون إلى المدرسة بالدراجة النارية ويدرسون على الحاسوب المحمول. | aḥfādī yadhhabūna ilā al-madrasa bi-d-darrāja an-nāriyya wa-yadrusūna ʿalā al-ḥāsūb al-maḥmūl.
الحياة أسهل الآن فعلا، لكن الناس صاروا يجتمعون أقل من قبل. | al-ḥayā ashal al-āna fiʿlan, lākinna an-nās ṣārū yajtamiʿūna aqall min qabl.
أحيانا أشتاق إلى تلك الليالي الهادئة. | aḥyānan ashtāqu ilā tilka al-layālī al-hādiʾa.
لذلك أدعو العائلة كلها كل يوم أحد لنأكل معا. | li-dhālika adʿū al-ʿāʾila kullahā kulla yawm aḥad li-naʾkula maʿan.`,
  medsos: `
هل يجب منع المراهقين دون السادسة عشرة من استخدام وسائل التواصل الاجتماعي؟ | hal yajibu manʿ al-murāhiqīn dūna as-sādisa ʿashra min istikhdām wasāʾil at-tawāṣul al-ijtimāʿī?
في رأيي، نعم. كثير من طلابي لا ينامون بما يكفي لأنهم يستخدمون هواتفهم حتى وقت متأخر من الليل. | fī raʾyī, naʿam. kathīr min ṭullābī lā yanāmūna bi-mā yakfī li-annahum yastakhdimūna hawātifahum ḥattā waqt mutaʾakhkhir min al-layl.
أتفهم قلقك يا أستاذة، لكن المنع ليس هو الحل. | atafahhamu qalaqaki yā ustādha, lākinna al-manʿ laysa huwa al-ḥall.
نحن نستخدم وسائل التواصل الاجتماعي أيضا للدراسة والتواصل مع أصدقائنا. | naḥnu nastakhdimu wasāʾil at-tawāṣul al-ijtimāʿī ayḍan li-d-dirāsa wa-t-tawāṣul maʿa aṣdiqāʾinā.
إذن، ما اقتراحك؟ | idhan, mā iqtirāḥuk?
من الأفضل أن تعلم المدارس الطلاب كيف يستخدمون وسائل التواصل الاجتماعي بحكمة. | min al-afḍal an tuʿallima al-madāris aṭ-ṭullāb kayfa yastakhdimūna wasāʾil at-tawāṣul al-ijtimāʿī bi-ḥikma.
هذه فكرة جيدة، بشرط أن يشارك أولياء الأمور أيضا في المراقبة. | hādhihi fikra jayyida, bi-sharṭi an yushārika awliyāʾ al-umūr ayḍan fī al-murāqaba.
إذن، أنتما متفقان على أن التعليم أهم من المنع؟ | idhan, antumā muttafiqān ʿalā anna at-taʿlīm ahamm min al-manʿ?
نعم، مع أن القواعد الواضحة تبقى ضرورية. | naʿam, maʿa anna al-qawāʿid al-wāḍiḥa tabqā ḍarūriyya.`,
  iklim: `
سُجّل صيف هذا العام بوصفه الأشد حرارة في القاهرة خلال الخمسين عاما الماضية. | sujjila ṣayf hādhā al-ʿām bi-waṣfihi al-ashadd ḥarāra fī al-Qāhira khilāla al-khamsīn ʿāman al-māḍiya.
وفقا للخبراء، فإن أحد الأسباب هو تقلص المساحات الخضراء في وسط المدينة. | wifqan li-l-khubarāʾ, fa-inna aḥad al-asbāb huwa taqalluṣ al-misāḥāt al-khaḍrāʾ fī wasaṭ al-madīna.
تمتص الخرسانة والأسفلت الحرارة في النهار، ثم تطلقها في الليل. | tamtaṣṣu al-kharasāna wa-l-asfalt al-ḥarāra fī an-nahār, thumma tuṭliquhā fī al-layl.
ونتيجة لذلك، قد تكون درجة الحرارة في وسط المدينة أعلى بعدة درجات منها في الضواحي. | wa-natījatan li-dhālika, qad takūnu darajat al-ḥarāra fī wasaṭ al-madīna aʿlā bi-ʿiddat darajāt minhā fī aḍ-ḍawāḥī.
ولمعالجة هذه المشكلة، تخطط بلدية المدينة لزراعة عشرة آلاف شجرة خلال ثلاث سنوات. | wa-li-muʿālajat hādhihi al-mushkila, tukhaṭṭiṭu baladiyyat al-madīna li-zirāʿat ʿasharat ālāf shajara khilāla thalāth sanawāt.
بالإضافة إلى ذلك، يجب أن تُغطّى أسطح المباني الجديدة بالنباتات أو تُطلى باللون الأبيض. | bi-l-iḍāfa ilā dhālika, yajibu an tughaṭṭā asṭuḥ al-mabānī al-jadīda bi-n-nabātāt aw tuṭlā bi-l-lawn al-abyaḍ.
رحب بعض السكان بهذه الخطة، لكن آخرين يشككون في نتائجها. | raḥḥaba baʿḍ as-sukkān bi-hādhihi al-khiṭṭa, lākinna ākharīna yushakkikūna fī natāʾijihā.
وقال صاحب متجر إن الأشجار الجديدة تحتاج إلى سنوات طويلة لكي تنمو. | wa-qāla ṣāḥib matjar inna al-ashjār al-jadīda taḥtāju ilā sanawāt ṭawīla li-kay tanmū.
ويتفق الباحثون على أن الخطوات الصغيرة أيضا يمكن أن تساعد إذا نُفّذت باستمرار. | wa-yattafiqu al-bāḥithūn ʿalā anna al-khuṭuwāt aṣ-ṣaghīra ayḍan yumkinu an tusāʿida idhā nuffidhat bi-stimrār.
أما نجاح الخطة أو فشلها، فلن يتضح إلا في السنوات القليلة القادمة. | ammā najāḥ al-khiṭṭa aw fashaluhā, fa-lan yattaḍiḥa illā fī as-sanawāt al-qalīla al-qādima.`,
  kerja: `
في العام الماضي، جربت شركة برمجيات في القاهرة نظام العمل أربعة أيام في الأسبوع. | fī al-ʿām al-māḍī, jarrabat sharikat barmajiyyāt fī al-Qāhira niẓām al-ʿamal arbaʿat ayyām fī al-usbūʿ.
عمل الموظفون ثماني ساعات يوميا من الاثنين إلى الخميس، دون أي تخفيض في رواتبهم. | ʿamila al-muwaẓẓafūn thamānī sāʿāt yawmiyyan min al-ithnayn ilā al-khamīs, dūna ayy takhfīḍ fī rawātibihim.
بعد ستة أشهر، فاجأت النتائج كثيرا من الناس. | baʿda sittat ashhur, fājaʾat an-natāʾij kathīran min an-nās.
لم تنخفض الإنتاجية، بل ارتفعت قليلا. | lam tankhafiḍ al-intājiyya, bal irtafaʿat qalīlan.
كما انخفض عدد الموظفين الذين أخذوا إجازات مرضية بما يقارب الربع. | kamā inkhafaḍa ʿadad al-muwaẓẓafīn alladhīna akhadhū ijāzāt maraḍiyya bi-mā yuqārib ar-rubʿ.
ومع ذلك، لم يشعر جميع الموظفين بأنهم استفادوا. | wa-maʿa dhālika, lam yashʿur jamīʿ al-muwaẓẓafīn bi-annahum istafādū.
فقد اضطرت بعض الفرق إلى إنجاز العمل نفسه في وقت أقصر، مما جعل أعضاءها يشعرون بضغط أكبر. | fa-qad uḍṭurrat baʿḍ al-firaq ilā injāz al-ʿamal nafsihi fī waqt aqṣar, mimmā jaʿala aʿḍāʾahā yashʿurūna bi-ḍaghṭ akbar.
ثم قررت الإدارة أن يحق لكل فريق تنظيم جدوله بنفسه. | thumma qarrarat al-idāra an yaḥiqqa li-kull farīq tanẓīm jadwalihi bi-nafsih.
والآن تدرس شركات أخرى في المدينة نظاما مماثلا. | wa-l-āna tadrusu sharikāt ukhrā fī al-madīna niẓāman mumāthilan.
غير أن الخبراء يحذرون من أن هذا النظام لا يناسب جميع أنواع العمل. | ghayra anna al-khubarāʾ yuḥadhdhirūna min anna hādhā an-niẓām lā yunāsibu jamīʿ anwāʿ al-ʿamal.`,
};

export default texts;
