import type { ImageKind, Issue, Layer } from "./types";

export const EPOCH_MINUTE = (5 * 30 + 1) * 1440 + 8 * 60;
export const BREAKER_W = 3500;
export const CENT_PER_KWH = 22;
export const RACK_U = 12;
export const LAN_GW = "192.168.1.1";
export const LAN_BASE = "192.168.1.0";
export const V6_PREFIX = "2a01:e0a:100:ab::";
export const V6_GW = "2a01:e0a:100:ab::1";

export const BOX_IP = "86.245.12.40";
export const LINE2_IP = "90.70.18.22";

export const PRO = {
  base: "185.22.140.0",
  prefix: 29,
  gateway: "185.22.140.1",
  usable: ["185.22.140.2", "185.22.140.3", "185.22.140.4", "185.22.140.5", "185.22.140.6"],
};

export const TUN = {
  base: "45.80.12.0",
  prefix: 29,
  gateway: "45.80.12.1",
  usable: ["45.80.12.2", "45.80.12.3", "45.80.12.4", "45.80.12.5", "45.80.12.6"],
};

export interface CatalogItem {
  id: string;
  cat: "Serveurs" | "Réseau" | "Énergie" | "Stockage";
  name: string;
  price: number;
  monthly?: number;
  leadDays: number;
  blurb: string;
  kind?: "server" | "disk" | "router" | "ac" | "probe" | "backup" | "line";
  cpu?: number;
  ramMb?: number;
  diskGb?: number;
  diskKind?: "ssd-consumer" | "ssd-enterprise" | "hdd";
  watts?: number;
  u?: number;
  condition?: "new" | "refurb" | "used";
  warrantyDays?: number;
}

export const CATALOG: CatalogItem[] = [
  {
    id: "srv-used",
    cat: "Serveurs",
    name: "Tour d'occasion",
    price: 9000,
    leadDays: 1,
    kind: "server",
    cpu: 4,
    ramMb: 8192,
    diskGb: 240,
    diskKind: "ssd-consumer",
    watts: 180,
    u: 2,
    condition: "used",
    warrantyDays: 0,
    blurb: "Pas de garantie. Le SSD grand public s'use vite dès que des VPS tournent. 180 W.",
  },
  {
    id: "srv-hog",
    cat: "Serveurs",
    name: "Station de rendu",
    price: 11000,
    leadDays: 1,
    kind: "server",
    cpu: 8,
    ramMb: 16384,
    diskGb: 500,
    diskKind: "hdd",
    watts: 1400,
    u: 4,
    condition: "used",
    warrantyDays: 0,
    blurb: "Beaucoup de cœurs, 1 400 W. Deux de ces machines et le 16 A rend l'âme.",
  },
  {
    id: "srv-refurb",
    cat: "Serveurs",
    name: "1U reconditionné",
    price: 26000,
    leadDays: 2,
    kind: "server",
    cpu: 6,
    ramMb: 16384,
    diskGb: 480,
    diskKind: "ssd-enterprise",
    watts: 140,
    u: 1,
    condition: "refurb",
    warrantyDays: 90,
    blurb: "90 jours de garantie. Disque entreprise. 140 W, ça tient dans le garage.",
  },
  {
    id: "srv-new",
    cat: "Serveurs",
    name: "Mini serveur neuf",
    price: 54000,
    leadDays: 3,
    kind: "server",
    cpu: 8,
    ramMb: 32768,
    diskGb: 1000,
    diskKind: "ssd-enterprise",
    watts: 55,
    u: 1,
    condition: "new",
    warrantyDays: 365,
    blurb: "Peu gourmand. Le disjoncteur et la facture d'électricité respirent. 55 W.",
  },
  {
    id: "disk-ssd",
    cat: "Stockage",
    name: "SSD entreprise 480 Go",
    price: 5500,
    leadDays: 1,
    kind: "disk",
    blurb: "Pour remplacer un disque mourant, ou servir de miroir.",
  },
  {
    id: "backup",
    cat: "Stockage",
    name: "Disque de sauvegarde",
    price: 5500,
    leadDays: 1,
    kind: "backup",
    blurb: "Branché, il réduit une restauration de six heures à une demi-heure. Rien ne se fait tout seul.",
  },
  {
    id: "ac",
    cat: "Énergie",
    name: "Climatiseur mobile",
    price: 16000,
    leadDays: 1,
    kind: "ac",
    watts: 800,
    blurb: "Enlève environ 11 °C. Tire 800 W sur le même 16 A que les serveurs.",
  },
  {
    id: "probe",
    cat: "Énergie",
    name: "Sonde SMART",
    price: 3500,
    leadDays: 1,
    kind: "probe",
    blurb: "Ne prévient de rien tant qu'elle n'est pas branchée au LAN.",
  },
  {
    id: "router",
    cat: "Réseau",
    name: "Routeur d'occasion",
    price: 19000,
    leadDays: 2,
    kind: "router",
    u: 1,
    watts: 28,
    blurb: "Une brique tant que le WAN, le LAN et le NAT ne sont pas posés.",
  },
  {
    id: "line2",
    cat: "Réseau",
    name: "Deuxième ligne FTTH",
    price: 0,
    monthly: 2900,
    leadDays: 1,
    kind: "line",
    blurb: "Secours ou répartition. L'abonnement commence quand tu la mets en service. Port 25 toujours bloqué.",
  },
  {
    id: "pro",
    cat: "Réseau",
    name: "Fibre pro et /29",
    price: 12000,
    monthly: 4900,
    leadDays: 3,
    kind: "line",
    blurb: "Cinq IPv4 publiques, port 25 ouvert, meilleure réputation. À rerouter toi-même. Perdu si tu changes d'opérateur.",
  },
  {
    id: "tunnel",
    cat: "Réseau",
    name: "Tunnel /29",
    price: 0,
    monthly: 1800,
    leadDays: 1,
    kind: "line",
    blurb: "Bloc portable, annoncé par le fournisseur. MTU 1420 : au-dessus, le ping passe et les pages bloquent.",
  },
];

