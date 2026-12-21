# UPTIME — Bible de game design

Dec 13, 2026 · @Bastien

Ce document décrit tout le jeu : ères, systèmes, boucles, réseau, matériel, IPs et automatisation. Les listes chiffrées (transitaires, matériel, commandes, tickets, talents…) sont dans le tableur de données associé.

## Vue d'ensemble

UPTIME est un jeu de gestion solo, jouable dans le navigateur, où l'on fait grandir un hébergeur depuis un garage jusqu'à un opérateur multi-sites. On y apprend le vrai métier en le pratiquant : rien ne fonctionne par magie, tout se construit, se configure et se dépanne.

### Public visé

Une niche assumée : les gens qui aiment l'infrastructure. Sysadmins, devops, techniciens qui veulent progresser, étudiants en informatique d'infrastructure. Le jeu ne simplifie pas pour les joueurs qui ne connaissent rien à l'informatique ; il reste jouable grâce au mode guidé et au système d'aide.

### Principes de conception

1. **Apprendre en faisant, jamais par quiz.** Le joueur construit et répare comme en production, sans risque réel.
2. **Maîtriser avant d'automatiser.** Chaque tâche se fait d'abord à la main ; N répétitions donnent le savoir-faire qui débloque son automatisation.
3. **Rien ne marche par magie.** Un ping ne passe que si le lien physique, le L2, le L3 et le routage sont corrects.
4. **L'automatisation se configure et s'entretient.** Un panel acheté ne fait rien tant que le joueur ne l'a pas branché à son infrastructure.
5. **On change d'ère quand l'ère actuelle bloque**, pas seulement parce qu'on a de l'argent.
6. **Aider sans faire à la place.** L'aide dit le quoi et le pourquoi, jamais où cliquer.
7. **Les raccourcis se paient plus tard** : étapes sautées, matériel d'occasion, routes non filtrées rapportent tout de suite et coûtent en tickets, incidents et réputation.
8. **Deux niveaux de lecture** : mode guidé (options prêtes) et mode sysadmin (configuration détaillée).

### Mode de jeu et temps

- **Solo uniquement.** Concurrents, marché des IPs et prix sont simulés.
- **Vitesse au choix du joueur** : pause, ×1, ×2, ×3, ×5. Toutes les actions restent possibles en pause ; la pause ne pénalise jamais.
- **À ×1, une journée de jeu dure 10 minutes réelles** (2 minutes à ×5). Une livraison de 3 jours prend 30 minutes à ×1.
- **Option : retour automatique à ×1** quand une alerte critique tombe.

### Interface permanente

La barre du haut affiche toujours la trésorerie (avec son évolution par mois), le niveau et la barre d'XP, les points de talent à dépenser, la date du jeu et les contrôles de vitesse. Le menu : Tableau de bord, Salle, Réseau, Infra, Clients, Commandes, Stock, Boutique, Talents.

## Les six ères

Une partie traverse six ères. Chacune change le lieu, les contraintes, le réseau, les IPs et les clients ; on passe à la suivante en remplissant ses objectifs, au moment où l'ère actuelle bloque la croissance. Les objectifs détaillés sont dans l'onglet Objectifs du tableur.

| Ère | Lieu | Durée visée | Niveaux | Contrainte principale | Le « mur » qui pousse à partir |
| --- | --- | --- | --- | --- | --- |
| 1. Garage | Étagère, box fibre | 1 à 2 h de jeu | 1 à 5 | 16 A, chaleur, upload, pas de SLA | Plus de courant, une seule IPv4, pannes de box |
| 2. Colocation | Baies louées | 3 à 5 h | 6 à 12 | kW réservés payés, déplacements | Plus de baies disponibles, kW trop chers |
| 3. Salle privée | Suite dans un datacenter neutre | 5 à 8 h | 13 à 20 | Conception de salle, PUE | Plafond électrique du bâtiment |
| 4. Datacenter | Bâtiment à soi | 8 à 12 h | 21 à 28 | Raccordement, redondance, Tier | Clients qui exigent deux sites |
| 5. Deuxième site | Second bâtiment | 6 à 10 h | 29 à 34 | Interconnexion, latence | Marché régional saturé |
| 6. Opérateur mondial | Multi-régions | Fin de partie | 35 à 40 | Échelle, coûts fixes | Exit (prestige) |

### Ère 1 — Le garage

**Situation :** 2 à 3 serveurs d'occasion sur une étagère, une box fibre grand public, 500 € de départ.

- **Contraintes :** disjoncteur 16 A (3,5 kW utiles, tout saute au-delà, box comprise) ; chaleur l'été (35 °C, throttling) ; upload limité et partagé ; aucune garantie du FAI ; tout se fait à la main.
- **Ce que le joueur fait :** installer un hyperviseur, créer des VPS à la main, configurer le réseau de chaque VPS, obtenir ses premières IPs, acheter une deuxième ligne, remplacer la box par un vrai routeur, répondre aux premiers tickets.
- **Clients :** particuliers, petits serveurs de jeu, sites vitrines.
- **Débloque :** colocation, premier ASN sponsorisé, technicien embauchable.

