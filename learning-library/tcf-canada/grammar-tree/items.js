// Each braced gap has a constrained target. A slash separates accepted variants.
const grammarItems = `
T1|让一句话成立|先找主语，再选谓语和它需要的补语。|Vous {êtes} au bon étage.（être，现在时）|Ma sœur {a} besoin d’une attestation.（avoir，现在时）|Les bénévoles {se} retrouvent devant la gare.（彼此碰面，填代词）
G01|主语与 être|être 随主语变位，用来说明身份、地点或状态。|Les archives {sont} au sous-sol.（être）|Tu {es} responsable du dossier.（être）|Nous {sommes} disponibles demain.（être）
G02|用 avoir 表达拥有与感受|年龄、饥饿和某些身体感受用 avoir 加名词。|Mon oncle {a} soixante ans.（avoir）|Vous {avez} froid dans ce bureau ?（avoir）|J’{ai} encore faim après le cours.（avoir）
G03|规则 -er 动词|现在时先认主语，再给词干加相应词尾。|Nous {classons} les reçus.（classer）|Tu {répares} le volet.（réparer）|Elles {visitent} le laboratoire.（visiter）
G04|常见不规则动词|高频动词常有多个词干，和主语一起提取。|Ils {font} la queue dehors.（faire，现在时）|Vous {dites} votre nom au micro.（dire，现在时）|Nous {prenons} le dernier traversier.（prendre，现在时）
G05|代词式动词|主语决定自反代词的人称，动词仍需变位。|Je {me} repose après le trajet.（代词）|Nous {nous} levons avant l’aube.（代词）|Vous {vous} souvenez de cette rue ?（代词）
G40|地点与方向|地点类型影响介词，方向和来源也要区分。|Elle travaille {au} Canada.（在加拿大）|Je reviens {du} Japon.（从日本）|Demain, nous irons {chez} Léa.（去 Léa 家）
G42|动词选择介词|把动词和它要求的补语一起学。|Il dépend {de} sa sœur.（依靠）|Je participe {à} cette enquête.（参加）|Elle essaie {de} joindre la mairie.（尝试做）
T2|指明是哪一个、多少、什么样|用限定词建立指称，数量、性数和修饰帮助听者认出对象。|J’ai acheté une lampe. {La} lampe est cassée.（用定冠词回指）|Il reste beaucoup {de} farine.（数量后）|Voici deux vestes {neuves}.（neuf，配合）
G25|冠词与指称|第一次引入一个对象和再次指向它，冠词常不同。|Je cherche {une} cabine libre, n’importe laquelle.（不定冠词）|Voici un reçu. Gardez {le} reçu.（定冠词）|J’adore {les} fraises.（泛指整个类别，定冠词）
G26|部分冠词与数量|不定量物质常用部分冠词；数量词组后常用 de。|Elle ajoute {du} beurre.（部分冠词）|Il reste {de la} soupe.（部分冠词）|Un litre {de} lait suffit.（数量结构）
G27|名词性数|限定词和名词都有性数线索，部分复数形式不规则。|Deux {chevaux} traversent le champ.（cheval 的复数）|Voici {une} adresse utile.（单数不定冠词）|Trois {journaux} arrivent chaque matin.（journal 的复数）
G28|物主与指示限定词|物主词看被拥有的名词；指示词也受性数及起始音影响。|Lina présente {son} amie.（她的）|Regarde {cet} immeuble.（这个）|Nous rangeons {nos} dossiers.（我们的）
G35|形容词的位置与配合|形容词和被修饰名词配合，有的词换位置会换意义。|Une réponse {précise} suffit.（précis）|Des portes {blanches} donnent sur la cour.（blanc）|C’est mon {ancien} bureau.（以前的办公室，把 ancien 放在名词前）
G36|比较与最高级|区分程度比较、同等比较和不规则比较形式。|Ce quai est {aussi} long que l’autre.（一样长）|Cette solution est {meilleure} que la précédente.（bon 的比较级）|C’est {la plus} petite salle du bâtiment.（最小）
T3|把事件放在时间线上|先选时间关系，再选时态或时间表达。|Hier, nous {avons signé} le bail.（signer，复合过去时）|Quand je suis sorti, il {neigeait}.（neiger，背景）|J’habite à Laval {depuis} janvier.（从一月持续到现在）
G08|现在与正在发生|现在时可表达习惯或当前动作；en train de 明确突出进行。|Chaque jeudi, elle {vend} du fromage.（vendre，现在时）|En ce moment, ils sont en train {de} charger le camion.（介词）|Je suis en train de {relire} ma lettre.（relire，用正确形式）
G09|avoir 的复合过去时|avoir 的现在时加过去分词，表达完成的事件。|Nous {avons reçu} le colis hier.（recevoir）|Tu {as choisi} le menu lundi.（choisir）|Elle {a perdu} son badge ce matin.（perdre）
G10|être 的复合过去时|这一组动词用 être，过去分词与主语配合。|Maya {est arrivée} avant midi.（arriver）|Mes sœurs {sont parties} ensemble.（partir）|Paul et Luc {sont venus} à pied.（venir）
G11|用未完成过去时铺背景|描述过去持续的状态或习惯，注意人称词尾。|À cinq ans, je {lisais} déjà.（lire，过去习惯）|La route {était} déserte.（être，过去背景）|Chaque hiver, nous {allions} au chalet.（aller，过去习惯）
G12|区分背景与发生的事件|用未完成过去时铺场景，用复合过去时推进事件。|Je {cuisinais} quand la sonnette a retenti.（cuisiner，背景）|Il pleuvait quand le bus {est arrivé}.（arriver，一次到达）|Pendant que vous {dormiez}, j’ai appelé le médecin.（dormir，背景）
G13|过去之前|相对另一个过去时点更早完成，用愈过去时。|À mon arrivée, le train {était parti}.（partir，已经离站）|Elle connaissait la fin : elle {avait lu} le roman.（lire）|Nous {avions réservé} avant leur appel.（réserver，愈过去时）
G14|起点、时长与以后|depuis 表持续至参照时点，pendant 表时长，dans 表距将来事件的间隔。|Il attend ici {depuis} huit heures.（从八点到现在）|Le film commencera {dans} dix minutes.（十分钟后）|J’ai loué ce vélo {pendant} trois jours.（用一个介词表示已结束的持续时间）
G15|近未来|aller 的现在时接不定式。|Je {vais prévenir} le gardien.（prévenir，近未来）|Nous {allons vérifier} le stock.（vérifier，近未来）|Les élèves {vont sortir} à midi.（sortir，近未来）
G16|将来与将来之前|简单将来时说明未来；先将来时定位未来某时之前的完成。|Demain, vous {recevrez} un code.（recevoir，简单将来时）|D’ici vendredi, elle {aura fini} son rapport.（finir，先将来时）|Quand ils {seront rentrés}, nous dînerons.（rentrer，先将来时，ils 指两位男性）
G41|时间边界与频率|选择表达截止、起始或周期的固定形式。|Le magasin ferme {à} dix-neuf heures.（在几点）|La salle est libre {jusqu’à} midi.（直到）|Le car passe toutes {les} vingt minutes.（每二十分钟）
T4|改变交际目的|让听者听出你在提问、否定、建议、命令还是设想。|{Est-ce que} la pharmacie ouvre dimanche ?（用三个词构成疑问框架）|Je ne conduis {plus} la nuit.（不再）|Si j’avais votre numéro, je vous {appellerais}.（appeler，假设）
G06|基本否定|书面否定常用 ne…pas 包围变位动词。|Je {ne} connais pas ce quartier.（书面否定）|Nous n’acceptons {pas} les chèques.（基本否定后半）|Elle {n’}habite pas ici.（省音，含撇号）
G07|疑问与追问|按要获得的信息选疑问词，并注意句型。|{Combien} coûte la livraison ?（多少钱）|{Pourquoi} partez-vous si tôt ?（问原因）|{Où} puis-je imprimer ce formulaire ?（问地点）
G17|情态与义务|pouvoir、vouloir、devoir 等变位后接不定式。|Nous {devons} porter un casque.（devoir，现在时）|Tu {peux} emprunter ma clé.（pouvoir，现在时）|Ils {veulent} prolonger le séjour.（vouloir，现在时）
G18|礼貌与建议|条件式可以弱化请求，或用来提出建议。|{Pourriez}‑vous épeler ce nom ?（pouvoir，礼貌条件式）|Je {voudrais} un duplicata.（vouloir，条件式）|À ta place, je {prendrais} un taxi.（prendre，建议）
G19|条件句|真实条件可用 si＋现在时；假设条件常用 si＋未完成过去时、主句条件式。|Si tu {viens} demain, appelle-moi.（venir，真实条件）|Si nous avions un garage, nous {achèterions} une voiture.（acheter，现在条件式）|Si elle {savait} nager, elle traverserait le lac.（savoir，假设）
G20|虚拟式|必要、愿望或疑虑等框架可要求 que 后用虚拟式。|Il faut que tu {fasses} attention.（faire）|Je souhaite qu’il {soit} présent.（être）|Je doute qu’elle {puisse} venir.（pouvoir）
G24|指示与命令|选择 tu、nous、vous 的命令式，并注意代词位置。|{Fermez} la fenêtre, s’il vous plaît.（fermer，对 vous）|{Allons} voir le responsable.（aller，咱们）|Ne {touche} pas au tableau.（toucher，对 tu）
G37|副词与细分否定|把“不再”“从不”“什么也没有”等意义区分开。|Elle ne voyage {jamais} seule.（从来不）|Nous n’avons {rien} trouvé.（什么都没有）|Il répond {calmement}.（用 calme 的副词形式）
T5|追踪人和事，避免重复|先识别所指和动词搭配，再决定代词或表达视角。|Ces clés ? Je {les} garde.（代替 ces clés）|À Hugo ? Nous {lui} écrivons.（代替 à Hugo）|Le pont a été {fermé} hier.（fermer，被动）
G21|被动与 on|被动以受事作主语；on 可把行动者留在背景中。|Les places sont {réservées} par la mairie.（réserver，被动配合）|Le courrier a {été} distribué.（复合过去时被动，填助动成分）|Dans ce service, {on} parle trois langues.（填泛指人的主语代词）
G29|直接宾语代词|用 le、la、les 等回指直接宾语，通常放在变位动词之前。|Cette imprimante ? Je {la} répare.（代词）|Les billets ? Tu {les} gardes.（代词）|Ce contrat ? Nous {le} signerons lundi.（代词）
G30|间接宾语代词|对 parler à、téléphoner à 等搭配，区分 lui 和 leur。|À ta tante ? Je {lui} téléphone.（代词）|Aux voisins ? Nous {leur} parlons.（代词）|À Farid ? Elle {lui} répondra.（代词）
G31|y、en 与代词位置|y 可指地点，en 可指由 de 引出的数量；留意与其他代词的次序。|À la piscine ? J’{y} vais samedi.（地点）|Des enveloppes ? J’{en} ai six.（数量）|Ces cartes à Léa ? Je {les lui} donne.（两个代词，按顺序）
G32|自指、互指与泛指|借助重读形式、互指动词和不定代词辨认指称。|Lina a construit la table elle-{même}.（亲自）|Les jumelles {se} regardent l’une l’autre.（互指代词）|{Chacun} reçoit un exemplaire.（填以 ch 开头、表示每个人的代词）
T6|把两个意思接起来|判断从句缺什么成分，以及两个意思之间的逻辑关系。|Le dossier {dont} je parle est urgent.（parler de）|J’éteins la lampe {pour} économiser l’énergie.（表示目的，填介词）|Bien qu’il {pleuve}, la marche continue.（pleuvoir）
G22|间接转述|把陈述、一般疑问与特殊疑问嵌入主句。|Elle dit {que} son bus est complet.（转述陈述）|Il demande {si} le guichet est ouvert.（转述是否）|Elle demande {où} habite le guide.（转述地点）
G23|不定式与副动词|同一主语可用不定式或 en＋现在分词连接动作。|Il révise en {marchant}.（marcher，同时）|Avant de {sortir}, vérifie la serrure.（sortir）|Elle apprend en {faisant} des essais.（faire）
G33|关系词 qui、que|看关系词在从句中充当主语还是直接宾语。|Le bus {qui} passe ici va au port.（从句主语）|La photo {que} tu montres est ancienne.（从句宾语）|Le guide {qu’}on attend arrive.（从句宾语，含撇号）
G34|dont、où 与复合关系词|从动词支配、地点或介词选择关系形式。|La ville {où} je suis né est au nord.（地点）|Le budget {dont} nous disposons est limité.（disposer de）|Le pont sur {lequel} je marche est récent.（lequel，配合先行词）
G38|原因、结果与目的|选择连词或介词说明两个动作的逻辑关系。|Le match est annulé {parce que} le terrain est gelé.（用两个词引出直接原因）|Le terrain est gelé, {donc} le match est annulé.（用一个以 d 开头的连接词引出结果）|Elle réserve tôt {pour} payer moins cher.（目的＋不定式）
G39|对比与让步|bien que 后用虚拟式，même si 后用直陈式，malgré 后接名词组。|Bien qu’il {ait} froid, il continue.（avoir）|Même si elle {est} fatiguée, elle viendra.（être，现在时）|{Malgré} le bruit, il a dormi.（填一个表示“尽管”的介词）
`.trim().split('\n').map(line => line.split('|'));
