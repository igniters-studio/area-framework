# Advocacy

*Traduction de v0.5.0. La version anglaise fait référence : [English](../../pillars/advocacy.md).*

> Sont-ils prêts à la recommander ?

Un utilisateur satisfait est le canal de croissance le moins cher : il recommande l'app, la partage, participe à son amélioration. L'Advocacy mesure cette disposition. Elle prend deux formes : **recommander** l'app autour de soi, et **contribuer** à son évolution en proposant ou en votant pour des features. Le pilier reprend l'idée du Referral d'AARRR, mesurée là où l'app peut la voir.

**Objectif business type :** faire des utilisateurs satisfaits un levier de croissance organique et d'amélioration du produit.

## Mesurer le geste, pas son résultat

La suite d'une recommandation se joue hors de l'app, là où elle ne voit rien. La demande de note des stores en est le meilleur exemple : l'app peut la déclencher, mais elle ne sait jamais si la fenêtre s'est affichée, ni si l'utilisateur a noté. Les stores peuvent même décider de ne pas l'afficher.

L'Advocacy mesure donc **ce que l'utilisateur fait dans l'app**. Le KPI de référence ne compte qu'un geste : **l'utilisateur partage l'app elle-même**, par un lien vers sa fiche store, une invitation ou un lien de parrainage. Ce que devient le partage hors de l'app n'est pas mesuré par ce pilier.

Les autres signaux sont optionnels et ont leurs propres KPI, selon ce que l'app contient :

- **Partager un contenu** recommande le contenu autant que l'app : partager sa course parle d'abord de la course.
- **Une réponse positive ou un score NPS** est une déclaration. Dire qu'on recommanderait une app n'est pas la recommander, et seuls les utilisateurs que l'app interroge peuvent répondre.
- **Une contribution** aide à améliorer l'app, mais un feedback peut être une plainte.

| App | Comment un utilisateur partage l'app |
|---|---|
| Course à pied | Invite un ami à un défi, avec un lien vers l'app |
| Budget | Envoie le lien de l'app à un ami |
| Méditation | Invite un proche à méditer avec lui, avec un lien vers l'app |
| Prise de notes | Touche « Partager l'app » dans les réglages |
| E-commerce | Parraine un ami |

Le pilier vaut pour toutes les apps, et toutes peuvent le mesurer : un bouton « Partager l'app », qui envoie le lien de la fiche store, suffit, sans programme de parrainage. Une app qui ne permet pas de la partager ne peut pas mesurer ce KPI : c'est d'abord un manque du produit. Son Minimum Viable Tracking compte donc `invite_shared` comme manquant, et ajouter le bouton corrige les deux.

## KPI de référence : le taux de recommandation

| | |
|---|---|
| **Définition** | Part des utilisateurs activés qui lancent au moins une fois un partage de l'app dans les N jours qui suivent leur aha moment |
| **Cohorte** | Utilisateurs activés : les nouveaux utilisateurs de la période qui atteignent l'[aha moment](activation.md#laha-moment) dans la fenêtre d'activation |
| **Numérateur** | Utilisateurs de la cohorte qui émettent au moins un `invite_shared` dans les N jours suivant leur premier `aha_moment_reached` |
| **Fenêtre N** | 30 jours par défaut. Une app occasionnelle peut l'allonger. Une fois choisie, elle est notée dans le plan de tracking. La changer ouvre une nouvelle série, qui ne se compare pas à l'ancienne |
| **Point de lecture** | Quand chaque utilisateur de la cohorte a eu ses N jours : 37 jours après le premier lancement avec les fenêtres par défaut (7 jours pour s'activer, puis 30) |
| **Unité** | Des utilisateurs distincts |
| **Volume** | Le nombre d'utilisateurs activés de la cohorte qui ont lancé un partage de l'app dans la fenêtre |

**Pourquoi partir de l'aha moment ?** Un utilisateur qui n'a pas perçu la valeur de l'app n'a pas de raison de la recommander. Le compter mélangerait deux problèmes : la valeur non perçue, que mesure l'[Activation](activation.md), et la valeur perçue mais pas transmise, que mesure ce KPI. Un partage lancé avant l'aha moment ne compte pas.

**Ce taux ne couvre pas toute la recommandation.** Il compte les partages qui commencent dans l'app. Le bouche-à-oreille, ou un partage depuis la fiche store, reste invisible pour elle. Un partage lancé puis abandonné compte aussi : l'app ne voit pas la suite.

Il dépend aussi de l'endroit où l'app propose le partage : un bouton caché dans les réglages donne un chiffre bas, et un bouton ajouté après l'aha moment le fera monter sans que les utilisateurs aient changé. Il ne se compare donc dans le temps qu'avec les mêmes endroits d'où partager et le même `aha_version`. Tout changement se note dans le plan de tracking. Le comparer d'une app à l'autre n'a pas de sens.

| Verdict | Condition |
|---|---|
| **Mesurable** | L'aha moment est défini et versionné, l'app permet de la partager, `aha_moment_reached` et `invite_shared` (envoyé quand le partage commence) partent depuis toutes les surfaces où ils peuvent se produire, `app_opened` est en place avec `is_first_launch`, et les Fondations sont respectées |
| **Partiel** | `aha_moment_reached` part, mais l'aha moment qu'il représente n'est écrit nulle part, l'un des deux events manque sur une partie des surfaces, `aha_moment_reached` part sur autre chose que l'aha moment, `invite_shared` part sur autre chose que le début du partage (l'ouverture de l'écran d'invitation, par exemple), `is_first_launch` ou `aha_version` est absent, ou l'une des Fondations est incomplète |
| **Non mesurable** | Aucun event ne signale l'aha moment ou le partage, l'app ne permet pas de la partager, ou `app_opened` n'est pas envoyé. Le partage de contenu, une question de satisfaction, un NPS, la co-création ou la demande de note seuls ne suffisent pas |