export interface OrderTemplate {
  id: string;
  title: string;
  blurb: string;
  setupCents: number;
  monthlyCents: number;
  vcpu: number;
  ramMb: number;
  diskGb: number;
  port: number;
  image: ImageKind;
  needsV4: boolean;
  xp: number;
  slaHours: number;
  minDay: number;
  minRep: number;
  needsPublic: boolean;
  weight: number;
}

export const TEMPLATES: OrderTemplate[] = [
  {
    id: "vitrine",
    title: "Site vitrine",
    blurb: "Une page, un formulaire. Il veut une IPv4 et le port 80 joignable.",
    setupCents: 4000,
    monthlyCents: 1500,
    vcpu: 1,
    ramMb: 1024,
    diskGb: 20,
    port: 80,
    image: "web",
    needsV4: true,
    xp: 40,
    slaHours: 48,
    minDay: 0,
    minRep: 0,
    needsPublic: false,
    weight: 4,
  },
  {
    id: "blog",
    title: "Blog associatif",
    blurb: "Peu de trafic. IPv4 exigée, port 443.",
    setupCents: 2000,
    monthlyCents: 900,
    vcpu: 1,
    ramMb: 512,
    diskGb: 15,
    port: 443,
    image: "web",
    needsV4: true,
    xp: 30,
    slaHours: 72,
    minDay: 0,
    minRep: 0,
    needsPublic: false,
    weight: 3,
  },
  {
    id: "jeu",
    title: "Serveur de jeu",
    blurb: "Le port du jeu doit répondre. L'upload de la box est partagé avec le voisin.",
    setupCents: 6000,
    monthlyCents: 2900,
    vcpu: 2,
    ramMb: 2048,
    diskGb: 40,
    port: 25565,
    image: "game",
    needsV4: true,
    xp: 55,
    slaHours: 36,
    minDay: 1,
    minRep: 0,
    needsPublic: false,
    weight: 3,
  },
  {
    id: "ipv6",
    title: "Labo IPv6 seul",
    blurb: "Ce client accepte de n'avoir que de l'IPv6. Huit clients sur dix, non.",
    setupCents: 1000,
    monthlyCents: 600,
    vcpu: 1,
    ramMb: 512,
    diskGb: 10,
    port: 80,
    image: "web",
    needsV4: false,
    xp: 35,
    slaHours: 72,
    minDay: 1,
    minRep: 0,
    needsPublic: false,
    weight: 2,
  },
  {
    id: "mail",
    title: "Messagerie d'artisan",
    blurb: "Il envoie ses devis par mail. Le port 25 est bloqué sur une box grand public.",
    setupCents: 5000,
    monthlyCents: 2400,
    vcpu: 1,
    ramMb: 1024,
    diskGb: 30,
    port: 25,
    image: "mail",
    needsV4: true,
    xp: 60,
    slaHours: 96,
    minDay: 3,
    minRep: 40,
    needsPublic: false,
    weight: 1,
  },
  {
    id: "ecom",
    title: "Petite boutique",
    blurb: "Paiement en ligne. Il évite les préfixes mal réputés. Il lui faut un bloc propre, pas le NAT de la box.",
    setupCents: 12000,
    monthlyCents: 4900,
    vcpu: 2,
    ramMb: 4096,
    diskGb: 60,
    port: 443,
    image: "web",
    needsV4: true,
    xp: 80,
    slaHours: 48,
    minDay: 5,
    minRep: 52,
    needsPublic: true,
    weight: 1,
  },
];