### Ère 2 — La colocation

**Situation :** une baie louée chez un hébergeur PNJ, puis plusieurs. Courant stable, climatisation fournie, accès par badge.

- **Contraintes :** électricité au kW réservé (payée même inutilisée) ; déplacement pour toute intervention physique ; règles de l'hébergeur.
- **Ce que le joueur fait :** monter son premier cluster de trois nœuds, choisir le stockage, vendre des dédiés, prendre un ASN, commander des cross-connects vers un transitaire et un IX, monter ses sessions BGP, louer puis acheter des IPs, embaucher.
- **Clients :** PME, petits e-commerces, serveurs de jeu sérieux, premiers revendeurs.
- **Débloque :** salle privée, achat d'IPs, statut de LIR, panels.

### Ère 3 — La salle privée

**Situation :** une suite entière dans un datacenter neutre. Bâtiment, courant et froid fournis ; l'intérieur est au joueur.

- **Contraintes :** dessiner la salle (baies, allées, confinement, kW par baie) ; viser un bon PUE ; plafond électrique du bâtiment.
- **Ce que le joueur fait :** fabric leaf-spine, VXLAN et EVPN, deux routeurs de bordure, peering et caches CDN, stockage distribué, dédiés à grande échelle avec PXE et panel, premières certifications, réseau d'administration hors bande.
- **Clients :** grands e-commerces, studios, clients certifiés, premiers clients IA.
- **Débloque :** datacenter à soi, appels d'offres, grands comptes.

### Ère 4 — Le datacenter à soi

**Situation :** on construit ou rachète un bâtiment ; on devient hébergeur pour les autres.

- **Contraintes :** terrain (prix, inondation, fibres, climat) ; raccordement électrique de plusieurs mois ; redondance (groupes, onduleurs, deux arrivées) qui fixe le Tier ; refroidissement.
- **Ce que le joueur fait :** amener deux entrées fibre séparées, ouvrir une meet-me room, attirer des opérateurs, vendre de la colocation, gérer un portefeuille d'IPs, refroidissement liquide pour l'IA, orchestrateur.
- **Clients :** banques, santé, hyperscalers PNJ, colocation pour d'autres hébergeurs PNJ.
- **Débloque :** deuxième site, DWDM, IX hébergé.

### Ère 5 — Le deuxième site

**Situation :** un second bâtiment, dans une autre ville.