Une app sans compte n'est pas pénalisée : son verdict précise seulement qu'il porte sur des installations (voir [l'identité](../foundations.md#1-lidentité) dans les Fondations).

## KPI complémentaires

Ces KPI complètent le KPI de référence, et aucun ne le remplace. Sauf le premier, ils dépendent de ce que l'app contient.

| KPI | Définition |
|---|---|
| **Taux de partage de l'app** | Part des utilisateurs actifs qui lancent au moins un partage de l'app (`invite_shared`) dans le mois, ou dans le trimestre pour une app à usage peu fréquent. Il couvre les utilisateurs de longue date, que le KPI de référence laisse de côté |
| **Satisfaction déclarée** | Part des utilisateurs interrogés qui répondent positivement à `satisfaction_prompt_answered`, par `trigger_context` |
| **NPS** | Part des scores de 9 et 10 moins part des scores de 0 à 6, sur `nps_answered`, si l'app le mesure |
| **Taux de partage de contenu** | Part des utilisateurs actifs qui lancent au moins un partage de contenu (`content_shared`) dans la période |
| **Taux de contribution** | Part des utilisateurs actifs qui émettent au moins un `co_creation_contributed` dans la période |
| **Rétention des contributeurs** | Rétention cœur des nouveaux utilisateurs qui contribuent dans les N premiers jours (la fenêtre d'activation), lue après ces N jours et comparée à celle des autres nouveaux utilisateurs de la même période. Comparer à tous ceux qui ont contribué un jour fausserait l'écart : un utilisateur qui contribue à J25 est forcément encore là à J25. C'est une corrélation : les contributeurs étaient sans doute déjà les plus engagés |
| **Sollicitation de note** | Part des utilisateurs actifs pour qui l'app a appelé la demande de note dans la période, par `trigger_context`. Il dit si l'app demande au bon moment, sans demander trop souvent |

## Events

| Event | Quand | Propriétés | Obligatoire si |
|---|---|---|---|
| `satisfaction_prompt_answered` | L'utilisateur répond à une question de satisfaction posée dans l'app | `satisfaction_answer`, `trigger_context` | L'app pose la question |
| `nps_answered` | L'utilisateur donne un score NPS | `nps_score`, `trigger_context` | L'app mesure le NPS |
| `review_prompt_triggered` | L'app appelle la demande de note du store. Le store décide s'il l'affiche | `trigger_context` | L'app demande une note |
| `invite_shared` | L'utilisateur lance le partage de l'app elle-même : un lien vers l'app ou sa fiche store, une invitation, son lien de parrainage | `share_method` | Attendu dans toute app |
| `content_shared` | L'utilisateur lance le partage d'un contenu de l'app | `content_type`, `share_method` | L'app permet le partage |
| `co_creation_contributed` | L'utilisateur propose une idée, vote pour une feature ou envoie un retour | `co_creation_action` | L'app intègre un outil de co-création |

**Quand part un event de partage ?** Quand le partage commence : la feuille de partage s'ouvre, le lien est copié, ou le partage propre à l'app est envoyé. C'est la même règle sur iOS et Android. Les plateformes et les bibliothèques ne disent pas toutes si le partage a abouti, ni vers quelle cible. Compter seulement le début du partage mesure partout la même chose : une intention de partage, comparable d'une plateforme à l'autre.

**Quel event pour quel partage ?** Cela dépend de ce que l'utilisateur partage :

| L'utilisateur… | Event |
|---|---|
| Partage l'app : un lien vers sa fiche store, une invitation à rejoindre l'app, son lien de parrainage | `invite_shared` |
| Envoie un contenu pour que quelqu'un le voie, même si le lien porte son code de parrainage | `content_shared` |
| Invite quelqu'un dans un espace commun ou à un défi, par un lien qui l'invite aussi à installer l'app | `invite_shared` : le lien fait connaître l'app à quelqu'un qui ne l'a peut-être pas |
| Donne accès à un espace commun ou à un défi d'une autre façon, comme ajouter un utilisateur de l'app à une liste remplie à deux | `feature_used` : c'est une feature, pas une recommandation |
| Exporte ses propres données, comme une sauvegarde ou un export de compte, même par la feuille de partage | Aucun de ceux-ci : il récupère ses données, il ne les montre à personne |

Un partage n'envoie qu'un seul de ces events.

## Propriétés

| Propriété | Valeurs |
|---|---|
| `satisfaction_answer` | `positive`, `negative` |
| `trigger_context` | Le moment choisi par l'app : `post_aha_moment`, `post_positive_event`, `day_7`, `day_30` (7 ou 30 jours après le premier lancement) |
| `nps_score` | Entier de 0 à 10 |
| `share_method` | Le moyen : `share_sheet` (feuille de partage du système), `link_copied`, `in_app` (fonction de partage propre à l'app) |
| `content_type` | Type de contenu partagé, propre à l'app : `run`, `product`, `note`… |
| `co_creation_action` | `feature_requested`, `roadmap_voted`, `feedback_submitted` |

## La demande de note

La question de satisfaction et la demande de note sont deux mécaniques indépendantes. **La demande de note ne se conditionne jamais à une réponse positive.** La [documentation de l'In-App Review API de Google Play](https://developer.android.com/guide/playcore/in-app-review) interdit de poser à l'utilisateur la moindre question avant ou pendant la demande de note, y compris « Vous aimez l'app ? ». Elle déconseille aussi de la déclencher depuis un bouton : le store peut ne rien afficher, et l'utilisateur croit que l'app est cassée. Un bouton « Noter l'app » dans les réglages ouvre plutôt la page de l'app sur le store.

L'app choisit donc le moment de la demande d'après ce que fait l'utilisateur, par exemple juste après l'aha moment, juste après un moment positif, ou 7 ou 30 jours après le premier lancement, et `trigger_context` dit lequel.

## Les questions auxquelles ce pilier répond

- Parmi ceux qui ont perçu la valeur de l'app, combien la recommandent ?
- Mes utilisateurs sont-ils satisfaits, et à quel moment de leur parcours ?
- Quels contenus mes utilisateurs partagent-ils ?
- Mes contributeurs restent-ils plus longtemps que les autres ?
- Mon programme de parrainage amène-t-il des utilisateurs qui s'activent ?

## Le parrainage

Beaucoup d'apps font de la recommandation un levier d'acquisition, et récompensent le parrain par une réduction, un mois offert ou des points. Une bonne partie de ce parcours se passe dans l'app :

1. Le parrain lance une invitation : `invite_shared`, l'event que compte le KPI de référence.
2. Le filleul ouvre l'app depuis un lien de parrainage : `referral_link_opened`. Le lien mène souvent d'abord à une page web qui présente l'offre. L'app ne voit pas cette page : l'event part à l'ouverture de l'app.
3. Le parrainage est rattaché au compte du filleul : `referral_code_applied`. Le code, tapé par le filleul ou porté par le lien, désigne le parrain, ce qui relie les deux utilisateurs.
4. Le filleul atteint, ou non, l'aha moment : `aha_moment_reached`, lu sur les utilisateurs parrainés.
5. L'app récompense le parrain : `reward_received`.

Ouvrir le lien et rattacher le parrainage sont deux étapes distinctes : un filleul peut ouvrir le lien, voir l'offre, et ne jamais aller plus loin. Un lien de parrainage envoie `referral_link_opened` à la place de `deep_link_opened`, pour ne pas compter deux fois la même ouverture.

Un code saisi à la main se mesure sans aucun outil d'attribution. Un lien de parrainage, lui, doit survivre à l'installation de l'app : il demande un lien différé, fourni par un outil d'attribution ou un service de liens.

| Event | Quand | Propriétés | Obligatoire si |
|---|---|---|---|
| `referral_link_opened` | L'app s'ouvre depuis un lien de parrainage, directement ou après l'installation par un lien différé | | L'app a des liens de parrainage |
| `referral_code_applied` | Le parrainage est rattaché au compte du filleul, par un code tapé ou porté par le lien | `referral_source` | L'app a un programme de parrainage, par code ou par lien |
| `reward_received` | L'utilisateur reçoit une récompense de l'app | `reward_reason`, `reward_type` | L'app récompense ses utilisateurs |

| Propriété | Valeurs |
|---|---|
| `referral_source` | `code` (tapé par le filleul), `link` (porté par le lien de parrainage) |
| `reward_reason` | `referral`, `contribution`, `other` |
| `reward_type` | `discount`, `free_period`, `credit`, `points` |

`reward_received` est volontairement générique : il couvre aussi les récompenses accordées pour une contribution, comme une idée retenue dans la roadmap. Il n'envoie jamais de montant, puisque le revenu est hors périmètre. Il peut partir du serveur, quand c'est lui qui accorde la récompense.

| KPI | Définition |
|---|---|
| **Conversion des liens de parrainage** | Part des utilisateurs qui émettent `referral_link_opened` puis `referral_code_applied` dans les 30 jours qui suivent, lue à J7 et J30 comptés depuis `referral_link_opened`. L'écart entre J7 et J30 dit si une relance au filleul vaut le coup |
| **Filleuls par parrain** | Nombre d'utilisateurs dont le parrainage est rattaché au compte (`referral_code_applied`), rapporté au nombre d'utilisateurs qui ont lancé au moins un partage de l'app (`invite_shared`), sur une même période glissante de 30 jours. Indicatif : un partage et le code qui le suit peuvent tomber sur deux périodes, un partage sans code ni lien de parrainage compte aussi, ce qui fait baisser le chiffre, et un code porté par un contenu partagé (`content_shared`) compte le filleul sans son parrain, ce qui le fait monter |
| **Activation des filleuls** | Taux d'activation des utilisateurs parrainés, comparé à celui des autres nouveaux utilisateurs de la même période. Comme toujours, c'est une corrélation : un filleul arrive souvent avec une recommandation qui le motive déjà |
| **Parrains récompensés** | Nombre de parrains distincts qui reçoivent une récompense pour un parrainage dans la période |

Reste hors de portée de l'app : relier une installation à une invitation quand le filleul n'applique aucun code et n'ouvre aucun lien. C'est le travail des outils d'attribution.

## Les erreurs classiques

- Conditionner la demande de note à une réponse positive à une question de satisfaction. Google Play l'interdit.
- Déclencher la demande de note depuis un bouton.
- Présenter `review_prompt_triggered` comme une note obtenue. L'app ne sait jamais si l'utilisateur a noté.
- Compter la consultation de la roadmap ou du changelog comme une contribution. C'est une lecture.
- Envoyer le commentaire libre d'un NPS ou d'un feedback en propriété. C'est du texte libre, que les conventions interdisent.
- Présenter le taux de recommandation comme toute la recommandation que l'app reçoit. Il ne compte que les partages qui commencent dans l'app.
- Comparer le taux de recommandation après avoir ajouté ou déplacé un bouton de partage, ou après avoir changé la définition de l'aha moment.
- Envoyer `content_shared` pour un export de données, ou pour l'accès à un espace commun dans l'app.
- Lire `referral_link_opened` comme un nombre d'installations venues du parrainage. Il compte des ouvertures depuis un lien ; les installations relèvent de l'attribution.
- Accorder une récompense sans event : impossible ensuite de savoir combien de parrains le programme a réellement récompensés.
- Envoyer le montant d'une récompense en propriété. Le type suffit, le montant relève du revenu.