export const CLIENTS = [
  "Boulangerie Martin",
  "Clan PixelRouille",
  "Association Les Moulins",
  "Atelier Lumen",
  "Fromagerie Dumas",
  "Radio club F4ZZZ",
  "Léa — labo",
  "Cabinet Morel",
  "Librairie Page 48",
  "Studio Boreal",
  "Club d'échecs du port",
  "Ferme des deux ifs",
];

export const KNOW_LABEL: Record<string, string> = {
  power: "Allumer une machine",
  host_net: "Réseau d'un hôte",
  forward: "Redirection de port",
  hyper: "Installer un hyperviseur",
  vm: "Créer une VM",
  deliver: "Livrer une commande",
  ticket: "Clore un ticket",
  rack: "Racker",
  test: "Tester depuis Internet",
};

export interface TalentDef {
  id: string;
  branch: string;
  name: string;
  desc: string;
  requires: string[];
}

export const TALENTS: TalentDef[] = [
  { id: "net-1", branch: "Réseau", name: "Lecture des couches", desc: "Le traceroute nomme la couche qui casse : L1, L3, routage, politique.", requires: [] },
  { id: "net-2", branch: "Réseau", name: "Bascule", desc: "Si une ligne de secours est en service, les redirections y passent toutes seules.", requires: ["net-1"] },
  { id: "net-3", branch: "Réseau", name: "Œil MTU", desc: "Le test de gros paquet dit le MTU de la VM et celui du tunnel, pas seulement « échec ».", requires: ["net-2"] },
  { id: "sys-1", branch: "Système", name: "Images prêtes", desc: "Hyperviseur en 10 min, VM en 5. Sans ça : 40 et 15.", requires: [] },
  { id: "sys-2", branch: "Système", name: "Recette", desc: "Livrer alors que le test est rouge demande un second geste. Un test vert rapporte plus d'XP.", requires: ["sys-1"] },
  { id: "sys-3", branch: "Système", name: "Instantané", desc: "Une photo du réseau d'une VM par jour, et le retour arrière.", requires: ["sys-2"] },
  { id: "pwr-1", branch: "Courant", name: "Wattmètre", desc: "Les watts exacts de chaque machine. Sans ça, tu ne vois que le total au tableau.", requires: [] },
  { id: "pwr-2", branch: "Courant", name: "Seuil 80 %", desc: "Une alerte avant 2 800 W. Le 16 A lâche à 3 500.", requires: ["pwr-1"] },
  { id: "pwr-3", branch: "Courant", name: "Démarrage séquencé", desc: "Le pic d'allumage ne s'ajoute plus. Utile quand le tableau est déjà chargé.", requires: ["pwr-2"] },
  { id: "cli-1", branch: "Clients", name: "Compte-rendu", desc: "Clore un ticket proprement rend 1 point de réputation de plus.", requires: [] },
  { id: "cli-2", branch: "Clients", name: "Réponse calme", desc: "Les pertes de réputation liées aux tickets sont réduites d'un tiers.", requires: ["cli-1"] },
  { id: "cli-3", branch: "Clients", name: "Avoir", desc: "Un avoir de 15 % sur le mois ramène un client mécontent à 70 de satisfaction. Une fois chacun.", requires: ["cli-2"] },
  { id: "hw-1", branch: "Matériel", name: "Lecture SMART", desc: "Les disques préviennent avant de mourir, sans sonde achetée.", requires: [] },
  { id: "hw-2", branch: "Matériel", name: "Miroir", desc: "Un second disque encaisse une panne. Ensuite il faut le reconstruire.", requires: ["hw-1"] },
  { id: "hw-3", branch: "Matériel", name: "Burn-in", desc: "48 h de chauffe sans client : le serveur casse deux fois moins ensuite.", requires: ["hw-2"] },
  { id: "biz-1", branch: "Affaires", name: "Marge", desc: "Chaque commande affiche une estimation de ce que l'électricité lui coûte.", requires: [] },
  { id: "biz-2", branch: "Affaires", name: "Refuser", desc: "Décliner une commande sans perdre de réputation.", requires: ["biz-1"] },
  { id: "biz-3", branch: "Affaires", name: "Mois propre", desc: "Tous les cinq jours sans ticket ouvert, avec au moins trois clients : +1 réputation.", requires: ["biz-2"] },
];

