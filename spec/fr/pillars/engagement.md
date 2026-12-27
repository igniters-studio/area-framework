# Engagement

*Traduction de v0.5.0. La version anglaise fait référence : [English](../../pillars/engagement.md).*

> Quand ils sont là, utilisent-ils l'app pour ce qu'elle sait faire de mieux ?

Ouvrir une app n'est pas l'utiliser. Un utilisateur peut revenir tous les jours, jeter un œil et repartir sans jamais faire ce pour quoi l'app existe. L'Engagement mesure l'usage réel : l'action cœur, sa fréquence, et les features qui comptent. Le pilier vient de [HEART](https://research.google.com/pubs/archive/36299.pdf), où il mesure l'implication de l'utilisateur. AREA le recentre sur l'action cœur, parce que c'est elle qui fait la valeur d'une app mobile.

**Objectif business type :** faire de l'action cœur une habitude, et savoir quelles features créent de la valeur.

## L'action cœur

L'action cœur est **l'action qui délivre la valeur de l'app**, celle que l'utilisateur répète parce qu'il en tire quelque chose. L'aha moment s'appuie sur elle (voir [Activation](activation.md#laha-moment)).

| App | Action cœur |
|---|---|
| Course à pied | Enregistrer une course |
| Budget | Catégoriser une dépense |
| Méditation | Terminer une séance |
| Prise de notes | Créer une note |
| E-commerce | Passer une commande |

Pour la trouver, deux questions. D'abord : si on demande à un utilisateur à quoi lui sert l'app, que répond-il ? Puis, dès que l'app a des données : qu'est-ce que font, plus que les autres, les utilisateurs qui restent ? La première donne une hypothèse, la seconde la confirme ou la corrige.

L'action cœur est un résultat obtenu, jamais une navigation : ouvrir l'app, afficher un écran ou parcourir une liste ne sont pas des actions cœur.

Une app a une seule action cœur. Elle peut avoir plusieurs types quand ils délivrent la même valeur, par exemple enregistrer une course ou suivre un programme. Ils restent un seul event, distingués par la propriété `core_action_type`. Pour distinguer un type de l'action cœur d'une autre action, une question : un utilisateur qui ne fait que cette action revient-il pour la valeur de l'app ? Sinon, c'est une étape du chemin vers l'aha moment (voir [Activation](activation.md#laha-moment)) ou une feature au-delà de l'action cœur (`feature_used`). Une action faite une fois, ou rarement, n'est pas non plus une action cœur : l'action cœur se répète.

Comme l'aha moment, l'action cœur se définit avant le tracking. La Rétention se mesure dessus : sans action cœur, aucun des deux piliers ne se lit.

### Les résultats automatiques

Une app peut produire le résultat à la place de l'utilisateur, comme une app de course qui détecte les courses et les enregistre seule. Écarter ces résultats ferait passer un utilisateur fidèle pour inactif. Les envoyer à chaque ouverture ferait de la rétention une mesure des ouvertures. Un résultat automatique n'est donc un type de l'action cœur que si trois conditions sont réunies :

- **Il délivre la valeur que l'utilisateur a mise en place** : il a activé l'automatisme, ou choisi ses réglages.
- **Il a son propre `core_action_type`**, comme `run_detected`, distinct des types que l'utilisateur réalise lui-même.
- **Il part quand l'utilisateur voit de nouveaux résultats dans l'app ouverte**, une seule fois pour tous ceux qu'il découvre à ce moment-là. Jamais depuis l'arrière-plan, jamais quand il n'y a rien de nouveau.

Une synchronisation, un import, une restauration ou une migration seuls ne comptent jamais : ils déplacent des données, sans délivrer la valeur que l'utilisateur est venu chercher.

Avec un type automatique, le taux d'usage cœur et la rétention cœur se lisent aussi par `core_action_type`, pour distinguer les utilisateurs qui réalisent eux-mêmes l'action cœur de ceux qui viennent seulement en voir les résultats.

### D'où part l'action

`core_action_type` dit **ce que** l'utilisateur a fait. Il ne dit pas **d'où il l'a lancé** : de l'accueil, de ses favoris, d'une notification. Quand l'app a besoin de cette réponse, elle ajoute la propriété facultative `action_source` à `core_action_completed`, ainsi qu'à `aha_moment_reached` et `feature_used`, avec le même sens. Aucun KPI ne l'exige : elle sert à les découper.

**Par défaut, sa valeur est le nom de l'écran où l'utilisateur a lancé l'action**, pas celui de l'écran qui envoie l'event. Dans une app de méditation, un utilisateur choisit une séance dans ses favoris et la termine dans le lecteur :

| | Valeur | Ce qu'elle apprend |
|---|---|---|
| **Juste** | `action_source: favorites` | Les favoris mènent à des séances terminées |
| **Faux** | `action_source: player` | Rien : toutes les séances se terminent dans le lecteur, donc la valeur ne change jamais |

- **Une action faite sur place**, comme marquer une séance comme faite depuis une liste, part de l'écran courant : la liste, pas l'écran d'avant.
- **Une action lancée hors des écrans de l'app** le dit : `notification`, `link`, `widget`.
- **Un [résultat automatique](#les-résultats-automatiques)** ne porte pas la propriété : l'utilisateur ne l'a lancé de nulle part, et son `core_action_type` dit déjà qu'il est automatique.

L'app peut remplacer ce défaut par sa propre liste fermée, plus fine ou plus large que ses écrans, écrite dans le plan de tracking : `home`, `favorites`, `program`, `search`, `notification`, `link`.

`entry_point` répond à une autre question : ce qui a amené l'app au premier plan. Un utilisateur peut ouvrir l'app depuis son icône, puis lancer une séance depuis ses favoris.

## KPI de référence : le taux d'usage cœur

| | |
|---|---|
| **Définition** | Part des utilisateurs actifs de la période qui réalisent au moins une fois l'action cœur |
| **Actifs** | Utilisateurs qui émettent au moins un `app_opened` ou un `core_action_completed` dans la période |
| **Numérateur** | Utilisateurs actifs qui émettent au moins un `core_action_completed` dans la période |
| **Période** | La semaine par défaut, le mois pour une app à usage peu fréquent |
| **Unité** | Des utilisateurs distincts |
| **Volume** | Le nombre d'utilisateurs qui ont réalisé l'action cœur dans la période. Un taux qui monte pendant que ce nombre baisse signale une base qui se réduit à ses fidèles |

Ce KPI répond directement à la question du pilier : parmi ceux qui viennent, combien se servent vraiment de l'app ?

| Verdict | Condition |
|---|---|
| **Mesurable** | L'action cœur est définie, `core_action_completed` part à chaque réalisation et depuis toutes les surfaces où elle se fait, `app_opened` est en place, et les Fondations sont respectées |
| **Partiel** | L'event part, mais l'action cœur qu'il représente n'est écrite nulle part, il manque sur une partie des surfaces (widget, action depuis une notification, extension de partage…), part sur autre chose qu'un résultat obtenu (une synchronisation, un import, un résultat automatique envoyé depuis l'arrière-plan), ou l'une des Fondations est incomplète |
| **Non mesurable** | Aucun event ne signale l'action cœur, souvent parce qu'elle n'a jamais été définie, ou `app_opened` n'est pas envoyé |

## KPI complémentaires

| KPI | Définition |
|---|---|
| **Fréquence de l'action cœur** | Pour chaque utilisateur, l'intervalle médian entre deux jours où il réalise l'action cœur. Plusieurs actions le même jour comptent pour un jour. Le KPI est la médiane de ces intervalles sur les utilisateurs actifs qui ont au moins deux jours d'action cœur dans la période : un seul jour ne donne aucun intervalle |
| **Part d'utilisateurs intensifs** | Part des utilisateurs actifs qui réalisent l'action cœur au moins N jours dans la période. N est propre à chaque app : il se fixe après avoir regardé la distribution réelle, puis il est noté dans le plan de tracking. Le changer ouvre une nouvelle série, qui ne se compare pas à l'ancienne |
| **Adoption d'une feature** | Part des utilisateurs actifs qui émettent `feature_used` pour cette feature dans la période |
| **Atteinte d'un écran** | Part des utilisateurs actifs qui affichent un écran donné dans la période, si l'app trace la navigation |

## Events

| Event | Quand | Propriétés | Obligatoire si |
|---|---|---|---|
| `core_action_completed` | À chaque réalisation de l'action cœur, première comprise, depuis toutes les surfaces où elle se fait | `core_action_type`. Facultative : `action_source` | Toujours (socle) |
| `feature_used` | Quand l'utilisateur se sert d'une feature identifiée dans le plan de tracking | `feature_name`, et `user_plan` si l'app a une offre payante. Facultative : `action_source` | L'app a des features distinctes de l'action cœur |
| `screen_viewed` | L'utilisateur affiche un écran | `screen_name` | L'app analyse ses parcours écran par écran |

`screen_viewed` est le nom AREA de la vue d'écran. Certains outils ont leur propre event de vue d'écran, au nom réservé : la couche qui envoie les events peut traduire `screen_viewed` vers cet event natif, mais le plan de tracking ne connaît qu'un seul nom. Il ne sert à aucun KPI de référence : AREA mesure l'activité avec `app_opened`, pas avec des vues d'écran.

## Propriétés

| Propriété | Valeurs |
|---|---|
| `core_action_type` | Type d'action cœur, propre à l'app. Même propriété que sur `aha_moment_reached`. Un [résultat automatique](#les-résultats-automatiques) a son propre type |
| `action_source` | D'où l'utilisateur a lancé l'action : par défaut, le nom de l'écran d'où il l'a lancée (voir [d'où part l'action](#doù-part-laction)). La liste est fermée et documentée dans le plan de tracking |
| `feature_name` | Nom de la feature, propre à l'app : `export_pdf`, `set_goal`… La liste est fermée et documentée dans le plan de tracking |
| `user_plan` | Palier de l'offre au moment où la feature est utilisée, si l'app en a une payante. C'est une copie de la propriété utilisateur des Fondations : elle garde la valeur au moment de l'usage, quand la propriété utilisateur affiche souvent la valeur actuelle |
| `screen_name` | Nom de l'écran, propre à l'app. La liste est fermée et documentée dans le plan de tracking |

## Les questions auxquelles ce pilier répond

- Parmi les utilisateurs qui viennent, combien se servent de l'app pour ce qu'elle sait faire ?
- À quelle fréquence l'action cœur revient-elle ?
- Quelles features sont vraiment utilisées, et par qui ?
- Quelle part de mes utilisateurs en fait un usage intensif ?

## Les erreurs classiques

- Mesurer l'engagement en ouvertures d'app ou en durée de session. Un utilisateur peut ouvrir l'app tous les jours sans jamais réaliser l'action cœur.
- Choisir une navigation comme action cœur : afficher un écran, ouvrir un onglet.
- Envoyer `core_action_completed` depuis un seul écran, alors que l'action cœur se fait aussi depuis un widget, une notification ou une extension de partage. Sur mobile, ces surfaces comptent.
- Envoyer `core_action_completed` pour une synchronisation ou un import, ou pour un résultat automatique que l'utilisateur n'a pas vu. L'app travaille, mais personne n'est revenu.
- Envoyer `feature_used` à l'affichage d'un écran. Ça double `screen_viewed` et ne dit pas si la feature a servi.
- Envoyer dans `action_source` l'écran qui envoie l'event au lieu de celui où l'utilisateur a lancé l'action. Une propriété qui a toujours la même valeur n'apprend rien.
- Laisser `feature_name` ou `screen_name` libres. Sans liste fermée, chaque développeur invente ses valeurs et la même feature apparaît sous trois noms.
- Envoyer un compteur en propriété (« Nième action cœur »). Il se calcule dans l'outil.
- Lire le taux d'usage cœur sans son volume.
- Fixer le seuil des utilisateurs intensifs avant d'avoir regardé la distribution.