- **Contraintes :** interconnexion (VPN, longueur d'onde louée ou fibre noire) ; latence réelle d'environ 5 µs par km ; split-brain possible.
- **Ce que le joueur fait :** répliquer, bâtir un PRA, migrer des VM entre sites, annoncer en anycast, étendre le VXLAN entre sites.
- **Clients :** ceux qui exigent deux sites (banques, santé), SaaS à forte disponibilité.
- **Débloque :** régions supplémentaires.

### Ère 6 — Opérateur mondial

**Situation :** plusieurs régions, présence dans plusieurs points d'échange.

- **Ce que le joueur fait :** arbitrer entre régions (prix de l'énergie, fiscalité, latence), gérer des équipes, optimiser les coûts.
- **Fin de cycle :** l'**exit**. Le joueur revend l'entreprise et repart d'un garage avec des points d'héritage (talents de départ, réputation, carnet d'adresses).

## Les périmètres : tous les systèmes du jeu

Le jeu compte 32 systèmes. Chacun est livré dans une version précise : la V1 (garage) en contient 19, chaque version suivante en ajoute. Complexité : S = quelques jours, M = une à deux semaines, L = plusieurs semaines de développement assisté.

### Socle (toutes versions)

| # | Système | Ce qu'il fait | Version | Dépend de | Complexité |
| --- | --- | --- | --- | --- | --- |
| 1 | Moteur de temps | Ticks, pause, ×1 à ×5, calcul hors ligne de la journée | V1 | — | M |
| 2 | Économie | Trésorerie, revenus récurrents, coûts fixes, factures | V1 | 1 | M |
| 3 | Sauvegarde de partie | Sauvegarde locale et export | V1 | — | S |
| 4 | Interface et navigation | Barre permanente, menu, tableau de bord | V1 | — | M |
| 5 | XP, niveaux et talents | Gain d'XP, niveaux, arbre de 6 branches | V1 | 2 | M |
| 6 | Savoir-faire | Compteur de répétitions par tâche, déblocages | V1 | 5 | S |
| 7 | Aide en 4 niveaux | Symptôme, couche, fiche, expert | V1 | 13 | M |

### Matériel et salle

| # | Système | Ce qu'il fait | Version | Dépend de | Complexité |
| --- | --- | --- | --- | --- | --- |
| 8 | Baies et rackage | Placement par U, câblage, PDU A et B | V1 | 4 | M |
| 9 | Composants et compatibilité | CPU, RAM, disques, cartes, alimentations, règles | V1 | 8 | L |
| 10 | Électricité et chaleur | kW, disjoncteur, température, throttling, PUE | V1 | 8 | M |
| 11 | Usure et pannes | Courbes de panne, SMART, garanties | V1 | 9 | M |
| 12 | Boutique | Neuf, reconditionné, occasion, verrous, panier | V1 | 2, 9 | M |
| 13 | Tickets et clients | Satisfaction, SLA, churn, réputation | V1 | 2 | L |
| 14 | Stock et pièces | Inventaire, seuils spare, emplacements, mouvements | V2 | 12 | M |
| 15 | Vue iso 3D | Baies en iso, serveur ouvert, interventions | V3 | 8, 9 | L |
| 16 | Conception de salle | Plan, allées, confinement, kW par baie | V3 | 10 | L |
| 17 | Bâtiment | Terrain, raccordement, groupes, Tier | V4 | 16 | L |

### Système et production

| # | Système | Ce qu'il fait | Version | Dépend de | Complexité |
| --- | --- | --- | --- | --- | --- |
| 18 | Hyperviseur et VPS | Création manuelle de VM, ressources, voisins bruyants | V1 | 9 | L |
| 19 | Commandes | File, réalisation, validation, ticket si erreur | V1 | 13, 18 | M |
| 20 | Cluster et stockage | Quorum, local, SAN, distribué, HA, migration | V2 | 18 | L |
| 21 | Serveurs dédiés | Cycle de vie, installation (USB, IPMI, PXE) | V2 | 9, 19 | M |
| 22 | Panels | Panel VPS et bare-metal à configurer et entretenir | V3 | 20, 21 | L |
| 23 | Automatisations | Paliers par tâche, monitoring, facturation | V2 à V4 | 6, 22 | L |
| 24 | Sauvegardes et PRA | 3-2-1, réplication, plan de reprise | V2 à V5 | 20 | M |

### Réseau et IPs

| # | Système | Ce qu'il fait | Version | Dépend de | Complexité |
| --- | --- | --- | --- | --- | --- |
| 25 | Moteur de connectivité | Contrôle L1 → politique, ping, traceroute | V1 | 8 | L |
| 26 | Accès Internet | FTTH, offre pro, multi-WAN, NAT | V1 | 25 | M |
| 27 | IPs et réputation | Options d'IPs, IPAM, blacklists, abuse | V1 | 25 | L |
| 28 | BGP simplifié | Sessions, 3 règles de choix, filtres, ROA | V2 | 25, 27 | L |
| 29 | Transit, IX et peering | Marché de la connectivité, cross-connects | V2 | 28 | M |
| 30 | Fabric interne | Leaf-spine, VLAN, VXLAN, EVPN, MTU | V3 | 25 | L |
| 31 | Multi-sites | Longueurs d'onde, fibre noire, anycast | V5 | 28, 30 | L |
| 32 | Événements et incidents | Canicule, DDoS, pelleteuse, post-mortem | V1 à V5 | 11, 13 | M |

### Ce que représentent ces chiffres

La V1 regroupe 19 systèmes, dont 5 de complexité L. Même en développement assisté par IA, c'est le plus gros bloc du projet : la V1 pose le socle sur lequel tout le reste s'appuie. Les versions suivantes ajoutent chacune 3 à 6 systèmes.

## Les gameplays : toutes les boucles de jeu

Le jeu tourne sur sept boucles imbriquées, de la plus courte (30 secondes) à la plus longue (une partie entière).

| Boucle | Durée | Déroulé | Récompense |
| --- | --- | --- | --- |
| Alerte | 30 s à 2 min | Une alerte tombe, le joueur regarde, agit ou ignore | Évite un incident |
| Commande | 2 à 10 min | Commande → réalisation → validation → ticket si erreur | Revenu récurrent, XP, savoir-faire |
| Ticket | 2 à 15 min | Ticket → diagnostic → correction → clôture | Réputation, XP |
| Incident majeur | 10 à 30 min | Alerte critique → pause → diagnostic → réparation → post-mortem | XP, amélioration permanente |
| Croissance | 30 min à 2 h | Acheter → livrer → racker → mettre en service → vendre | Capacité, revenus |
| Automatisation | 1 à 3 h | Savoir-faire → talent → achat → configuration → entretien | Temps libre, échelle |
| Ère | 1 à 12 h | Objectifs → mur → déménagement → nouvelles règles | Nouveau contenu |

### La boucle de commande (le cœur du jeu)

1. La commande arrive dans la file avec un délai de livraison (onglet Commandes du tableur).
2. Le joueur la réalise à la main : choisir l'hôte, créer la VM ou installer le dédié, poser l'IP, la route, le reverse DNS, tester, envoyer les accès.
3. Il peut sauter des étapes. Rien ne l'en empêche.
4. Il **valide et livre**. Le jeu contrôle le résultat réel.
5. Toute erreur fait naître un **ticket du client** dans les minutes qui suivent, avec SLA et perte de réputation (onglet Tickets).
6. Le talent **Recette** débloque « Tester avant de valider ».

### La boucle de ticket

Un ticket a une cause cachée, un symptôme visible, un SLA et une action attendue. Le joueur diagnostique avec ses outils (ping, traceroute, console, graphiques, journal matériel), corrige, puis clôture. Une clôture sans correction réelle rouvre le ticket et coûte double en réputation.

### La boucle d'incident majeur

Une alerte critique peut ralentir le jeu à ×1. Le joueur met en pause, regarde, agit. Une fois l'incident clos, le **post-mortem** propose trois actions correctives ; chacune est une amélioration permanente (onglet Incidents).

### La boucle de croissance

Acheter (boutique) → attendre la livraison → racker (U, kW, ports) → mettre en service (firmware, IPMI, RAID, burn-in) → ajouter au cluster ou au stock → vendre. Chaque étape consomme du temps de jeu et des ressources physiques.

### La boucle d'automatisation

Pour chaque tâche : répétitions manuelles → savoir-faire → talent → achat éventuel → **configuration** → entretien. Le joueur ne fait plus la tâche, il entretient le système qui la fait (onglets Automatisations et Panel).

### Trois axes de progression

- **Argent :** achète les biens de l'entreprise.
- **XP :** donne des niveaux et des points de talent (onglets Niveaux et Talents).
- **Savoir-faire :** vient de la pratique et conditionne l'automatisation.

### Dette technique

Chaque raccourci (étape sautée, pas de RAID, overselling, câblage sale, matériel d'occasion) ajoute des points à une jauge cachée qui augmente la probabilité d'incidents. Un « chantier de remise à plat » la rembourse contre du temps d'équipe.

## Le réseau, ère par ère

Le réseau est un puzzle de connectivité réaliste : un lien ne fonctionne que si chaque couche est correcte, et le traceroute montre où ça casse. Cette section dit, pour chaque étape, ce que le joueur a sous la main, ce qu'il doit faire, ce qu'il apprend, les pièges, et comment le jeu vérifie que c'est bon.

### Les règles communes

**Contrôle couche par couche.** Chaque lien affiche son état sur cinq couches.

| Couche | Ce que le joueur choisit | Exemple d'échec |
| --- | --- | --- |
| L1 physique | Support (cuivre, fibre mono ou multimode), optique, distance | Optique courte portée sur 10 km : pas de lumière |
| L2 liaison | VLAN, trunk, LACP, MTU | VLAN non autorisé sur le trunk |
| L3 réseau | Adresse, masque, passerelle | Passerelle hors du sous-réseau |
| Routage | Statique, OSPF ou iBGP, eBGP | Pas de route retour |
| Politique | Filtres, ROA, préférence | Route leak, préfixe rejeté |

**Deux modes.** Le mode guidé propose des options toutes prêtes, chacune avec ses conséquences affichées. Le mode sysadmin montre et laisse écrire une configuration simplifiée, façon routeur réel. Le joueur bascule à tout moment.

**Outils de diagnostic**, débloqués progressivement : ping, traceroute, console, `ip addr` et `ip route`, table de routage du routeur, état des sessions BGP, looking glass, graphiques de trafic, puis analyse des flux.

### Ère 1 — Garage : « je dépends de mon FAI »

**Ce que le joueur a :** une FTTH grand public, une box qui fait routeur et NAT, une IPv4 publique toujours garantie (pas de CGNAT dans le jeu), un préfixe IPv6.

**Ce qu'on attend de lui, dans l'ordre :**

1. Rendre son premier serveur joignable : redirection de port sur la box, adresse fixe en local, passerelle correcte.
2. Donner une IP à chaque VPS : choisir parmi les quatre options d'IPs (section IPs), puis poser adresse, masque, passerelle et route par défaut sur chaque VPS.
3. Activer l'IPv6 et proposer une offre IPv6 seule.
4. Acheter une deuxième ligne et choisir : secours (failover) ou répartition de charge.
5. Remplacer la box par un vrai routeur : multi-WAN, routes statiques, pare-feu.
6. Monter un tunnel (WireGuard ou GRE) vers un fournisseur d'IPs et régler le MTU.

**Notions apprises :** IP privée et publique, NAT, masque et passerelle, route par défaut, IPv6 et délégation de préfixe, failover, tunnel, MTU.

**Pièges prévus :** pas de route par défaut sur un VPS ; deux VPS avec la même IP ; port 25 bloqué par le FAI ; MTU du tunnel oublié (les petits paquets passent, les pages web se bloquent) ; répartition de charge qui déconnecte les sessions.

**Comment le jeu vérifie :** un ping et une requête HTTP depuis « Internet » vers chaque service livré ; un test de gros paquets pour le MTU.

### Ère 2, temps 1 — Colocation : « le réseau de l'hébergeur »

**Ce que le joueur a :** un port 1G puis 10G fourni par l'hébergeur, un bloc /29 à /27 de son espace, une passerelle fournie.

**Ce qu'on attend de lui :** brancher son switch, découper ses IPs entre clients, poser un VLAN par usage (administration, VPS, dédiés), monter le réseau d'administration (IPMI).

**Notions apprises :** VLAN, trunk et accès, découpage d'un bloc, réseau d'administration séparé.

**Pièges :** VLAN manquant sur le trunk ; IPMI exposé sur Internet (incident de sécurité) ; bloc trop petit.

### Ère 2, temps 2 — Colocation : « mes propres sorties »

**Ce que le joueur a :** un ASN sponsorisé (l'hébergeur ou un courtier sert de LIR sponsor), un routeur de bordure, l'accès au marché de la connectivité.

**Ce qu'on attend de lui :**

1. Commander un **cross-connect** vers un transitaire (frais d'installation, délai), choisir la bonne optique.
2. Poser l'interconnexion en /31 et vérifier le ping vers le voisin.
3. Monter la **session eBGP** : AS et IP du voisin, choix de ce qu'on reçoit (route par défaut, table partielle ou complète selon la RAM du routeur), filtres en sortie.
4. Annoncer ses préfixes, avec LOA, ROA et objet de routage en place.
5. Commander un **cross-connect vers un IX** : moins cher, mais ne donne accès qu'aux membres.
6. Régler la **préférence** de chaque sortie et vérifier où part le trafic.

**Transitaire ou IX, ce que le joueur doit comprendre :**

|  | Transitaire | Point d'échange (IX) |
| --- | --- | --- |
| Routes reçues | Tout Internet | Les seuls membres (par exemple 35 % des destinations) |
| Port 10G | 650 à 1 600 € par mois | 150 à 900 € par mois |
| Latence | Normale | Plus faible |
| Si c'est la seule sortie | Tout marche | Une partie d'Internet est injoignable |

**Le choix de route, en trois règles affichées à chaque décision :**

1. Le préfixe le plus précis gagne.
2. Sinon, la préférence la plus haute gagne (Haute, Normale, Basse ; en mode sysadmin : local-pref 200, 100, 50).
3. Sinon, le chemin le plus court gagne (le moins d'AS traversés).

Exemple affiché :

| Chemin | Préfixe | Préférence | AS traversés | Résultat |
| --- | --- | --- | --- | --- |
| Via Gaule-IX | /22 | Haute | 1 | Choisi : préférence plus haute |
| Via Telliance | /22 | Normale | 3 | Secours |

**Notions apprises :** ASN, eBGP, table de routage, local-pref, filtres de préfixes, RPKI et ROA, IX et route servers, redondance de sorties.

**Pièges :** faute de frappe dans l'AS du voisin (session bloquée) ; table complète sur un petit routeur (il tombe) ; annonce sans filtre (route leak, sanction du transitaire) ; préfixe sans ROA (invisible pour une partie d'Internet) ; IX seul sans transitaire (destinations injoignables).

**Comment le jeu vérifie :** sessions établies, préfixes visibles depuis le looking glass, trafic réparti selon les préférences, bascule réussie quand on coupe une sortie.

### Ère 3 — Salle privée : « mon fabric »

**Ce que le joueur a :** une salle entière, plusieurs opérateurs dans le bâtiment, des centaines de clients à isoler.

**Ce qu'on attend de lui :**

1. Construire un **leaf-spine** : choisir les switchs, dimensionner les uplinks, calculer l'oversubscription.
2. Monter l'**underlay** (OSPF ou iBGP) entre leafs et spines.
3. Passer les clients en **VXLAN + EVPN** quand les VLANs ne suffisent plus, et régler le **MTU** du fabric.
4. Doubler les routeurs de bordure, les relier en iBGP, faire du MLAG ou du LACP vers les serveurs.
5. Ouvrir des sessions de **peering** et accueillir des **caches** (Netfrites, Booble).
6. Mettre en place le **réseau hors bande** pour ne jamais perdre l'accès.
7. Protéger contre les DDoS : blackhole, filtrage, service externe.

**Notions apprises :** leaf-spine, OSPF, iBGP, VXLAN, EVPN, MTU et encapsulation, MLAG, peering, caches CDN, OOB, RTBH.

**Pièges :** MTU trop petit (les petits pings passent, le reste non) ; boucle L2 pendant une migration ; uplinks saturés par un client ; perte d'accès après une erreur de config sans réseau hors bande.

### Ère 4 — Datacenter : « c'est moi l'immeuble »

**Ce qu'on attend du joueur :** amener **deux entrées fibre** physiquement séparées, construire une **meet-me room**, attirer des opérateurs (cross-connects offerts au début), vendre des cross-connects, poser le premier **DWDM**, éventuellement héberger un IX.

**Notions apprises :** diversité de chemins, salle d'interconnexion, multiplexage optique, neutralité.

**Pièges :** deux « entrées » qui passent dans la même tranchée (une seule pelleteuse coupe tout) ; opérateur unique qui impose ses prix.

### Ère 5 — Deuxième site : « relier deux mondes »

**Ce qu'on attend du joueur :** choisir l'interconnexion (VPN, longueur d'onde louée, fibre noire et DWDM), étendre le VXLAN entre sites, annoncer en **anycast**, préparer la **bascule BGP** si un site tombe, tester le PRA.

**Notions apprises :** DCI, latence et distance, anycast, split-brain, PRA.

**Pièges :** réplication synchrone sur une latence trop longue ; split-brain sans témoin ; route anycast mal retirée lors d'une panne.

## Système et matériel

Le joueur passe d'un serveur d'occasion avec un hyperviseur seul à des clusters avec stockage distribué ; chaque produit vendu dépend de l'infrastructure construite. Le catalogue chiffré est dans l'onglet Matériel.

### Règles des composants

| Composant | Choix | Règle ou piège |
| --- | --- | --- |
| Processeur | Cœurs, génération, consommation | Une carte mère = une génération ; plus de cœurs = plus de watts |
| Mémoire | Capacité, DDR4 ou DDR5, ECC | Type imposé par la carte ; barrettes par paires ; serveur éteint pour en ajouter |
| Disques | HDD, SSD SATA, NVMe ; grand public ou entreprise | Un SSD grand public s'use en quelques mois sous charge VPS |
| Contrôleur | RAID matériel ou logiciel | Sans batterie, perte de données à la coupure |
| Carte réseau | 1G à 100G | L'optique doit correspondre au switch et à la distance |
| Alimentations | Simple ou double | Deux alimentations sur la même PDU ne protègent de rien |
| GPU | Nombre, consommation | Châssis 4U, beaucoup de kW, souvent refroidissement liquide |
| IPMI | Présent ou non selon le châssis | Sans IPMI : pas d'intervention à distance, pas de panel bare-metal |

**Usure :** chaque pièce suit une courbe en baignoire (pannes de jeunesse, période stable, usure). Les alertes SMART préviennent quelques jours avant une panne de disque si le monitoring est en place. L'occasion multiplie le risque et n'a pas de garantie.

### Progression système par ère

- **Garage :** un hyperviseur seul, stockage local en miroir, VPS faits à la main, sauvegardes sur disque externe.
- **Colocation :** premier cluster de trois nœuds (le quorum), choix du stockage (local, SAN, distribué), réseaux du cluster séparés, serveur de sauvegarde, serveurs dédiés installés par clé USB puis par IPMI.
- **Salle privée :** clusters spécialisés, niveaux de stockage (NVMe, HDD, objet), haute disponibilité et migration à chaud avec marge N+1, PXE et panel bare-metal, monitoring.
- **Datacenter et au-delà :** achats en volume, stock de pièces, renouvellement du parc, GPU en densité, réplication entre sites, orchestrateur.

### Stockage du cluster

| Option | Avantage | Inconvénient |
| --- | --- | --- |
| Disques locaux | Rapide, gratuit | Ni migration à chaud ni haute disponibilité |
| Baie SAN partagée | Migration à chaud | Point unique de panne, chère |
| Stockage distribué | Haute disponibilité | 3 nœuds et réseau 25G dédié |

### Les produits dépendent de l'infrastructure

| Produit | Infrastructure requise |
| --- | --- |
| VPS standard | Un hyperviseur |
| VPS haute disponibilité | Cluster de 3 nœuds et stockage partagé ou distribué |
| Serveur dédié | Stock, réseau d'administration, méthode d'installation |
| Sauvegarde | Serveur de sauvegarde séparé |
| Stockage objet | Stockage distribué |
| GPU à l'heure | Baies GPU, refroidissement liquide |
| Colocation | Baies libres, électricité, accès sécurisé |

### Mesures simulées

Chaque hôte a quatre jauges : CPU, RAM, IOPS, réseau. Un client gourmand sature une jauge et dégrade ses voisins ; le joueur l'apprend en lisant les graphiques et en déplaçant les VM.

### Nommage

Trois conventions : libre, par rôle (pve-03), complète (par1-r07-pve-03). Effets légers volontairement : temps d'intervention, risque d'erreur du technicien, lisibilité des alertes. C'est surtout de l'immersion.

## Les IPs

Les IPv4 sont la ressource rare du jeu : le joueur passe de l'IP de sa box à des IPs fournies, puis louées, puis achetées, et la réputation relie toutes ces étapes. Toutes les options chiffrées sont dans l'onglet IPs.

| Ère | Origine | ASN | Ce que le joueur apprend |
| --- | --- | --- | --- |
| Garage | Box, offre pro, tunnel chez un fournisseur | Non, celui du fournisseur | NAT, IPv6, tunnel, MTU |
| Colocation | Hébergeur, puis location chez un courtier | Oui, sponsorisé | eBGP, LOA, ROA, objets de routage |
| Salle privée | Achat sur le marché, statut de LIR | Oui, à soi | Transferts, agrégation, blacklists |
| Datacenter | Portefeuille propre | Oui | Gestion d'actifs, abuse, RPKI |

### Garage : quatre options sans ASN

1. **IP de la box** : une IPv4 publique partagée, gratuite, mal vue.
2. **IPv6 de la box** : des milliers d'adresses, mais 8 clients sur 10 exigent de l'IPv4.
3. **Offre fibre pro** : un /29 fixe, mieux réputé, perdu si l'on change de FAI.
4. **Tunnel chez un fournisseur** : un /29 à /26 routé dans un tunnel, portable, mais latence en plus et MTU réduit. Le fournisseur annonce les IPs sous son propre ASN.

### Colocation : la location avec un ASN

Le joueur loue un /24 à un courtier, au prix par IP et par mois. Le propriétaire fournit une **LOA** et crée un **ROA** pour l'AS du joueur ; sans LOA, ROA et objet de routage, le transitaire rejette le préfixe. Un **rapport d'historique** (blacklists, ancien usage, géolocalisation) s'affiche avant la signature.

### Salle privée : l'achat

Le prix dépend de l'historique : un bloc propre coûte le plus cher, un bloc bon marché arrive avec blacklists, géolocalisation fausse ou litige. Le transfert passe par le registre (RIPAILLE), avec frais et délai. Devenir **LIR** donne un /29 IPv6 et une place en liste d'attente pour un seul /24 IPv4.

### Réputation

Score de 0 à 100 par préfixe. Elle monte lentement (clients propres, plaintes abuse traitées en moins de 24 h) et chute vite (client spammeur, bloc acheté sans vérification). Sous 40, les clients mail et e-commerce évitent le préfixe ; sous 20, les gros réseaux filtrent une partie du trafic.

## Panels et automatisation

L'automatisation ne remplace pas le joueur : elle déplace son travail. Il ne fait plus chaque tâche, il construit, configure et entretient les systèmes qui les font. La liste complète des automatisations et des modules du panel est dans les onglets Automatisations et Panel.

### Comment une automatisation se débloque

1. **Savoir-faire :** N répétitions manuelles de la tâche (souvent 5 à 10).
2. **Talent :** le nœud correspondant de l'arbre.
3. **Achat :** souvent un logiciel ou un équipement (panel, serveur PXE, PDU pilotable).
4. **Configuration :** le joueur branche l'outil à son infrastructure.
5. **Entretien :** chaque changement d'infrastructure doit y être reporté.

### Prérequis matériels de l'installation des dédiés

| Méthode | Prérequis |
| --- | --- |
| Clé USB sur place | Aucun, tous les châssis |
| PDU pilotable + PXE | PDU pilotable, boot réseau, serveur PXE ; redémarrage à distance sans voir l'écran |
| ISO par IPMI et console | IPMI sur le châssis, réseau d'administration |
| Boot PXE | Boot réseau, serveur PXE, VLAN d'installation |
| Panel bare-metal | IPMI, PXE, panel acheté, serveur enregistré dans le panel |

Un serveur sans IPMI reste installable à la main mais ne rejoindra jamais le panel : il faut le remplacer ou le réserver à une offre « éco ».

### Le « gros panel » : un outil à faire grandir

Le panel arrive en ère 2 sous forme de module de base, puis s'enrichit de modules achetés et débloqués (onglet Panel). À chaque module, le joueur doit configurer quelque chose :

- **Panel VPS :** connexion au cluster, pools de stockage, pools d'IPs, modèles d'images, liaison des offres aux ressources.
- **Panel bare-metal :** enregistrement de chaque châssis (série, MAC, accès IPMI, emplacement), modèles d'OS, pools d'IPs et VLANs, liaison des offres à des types de châssis, installation de test.
- **Entretien :** nouveaux serveurs à enregistrer, nouveaux blocs d'IPs à ajouter, modèles d'OS à mettre à jour (un modèle obsolète livre des serveurs vulnérables).

### Ce qui casse une automatisation

Pool d'IPs vide, modèle d'OS obsolète, serveur non enregistré, cluster plein, carte de paiement frauduleuse non filtrée, mise à jour du panel qui change un comportement. Chaque cas produit des commandes en échec ou des tickets, que le joueur doit diagnostiquer comme le reste.

## Aide, incidents et équilibrage des pannes

Les pannes sont le sel du jeu, mais trop de pannes le rendent punitif. La règle : chaque panne doit être **compréhensible, évitable en partie, et réparable**. Les taux de départ sont dans l'onglet Pannes du tableur.

### L'aide en quatre niveaux

| Niveau | Ce que le joueur obtient | Coût |
| --- | --- | --- |
| 1. Symptôme | Ce que voit le client | Gratuit |
| 2. Couche | La couche ou le composant en cause | XP de la résolution réduite de 15 % |
| 3. Fiche technique | Le concept en cinq lignes, pas la solution | XP réduite de 50 % |
| 4. Expert | Un PNJ régle le problème | Argent, aucune XP ni savoir-faire |

Le tutoriel guidé ne couvre que le garage. Les checklists s'affichent trois fois, puis se replient, puis disparaissent. Un **lab de test** achetable permet d'essayer une configuration sans risque.

### Règles d'équilibrage des pannes

1. **Taux par composant et par jour de jeu**, multiplié par l'état (neuf ×1, reconditionné ×1,5, occasion ×3), l'âge (courbe en baignoire), la température (+10 % par degré au-dessus de 27 °C) et la dette technique (jusqu'à ×2).
2. **Plafond simultané :** jamais plus de 2 incidents critiques en même temps en ères 1 et 2, 3 ensuite. Les pannes suivantes sont reportées.
3. **Période de grâce :** aucun incident majeur pendant les 3 premiers jours d'une nouvelle ère.
4. **Prévenir avant de punir :** une panne de disque est précédée d'une alerte SMART (si le monitoring existe) ; une canicule est annoncée 2 jours avant.
5. **Proportion au parc :** le nombre de pannes croît moins vite que le nombre de machines (racine carrée), pour que l'échelle reste gérable.
6. **Toujours une parade :** chaque type de panne a au moins un achat, un talent ou une pratique qui la réduit (onglet Pannes, colonne Parade).
7. **Niveaux de difficulté :** Tranquille (pannes ×0,5), Normal (×1), Astreinte (×1,5 et plafonds relevés).

### Incidents majeurs

Canicule, coupure électrique, pelleteuse sur la fibre, DDoS massif, route leak, faille logicielle critique, incendie (ère 3 et plus). Chacun suit le même déroulé : alerte, ralentissement à ×1 (option), diagnostic, réparation, post-mortem avec trois améliorations au choix.

## Données de jeu : le tableur

Toutes les listes chiffrées sont dans [UPTIME — Données de jeu](https://claude.ai/artifact/LfpMfSQjc5YAxoCQjT4Lkp), un tableur de 13 onglets et environ 360 lignes. Les prix et les taux sont des valeurs de départ à équilibrer en jouant.

| Onglet | Lignes | Contenu |
| --- | --- | --- |
| Transitaires | 8 | Prix du port 10G, installation, qualité des routes, anti-DDoS, engagement, délai, particularité |
| IX et peering | 16 | Points d'échange, réseaux de peering, caches hébergés, services anti-DDoS |
| IPs | 14 | Toutes les façons d'obtenir des IPs, de la box au statut de LIR, avec prix et réputation de départ |
| Lignes fibre | 13 | FTTH, offre pro, fibre dédiée, ports, cross-connects, longueurs d'onde, fibre noire |
| Niveaux | 40 | XP requise (formule 150 × (niveau − 1)^1,7), points de talent, ère, déblocages |
| Talents | 30 | Six branches de cinq rangs, effet, coût, prérequis |
| Matériel | 59 | Serveurs, composants, réseau, électricité et froid, baies, logiciels ; prix, U, watts, garantie, ère et niveau |
| Commandes | 36 | Toutes les commandes clients, ère et niveau d'apparition, fourchette de prix, délai, exigences, XP |
| Objectifs | 28 | Objectifs obligatoires et bonus de chaque ère, avec condition mesurable et récompense |
| Tickets | 44 | Ce que dit le client, cause réelle, gravité, SLA, ce que doit faire le joueur, outil de diagnostic, ce qui l'évite |
| Pannes | 22 | Taux de base, signes avant-coureurs, impact, parade |
| Panel | 16 | Modules du panel, prix, prérequis, ce qu'il faut configurer, effet |
| Automatisations | 34 | Chaque tâche palier par palier, étapes manuelles restantes, savoir-faire, talent, achat, entretien |

**Contrôle de cohérence des tickets :** chaque ticket a une cause précise, une action attendue et une parade dans l'onglet Talents, Matériel ou Automatisations. Un ticket sans parade serait injuste ; un ticket dont la parade arrive à une ère plus tardive que le ticket doit être évité dès la conception.

## Plan de développement par versions

Le jeu se construit une ère à la fois : chaque version est jouable de bout en bout et prouve une hypothèse avant d'ajouter la suivante. Le développement est assisté par IA (Claude Code).

| Version | Contenu | Systèmes ajoutés | Hypothèse à valider |
| --- | --- | --- | --- |
| V1 — Garage | Ère 1 complète, niveaux 1 à 5 | 1 à 13, 18, 19, 25, 26, 27, 32 | La boucle « faire à la main, se tromper, recevoir un ticket » est amusante |
| V2 — Colocation | Ère 2, niveaux 6 à 12 | 14, 20, 21, 23 (paliers 1-2), 24, 28, 29 | Le réseau « scolaire » et BGP plaisent au public visé |
| V3 — Salle privée | Ère 3, niveaux 13 à 20 | 15, 16, 22, 23 (palier 3), 30 | Configurer et entretenir les panels garde le joueur actif |
| V4 — Datacenter | Ère 4, niveaux 21 à 28 | 17, 23 (palier 4) | Le jeu tient sur la durée |
| V5 — Multi-sites | Ères 5 et 6, exit et prestige | 31 | La fin de partie et la rejouabilité |

### Ordre conseillé pour la V1

1. Moteur de temps, économie, sauvegarde de partie.
2. Baies, composants, électricité et chaleur.
3. Moteur de connectivité (L1 → L3) et accès Internet.
4. Hyperviseur, VPS, commandes et validation.
5. Tickets, clients, réputation.
6. IPs (quatre options du garage).
7. Boutique, XP, talents, savoir-faire.
8. Aide en quatre niveaux, pannes et premier incident majeur.
9. Interface complète et tableau de bord.

### Références

- Maquettes : [canvas des écrans](https://claude.ai/artifact/HxVtKDoRYsLUYx8er231V3)
- Données : [UPTIME — Données de jeu](https://claude.ai/artifact/LfpMfSQjc5YAxoCQjT4Lkp)