export const HELP: Record<Issue, { layer: string; layerTag: Layer; sheet: string }> = {
  breaker: {
    layer: "Le courant",
    layerTag: "L1",
    sheet: "Le disjoncteur 16 A coupe tout au-delà de 3 500 W, box comprise. Rien n'est joignable tant qu'il est ouvert. Il faut d'abord baisser l'appel, puis réarmer.",
  },
  disk_dead: {
    layer: "Le disque",
    layerTag: "L1",
    sheet: "Un SSD grand public sous des VPS s'use en quelques semaines de jeu. Sans pièce de rechange, l'hôte reste mort. Une sauvegarde branchée raccourcit la remise en route.",
  },
  host_down: {
    layer: "L'hôte",
    layerTag: "L1",
    sheet: "Une VM ne répond pas si la machine qui la porte est éteinte. Coupure, chaleur ou disjoncteur : le courant de l'hôte fait partie du chemin.",
  },
  no_hypervisor: {
    layer: "L'hyperviseur",
    layerTag: "L2",
    sheet: "Sans hyperviseur installé et terminé, il n'y a pas de VM. L'installation prend du temps de jeu, la pause comprise.",
  },
  vm_off: {
    layer: "La VM",
    layerTag: "L2",
    sheet: "La VM est arrêtée ou encore en installation. Le réseau peut être juste : le service, lui, n'écoute pas.",
  },
  no_ip: {
    layer: "L'adresse",
    layerTag: "L3",
    sheet: "Sans adresse, la machine n'est pas sur le réseau. Une adresse fixe, pas un bail au hasard, sinon la redirection vise le vide.",
  },
  ip_conflict: {
    layer: "L'adresse",
    layerTag: "L3",
    sheet: "Deux machines avec la même adresse se volent les réponses. Le client voit parfois le service du voisin.",
  },
  ip_unknown: {
    layer: "L'adresse",
    layerTag: "L3",
    sheet: "Cette adresse n'est ni dans le LAN de la box, ni dans un bloc que tu détiens. Le réseau ne sait pas où la livrer.",
  },
  bad_gateway: {
    layer: "La passerelle",
    layerTag: "L3",
    sheet: "La passerelle doit être dans le même sous-réseau que l'adresse, et ce doit être la vraie : la box en 192.168.1.1, ou la passerelle du bloc public.",
  },
  no_route: {
    layer: "La route par défaut",
    layerTag: "Routage",
    sheet: "Sans route par défaut, la machine reçoit parfois un paquet et ne sait pas renvoyer la réponse. Le client voit un silence.",
  },
  ipv6_off: {
    layer: "IPv6",
    layerTag: "L3",
    sheet: "Le préfixe IPv6 de la box existe, mais il n'est pas activé. Les adresses posées dessus ne sortent pas.",
  },
  needs_v4: {
    layer: "IPv4",
    layerTag: "Politique",
    sheet: "Ce client a demandé de l'IPv4. Un service seulement en IPv6 est injoignable pour lui, même si le ping v6 passe.",
  },
  line_down: {
    layer: "La ligne",
    layerTag: "L1",
    sheet: "La sortie utilisée par cette machine est coupée. Une box grand public n'a pas de SLA. Une seconde ligne ne sert que si le trafic y est basculé.",
  },
  no_forward: {
    layer: "Le NAT",
    layerTag: "Politique",
    sheet: "La box n'a qu'une IPv4 publique. Elle ne traduit vers une machine du LAN que si une redirection vise son adresse et son port.",
  },
  port25: {
    layer: "Le port 25",
    layerTag: "Politique",
    sheet: "Le FAI grand public bloque le port 25. Le ping passe, les mails non. Un bloc pro ou un tunnel lève le blocage. Une seconde box, non.",
  },
  not_routed: {
    layer: "La route du bloc",
    layerTag: "Routage",
    sheet: "Posséder un /29 ne le rend pas joignable. Il faut poser la route du bloc vers ton LAN, sinon les adresses existent seulement sur le papier.",
  },
  mtu: {
    layer: "Le MTU",
    layerTag: "Politique",
    sheet: "Un tunnel encapsule. Le MTU utile tombe à 1420. Les petits pings passent, les pages se figent. La VM doit annoncer 1420, pas 1500.",
  },
  wrong_image: {
    layer: "Le service",
    layerTag: "L2",
    sheet: "L'image installée ne parle pas le protocole attendu. Un site veut une image web, un jeu une image jeu, un mail une image mail.",
  },
  undersized: {
    layer: "Les ressources",
    layerTag: "L2",
    sheet: "La VM est en dessous de ce qui a été vendu : cœurs, mémoire ou disque. Le client mesure, il ne devine pas.",
  },
  upload_shared: {
    layer: "L'upload",
    layerTag: "L1",
    sheet: "La box partage son upload avec la maison. Quand le voisin sature, les jeux laguent. Une fibre pro n'emprunte pas ce tuyau.",
  },
  noisy: {
    layer: "Le voisin bruyant",
    layerTag: "L2",
    sheet: "La somme des vCPU dépasse les cœurs réels. Tout le monde ralentit. Il faut moins vendre sur cet hôte, ou un hôte de plus.",
  },
};

