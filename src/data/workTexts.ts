/**
 * Contoh jawaban latihan bahasa kerja per bahasa. Ditulis sendiri sebagai model,
 * bukan satu-satunya jawaban benar. Pilihan ganda: opsi pertama selalu yang tepat.
 */

export interface WorkTexts {
  /** Email: menunda rapat proyek */
  mail1: string;
  /** Email: membalas keluhan pelanggan */
  mail2: string;
  /** Presentasi: hasil penjualan kuartal */
  pres1: string;
  /** Presentasi: memperkenalkan aplikasi pemesanan tiket */
  pres2: string;
  /** Keluhan tamu hotel (dibaca peserta) */
  complaint: string;
  /** Contoh tanggapan resepsionis */
  reply: string;
  /** Tanggapan untuk pelanggan yang marah */
  polite: string[];
  /** Penutup email resmi */
  closing: string[];
  /** Meminta atasan meninjau dokumen */
  request: string[];
}

export const workTexts: Record<string, WorkTexts> = {
  inggris: {
    mail1: `Subject: Thursday's project meeting postponed

Dear all,

I'm writing to let you know that Thursday's project meeting has been postponed, as the client has asked us to change the schedule.
I'd like to suggest two alternatives: Friday at 10 a.m. or Monday at 2 p.m.
Could you please let me know which option suits you by the end of the day?
I apologise for any inconvenience.

Best regards,
Rina`,
    mail2: `Dear Mr Hartono,

Thank you for contacting us, and please accept our sincere apologies for the delay to your order.
Due to an unexpected problem at our warehouse, the shipment left a week later than planned.
Your order is now on its way and should arrive by Friday.
As a token of our apology, we have added a 15% discount voucher for your next purchase.

Kind regards,
Customer Service Team`,
    pres1: "Good morning, everyone. I'd like to share our results for this quarter. Overall, sales rose by twelve percent. Our best-selling product was the family package, and the fastest growth came from online sales. Based on these results, we're raising our target for next quarter by fifteen percent. Thank you, and I'm happy to take any questions.",
    pres2: "Good afternoon. Booking tickets often takes too long and involves too many steps. Our new app solves that. First, you can book a ticket in under a minute. Second, you can pay in whichever way suits you. Third, your ticket appears straight on your phone. We'd love to explore a partnership with you. Could we arrange a follow-up meeting?",
    complaint: "My room is incredibly noisy because of the renovation work on the floor above. I couldn't sleep all night. I want to change rooms right now.",
    reply: "I'm very sorry about that, and I completely understand how frustrating it must be after a sleepless night. I'll move you straight away to a quiet room on the fifth floor, well away from the work. As an apology, you're welcome to a late check-out at no extra charge. Is there anything else I can do to make your stay more comfortable?",
    polite: [
      "We're very sorry for our mistake. We'll send the correct item right away at no extra cost.",
      "That's not our fault. The courier got it wrong.",
      "Well, just order it again then.",
      "Please read our terms and conditions.",
    ],
    closing: ["I look forward to hearing from you.", "OK, see ya!", "Reply ASAP!!!", "Bye."],
    request: ["Would you have a moment to review this document?", "Check this document.", "You need to read this now.", "Document. Read it."],
  },
  jepang: {
    mail1: `件名：木曜日のプロジェクト会議延期のお知らせ

各位

お疲れさまです。リナです。
クライアントから日程変更の依頼があったため、木曜日のプロジェクト会議を延期いたします。
代わりの日程として、金曜日の午前十時、または月曜日の午後二時を提案いたします。
本日中に、ご都合のよい日時をお知らせいただけますでしょうか。
ご迷惑をおかけしますが、よろしくお願いいたします。`,
    mail2: `ハルトノ様

このたびはお問い合わせいただき、誠にありがとうございます。ご注文の商品のお届けが遅れ、大変申し訳ございません。
倉庫で予期せぬ問題が発生したため、発送が予定より一週間遅れてしまいました。
商品はすでに発送済みで、金曜日までにお届けできる見込みです。
お詫びのしるしとして、次回のお買い物にご利用いただける15％割引クーポンをお送りいたします。
今後ともどうぞよろしくお願いいたします。

カスタマーサービス担当`,
    pres1: "皆さん、おはようございます。今期の結果をご報告します。全体の売上は12パーセント増加しました。最も売れた商品はファミリーパックで、中でもオンライン販売の伸びが最も大きくなりました。この結果を踏まえ、来期の目標を15パーセント引き上げます。ご清聴ありがとうございました。ご質問があればどうぞ。",
    pres2: "こんにちは。チケットの予約は手間がかかり、手順も多すぎることがよくあります。私たちの新しいアプリは、この問題を解決します。第一に、一分以内にチケットを予約できます。第二に、お好きな方法でお支払いいただけます。第三に、チケットがすぐにスマートフォンに届きます。ぜひ御社と協力させていただきたいと考えております。改めてお打ち合わせの機会をいただけないでしょうか。",
    complaint: "上の階の改装工事で、部屋がものすごくうるさいんです。一晩中眠れませんでした。今すぐ部屋を替えてください。",
    reply: "大変申し訳ございません。一晩お休みになれなかったとのこと、本当にご迷惑をおかけしました。すぐに、工事から離れた五階の静かなお部屋をご用意いたします。お詫びとして、追加料金なしでレイトチェックアウトもご利用いただけます。ほかに何かお手伝いできることはございますか。",
    polite: [
      "私どもの不手際で大変申し訳ございません。正しい商品を追加料金なしで至急お送りいたします。",
      "それはうちのせいじゃなくて、配達業者のミスです。",
      "じゃあ、もう一回注文してください。",
      "利用規約を読んでください。",
    ],
    closing: ["引き続きどうぞよろしくお願いいたします。", "じゃあね！", "早く返事して！", "バイバイ。"],
    request: ["お忙しいところ恐れ入りますが、こちらの資料をご確認いただけますでしょうか。", "この資料、チェックして。", "今すぐこれを読まなきゃだめだよ。", "資料。読んで。"],
  },
  korea: {
    mail1: `제목: 목요일 프로젝트 회의 연기 안내

팀원 여러분께,

고객사에서 일정 변경을 요청하여 목요일 프로젝트 회의를 연기하게 되었습니다.
대체 일정으로 금요일 오전 10시 또는 월요일 오후 2시를 제안드립니다.
오늘 중으로 가능한 시간을 회신해 주시면 감사하겠습니다.
불편을 드려 죄송합니다.

리나 드림`,
    mail2: `하르토노 고객님께,

문의해 주셔서 감사드리며, 주문하신 상품의 배송이 지연된 점 진심으로 사과드립니다.
물류 창고에 예기치 못한 문제가 발생하여 발송이 예정보다 일주일 늦어졌습니다.
상품은 현재 배송 중이며 금요일까지 도착할 예정입니다.
사과의 뜻으로 다음 구매 시 사용하실 수 있는 15% 할인 쿠폰을 보내 드립니다.

고객센터 드림`,
    pres1: "여러분, 안녕하십니까. 이번 분기 실적을 말씀드리겠습니다. 전체 매출은 12퍼센트 증가했습니다. 가장 많이 팔린 제품은 패밀리 패키지였고, 특히 온라인 판매가 가장 빠르게 성장했습니다. 이 결과를 바탕으로 다음 분기 목표를 15퍼센트 높이겠습니다. 감사합니다. 질문이 있으시면 말씀해 주십시오.",
    pres2: "안녕하십니까. 티켓 예매는 시간이 오래 걸리고 절차도 너무 복잡한 경우가 많습니다. 저희의 새 앱이 이 문제를 해결합니다. 첫째, 1분 안에 티켓을 예매할 수 있습니다. 둘째, 원하는 방법으로 결제할 수 있습니다. 셋째, 티켓이 바로 휴대폰으로 발송됩니다. 귀사와 꼭 협력하고 싶습니다. 후속 미팅 일정을 잡아도 될까요?",
    complaint: "위층 리모델링 공사 때문에 방이 너무 시끄러워요. 밤새 한숨도 못 잤어요. 지금 당장 방을 바꿔 주세요.",
    reply: "정말 죄송합니다. 밤새 주무시지 못하셨다니 얼마나 불편하셨을지 충분히 이해합니다. 공사 현장에서 먼 5층의 조용한 객실로 바로 옮겨 드리겠습니다. 사과의 의미로 추가 요금 없이 레이트 체크아웃도 해 드리겠습니다. 더 도와드릴 일이 있을까요?",
    polite: [
      "저희 실수로 불편을 드려 정말 죄송합니다. 올바른 상품을 추가 비용 없이 바로 보내 드리겠습니다.",
      "그건 저희 잘못이 아니라 택배 회사 잘못이에요.",
      "그럼 다시 주문하세요.",
      "이용 약관을 읽어 보세요.",
    ],
    closing: ["검토 후 회신 주시면 감사하겠습니다.", "그럼 이만, 안녕~", "빨리 답장해!", "끝."],
    request: ["바쁘신 와중에 죄송하지만, 이 자료를 검토해 주실 수 있을까요?", "이 자료 확인해.", "지금 당장 이거 읽어야 돼.", "자료. 읽어."],
  },
  mandarin: {
    mail1: `主题：周四项目会议延期通知

各位同事：

大家好！由于客户要求调整日程，原定周四的项目会议需要延期。
我建议以下两个时间：周五上午十点或周一下午两点。
请大家在今天下班前回复方便的时间。
给大家带来不便，敬请谅解。

丽娜`,
    mail2: `尊敬的哈尔托诺先生：

您好！感谢您的来信，对于您的订单延迟送达，我们深表歉意。
由于仓库出现了意外问题，发货时间比原计划晚了一周。
您的商品目前已在配送途中，预计周五前送达。
为表歉意，我们为您赠送一张下次购物可用的八五折优惠券。

客户服务部`,
    pres1: "大家早上好。下面我向大家汇报本季度的业绩。总体销售额增长了百分之十二。最畅销的产品是家庭套餐，其中线上销售增长最快。根据这些结果，我们将把下季度的目标提高百分之十五。谢谢大家，欢迎提问。",
    pres2: "大家下午好。订票常常耗时太长，步骤也太多。我们的新应用正好解决了这个问题。第一，一分钟之内就能订好票。第二，可以用您喜欢的任何方式付款。第三，车票会直接发送到您的手机上。我们非常希望能与贵公司合作。能否安排一次后续会谈？",
    complaint: "楼上在装修，我的房间吵得要命，我一整晚都没睡着。我要求现在就换房间。",
    reply: "非常抱歉，让您一整晚都没休息好，我完全理解您的心情。我马上为您换到五楼一间远离施工区域的安静房间。为表歉意，您可以免费延迟退房。请问还有什么可以为您效劳的吗？",
    polite: [
      "由于我们的失误给您带来不便，非常抱歉。我们会立即免费为您寄送正确的商品。",
      "这不是我们的错，是快递公司弄错了。",
      "那你再下一次单吧。",
      "请您自己看一下我们的条款。",
    ],
    closing: ["期待您的回复。", "好了，拜拜啦！", "快点回我！", "就这样。"],
    request: ["百忙之中打扰您，能否请您审阅一下这份文件？", "看一下这个文件。", "你现在必须看这个。", "文件。看。"],
  },
  jerman: {
    mail1: `Betreff: Verschiebung der Projektbesprechung am Donnerstag

Liebe Kolleginnen und Kollegen,

hiermit möchte ich Ihnen mitteilen, dass die Projektbesprechung am Donnerstag verschoben wird, da der Kunde um eine Terminänderung gebeten hat.
Als Ersatztermine schlage ich Freitag um 10 Uhr oder Montag um 14 Uhr vor.
Bitte teilen Sie mir bis heute Abend mit, welcher Termin Ihnen passt.
Ich bitte um Ihr Verständnis.

Mit freundlichen Grüßen
Rina`,
    mail2: `Sehr geehrter Herr Hartono,

vielen Dank für Ihre Nachricht. Für die Verzögerung Ihrer Bestellung bitten wir vielmals um Entschuldigung.
Aufgrund eines unerwarteten Problems in unserem Lager wurde die Sendung eine Woche später als geplant verschickt.
Ihre Bestellung ist bereits unterwegs und sollte bis Freitag bei Ihnen eintreffen.
Als kleine Entschädigung erhalten Sie einen Gutschein über 15 % Rabatt für Ihren nächsten Einkauf.

Mit freundlichen Grüßen
Ihr Kundenservice-Team`,
    pres1: "Guten Morgen zusammen. Ich möchte Ihnen kurz unsere Ergebnisse für dieses Quartal vorstellen. Insgesamt ist der Umsatz um zwölf Prozent gestiegen. Unser meistverkauftes Produkt war das Familienpaket, und am schnellsten wuchs der Onlinehandel. Auf dieser Grundlage erhöhen wir unser Ziel für das nächste Quartal um fünfzehn Prozent. Vielen Dank, ich freue mich auf Ihre Fragen.",
    pres2: "Guten Tag. Eine Fahrkarte zu buchen dauert oft zu lange und erfordert zu viele Schritte. Unsere neue App löst dieses Problem. Erstens buchen Sie ein Ticket in weniger als einer Minute. Zweitens bezahlen Sie so, wie es Ihnen passt. Drittens erscheint das Ticket sofort auf Ihrem Handy. Wir würden sehr gern mit Ihnen zusammenarbeiten. Könnten wir einen Folgetermin vereinbaren?",
    complaint: "Mein Zimmer ist wegen der Renovierungsarbeiten im Stockwerk darüber unglaublich laut. Ich konnte die ganze Nacht nicht schlafen. Ich möchte sofort ein anderes Zimmer.",
    reply: "Das tut mir sehr leid, und ich kann gut verstehen, wie ärgerlich das nach einer schlaflosen Nacht ist. Ich verlege Sie sofort in ein ruhiges Zimmer im fünften Stock, weit weg von den Arbeiten. Als Entschuldigung können Sie außerdem kostenlos später auschecken. Kann ich sonst noch etwas für Sie tun?",
    polite: [
      "Wir bitten vielmals um Entschuldigung für unseren Fehler. Wir schicken Ihnen sofort den richtigen Artikel, ohne zusätzliche Kosten.",
      "Das ist nicht unsere Schuld, der Paketdienst hat sich vertan.",
      "Dann bestellen Sie halt noch einmal.",
      "Lesen Sie bitte unsere AGB.",
    ],
    closing: ["Ich freue mich auf Ihre Rückmeldung.", "Okay, tschüssi!", "Antworte schnell!!!", "Ciao."],
    request: ["Hätten Sie kurz Zeit, dieses Dokument durchzusehen?", "Schau dir das Dokument an.", "Du musst das jetzt lesen.", "Dokument. Lesen."],
  },
  prancis: {
    mail1: `Objet : Report de la réunion de projet de jeudi

Bonjour à tous,

Je vous informe que la réunion de projet prévue jeudi est reportée, le client ayant demandé un changement de calendrier.
Je vous propose deux créneaux : vendredi à 10 h ou lundi à 14 h.
Pourriez-vous m'indiquer d'ici ce soir le créneau qui vous convient ?
Merci de votre compréhension.

Cordialement,
Rina`,
    mail2: `Monsieur,

Nous vous remercions de votre message et vous prions de nous excuser pour le retard de votre commande.
En raison d'un problème imprévu dans notre entrepôt, l'envoi est parti avec une semaine de retard.
Votre colis est désormais en route et devrait vous parvenir d'ici vendredi.
En guise d'excuse, nous vous offrons un bon de réduction de 15 % sur votre prochain achat.

Nous vous prions d'agréer, Monsieur, nos salutations distinguées.
Le service client`,
    pres1: "Bonjour à tous. Je voudrais vous présenter nos résultats du trimestre. Dans l'ensemble, les ventes ont augmenté de douze pour cent. Notre produit le plus vendu a été le pack famille, et c'est la vente en ligne qui a progressé le plus vite. Au vu de ces résultats, nous relevons de quinze pour cent notre objectif pour le prochain trimestre. Merci, je suis à votre disposition pour vos questions.",
    pres2: "Bonjour. Réserver un billet prend souvent trop de temps et demande trop d'étapes. Notre nouvelle application résout ce problème. Premièrement, vous réservez un billet en moins d'une minute. Deuxièmement, vous payez comme vous le souhaitez. Troisièmement, votre billet s'affiche directement sur votre téléphone. Nous serions ravis de collaborer avec vous. Pourrions-nous fixer un prochain rendez-vous ?",
    complaint: "Ma chambre est terriblement bruyante à cause des travaux de rénovation à l'étage au-dessus. Je n'ai pas pu dormir de la nuit. Je veux changer de chambre tout de suite.",
    reply: "Je suis vraiment désolé, et je comprends tout à fait votre agacement après une nuit blanche. Je vous installe immédiatement dans une chambre calme au cinquième étage, loin des travaux. Pour nous excuser, nous vous offrons aussi un départ tardif sans frais. Puis-je faire autre chose pour rendre votre séjour plus agréable ?",
    polite: [
      "Nous sommes vraiment désolés pour cette erreur. Nous vous envoyons immédiatement le bon article, sans frais supplémentaires.",
      "Ce n'est pas notre faute, c'est le livreur qui s'est trompé.",
      "Bah, recommandez-le, alors.",
      "Lisez nos conditions générales.",
    ],
    closing: ["Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées.", "Allez, ciao !", "Réponds vite !!!", "Bisous."],
    request: ["Auriez-vous un moment pour relire ce document ?", "Regarde ce document.", "Tu dois lire ça maintenant.", "Document. Lis."],
  },
  spanyol: {
    mail1: `Asunto: Aplazamiento de la reunión del proyecto del jueves

Estimados compañeros:

Les escribo para informarles de que la reunión del proyecto del jueves se aplaza, ya que el cliente ha pedido un cambio de calendario.
Propongo dos alternativas: el viernes a las 10:00 o el lunes a las 14:00.
¿Podrían indicarme hoy mismo qué opción les viene mejor?
Disculpen las molestias.

Un saludo cordial,
Rina`,
    mail2: `Estimado Sr. Hartono:

Le agradecemos que se haya puesto en contacto con nosotros y le pedimos disculpas por el retraso de su pedido.
Debido a un problema imprevisto en nuestro almacén, el envío salió una semana más tarde de lo previsto.
Su pedido ya está en camino y debería llegar antes del viernes.
Como muestra de disculpa, le enviamos un cupón de descuento del 15 % para su próxima compra.

Atentamente,
Equipo de Atención al Cliente`,
    pres1: "Buenos días a todos. Me gustaría presentarles los resultados de este trimestre. En conjunto, las ventas subieron un doce por ciento. Nuestro producto más vendido fue el paquete familiar, y las ventas en línea fueron las que más crecieron. A la vista de estos resultados, subiremos un quince por ciento el objetivo del próximo trimestre. Gracias; quedo a su disposición para cualquier pregunta.",
    pres2: "Buenas tardes. Reservar un billete suele llevar demasiado tiempo y demasiados pasos. Nuestra nueva aplicación lo resuelve. Primero, puede reservar un billete en menos de un minuto. Segundo, puede pagar como prefiera. Tercero, el billete aparece directamente en su móvil. Nos encantaría colaborar con ustedes. ¿Podríamos concertar una reunión de seguimiento?",
    complaint: "Mi habitación es muy ruidosa por las obras de reforma del piso de arriba. No he podido dormir en toda la noche. Quiero cambiar de habitación ahora mismo.",
    reply: "Lo siento muchísimo, y entiendo perfectamente lo molesto que es después de una noche sin dormir. Ahora mismo le traslado a una habitación tranquila en la quinta planta, lejos de las obras. Para compensarle, puede dejar la habitación más tarde sin coste adicional. ¿Hay algo más que pueda hacer para que su estancia sea más agradable?",
    polite: [
      "Sentimos mucho nuestro error. Le enviaremos de inmediato el artículo correcto sin coste adicional.",
      "No es culpa nuestra, se equivocó la empresa de mensajería.",
      "Pues vuelva a pedirlo.",
      "Lea nuestras condiciones generales.",
    ],
    closing: ["Quedo a la espera de su respuesta.", "¡Venga, chao!", "¡¡Contesta ya!!", "Besos."],
    request: ["¿Tendría un momento para revisar este documento?", "Mira este documento.", "Tienes que leer esto ya.", "Documento. Léelo."],
  },
  italia: {
    mail1: `Oggetto: Rinvio della riunione di progetto di giovedì

Gentili colleghi,

vi informo che la riunione di progetto prevista per giovedì è rinviata, poiché il cliente ha chiesto di modificare il calendario.
Propongo due alternative: venerdì alle 10 o lunedì alle 14.
Potreste farmi sapere entro stasera quale data vi è più comoda?
Mi scuso per l'inconveniente.

Cordiali saluti,
Rina`,
    mail2: `Gentile Sig. Hartono,

La ringraziamo per averci contattato e Le porgiamo le nostre scuse per il ritardo del Suo ordine.
A causa di un problema imprevisto nel nostro magazzino, la spedizione è partita con una settimana di ritardo.
Il Suo ordine è già in viaggio e dovrebbe arrivare entro venerdì.
Come segno di scuse, Le offriamo un buono sconto del 15% sul prossimo acquisto.

Cordiali saluti,
Il Servizio Clienti`,
    pres1: "Buongiorno a tutti. Vorrei presentarvi i risultati di questo trimestre. Nel complesso, le vendite sono aumentate del dodici per cento. Il prodotto più venduto è stato il pacchetto famiglia, e la crescita più rapida è arrivata dalle vendite online. Alla luce di questi risultati, alzeremo del quindici per cento l'obiettivo del prossimo trimestre. Grazie, sono a disposizione per eventuali domande.",
    pres2: "Buon pomeriggio. Prenotare un biglietto richiede spesso troppo tempo e troppi passaggi. La nostra nuova app risolve questo problema. Primo, si prenota un biglietto in meno di un minuto. Secondo, si paga nel modo che si preferisce. Terzo, il biglietto arriva subito sul telefono. Ci piacerebbe molto collaborare con voi. Potremmo fissare un incontro di approfondimento?",
    complaint: "La mia camera è rumorosissima per i lavori di ristrutturazione al piano di sopra. Non ho chiuso occhio tutta la notte. Voglio cambiare camera subito.",
    reply: "Mi dispiace moltissimo, e capisco bene quanto sia fastidioso dopo una notte insonne. La sposto subito in una camera tranquilla al quinto piano, lontana dai lavori. Per scusarci, può anche lasciare la camera più tardi senza costi aggiuntivi. Posso fare qualcos'altro per rendere il Suo soggiorno più piacevole?",
    polite: [
      "Ci scusiamo davvero per il nostro errore. Le spediremo subito l'articolo corretto senza costi aggiuntivi.",
      "Non è colpa nostra, ha sbagliato il corriere.",
      "Beh, lo riordini allora.",
      "Legga le nostre condizioni generali.",
    ],
    closing: ["In attesa di un Suo cortese riscontro, porgo cordiali saluti.", "Ok, ciaooo!", "Rispondi subito!!!", "Baci."],
    request: ["Avrebbe un momento per rivedere questo documento?", "Guarda questo documento.", "Devi leggerlo adesso.", "Documento. Leggi."],
  },
  rusia: {
    mail1: `Тема: Перенос совещания по проекту в четверг

Уважаемые коллеги!

Сообщаю, что совещание по проекту, запланированное на четверг, переносится, так как клиент попросил изменить график.
Предлагаю два варианта: пятница, 10:00, или понедельник, 14:00.
Пожалуйста, сообщите мне до конца дня, какой вариант вам удобен.
Приношу извинения за неудобства.

С уважением,
Рина`,
    mail2: `Уважаемый господин Хартоно!

Благодарим вас за обращение и приносим искренние извинения за задержку вашего заказа.
Из-за непредвиденной проблемы на нашем складе отправка состоялась на неделю позже запланированного.
Ваш заказ уже в пути и должен прибыть до пятницы.
В качестве извинения мы дарим вам купон на скидку 15 % на следующую покупку.

С уважением,
Служба поддержки клиентов`,
    pres1: "Доброе утро, коллеги. Позвольте представить итоги этого квартала. В целом продажи выросли на двенадцать процентов. Самым продаваемым товаром стал семейный пакет, а быстрее всего росли онлайн-продажи. С учётом этих результатов мы повышаем цель на следующий квартал на пятнадцать процентов. Спасибо за внимание, отвечу на ваши вопросы.",
    pres2: "Добрый день. Покупка билета часто занимает слишком много времени и требует слишком много шагов. Наше новое приложение решает эту проблему. Во-первых, билет можно купить меньше чем за минуту. Во-вторых, оплатить можно любым удобным способом. В-третьих, билет сразу появляется в вашем телефоне. Мы будем рады сотрудничеству с вами. Можем ли мы назначить следующую встречу?",
    complaint: "В моём номере ужасно шумно из-за ремонта на верхнем этаже. Я всю ночь не мог уснуть. Я хочу сменить номер прямо сейчас.",
    reply: "Мне очень жаль, и я прекрасно понимаю, как это неприятно после бессонной ночи. Я сейчас же переселю вас в тихий номер на пятом этаже, подальше от ремонта. В качестве извинения вы также можете выехать позже без доплаты. Могу ли я ещё чем-нибудь помочь, чтобы ваше пребывание было комфортнее?",
    polite: [
      "Приносим искренние извинения за нашу ошибку. Мы немедленно отправим вам правильный товар без дополнительной оплаты.",
      "Это не наша вина, ошиблась служба доставки.",
      "Ну так закажите ещё раз.",
      "Читайте наши условия обслуживания.",
    ],
    closing: ["Заранее благодарю за ответ.", "Ну всё, пока!", "Ответь быстро!!!", "Чао."],
    request: ["Не могли бы вы просмотреть этот документ, когда будет минутка?", "Глянь документ.", "Ты должен прочитать это сейчас.", "Документ. Читай."],
  },
  arab: {
    mail1: `الموضوع: تأجيل اجتماع المشروع يوم الخميس

الزملاء الأعزاء،

أودّ إعلامكم بتأجيل اجتماع المشروع المقرر يوم الخميس، وذلك بناءً على طلب العميل تغيير الموعد.
أقترح موعدين بديلين: يوم الأحد الساعة العاشرة صباحًا أو يوم الإثنين الساعة الثانية ظهرًا.
أرجو إفادتي قبل نهاية اليوم بالموعد المناسب لكم.
نعتذر عن أي إزعاج.

مع خالص التحية،
رينا`,
    mail2: `السيد هارتونو المحترم،

نشكركم على تواصلكم معنا، ونعتذر بشدة عن تأخر طلبكم.
بسبب مشكلة غير متوقعة في مستودعنا، تم شحن الطلب متأخرًا أسبوعًا عن الموعد المحدد.
طلبكم الآن في الطريق، ومن المتوقع أن يصلكم قبل يوم الجمعة.
وتعبيرًا عن اعتذارنا، نهديكم قسيمة خصم بنسبة 15٪ على مشترياتكم القادمة.

مع أطيب التحيات،
فريق خدمة العملاء`,
    pres1: "صباح الخير جميعًا. أودّ أن أعرض عليكم نتائج هذا الربع. ارتفعت المبيعات إجمالًا بنسبة اثني عشر في المئة. وكان المنتج الأكثر مبيعًا هو الباقة العائلية، بينما حققت المبيعات عبر الإنترنت أسرع نمو. وبناءً على هذه النتائج، سنرفع هدف الربع القادم بنسبة خمسة عشر في المئة. شكرًا لكم، ويسعدني الإجابة عن أسئلتكم.",
    pres2: "مساء الخير. كثيرًا ما يستغرق حجز التذاكر وقتًا طويلًا ويتطلب خطوات كثيرة. تطبيقنا الجديد يحل هذه المشكلة. أولًا، يمكنكم حجز التذكرة في أقل من دقيقة. ثانيًا، يمكنكم الدفع بالطريقة التي تناسبكم. ثالثًا، تظهر التذكرة فورًا على هواتفكم. يسعدنا كثيرًا التعاون معكم. هل يمكننا تحديد موعد لاجتماع لاحق؟",
    complaint: "غرفتي مزعجة جدًا بسبب أعمال الترميم في الطابق العلوي. لم أستطع النوم طوال الليل. أريد تغيير الغرفة الآن.",
    reply: "أعتذر لك بشدة، وأتفهم تمامًا مدى انزعاجك بعد ليلة بلا نوم. سأنقلك فورًا إلى غرفة هادئة في الطابق الخامس بعيدًا عن الأعمال. واعتذارًا منا، يمكنك أيضًا تأخير موعد المغادرة دون أي رسوم إضافية. هل هناك أي شيء آخر يمكنني فعله لجعل إقامتك أكثر راحة؟",
    polite: [
      "نعتذر بشدة عن خطئنا. سنرسل لك المنتج الصحيح فورًا دون أي تكلفة إضافية.",
      "هذا ليس خطأنا، شركة الشحن هي التي أخطأت.",
      "اطلبه مرة أخرى إذن.",
      "اقرأ الشروط والأحكام.",
    ],
    closing: ["في انتظار ردكم الكريم، وتفضلوا بقبول فائق الاحترام.", "يلا، باي!", "رد بسرعة!!!", "سلام."],
    request: ["هل تسمح لي بأن أطلب منك مراجعة هذه الوثيقة عندما يتسنى لك الوقت؟", "شوف هذا الملف.", "لازم تقرأ هذا الآن.", "الملف. اقرأ."],
  },
  thai: {
    mail1: `เรื่อง: เลื่อนการประชุมโครงการวันพฤหัสบดี

เรียน ทุกท่าน

ขอแจ้งให้ทราบว่าการประชุมโครงการที่กำหนดไว้ในวันพฤหัสบดีจะเลื่อนออกไป เนื่องจากลูกค้าขอเปลี่ยนกำหนดการ
ดิฉันขอเสนอวันเวลาใหม่สองตัวเลือก คือ วันศุกร์ เวลา 10.00 น. หรือวันจันทร์ เวลา 14.00 น.
รบกวนทุกท่านแจ้งเวลาที่สะดวกภายในวันนี้ด้วยค่ะ
ขออภัยในความไม่สะดวก

ขอแสดงความนับถือ
รินา`,
    mail2: `เรียน คุณฮาร์โตโน

ขอขอบคุณที่ติดต่อมา และต้องขออภัยเป็นอย่างยิ่งที่สินค้าของท่านจัดส่งล่าช้า
เนื่องจากเกิดปัญหาที่ไม่คาดคิดในคลังสินค้า ทำให้การจัดส่งล่าช้ากว่ากำหนดหนึ่งสัปดาห์
ขณะนี้สินค้าอยู่ระหว่างการจัดส่ง และคาดว่าจะถึงมือท่านภายในวันศุกร์
เพื่อเป็นการขออภัย เราขอมอบคูปองส่วนลด 15% สำหรับการสั่งซื้อครั้งถัดไป

ขอแสดงความนับถือ
ฝ่ายบริการลูกค้า`,
    pres1: "สวัสดีตอนเช้าค่ะทุกท่าน ดิฉันขอรายงานผลประกอบการไตรมาสนี้ค่ะ โดยรวมยอดขายเพิ่มขึ้นสิบสองเปอร์เซ็นต์ สินค้าขายดีที่สุดคือแพ็กเกจครอบครัว และยอดขายออนไลน์เติบโตเร็วที่สุด จากผลลัพธ์นี้ เราจะเพิ่มเป้าหมายไตรมาสหน้าอีกสิบห้าเปอร์เซ็นต์ ขอบคุณค่ะ หากมีคำถาม เชิญได้เลยค่ะ",
    pres2: "สวัสดีค่ะ การจองตั๋วมักใช้เวลานานและมีขั้นตอนมากเกินไป แอปใหม่ของเราช่วยแก้ปัญหานี้ได้ ข้อแรก จองตั๋วได้ภายในไม่ถึงหนึ่งนาที ข้อสอง ชำระเงินได้ตามวิธีที่สะดวก ข้อสาม ตั๋วจะปรากฏบนโทรศัพท์ของท่านทันที เรายินดีอย่างยิ่งที่จะร่วมงานกับท่าน ขออนุญาตนัดประชุมครั้งต่อไปได้ไหมคะ",
    complaint: "ห้องของผมเสียงดังมากเพราะมีการรีโนเวตที่ชั้นบน ผมนอนไม่หลับทั้งคืน ผมขอเปลี่ยนห้องเดี๋ยวนี้เลยครับ",
    reply: "ต้องขออภัยเป็นอย่างยิ่งค่ะ เข้าใจดีว่าคงหงุดหงิดมากหลังจากนอนไม่หลับทั้งคืน ดิฉันจะย้ายคุณไปห้องที่เงียบสงบบนชั้นห้า ซึ่งอยู่ห่างจากงานรีโนเวตทันทีค่ะ และเพื่อเป็นการขออภัย คุณสามารถเช็กเอาต์ช้าได้โดยไม่มีค่าใช้จ่ายเพิ่มเติม มีอะไรให้ดิฉันช่วยเพิ่มเติมอีกไหมคะ",
    polite: [
      "ต้องขออภัยในความผิดพลาดของเราเป็นอย่างยิ่งค่ะ เราจะจัดส่งสินค้าที่ถูกต้องให้ทันทีโดยไม่มีค่าใช้จ่ายเพิ่มเติม",
      "ไม่ใช่ความผิดของเรา บริษัทขนส่งส่งผิดเอง",
      "ก็สั่งใหม่สิ",
      "ไปอ่านเงื่อนไขการใช้บริการเอาเอง",
    ],
    closing: ["จึงเรียนมาเพื่อโปรดพิจารณา", "โอเค บาย!", "ตอบเร็ว ๆ นะ!!!", "แค่นี้แหละ"],
    request: ["ขอรบกวนเวลาสักครู่ ช่วยตรวจดูเอกสารฉบับนี้ให้หน่อยได้ไหมคะ", "ดูเอกสารนี่หน่อย", "ต้องอ่านนี่เดี๋ยวนี้เลย", "เอกสาร อ่าน"],
  },
  hindi: {
    mail1: `विषय: गुरुवार की प्रोजेक्ट मीटिंग स्थगित

प्रिय साथियो,

आपको सूचित करना है कि गुरुवार को होने वाली प्रोजेक्ट मीटिंग स्थगित कर दी गई है, क्योंकि क्लाइंट ने समय बदलने का अनुरोध किया है।
मैं दो वैकल्पिक समय सुझाती हूँ: शुक्रवार सुबह 10 बजे या सोमवार दोपहर 2 बजे।
कृपया आज शाम तक बताएँ कि आपके लिए कौन-सा समय सुविधाजनक है।
असुविधा के लिए खेद है।

सादर,
रीना`,
    mail2: `आदरणीय हार्तोनो जी,

हमसे संपर्क करने के लिए धन्यवाद। आपके ऑर्डर में हुई देरी के लिए हम हृदय से क्षमा चाहते हैं।
हमारे गोदाम में एक अप्रत्याशित समस्या के कारण शिपमेंट तय समय से एक सप्ताह देर से भेजा गया।
आपका ऑर्डर अब रास्ते में है और शुक्रवार तक आप तक पहुँच जाना चाहिए।
क्षमा-याचना के रूप में, हम आपको अगली ख़रीदारी पर 15% छूट का कूपन दे रहे हैं।

सादर,
ग्राहक सेवा टीम`,
    pres1: "सभी को सुप्रभात। मैं इस तिमाही के नतीजे आपके सामने रखना चाहती हूँ। कुल मिलाकर बिक्री बारह प्रतिशत बढ़ी है। सबसे ज़्यादा बिकने वाला उत्पाद फ़ैमिली पैकेज रहा, और सबसे तेज़ बढ़त ऑनलाइन बिक्री में हुई। इन नतीजों के आधार पर हम अगली तिमाही का लक्ष्य पंद्रह प्रतिशत बढ़ा रहे हैं। धन्यवाद, आपके सवालों का स्वागत है।",
    pres2: "नमस्कार। टिकट बुक करने में अक्सर बहुत समय लगता है और बहुत सारे चरण होते हैं। हमारा नया ऐप इस समस्या को हल करता है। पहला, आप एक मिनट से भी कम समय में टिकट बुक कर सकते हैं। दूसरा, आप अपनी पसंद के किसी भी तरीक़े से भुगतान कर सकते हैं। तीसरा, टिकट तुरंत आपके फ़ोन पर आ जाता है। हम आपके साथ मिलकर काम करना चाहेंगे। क्या हम अगली बैठक तय कर सकते हैं?",
    complaint: "ऊपर वाली मंज़िल पर मरम्मत का काम चल रहा है, इसलिए मेरे कमरे में बहुत शोर है। मैं पूरी रात सो नहीं पाया। मुझे अभी के अभी दूसरा कमरा चाहिए।",
    reply: "मुझे बहुत खेद है, और मैं समझ सकता हूँ कि रात भर न सो पाने के बाद यह कितना परेशान करने वाला है। मैं आपको अभी पाँचवीं मंज़िल पर एक शांत कमरे में शिफ़्ट कर देता हूँ, जो काम से काफ़ी दूर है। माफ़ी के तौर पर, आप बिना किसी अतिरिक्त शुल्क के देर से चेक-आउट भी कर सकते हैं। क्या मैं आपके ठहरने को और आरामदायक बनाने के लिए कुछ और कर सकता हूँ?",
    polite: [
      "हमारी ग़लती के लिए हमें बहुत खेद है। हम आपको सही सामान तुरंत, बिना किसी अतिरिक्त शुल्क के भेज देंगे।",
      "इसमें हमारी ग़लती नहीं है, कूरियर वाले ने गड़बड़ की।",
      "तो फिर से ऑर्डर कर लीजिए।",
      "हमारी नियम और शर्तें पढ़ लीजिए।",
    ],
    closing: ["आपके उत्तर की प्रतीक्षा रहेगी।", "ओके, बाय!", "जल्दी जवाब दो!!!", "बस।"],
    request: ["क्या आप समय निकालकर इस दस्तावेज़ को एक बार देख लेंगे?", "ये डॉक्यूमेंट देखो।", "तुम्हें यह अभी पढ़ना होगा।", "दस्तावेज़। पढ़ो।"],
  },
};