export const SYMPTOM: Record<Issue, string> = {
  breaker: "Plus rien ne répond. Même pas la box. On dirait une coupure.",
  disk_dead: "Tout s'est éteint d'un coup sur notre machine. Les fichiers ne répondent plus.",
  host_down: "Notre serveur est injoignable. Ça ne charge même pas.",
  no_hypervisor: "Vous avez dit que c'était en ligne. Nous, on ne voit rien.",
  vm_off: "Le service est coupé. Hier encore ça répondait.",
  no_ip: "Vous nous avez envoyé un accès, mais rien n'écoute à cette adresse.",
  ip_conflict: "Parfois c'est notre site. Parfois celui d'un autre. Ça alterne.",
  ip_unknown: "L'adresse que vous avez notée ne mène nulle part.",
  bad_gateway: "En console, la machine est là. Depuis chez nous, silence.",
  no_route: "On a l'adresse, mais les réponses ne reviennent pas.",
  ipv6_off: "Vous avez parlé d'IPv6. De chez nous, le préfixe est mort.",
  needs_v4: "On n'a pas d'IPv6 au bureau. Il nous faut l'adresse v4 du devis, sinon on ne peut pas travailler.",
  line_down: "Injoignable depuis un moment. Vos autres clients disent la même chose ?",
  no_forward: "Le site ne s'ouvre pas. Vous avez bien donné l'adresse publique ?",
  port25: "Les mails restent en file. Rien ne part. Le site, lui, s'ouvre.",
  not_routed: "Vous nous avez vendu une IP à nous. Elle n'est dans aucune table.",
  mtu: "Le ping marche. La page charge à moitié, puis plus rien.",
  wrong_image: "On tombe sur autre chose que ce qu'on a commandé. Ce n'est pas notre service.",
  undersized: "C'est plus petit que le devis. La mémoire sature déjà.",
  upload_shared: "Le jeu lag comme si l'upload était plein. Ça a commencé d'un coup.",
  noisy: "Dès que le voisin sur la même machine travaille, nous on rame.",
};

export interface PmOption {
  id: string;
  name: string;
  detail: string;
}

export const POSTMORTEMS: Record<string, { title: string; options: PmOption[] }> = {
  heat: {
    title: "Post-mortem — chaleur",
    options: [
      { id: "extractor", name: "Extracteur en haut de porte", detail: "−2 °C en permanence. Un trou, une grille, rien d'électrique." },
      { id: "clim", name: "Contrat d'entretien clim", detail: "Si le climatiseur tourne, il gagne encore 3 °C. Inutile sans lui." },
      { id: "ups-habit", name: "Consigne d'allumage", detail: "Le pic de démarrage est écrit sur le tableau. Il ne s'ajoute plus." },
    ],
  },
  breaker: {
    title: "Post-mortem — disjoncteur",
    options: [
      { id: "sequence", name: "Démarrage écrit", detail: "On n'allume plus tout d'un coup. Le pic d'appel disparaît." },
      { id: "efficient", name: "Chasse au gaspi", detail: "−8 % sur chaque machine : câbles, BIOS, ventilateurs en ordre." },
      { id: "extractor", name: "Extracteur", detail: "−2 °C. Moins de ventilateurs à fond, un peu moins de watts indirects." },
    ],
  },
  disk: {
    title: "Post-mortem — disque",
    options: [
      { id: "weekly", name: "Relevé d'usure", detail: "Même sans sonde, un seuil d'usure te prévient une fois." },
      { id: "fast", name: "Image de secours prête", detail: "Les restaurations sans sauvegarde passent de 6 h à 3 h. Avec sauvegarde, inchangé." },
      { id: "efficient", name: "Moins de charge inutile", detail: "−8 % de watts. Les disques grand public chauffent moins." },
    ],
  },
  box: {
    title: "Post-mortem — box",
    options: [
      { id: "fastboot", name: "Procédure de reboot affichée", detail: "Redémarrer la box prend 8 minutes au lieu de 20." },
      { id: "ups", name: "Petit onduleur sur la box", detail: "La prochaine coupure opérateur dure moins longtemps." },
      { id: "sequence", name: "Ne plus tout relancer ensemble", detail: "Après une coupure, le pic d'allumage ne s'ajoute plus." },
    ],
  },
};

export const OBJECTIVES: { id: string; name: string; detail: string; required: boolean }[] = [
  { id: "power", name: "Allumer un serveur", detail: "Le bouton, sur la face avant.", required: true },
  { id: "hyper", name: "Installer un hyperviseur", detail: "Sans lui, pas de VPS.", required: true },
  { id: "reach", name: "Un client joignable depuis Internet", detail: "Ping et service, pas seulement une IP sur le papier.", required: true },
  { id: "four", name: "Quatre clients actifs et joignables", detail: "En même temps. Un client coupé ne compte pas.", required: true },
  { id: "exit", name: "Une deuxième sortie", detail: "Seconde ligne, bloc pro, tunnel, ou un vrai routeur en service.", required: true },
  { id: "rep", name: "Réputation 50", detail: "Elle monte quand tu livres juste, elle chute avec les tickets.", required: true },
  { id: "cash", name: "120 € encaissés, caisse positive", detail: "Le mur du garage n'est pas l'argent. Juste ne pas couler.", required: true },
];

export const BONUSES: { id: string; name: string }[] = [
  { id: "v6", name: "Livrer une offre seulement IPv6" },
  { id: "mtu", name: "Un service sur le tunnel, avec le bon MTU" },
  { id: "heat", name: "Traverser la canicule sans coupure thermique" },
  { id: "tickets", name: "Cinq tickets clos pour de vrai" },
  { id: "know", name: "Un savoir-faire à 5" },
];
