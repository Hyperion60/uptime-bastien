import { i as __toESM } from "../_runtime.mjs";
import { a as useThree, c as Float32BufferAttribute, f as require_jsx_runtime, i as useFrame, l as MathUtils, n as OrbitControls, o as BufferGeometry, p as require_react, r as Canvas, s as CanvasTexture, t as Grid } from "../_libs/@react-three/drei+[...].mjs";
import { a as Server, c as Package, d as Cpu, f as ClipboardList, i as ShoppingCart, l as Network, o as Play, p as Bell, r as Sparkles, s as Pause, t as Users, u as LayoutDashboard } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-LvyxMmG2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ram(mb) {
	if (mb >= 1024 && mb % 512 === 0) {
		const go = mb / 1024;
		return Number.isInteger(go) ? `${go} Go` : `${go.toFixed(1)} Go`;
	}
	return `${mb} Mo`;
}
var MONTHS = [
	"janvier",
	"février",
	"mars",
	"avril",
	"mai",
	"juin",
	"juillet",
	"août",
	"septembre",
	"octobre",
	"novembre",
	"décembre"
];
function euro(cents) {
	const sign = cents < 0 ? "−" : "";
	const abs = Math.abs(Math.round(cents));
	const euros = Math.floor(abs / 100);
	const c = abs % 100;
	const body = euros.toLocaleString("fr-FR");
	if (c === 0) return `${sign}${body} €`;
	return `${sign}${body},${c.toString().padStart(2, "0")} €`;
}
function clock(minute) {
	const m = (minute % 1440 + 1440) % 1440;
	const h = Math.floor(m / 60);
	const min = m % 60;
	return `${h.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
}
function longDate(minute) {
	const dayIndex = Math.floor(minute / 1440);
	const month = (Math.floor(dayIndex / 30) % 12 + 12) % 12;
	const day = dayIndex % 30 + 1;
	const year = Math.floor(dayIndex / 360) + 1;
	return `${day} ${MONTHS[month]} an ${year}`;
}
function remain(now, until) {
	const d = Math.max(0, Math.ceil(until - now));
	if (d <= 0) return "maintenant";
	if (d < 60) return `${d} min`;
	if (d < 1440) {
		const h = Math.floor(d / 60);
		const m = d % 60;
		return m ? `${h} h ${m}` : `${h} h`;
	}
	const days = Math.floor(d / 1440);
	const h = Math.floor(d % 1440 / 60);
	return h ? `${days} j ${h} h` : `${days} j`;
}
function wattsLabel(w) {
	if (w >= 1e3) {
		const k = w / 1e3;
		return `${Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1)} kW`;
	}
	return `${Math.round(w)} W`;
}
function tensionLabel(debt) {
	if (debt < 4) return "calme";
	if (debt < 10) return "sensible";
	if (debt < 18) return "tendue";
	return "à cran";
}
var EPOCH_MINUTE = 217920;
var BREAKER_W = 3500;
var LAN_GW = "192.168.1.1";
var V6_PREFIX = "2a01:e0a:100:ab::";
var V6_GW = "2a01:e0a:100:ab::1";
var BOX_IP = "86.245.12.40";
var LINE2_IP = "90.70.18.22";
var PRO = {
	base: "185.22.140.0",
	prefix: 29,
	gateway: "185.22.140.1",
	usable: [
		"185.22.140.2",
		"185.22.140.3",
		"185.22.140.4",
		"185.22.140.5",
		"185.22.140.6"
	]
};
var TUN = {
	base: "45.80.12.0",
	prefix: 29,
	gateway: "45.80.12.1",
	usable: [
		"45.80.12.2",
		"45.80.12.3",
		"45.80.12.4",
		"45.80.12.5",
		"45.80.12.6"
	]
};
var CATALOG = [
	{
		id: "srv-used",
		cat: "Serveurs",
		name: "Tour d'occasion",
		price: 9e3,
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
		blurb: "Pas de garantie. Le SSD grand public s'use vite dès que des VPS tournent. 180 W."
	},
	{
		id: "srv-hog",
		cat: "Serveurs",
		name: "Station de rendu",
		price: 11e3,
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
		blurb: "Beaucoup de cœurs, 1 400 W. Deux de ces machines et le 16 A rend l'âme."
	},
	{
		id: "srv-refurb",
		cat: "Serveurs",
		name: "1U reconditionné",
		price: 26e3,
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
		blurb: "90 jours de garantie. Disque entreprise. 140 W, ça tient dans le garage."
	},
	{
		id: "srv-new",
		cat: "Serveurs",
		name: "Mini serveur neuf",
		price: 54e3,
		leadDays: 3,
		kind: "server",
		cpu: 8,
		ramMb: 32768,
		diskGb: 1e3,
		diskKind: "ssd-enterprise",
		watts: 55,
		u: 1,
		condition: "new",
		warrantyDays: 365,
		blurb: "Peu gourmand. Le disjoncteur et la facture d'électricité respirent. 55 W."
	},
	{
		id: "disk-ssd",
		cat: "Stockage",
		name: "SSD entreprise 480 Go",
		price: 5500,
		leadDays: 1,
		kind: "disk",
		blurb: "Pour remplacer un disque mourant, ou servir de miroir."
	},
	{
		id: "backup",
		cat: "Stockage",
		name: "Disque de sauvegarde",
		price: 5500,
		leadDays: 1,
		kind: "backup",
		blurb: "Branché, il réduit une restauration de six heures à une demi-heure. Rien ne se fait tout seul."
	},
	{
		id: "ac",
		cat: "Énergie",
		name: "Climatiseur mobile",
		price: 16e3,
		leadDays: 1,
		kind: "ac",
		watts: 800,
		blurb: "Enlève environ 11 °C. Tire 800 W sur le même 16 A que les serveurs."
	},
	{
		id: "probe",
		cat: "Énergie",
		name: "Sonde SMART",
		price: 3500,
		leadDays: 1,
		kind: "probe",
		blurb: "Ne prévient de rien tant qu'elle n'est pas branchée au LAN."
	},
	{
		id: "router",
		cat: "Réseau",
		name: "Routeur d'occasion",
		price: 19e3,
		leadDays: 2,
		kind: "router",
		u: 1,
		watts: 28,
		blurb: "Une brique tant que le WAN, le LAN et le NAT ne sont pas posés."
	},
	{
		id: "line2",
		cat: "Réseau",
		name: "Deuxième ligne FTTH",
		price: 0,
		monthly: 2900,
		leadDays: 1,
		kind: "line",
		blurb: "Secours ou répartition. L'abonnement commence quand tu la mets en service. Port 25 toujours bloqué."
	},
	{
		id: "pro",
		cat: "Réseau",
		name: "Fibre pro et /29",
		price: 12e3,
		monthly: 4900,
		leadDays: 3,
		kind: "line",
		blurb: "Cinq IPv4 publiques, port 25 ouvert, meilleure réputation. À rerouter toi-même. Perdu si tu changes d'opérateur."
	},
	{
		id: "tunnel",
		cat: "Réseau",
		name: "Tunnel /29",
		price: 0,
		monthly: 1800,
		leadDays: 1,
		kind: "line",
		blurb: "Bloc portable, annoncé par le fournisseur. MTU 1420 : au-dessus, le ping passe et les pages bloquent."
	}
];
var TEMPLATES = [
	{
		id: "vitrine",
		title: "Site vitrine",
		blurb: "Une page, un formulaire. Il veut une IPv4 et le port 80 joignable.",
		setupCents: 4e3,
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
		weight: 4
	},
	{
		id: "blog",
		title: "Blog associatif",
		blurb: "Peu de trafic. IPv4 exigée, port 443.",
		setupCents: 2e3,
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
		weight: 3
	},
	{
		id: "jeu",
		title: "Serveur de jeu",
		blurb: "Le port du jeu doit répondre. L'upload de la box est partagé avec le voisin.",
		setupCents: 6e3,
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
		weight: 3
	},
	{
		id: "ipv6",
		title: "Labo IPv6 seul",
		blurb: "Ce client accepte de n'avoir que de l'IPv6. Huit clients sur dix, non.",
		setupCents: 1e3,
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
		weight: 2
	},
	{
		id: "mail",
		title: "Messagerie d'artisan",
		blurb: "Il envoie ses devis par mail. Le port 25 est bloqué sur une box grand public.",
		setupCents: 5e3,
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
		weight: 1
	},
	{
		id: "ecom",
		title: "Petite boutique",
		blurb: "Paiement en ligne. Il évite les préfixes mal réputés. Il lui faut un bloc propre, pas le NAT de la box.",
		setupCents: 12e3,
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
		weight: 1
	}
];
var CLIENTS = [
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
	"Ferme des deux ifs"
];
var KNOW_LABEL = {
	power: "Allumer une machine",
	host_net: "Réseau d'un hôte",
	forward: "Redirection de port",
	hyper: "Installer un hyperviseur",
	vm: "Créer une VM",
	deliver: "Livrer une commande",
	ticket: "Clore un ticket",
	rack: "Racker",
	test: "Tester depuis Internet"
};
var TALENTS = [
	{
		id: "net-1",
		branch: "Réseau",
		name: "Lecture des couches",
		desc: "Le traceroute nomme la couche qui casse : L1, L3, routage, politique.",
		requires: []
	},
	{
		id: "net-2",
		branch: "Réseau",
		name: "Bascule",
		desc: "Si une ligne de secours est en service, les redirections y passent toutes seules.",
		requires: ["net-1"]
	},
	{
		id: "net-3",
		branch: "Réseau",
		name: "Œil MTU",
		desc: "Le test de gros paquet dit le MTU de la VM et celui du tunnel, pas seulement « échec ».",
		requires: ["net-2"]
	},
	{
		id: "sys-1",
		branch: "Système",
		name: "Images prêtes",
		desc: "Hyperviseur en 10 min, VM en 5. Sans ça : 40 et 15.",
		requires: []
	},
	{
		id: "sys-2",
		branch: "Système",
		name: "Recette",
		desc: "Livrer alors que le test est rouge demande un second geste. Un test vert rapporte plus d'XP.",
		requires: ["sys-1"]
	},
	{
		id: "sys-3",
		branch: "Système",
		name: "Instantané",
		desc: "Une photo du réseau d'une VM par jour, et le retour arrière.",
		requires: ["sys-2"]
	},
	{
		id: "pwr-1",
		branch: "Courant",
		name: "Wattmètre",
		desc: "Les watts exacts de chaque machine. Sans ça, tu ne vois que le total au tableau.",
		requires: []
	},
	{
		id: "pwr-2",
		branch: "Courant",
		name: "Seuil 80 %",
		desc: "Une alerte avant 2 800 W. Le 16 A lâche à 3 500.",
		requires: ["pwr-1"]
	},
	{
		id: "pwr-3",
		branch: "Courant",
		name: "Démarrage séquencé",
		desc: "Le pic d'allumage ne s'ajoute plus. Utile quand le tableau est déjà chargé.",
		requires: ["pwr-2"]
	},
	{
		id: "cli-1",
		branch: "Clients",
		name: "Compte-rendu",
		desc: "Clore un ticket proprement rend 1 point de réputation de plus.",
		requires: []
	},
	{
		id: "cli-2",
		branch: "Clients",
		name: "Réponse calme",
		desc: "Les pertes de réputation liées aux tickets sont réduites d'un tiers.",
		requires: ["cli-1"]
	},
	{
		id: "cli-3",
		branch: "Clients",
		name: "Avoir",
		desc: "Un avoir de 15 % sur le mois ramène un client mécontent à 70 de satisfaction. Une fois chacun.",
		requires: ["cli-2"]
	},
	{
		id: "hw-1",
		branch: "Matériel",
		name: "Lecture SMART",
		desc: "Les disques préviennent avant de mourir, sans sonde achetée.",
		requires: []
	},
	{
		id: "hw-2",
		branch: "Matériel",
		name: "Miroir",
		desc: "Un second disque encaisse une panne. Ensuite il faut le reconstruire.",
		requires: ["hw-1"]
	},
	{
		id: "hw-3",
		branch: "Matériel",
		name: "Burn-in",
		desc: "48 h de chauffe sans client : le serveur casse deux fois moins ensuite.",
		requires: ["hw-2"]
	},
	{
		id: "biz-1",
		branch: "Affaires",
		name: "Marge",
		desc: "Chaque commande affiche une estimation de ce que l'électricité lui coûte.",
		requires: []
	},
	{
		id: "biz-2",
		branch: "Affaires",
		name: "Refuser",
		desc: "Décliner une commande sans perdre de réputation.",
		requires: ["biz-1"]
	},
	{
		id: "biz-3",
		branch: "Affaires",
		name: "Mois propre",
		desc: "Tous les cinq jours sans ticket ouvert, avec au moins trois clients : +1 réputation.",
		requires: ["biz-2"]
	}
];
var HELP = {
	breaker: {
		layer: "Le courant",
		layerTag: "L1",
		sheet: "Le disjoncteur 16 A coupe tout au-delà de 3 500 W, box comprise. Rien n'est joignable tant qu'il est ouvert. Il faut d'abord baisser l'appel, puis réarmer."
	},
	disk_dead: {
		layer: "Le disque",
		layerTag: "L1",
		sheet: "Un SSD grand public sous des VPS s'use en quelques semaines de jeu. Sans pièce de rechange, l'hôte reste mort. Une sauvegarde branchée raccourcit la remise en route."
	},
	host_down: {
		layer: "L'hôte",
		layerTag: "L1",
		sheet: "Une VM ne répond pas si la machine qui la porte est éteinte. Coupure, chaleur ou disjoncteur : le courant de l'hôte fait partie du chemin."
	},
	no_hypervisor: {
		layer: "L'hyperviseur",
		layerTag: "L2",
		sheet: "Sans hyperviseur installé et terminé, il n'y a pas de VM. L'installation prend du temps de jeu, la pause comprise."
	},
	vm_off: {
		layer: "La VM",
		layerTag: "L2",
		sheet: "La VM est arrêtée ou encore en installation. Le réseau peut être juste : le service, lui, n'écoute pas."
	},
	no_ip: {
		layer: "L'adresse",
		layerTag: "L3",
		sheet: "Sans adresse, la machine n'est pas sur le réseau. Une adresse fixe, pas un bail au hasard, sinon la redirection vise le vide."
	},
	ip_conflict: {
		layer: "L'adresse",
		layerTag: "L3",
		sheet: "Deux machines avec la même adresse se volent les réponses. Le client voit parfois le service du voisin."
	},
	ip_unknown: {
		layer: "L'adresse",
		layerTag: "L3",
		sheet: "Cette adresse n'est ni dans le LAN de la box, ni dans un bloc que tu détiens. Le réseau ne sait pas où la livrer."
	},
	bad_gateway: {
		layer: "La passerelle",
		layerTag: "L3",
		sheet: "La passerelle doit être dans le même sous-réseau que l'adresse, et ce doit être la vraie : la box en 192.168.1.1, ou la passerelle du bloc public."
	},
	no_route: {
		layer: "La route par défaut",
		layerTag: "Routage",
		sheet: "Sans route par défaut, la machine reçoit parfois un paquet et ne sait pas renvoyer la réponse. Le client voit un silence."
	},
	ipv6_off: {
		layer: "IPv6",
		layerTag: "L3",
		sheet: "Le préfixe IPv6 de la box existe, mais il n'est pas activé. Les adresses posées dessus ne sortent pas."
	},
	needs_v4: {
		layer: "IPv4",
		layerTag: "Politique",
		sheet: "Ce client a demandé de l'IPv4. Un service seulement en IPv6 est injoignable pour lui, même si le ping v6 passe."
	},
	line_down: {
		layer: "La ligne",
		layerTag: "L1",
		sheet: "La sortie utilisée par cette machine est coupée. Une box grand public n'a pas de SLA. Une seconde ligne ne sert que si le trafic y est basculé."
	},
	no_forward: {
		layer: "Le NAT",
		layerTag: "Politique",
		sheet: "La box n'a qu'une IPv4 publique. Elle ne traduit vers une machine du LAN que si une redirection vise son adresse et son port."
	},
	port25: {
		layer: "Le port 25",
		layerTag: "Politique",
		sheet: "Le FAI grand public bloque le port 25. Le ping passe, les mails non. Un bloc pro ou un tunnel lève le blocage. Une seconde box, non."
	},
	not_routed: {
		layer: "La route du bloc",
		layerTag: "Routage",
		sheet: "Posséder un /29 ne le rend pas joignable. Il faut poser la route du bloc vers ton LAN, sinon les adresses existent seulement sur le papier."
	},
	mtu: {
		layer: "Le MTU",
		layerTag: "Politique",
		sheet: "Un tunnel encapsule. Le MTU utile tombe à 1420. Les petits pings passent, les pages se figent. La VM doit annoncer 1420, pas 1500."
	},
	wrong_image: {
		layer: "Le service",
		layerTag: "L2",
		sheet: "L'image installée ne parle pas le protocole attendu. Un site veut une image web, un jeu une image jeu, un mail une image mail."
	},
	undersized: {
		layer: "Les ressources",
		layerTag: "L2",
		sheet: "La VM est en dessous de ce qui a été vendu : cœurs, mémoire ou disque. Le client mesure, il ne devine pas."
	},
	upload_shared: {
		layer: "L'upload",
		layerTag: "L1",
		sheet: "La box partage son upload avec la maison. Quand le voisin sature, les jeux laguent. Une fibre pro n'emprunte pas ce tuyau."
	},
	noisy: {
		layer: "Le voisin bruyant",
		layerTag: "L2",
		sheet: "La somme des vCPU dépasse les cœurs réels. Tout le monde ralentit. Il faut moins vendre sur cet hôte, ou un hôte de plus."
	}
};
var SYMPTOM = {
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
	noisy: "Dès que le voisin sur la même machine travaille, nous on rame."
};
var POSTMORTEMS = {
	heat: {
		title: "Post-mortem — chaleur",
		options: [
			{
				id: "extractor",
				name: "Extracteur en haut de porte",
				detail: "−2 °C en permanence. Un trou, une grille, rien d'électrique."
			},
			{
				id: "clim",
				name: "Contrat d'entretien clim",
				detail: "Si le climatiseur tourne, il gagne encore 3 °C. Inutile sans lui."
			},
			{
				id: "ups-habit",
				name: "Consigne d'allumage",
				detail: "Le pic de démarrage est écrit sur le tableau. Il ne s'ajoute plus."
			}
		]
	},
	breaker: {
		title: "Post-mortem — disjoncteur",
		options: [
			{
				id: "sequence",
				name: "Démarrage écrit",
				detail: "On n'allume plus tout d'un coup. Le pic d'appel disparaît."
			},
			{
				id: "efficient",
				name: "Chasse au gaspi",
				detail: "−8 % sur chaque machine : câbles, BIOS, ventilateurs en ordre."
			},
			{
				id: "extractor",
				name: "Extracteur",
				detail: "−2 °C. Moins de ventilateurs à fond, un peu moins de watts indirects."
			}
		]
	},
	disk: {
		title: "Post-mortem — disque",
		options: [
			{
				id: "weekly",
				name: "Relevé d'usure",
				detail: "Même sans sonde, un seuil d'usure te prévient une fois."
			},
			{
				id: "fast",
				name: "Image de secours prête",
				detail: "Les restaurations sans sauvegarde passent de 6 h à 3 h. Avec sauvegarde, inchangé."
			},
			{
				id: "efficient",
				name: "Moins de charge inutile",
				detail: "−8 % de watts. Les disques grand public chauffent moins."
			}
		]
	},
	box: {
		title: "Post-mortem — box",
		options: [
			{
				id: "fastboot",
				name: "Procédure de reboot affichée",
				detail: "Redémarrer la box prend 8 minutes au lieu de 20."
			},
			{
				id: "ups",
				name: "Petit onduleur sur la box",
				detail: "La prochaine coupure opérateur dure moins longtemps."
			},
			{
				id: "sequence",
				name: "Ne plus tout relancer ensemble",
				detail: "Après une coupure, le pic d'allumage ne s'ajoute plus."
			}
		]
	}
};
var OBJECTIVES = [
	{
		id: "power",
		name: "Allumer un serveur",
		detail: "Le bouton, sur la face avant.",
		required: true
	},
	{
		id: "hyper",
		name: "Installer un hyperviseur",
		detail: "Sans lui, pas de VPS.",
		required: true
	},
	{
		id: "reach",
		name: "Un client joignable depuis Internet",
		detail: "Ping et service, pas seulement une IP sur le papier.",
		required: true
	},
	{
		id: "four",
		name: "Quatre clients actifs et joignables",
		detail: "En même temps. Un client coupé ne compte pas.",
		required: true
	},
	{
		id: "exit",
		name: "Une deuxième sortie",
		detail: "Seconde ligne, bloc pro, tunnel, ou un vrai routeur en service.",
		required: true
	},
	{
		id: "rep",
		name: "Réputation 50",
		detail: "Elle monte quand tu livres juste, elle chute avec les tickets.",
		required: true
	},
	{
		id: "cash",
		name: "120 € encaissés, caisse positive",
		detail: "Le mur du garage n'est pas l'argent. Juste ne pas couler.",
		required: true
	}
];
var BONUSES = [
	{
		id: "v6",
		name: "Livrer une offre seulement IPv6"
	},
	{
		id: "mtu",
		name: "Un service sur le tunnel, avec le bon MTU"
	},
	{
		id: "heat",
		name: "Traverser la canicule sans coupure thermique"
	},
	{
		id: "tickets",
		name: "Cinq tickets clos pour de vrai"
	},
	{
		id: "know",
		name: "Un savoir-faire à 5"
	}
];
var SOFT = /* @__PURE__ */ new Set(["upload_shared", "noisy"]);
var PING_SKIP = /* @__PURE__ */ new Set([
	"mtu",
	"port25",
	"upload_shared",
	"noisy",
	"wrong_image",
	"undersized"
]);
function pingOk(issues) {
	return !issues.some((i) => !PING_SKIP.has(i));
}
function serviceOk(issues) {
	return !issues.some((i) => !SOFT.has(i));
}
function primaryIssue(issues) {
	if (issues.length === 0) return null;
	return issues.find((i) => !SOFT.has(i)) ?? issues[0] ?? null;
}
function hasTalent(s, id) {
	return s.talents.includes(id);
}
function dayIndex(minute) {
	return Math.floor(minute / 1440) - Math.floor(EPOCH_MINUTE / 1440);
}
function xpToReach(level) {
	let total = 0;
	for (let n = 2; n <= level; n++) total += Math.round(150 * (n - 1) ** 1.7);
	return total;
}
function mrr(s) {
	return s.deliveries.filter((d) => d.active).reduce((a, d) => a + d.monthlyCents, 0);
}
function monthlyCost(s) {
	const watts = s.breakerTripped ? 0 : s.env.watts;
	return Math.round(watts / 1e3 * 24 * 30 * 22) + s.lines.filter((l) => l.status === "active").reduce((a, l) => a + l.monthlyCents, 0);
}
function hostUse(s, id) {
	const vms = s.vms.filter((v) => v.hostId === id && v.status !== "stopped");
	return {
		cpu: vms.reduce((a, v) => a + v.vcpu, 0),
		ram: 512 + vms.reduce((a, v) => a + v.ramMb, 0),
		disk: 8 + vms.reduce((a, v) => a + v.diskGb, 0)
	};
}
function ok() {
	return { ok: true };
}
function fail(error) {
	return {
		ok: false,
		error
	};
}
function rng(s) {
	let x = s.rng | 0;
	x ^= x << 13;
	x ^= x >>> 17;
	x ^= x << 5;
	s.rng = x >>> 0;
	if (s.rng === 0) s.rng = 1;
	return s.rng / 4294967296;
}
function nid(s, p) {
	s.seq += 1;
	return `${p}-${s.seq}`;
}
function notify(s, text, level = "info") {
	s.alerts.unshift({
		id: nid(s, "al"),
		text,
		level,
		minute: s.minute,
		read: false
	});
	s.alerts = s.alerts.slice(0, 36);
	s.log.unshift({
		m: s.minute,
		text,
		level
	});
	s.log = s.log.slice(0, 80);
	if (level === "bad" && s.autoSlow && s.speed > 1) s.speed = 1;
}
function bump(s, key) {
	const n = (s.knowhow[key] ?? 0) + 1;
	s.knowhow[key] = n;
	if (n === 5) notify(s, `Savoir-faire : ${KNOW_LABEL[key] ?? key}. Cinq fois à la main. L'automatisation viendra après le garage.`, "info");
}
function grantXp(s, amount) {
	if (amount > 0) s.xp += Math.round(amount);
}
function repLoss(s, n) {
	if (hasTalent(s, "cli-2")) return Math.max(1, Math.round(n * .66));
	return n;
}
function ipv4ToInt(ip) {
	const p = ip.split(".");
	if (p.length !== 4) return null;
	let n = 0;
	for (const part of p) {
		if (!/^\d{1,3}$/.test(part)) return null;
		const v = Number(part);
		if (v > 255) return null;
		n = (n << 8) + v;
	}
	return n >>> 0;
}
function inCidr(ip, base, prefix) {
	const a = ipv4ToInt(ip);
	const b = ipv4ToInt(base);
	if (a === null || b === null || prefix < 0 || prefix > 32) return false;
	const mask = prefix === 0 ? 0 : prefix === 32 ? 0xffffffff : -1 << 32 - prefix >>> 0;
	return (a & mask) === (b & mask);
}
function parsePrefix(text) {
	const t = text.trim();
	if (t.startsWith("/")) {
		const n = Number(t.slice(1));
		return Number.isInteger(n) && n >= 0 && n <= 32 ? n : null;
	}
	const n = ipv4ToInt(t);
	if (n === null) return null;
	let bits = 0;
	let zero = false;
	for (let i = 31; i >= 0; i--) if (n >>> i & 1) {
		if (zero) return null;
		bits += 1;
	} else zero = true;
	return bits;
}
function taken(s) {
	const ips = [LAN_GW];
	for (const srv of s.servers) if (srv.ip) ips.push(srv.ip);
	for (const vm of s.vms) if (vm.ip) ips.push(vm.ip);
	return ips;
}
function locate(s, ip) {
	if (!ip) return null;
	if (ip.includes(":")) {
		const line = s.lines.find((l) => l.kind === "ftth");
		if (!ip.startsWith("2a01:e0a:100:ab::") || !line) return null;
		return {
			kind: "v6",
			gateway: V6_GW,
			prefix: 64,
			lineId: line.id,
			usable: true,
			mtu: 1500,
			port25: false
		};
	}
	if (inCidr(ip, "192.168.1.0", 24)) {
		const line = s.lines.find((l) => l.kind === "ftth");
		if (!line) return null;
		const last = Number(ip.split(".")[3]);
		const usable = last >= 2 && last <= 254 && ip !== "192.168.1.1";
		return {
			kind: "lan",
			gateway: LAN_GW,
			prefix: 24,
			lineId: line.id,
			usable,
			mtu: 1500,
			port25: false
		};
	}
	for (const line of s.lines) {
		if (!line.blockBase) continue;
		if (inCidr(ip, line.blockBase, line.prefix)) return {
			kind: "block",
			gateway: line.gateway,
			prefix: line.prefix,
			lineId: line.id,
			usable: line.usable.includes(ip),
			mtu: line.mtu,
			port25: line.port25
		};
	}
	return null;
}
function edgeUp(s, lineId) {
	if (s.breakerTripped) return false;
	const line = s.lines.find((l) => l.id === lineId);
	if (!line || line.status !== "active") return false;
	if (s.minute < line.downUntil) return false;
	if (!s.boxBridged) return true;
	return s.router.racked && s.router.powered && s.router.lan && s.router.wan.includes(lineId);
}
function connectedWatts(s) {
	let w = 18;
	if (s.router.racked && s.router.powered) w += 28;
	if (s.ac.owned && s.ac.on) w += 800;
	for (const srv of s.servers) {
		if (!srv.powered || srv.uStart === null) continue;
		let dw = srv.watts;
		if (s.mods.efficient) dw *= .92;
		if (s.minute < srv.inrushUntil && !hasTalent(s, "pwr-3") && !s.mods.sequence) dw *= 1.45;
		w += dw;
	}
	return Math.round(w);
}
function outdoor(s) {
	const day = Math.floor(s.minute / 1440);
	const hod = s.minute % 1440 / 60;
	const doy = day % 360;
	let t = 11 + 13 * Math.sin((doy - 80) / 360 * Math.PI * 2) + 5.5 * Math.sin((hod - 9) / 24 * Math.PI * 2);
	if (s.heatUntil > s.minute && s.did.heatStarted && !s.did.heatResolved) t += 8;
	return t;
}
function derive(s) {
	const out = outdoor(s);
	const watts = connectedWatts(s);
	let indoor = out + watts * .022;
	if (s.ac.owned && s.ac.on) indoor -= 11;
	if (s.ac.owned && s.ac.on && s.mods.climContract) indoor -= 3;
	if (s.mods.extractor) indoor -= 2;
	s.env.outdoor = Math.round(out * 10) / 10;
	s.env.indoor = Math.round(indoor * 10) / 10;
	s.env.watts = watts;
	s.env.throttle = indoor >= 37 ? .6 : indoor >= 34 ? .85 : 1;
}
function netIssues(s, ip, prefix, gateway, defaultRoute, mtu, port, mail, image, v4required) {
	const issues = [];
	if (!ip) return ["no_ip"];
	if (taken(s).filter((x) => x === ip).length > 1) issues.push("ip_conflict");
	const loc = locate(s, ip);
	if (!loc || !loc.usable) {
		issues.push("ip_unknown");
		return issues;
	}
	if (loc.kind === "v6") {
		if (!s.boxIpv6) issues.push("ipv6_off");
		if (gateway !== "2a01:e0a:100:ab::1") issues.push("bad_gateway");
		if (v4required) issues.push("needs_v4");
	} else if (gateway !== loc.gateway || prefix !== loc.prefix) issues.push("bad_gateway");
	if (!defaultRoute) issues.push("no_route");
	if (loc.kind === "lan") {
		const fw = s.forwards.find((f) => f.destIp === ip && f.destPort === port);
		if (!fw) issues.push("no_forward");
		else if (!edgeUp(s, fw.lineId)) issues.push("line_down");
		if (mail) issues.push("port25");
		if (image === "game" && s.uploadUntil > s.minute) issues.push("upload_shared");
	} else if (loc.kind === "block") {
		const line = s.lines.find((l) => l.id === loc.lineId);
		if (!line || !edgeUp(s, line.id)) issues.push("line_down");
		if (line && !line.routed) issues.push("not_routed");
		if (mail && line && !line.port25) issues.push("port25");
		if (mtu > loc.mtu) issues.push("mtu");
		if (image === "game" && s.uploadUntil > s.minute && line && (line.kind === "ftth" || line.kind === "ftth2")) issues.push("upload_shared");
	} else {
		const line = s.lines.find((l) => l.kind === "ftth");
		if (!line || !edgeUp(s, line.id)) issues.push("line_down");
	}
	return issues;
}
function diagnoseHost(s, id) {
	if (s.breakerTripped) return ["breaker"];
	const srv = s.servers.find((sv) => sv.id === id);
	if (!srv) return ["host_down"];
	const issues = [];
	if (srv.diskDead) issues.push("disk_dead");
	if (!srv.powered) issues.push("host_down");
	issues.push(...netIssues(s, srv.ip, srv.prefix, srv.gateway, srv.defaultRoute, srv.mtu, srv.servicePort, false, null, false));
	return issues;
}
function orderOf(s, vm) {
	return s.orders.find((o) => o.id === vm.orderId);
}
function diagnoseVm(s, vm, order) {
	if (s.breakerTripped) return ["breaker"];
	const host = s.servers.find((sv) => sv.id === vm.hostId);
	const issues = [];
	if (!host) return ["host_down"];
	if (host.diskDead) issues.push("disk_dead");
	if (!host.powered) issues.push("host_down");
	if (!host.hypervisor) issues.push("no_hypervisor");
	if (vm.status !== "running") issues.push("vm_off");
	const ord = order === void 0 ? orderOf(s, vm) : order ?? void 0;
	if (ord && (ord.status === "open" || ord.status === "delivered")) {
		if (vm.image !== ord.image) issues.push("wrong_image");
		if (vm.vcpu < ord.vcpu || vm.ramMb < ord.ramMb || vm.diskGb < ord.diskGb) issues.push("undersized");
	}
	const mail = (ord?.image ?? vm.image) === "mail";
	const needs = ord?.needsV4 ?? false;
	issues.push(...netIssues(s, vm.ip, vm.prefix, vm.gateway, vm.defaultRoute, vm.mtu, vm.port, mail, vm.image, needs));
	if (hostUse(s, host.id).cpu > host.cpu) issues.push("noisy");
	return issues;
}
function hopDetail(issues, key, bad, good) {
	return issues.includes(key) ? bad : good;
}
function probeHost(s, id) {
	const srv = s.servers.find((sv) => sv.id === id);
	return finishProbe(s, diagnoseHost(s, id), srv?.mtu ?? 1500, srv?.ip ?? "");
}
function probeVm(s, id, order) {
	const vm = s.vms.find((v) => v.id === id);
	if (!vm) return finishProbe(s, ["vm_off"], 1500, "");
	return finishProbe(s, diagnoseVm(s, vm, order), vm.mtu, vm.ip);
}
function finishProbe(s, issues, mtu, ip) {
	const loc = ip ? locate(s, ip) : null;
	let mtuNote = issues.includes("mtu") ? "Les gros paquets se perdent." : "Les gros paquets passent.";
	if (issues.includes("mtu") && hasTalent(s, "net-3")) mtuNote = `MTU machine ${mtu}, lien ${loc?.mtu ?? "?"}. Descends la machine au MTU du lien.`;
	const has = (i) => issues.includes(i);
	const hops = [
		{
			layer: "L1",
			name: "Courant",
			ok: !has("breaker"),
			detail: has("breaker") ? "Disjoncteur ouvert. La box est coupée aussi." : "Le tableau tient."
		},
		{
			layer: "L1",
			name: "Machine",
			ok: !has("disk_dead") && !has("host_down"),
			detail: has("disk_dead") ? "Le disque est mort." : has("host_down") ? "L'hôte est éteint." : "L'hôte répond."
		},
		{
			layer: "L2",
			name: "Service",
			ok: !has("no_hypervisor") && !has("vm_off") && !has("wrong_image") && !has("undersized"),
			detail: has("wrong_image") ? "Mauvaise image." : has("undersized") ? "Plus petit que le devis." : has("vm_off") ? "La VM n'écoute pas." : has("no_hypervisor") ? "Pas d'hyperviseur." : "Le service est là."
		},
		{
			layer: "L3",
			name: "Adresse",
			ok: !has("no_ip") && !has("ip_conflict") && !has("ip_unknown") && !has("ipv6_off") && !has("needs_v4"),
			detail: has("ip_conflict") ? "Adresse en double." : has("needs_v4") ? "Le client voulait de l'IPv4." : has("ipv6_off") ? "IPv6 pas activé sur la box." : has("ip_unknown") ? "Adresse hors de tes réseaux." : has("no_ip") ? "Pas d'adresse." : ip || "Adresse posée."
		},
		{
			layer: "L3",
			name: "Passerelle",
			ok: !has("bad_gateway"),
			detail: hopDetail(issues, "bad_gateway", "Passerelle fausse ou hors masque.", "Passerelle cohérente.")
		},
		{
			layer: "Routage",
			name: "Route",
			ok: !has("no_route") && !has("not_routed"),
			detail: has("not_routed") ? "Le bloc n'est pas routé vers le LAN." : has("no_route") ? "Pas de route par défaut." : "Le retour sort."
		},
		{
			layer: "Politique",
			name: "Entrée",
			ok: !has("no_forward") && !has("line_down") && !has("port25"),
			detail: has("port25") ? "Port 25 filtré par le FAI grand public." : has("no_forward") ? "Pas de redirection vers cette adresse." : has("line_down") ? "La sortie utilisée est coupée." : "Le chemin entre."
		},
		{
			layer: "Politique",
			name: "MTU",
			ok: !has("mtu"),
			detail: mtuNote
		}
	];
	const ping = pingOk(issues);
	const service = serviceOk(issues);
	return {
		issues,
		hops,
		ping,
		service,
		big: ping && !has("mtu"),
		note: has("upload_shared") ? "Le service répond, l'upload de la box est saturé." : has("noisy") ? "Trop de vCPU pour les cœurs réels." : service ? "Joignable depuis Internet." : ping ? "Le ping passe, le service non." : "Injoignable."
	};
}
function freeLan(s) {
	const used = new Set(taken(s));
	for (let i = 10; i < 220; i++) {
		const ip = `192.168.1.${i}`;
		if (!used.has(ip)) return ip;
	}
	return null;
}
function freeV6(s) {
	const used = new Set(taken(s));
	for (let i = 10; i < 220; i++) {
		const ip = `${V6_PREFIX}${i}`;
		if (!used.has(ip)) return ip;
	}
	return `${V6_PREFIX}250`;
}
function netChoices(s, needsV4) {
	const out = [];
	const lan = freeLan(s);
	if (lan) out.push({
		id: "lan",
		title: `NAT · ${lan}`,
		detail: "LAN de la box, passerelle 192.168.1.1. Invisible depuis Internet sans redirection. Préfixe mal vu.",
		warn: false,
		ip: lan,
		prefix: 24,
		gateway: LAN_GW,
		mtu: 1500,
		defaultRoute: true,
		v6: false
	});
	if (s.boxIpv6) {
		const ip = freeV6(s);
		out.push({
			id: "v6",
			title: `IPv6 · ${ip}`,
			detail: needsV4 ? "Ce client exige de l'IPv4. Livrer en v6 seul ouvrira un ticket." : "Des milliers d'adresses. Beaucoup de clients refusent une offre sans v4.",
			warn: needsV4,
			ip,
			prefix: 64,
			gateway: V6_GW,
			mtu: 1500,
			defaultRoute: true,
			v6: true
		});
	}
	for (const line of s.lines) {
		if (!line.blockBase || line.status !== "active") continue;
		const used = new Set(taken(s));
		const ip = line.usable.find((candidate) => !used.has(candidate));
		if (!ip) continue;
		out.push({
			id: `blk-${line.id}`,
			title: `${line.name} · ${ip}`,
			detail: line.mtu < 1500 ? `Tunnel, MTU ${line.mtu}. La route du bloc doit être posée. Port 25 ouvert. Réputation ${line.prefixRep}.` : `Adresse publique. Sans route du bloc, elle n'existe pas pour Internet. Port 25 ${line.port25 ? "ouvert" : "bloqué"}. Réputation ${line.prefixRep}.`,
			warn: !line.routed,
			ip,
			prefix: line.prefix,
			gateway: line.gateway,
			mtu: line.mtu,
			defaultRoute: true,
			v6: false
		});
	}
	return out;
}
function machineOf(s, kind, id) {
	return kind === "vm" ? s.vms.find((v) => v.id === id) : s.servers.find((sv) => sv.id === id);
}
function applyChoice(s, kind, id, choiceId, needsV4) {
	const choice = netChoices(s, needsV4).find((c) => c.id === choiceId);
	if (!choice || !choice.ip) return fail("Cette option n'est pas disponible.");
	const obj = machineOf(s, kind, id);
	if (!obj) return fail("Machine introuvable.");
	obj.ip = choice.ip;
	obj.prefix = choice.prefix;
	obj.gateway = choice.gateway;
	obj.mtu = choice.mtu;
	obj.defaultRoute = choice.defaultRoute;
	if (kind === "host") bump(s, "host_net");
	return done(s);
}
function applyManual(s, kind, id, fields) {
	const obj = machineOf(s, kind, id);
	if (!obj) return fail("Machine introuvable.");
	const ip = fields.ip.trim();
	if (!ip) return fail("Adresse vide.");
	const v6 = ip.includes(":");
	if (!v6 && ipv4ToInt(ip) === null) return fail("Adresse IPv4 illisible.");
	let prefix = 64;
	if (!v6) {
		const p = parsePrefix(fields.mask.trim() || "/24");
		if (p === null) return fail("Masque illisible. /24 ou 255.255.255.0.");
		prefix = p;
	}
	obj.ip = ip;
	obj.prefix = prefix;
	obj.gateway = fields.gateway.trim();
	obj.mtu = Math.max(576, Math.min(9e3, Math.round(fields.mtu || 1500)));
	obj.defaultRoute = fields.defaultRoute;
	if (kind === "host") bump(s, "host_net");
	return done(s);
}
function occupied(s) {
	const list = [];
	for (const srv of s.servers) if (srv.uStart) list.push({
		start: srv.uStart,
		u: srv.u,
		id: srv.id
	});
	if (s.router.racked && s.router.uStart) list.push({
		start: s.router.uStart,
		u: 1,
		id: "router"
	});
	return list;
}
function rangeFree(s, start, u) {
	if (start < 1 || start + u - 1 > 12) return false;
	for (const o of occupied(s)) {
		const a2 = start + u - 1;
		if (start <= o.start + o.u - 1 && o.start <= a2) return false;
	}
	return true;
}
function makeServer(s, cat, uStart, name, wear, sell) {
	return {
		id: nid(s, "srv"),
		name,
		catalogId: cat.id,
		condition: cat.condition ?? "used",
		cpu: cat.cpu ?? 2,
		ramMb: cat.ramMb ?? 4096,
		diskGb: cat.diskGb ?? 240,
		diskKind: cat.diskKind ?? "ssd-consumer",
		wear,
		watts: cat.watts ?? 100,
		u: cat.u ?? 1,
		uStart,
		powered: false,
		hypervisor: false,
		hyperReadyAt: null,
		ip: "",
		prefix: 24,
		gateway: "",
		defaultRoute: false,
		mtu: 1500,
		diskDead: false,
		inrushUntil: 0,
		backedUp: false,
		backupReadyAt: null,
		mirror: false,
		burned: false,
		burnUntil: null,
		ageDays: cat.condition === "used" ? 900 : 0,
		warrantyDays: cat.warrantyDays ?? 0,
		sellCents: sell,
		smartSent: false,
		servicePort: 22
	};
}
function blankDid() {
	return {
		power: false,
		tested: false,
		hostReach: false,
		vmReach: false,
		era: false,
		eraSeen: false,
		heatAnnounced: false,
		heatStarted: false,
		heatResolved: false,
		heatFailed: false,
		upload: false,
		box: false,
		warned80: false,
		failShifted: false,
		cleanBillDay: 0
	};
}
function createGame(opts) {
	const seed = opts.seed && opts.seed > 0 ? opts.seed : Math.floor(Math.random() * 1e9) + 1;
	const s = {
		version: 1,
		started: true,
		name: opts.name.trim() || "Atelier Nord",
		difficulty: opts.difficulty,
		guided: opts.guided,
		autoSlow: true,
		speed: 1,
		seed,
		rng: seed,
		seq: 10,
		minute: EPOCH_MINUTE,
		cash: 5e4,
		xp: 0,
		level: 1,
		talentPoints: 0,
		talents: [],
		reputation: 46,
		techDebt: 2,
		knowhow: {},
		checklistHides: 0,
		lastSnapDay: -1,
		chantierUntil: 0,
		servers: [],
		vms: [],
		forwards: [],
		lines: [],
		orders: [],
		deliveries: [],
		tickets: [],
		pending: [],
		purchases: [],
		stock: [],
		incidents: [],
		alerts: [],
		log: [],
		mods: {
			extractor: false,
			climContract: false,
			sequence: false,
			efficient: false,
			weeklySmart: false,
			ups: false,
			fastReboot: false,
			fastRestore: false
		},
		did: blankDid(),
		stats: {
			delivers: 0,
			cleanDelivers: 0,
			ticketsClosed: 0,
			ticketsBotched: 0,
			revenueCents: 0,
			refused: 0
		},
		env: {
			watts: 18,
			indoor: 22,
			outdoor: 22,
			throttle: 1
		},
		boxIpv6: false,
		boxBridged: false,
		breakerTripped: false,
		rebootReadyAt: null,
		router: {
			owned: false,
			racked: false,
			uStart: null,
			powered: false,
			wan: [],
			lan: false,
			nat: false
		},
		ac: {
			owned: false,
			on: false
		},
		probeWired: false,
		backupWired: false,
		diskJob: null,
		nextOrderAt: EPOCH_MINUTE + 1320,
		uploadUntil: 0,
		heatUntil: 0,
		cashHistory: [5e4],
		tempHistory: [],
		events: { thermalLatch: false }
	};
	s.lines.push({
		id: "line-ftth",
		kind: "ftth",
		name: "Box du salon",
		status: "active",
		monthlyCents: 0,
		downUntil: 0,
		publicIp: BOX_IP,
		blockBase: "",
		prefix: 32,
		gateway: LAN_GW,
		usable: [],
		prefixRep: 28,
		mtu: 1500,
		port25: false,
		routed: false,
		role: "primary"
	});
	const used = CATALOG.find((c) => c.id === "srv-used");
	const a = makeServer(s, used, 1, "occas-01", .5, 4e3);
	a.cpu = 4;
	a.ramMb = 8192;
	a.diskGb = 240;
	a.watts = 110;
	a.u = 2;
	a.diskKind = "ssd-consumer";
	const b = makeServer(s, used, 3, "occas-02", .28, 3e3);
	b.cpu = 2;
	b.ramMb = 4096;
	b.diskGb = 500;
	b.watts = 85;
	b.u = 2;
	b.diskKind = "hdd";
	b.catalogId = "srv-used";
	s.servers.push(a, b);
	pushOrder(s, TEMPLATES[0], "Boulangerie Martin");
	notify(s, "Le garage est à toi. 500 €, deux machines d'occasion, la box du salon. Une commande attend.", "info");
	touch(s);
	return s;
}
function pushOrder(s, tpl, client) {
	const used = /* @__PURE__ */ new Set([...s.orders.filter((o) => o.status === "open").map((o) => o.client), ...s.deliveries.filter((d) => d.active).map((d) => d.client)]);
	let name = client ?? "";
	if (!name) {
		const pool = CLIENTS.filter((c) => !used.has(c));
		name = pool[Math.floor(rng(s) * pool.length)] ?? `Client ${s.seq}`;
	}
	const sla = s.difficulty === "calm" ? 1.25 : s.difficulty === "oncall" ? .8 : 1;
	s.orders.unshift({
		id: nid(s, "ord"),
		templateId: tpl.id,
		client: name,
		title: tpl.title,
		blurb: tpl.blurb,
		setupCents: tpl.setupCents,
		monthlyCents: tpl.monthlyCents,
		vcpu: tpl.vcpu,
		ramMb: tpl.ramMb,
		diskGb: tpl.diskGb,
		port: tpl.port,
		image: tpl.image,
		needsV4: tpl.needsV4,
		placedAt: s.minute,
		dueAt: s.minute + Math.round(tpl.slaHours * sla * 60),
		status: "open",
		xp: tpl.xp,
		probed: false
	});
	notify(s, `Commande : ${name} — ${tpl.title}.`, "info");
}
function done(s, r = ok()) {
	if (r.ok) touch(s);
	return r;
}
function setSpeed(s, speed) {
	s.speed = speed;
	return ok();
}
function setGuided(s, guided) {
	s.guided = guided;
	return ok();
}
function setAutoSlow(s, on) {
	s.autoSlow = on;
	return ok();
}
function hideChecklist(s) {
	s.checklistHides += 1;
	return ok();
}
function readAlerts(s) {
	for (const a of s.alerts) a.read = true;
	return ok();
}
function seeEra(s) {
	s.did.eraSeen = true;
	return ok();
}
function powerServer(s, id, on) {
	const srv = s.servers.find((sv) => sv.id === id);
	if (!srv || srv.uStart === null) return fail("Cette machine n'est pas sur l'étagère.");
	if (on && s.breakerTripped) return fail("Disjoncteur ouvert. Baisse la charge, puis réarme.");
	if (on && srv.diskDead) return fail("Disque mort. Remplace-le avant d'allumer.");
	if (s.diskJob?.serverId === id) return fail("Remplacement de disque en cours.");
	srv.powered = on;
	if (on) {
		srv.inrushUntil = s.minute + 2;
		s.did.power = true;
		bump(s, "power");
	}
	return done(s);
}
function installHyper(s, id) {
	const srv = s.servers.find((sv) => sv.id === id);
	if (!srv) return fail("Serveur introuvable.");
	if (!srv.powered) return fail("Allume le serveur d'abord.");
	if (srv.diskDead) return fail("Disque mort.");
	if (srv.hypervisor) return fail("Déjà installé.");
	if (srv.hyperReadyAt) return fail("Installation déjà en cours.");
	const mins = hasTalent(s, "sys-1") ? 10 : 40;
	srv.hyperReadyAt = s.minute + mins;
	notify(s, `Hyperviseur en cours sur ${srv.name}. ${mins} min de jeu.`, "info");
	return done(s);
}
function renameServer(s, id, name) {
	const srv = s.servers.find((sv) => sv.id === id);
	if (!srv) return fail("Serveur introuvable.");
	const n = name.trim().slice(0, 24);
	if (n.length < 2) return fail("Nom trop court.");
	srv.name = n;
	return done(s);
}
function createVm(s, spec) {
	const host = s.servers.find((sv) => sv.id === spec.hostId);
	if (!host) return fail("Hôte introuvable.");
	if (!host.hypervisor) return fail("Pas d'hyperviseur sur cet hôte.");
	if (!host.powered || host.diskDead) return fail("L'hôte n'est pas en état de recevoir une VM.");
	if (host.burnUntil && host.burnUntil > s.minute) return fail("Burn-in en cours : pas de client sur cette machine.");
	const use = hostUse(s, host.id);
	if (use.ram + spec.ramMb > host.ramMb) return fail("RAM insuffisante. L'hyperviseur garde 512 Mo.");
	if (use.disk + spec.diskGb > host.diskGb) return fail("Disque insuffisant.");
	const cpuAfter = use.cpu + spec.vcpu;
	if (cpuAfter > host.cpu && !spec.oversell) return fail("Pas assez de cœurs. Surallouer est un raccourci, à assumer.");
	if (cpuAfter > host.cpu * 2) return fail("Même en surallouant, les cœurs ne suivent pas.");
	if (cpuAfter > host.cpu) s.techDebt += 4;
	const mins = hasTalent(s, "sys-1") ? 5 : 15;
	s.vms.push({
		id: nid(s, "vm"),
		name: spec.name.trim().slice(0, 24) || "vm",
		hostId: host.id,
		orderId: null,
		vcpu: spec.vcpu,
		ramMb: spec.ramMb,
		diskGb: spec.diskGb,
		image: spec.image,
		status: "creating",
		readyAt: s.minute + mins,
		ip: "",
		prefix: 24,
		gateway: "",
		defaultRoute: false,
		mtu: 1500,
		port: spec.port,
		snap: null
	});
	notify(s, `VM en création sur ${host.name}. ${mins} min.`, "info");
	return done(s);
}
function setVmRun(s, id, running) {
	const vm = s.vms.find((v) => v.id === id);
	if (!vm) return fail("VM introuvable.");
	if (vm.status === "creating") return fail("Elle n'a pas fini de s'installer.");
	vm.status = running ? "running" : "stopped";
	return done(s);
}
function deleteVm(s, id) {
	if (s.deliveries.some((d) => d.active && d.vmId === id)) return fail("Un client tourne encore dessus.");
	s.vms = s.vms.filter((v) => v.id !== id);
	return done(s);
}
function addForward(s, spec) {
	if (!s.lines.some((l) => l.id === spec.lineId)) return fail("Ligne inconnue.");
	if (spec.extPort < 1 || spec.extPort > 65535 || spec.destPort < 1 || spec.destPort > 65535) return fail("Port invalide.");
	if (!spec.destIp) return fail("Pas d'adresse de destination.");
	if (s.forwards.some((f) => f.lineId === spec.lineId && f.extPort === spec.extPort)) return fail("Ce port externe est déjà pris sur cette ligne.");
	s.forwards.push({
		id: nid(s, "fw"),
		...spec
	});
	bump(s, "forward");
	return done(s);
}
function removeForward(s, id) {
	s.forwards = s.forwards.filter((f) => f.id !== id);
	return done(s);
}
function shiftForwards(s, lineId) {
	const line = s.lines.find((l) => l.id === lineId && l.status === "active");
	if (!line) return fail("Cette ligne n'est pas en service.");
	if (s.forwards.length === 0) return fail("Aucune redirection.");
	for (const f of s.forwards) f.lineId = lineId;
	notify(s, `Redirections basculées sur ${line.name}.`, "info");
	return done(s);
}
function deliver(s, orderId, vmId, sawTest) {
	const order = s.orders.find((o) => o.id === orderId);
	if (!order || order.status !== "open") return fail("Cette commande n'est plus ouverte.");
	const vm = s.vms.find((v) => v.id === vmId);
	if (!vm || vm.status !== "running") return fail("Il faut une VM en marche, installation terminée.");
	if (s.deliveries.some((d) => d.active && d.vmId === vm.id)) return fail("Cette VM a déjà un client.");
	const good = serviceOk(diagnoseVm(s, vm, order));
	if (!good && hasTalent(s, "sys-2") && !sawTest) return fail("Recette : ouvre le test avant de livrer un service qui ne répond pas.");
	const delivery = {
		id: nid(s, "dl"),
		orderId: order.id,
		vmId: vm.id,
		client: order.client,
		title: order.title,
		monthlyCents: order.monthlyCents,
		satisfaction: good ? 86 : 58,
		unhappySince: 0,
		active: true,
		credited: false
	};
	vm.orderId = order.id;
	order.status = "delivered";
	s.deliveries.unshift(delivery);
	s.cash += order.setupCents;
	s.stats.revenueCents += order.setupCents;
	s.stats.delivers += 1;
	if (good) {
		s.stats.cleanDelivers += 1;
		s.reputation += sawTest ? 3 : 2;
		s.techDebt = Math.max(0, s.techDebt - 1);
		const bonus = sawTest && hasTalent(s, "sys-2") ? 15 : 0;
		grantXp(s, order.xp + bonus);
		notify(s, `${order.client} est en ligne.`, "info");
	} else {
		s.reputation -= repLoss(s, 3);
		s.techDebt += 6;
		grantXp(s, 8);
		const wait = 8 + Math.floor(rng(s) * 20);
		s.pending.push({
			id: nid(s, "pend"),
			at: s.minute + wait,
			deliveryId: delivery.id,
			vmId: vm.id
		});
		notify(s, `${order.client} a reçu les accès. Le service n'est pas vert : un ticket peut suivre.`, "warn");
	}
	bump(s, "deliver");
	return done(s);
}
function refuseOrder(s, id) {
	if (!hasTalent(s, "biz-2")) return fail("Sans le talent Refuser, tu laisses expirer — ou tu livres.");
	const order = s.orders.find((o) => o.id === id);
	if (!order || order.status !== "open") return fail("Commande introuvable.");
	order.status = "refused";
	s.stats.refused += 1;
	notify(s, `${order.client} : commande déclinée, sans pénalité.`, "info");
	return done(s);
}
function markTested(s) {
	s.did.tested = true;
	bump(s, "test");
	return done(s);
}
function markOrderTested(s, orderId) {
	const order = s.orders.find((o) => o.id === orderId);
	if (!order) return fail("Commande introuvable.");
	s.did.tested = true;
	if (!order.probed) {
		order.probed = true;
		bump(s, "test");
	}
	return done(s);
}
function slaBase(issue) {
	if (issue === "breaker" || issue === "line_down") return 90;
	if (issue === "disk_dead") return 240;
	if (issue === "port25" || issue === "mtu") return 300;
	if (issue === "upload_shared") return 180;
	return 150;
}
function openTicket(s, delivery, vm, issue) {
	if (s.tickets.some((t) => t.deliveryId === delivery.id && t.status === "open")) return;
	const base = slaBase(issue);
	const ticket = {
		id: nid(s, "tk"),
		deliveryId: delivery.id,
		vmId: vm.id,
		client: delivery.client,
		issue,
		openedAt: s.minute,
		slaMinutes: Math.round(base * (s.difficulty === "calm" ? 1.35 : s.difficulty === "oncall" ? .75 : 1)),
		status: "open",
		help: 0,
		breached: false,
		expert: false
	};
	s.tickets.unshift(ticket);
	s.reputation -= repLoss(s, 2);
	notify(s, `Ticket de ${delivery.client}.`, "warn");
}
function consultHelp(s, id, level) {
	const t = s.tickets.find((tk) => tk.id === id && tk.status === "open");
	if (!t) return fail("Ticket déjà clos.");
	if (level > t.help) t.help = level;
	return done(s);
}
function closeTicket(s, id, force) {
	const t = s.tickets.find((tk) => tk.id === id);
	if (!t || t.status !== "open") return fail("Ticket déjà clos.");
	const vm = s.vms.find((v) => v.id === t.vmId);
	const issues = vm ? diagnoseVm(s, vm) : ["vm_off"];
	if (issues.includes(t.issue) || !serviceOk(issues) && !SOFT.has(t.issue)) {
		if (!force) return fail("Ce n'est pas réglé. Forcer rouvre le ticket et double la perte de réputation.");
		s.reputation -= repLoss(s, 8);
		s.techDebt += 6;
		s.stats.ticketsBotched += 1;
		notify(s, `${t.client} rouvre. La correction n'était pas réelle.`, "bad");
		return done(s);
	}
	t.status = "closed";
	let xp = 25;
	if (t.help >= 3) xp = Math.round(xp * .5);
	else if (t.help >= 2) xp = Math.round(xp * .85);
	if (t.breached) xp = Math.round(xp * .7);
	grantXp(s, xp);
	s.stats.ticketsClosed += 1;
	s.reputation += hasTalent(s, "cli-1") ? 3 : 2;
	const d = s.deliveries.find((dl) => dl.id === t.deliveryId);
	if (d) d.satisfaction = Math.min(100, d.satisfaction + 8);
	bump(s, "ticket");
	notify(s, `Ticket clos : ${t.client}.`, "info");
	return done(s);
}
function applyExpert(s, t) {
	const vm = s.vms.find((v) => v.id === t.vmId);
	if (!vm) return fail("La VM n'existe plus.");
	const host = s.servers.find((sv) => sv.id === vm.hostId);
	const issue = t.issue;
	if (issue === "upload_shared") return fail("Personne ne peut vider l'upload du voisin. On attend, ou on sort de la box.");
	if (issue === "breaker") {
		s.ac.on = false;
		const others = s.servers.filter((sv) => sv.id !== vm.hostId && sv.powered).sort((a, b) => b.watts - a.watts);
		for (const sv of others) {
			if (previewWatts(s) <= 3500) break;
			sv.powered = false;
		}
		if (previewWatts(s) > 3500) return fail("Même éteint au maximum autour, l'appel dépasse 3 500 W.");
		s.breakerTripped = false;
		return ok();
	}
	if (issue === "disk_dead" && host) {
		if (!s.stock.some((i) => i.kind === "disk")) {
			const price = 5500;
			if (s.cash < 13500) return fail("Pas de disque en stock, et pas de quoi en acheter un.");
			s.cash -= price;
		} else {
			const spare = s.stock.find((i) => i.kind === "disk");
			s.stock = s.stock.filter((i) => i.id !== spare.id);
		}
		host.diskDead = false;
		host.wear = .05;
		host.diskKind = "ssd-enterprise";
		host.smartSent = false;
		host.powered = true;
		return ok();
	}
	if (issue === "line_down") {
		for (const line of s.lines) if (line.downUntil > s.minute) line.downUntil = s.minute;
		s.rebootReadyAt = null;
		return ok();
	}
	if (issue === "port25") {
		const line = s.lines.find((l) => l.status === "active" && l.port25 && l.blockBase);
		if (!line) return fail("Le port 25 ne s'ouvre pas sur une box. Il faut un bloc pro ou un tunnel, en service.");
		const used = new Set(taken(s).filter((ip) => ip !== vm.ip));
		const ip = line.usable.find((candidate) => !used.has(candidate));
		if (!ip) return fail("Plus d'adresse libre dans le bloc.");
		line.routed = true;
		vm.ip = ip;
		vm.prefix = line.prefix;
		vm.gateway = line.gateway;
		vm.mtu = line.mtu;
		vm.defaultRoute = true;
		return ok();
	}
	if (issue === "not_routed") {
		const loc = locate(s, vm.ip);
		const line = s.lines.find((l) => l.id === loc?.lineId);
		if (!line) return fail("Pas de bloc à router.");
		line.routed = true;
		return ok();
	}
	if (issue === "mtu") {
		vm.mtu = locate(s, vm.ip)?.mtu ?? 1420;
		return ok();
	}
	if (issue === "ipv6_off") {
		s.boxIpv6 = true;
		return ok();
	}
	if (issue === "needs_v4" || issue === "no_ip" || issue === "ip_conflict" || issue === "ip_unknown" || issue === "bad_gateway" || issue === "no_route" || issue === "no_forward") {
		const ip = freeLan(s) ?? vm.ip;
		if (!ip || ip.includes(":")) {
			const lan = freeLan(s);
			if (!lan) return fail("Plus d'adresse libre dans le LAN.");
			vm.ip = lan;
		} else if (issue !== "no_forward") vm.ip = issue === "ip_conflict" || issue === "ip_unknown" || issue === "needs_v4" ? freeLan(s) ?? ip : ip || (freeLan(s) ?? "");
		if (!vm.ip || vm.ip.includes(":") || !inCidr(vm.ip, "192.168.1.0", 24)) {
			const lan = freeLan(s);
			if (!lan) return fail("Plus d'adresse LAN.");
			vm.ip = lan;
		}
		vm.prefix = 24;
		vm.gateway = LAN_GW;
		vm.defaultRoute = true;
		vm.mtu = 1500;
		const line = s.lines.find((l) => l.kind === "ftth");
		if (line && !s.forwards.some((f) => f.destIp === vm.ip && f.destPort === vm.port)) {
			const usedPorts = new Set(s.forwards.filter((f) => f.lineId === line.id).map((f) => f.extPort));
			let ext = vm.port;
			while (usedPorts.has(ext)) ext += 1;
			s.forwards.push({
				id: nid(s, "fw"),
				lineId: line.id,
				extPort: ext,
				destIp: vm.ip,
				destPort: vm.port
			});
		}
		return ok();
	}
	if (issue === "host_down" && host) {
		host.powered = true;
		return ok();
	}
	if (issue === "no_hypervisor" && host) {
		host.hypervisor = true;
		host.hyperReadyAt = null;
		host.powered = true;
		return ok();
	}
	if (issue === "vm_off") {
		vm.status = "running";
		vm.readyAt = null;
		return ok();
	}
	if (issue === "wrong_image") {
		const ord = orderOf(s, vm);
		if (ord) vm.image = ord.image;
		return ok();
	}
	if (issue === "undersized") {
		const ord = orderOf(s, vm);
		if (!ord || !host) return fail("Devis introuvable.");
		vm.vcpu = ord.vcpu;
		vm.ramMb = ord.ramMb;
		vm.diskGb = ord.diskGb;
		return ok();
	}
	if (issue === "noisy" && host) {
		const minCpu = orderOf(s, vm)?.vcpu ?? 1;
		const others = hostUse(s, host.id).cpu - vm.vcpu;
		vm.vcpu = Math.max(minCpu, host.cpu - others);
		if (hostUse(s, host.id).cpu > host.cpu) return fail("Il faut retirer une autre VM : les cœurs ne suffisent pas.");
		return ok();
	}
	return fail("L'expert ne voit pas quoi faire.");
}
function previewWatts(s) {
	return connectedWatts(s);
}
function expertTicket(s, id) {
	const t = s.tickets.find((tk) => tk.id === id && tk.status === "open");
	if (!t) return fail("Ticket introuvable.");
	if (s.cash < 8e3) return fail("L'expert demande 80 €.");
	const before = s.cash;
	const r = applyExpert(s, t);
	if (!r.ok) {
		s.cash = before;
		return r;
	}
	s.cash -= 8e3;
	t.status = "closed";
	t.expert = true;
	t.help = 4;
	const d = s.deliveries.find((dl) => dl.id === t.deliveryId);
	if (d) d.satisfaction = Math.min(100, d.satisfaction + 4);
	notify(s, `Expert passé chez ${t.client}. Aucune XP, aucun savoir-faire.`, "info");
	return done(s);
}
function buy(s, catalogId) {
	const item = CATALOG.find((c) => c.id === catalogId);
	if (!item) return fail("Article inconnu.");
	if (s.cash < item.price) return fail("Pas assez en caisse.");
	if (item.kind === "line") {
		const kind = item.id === "line2" ? "ftth2" : item.id === "pro" ? "pro" : "tunnel";
		if (s.lines.some((l) => l.kind === kind) || s.purchases.some((p) => p.catalogId === item.id)) return fail("Déjà commandé ou déjà là.");
	}
	const owned = (kind) => s.stock.some((i) => i.kind === kind) || s.purchases.some((p) => CATALOG.find((c) => c.id === p.catalogId)?.kind === kind);
	if (item.kind === "router" && (s.router.owned || owned("router"))) return fail("Un seul routeur suffit.");
	if (item.kind === "ac" && (s.ac.owned || owned("ac"))) return fail("Un climatiseur est déjà prévu.");
	if (item.kind === "probe" && (s.probeWired || owned("probe"))) return fail("Sonde déjà prévue.");
	if (item.kind === "backup" && (s.backupWired || owned("backup"))) return fail("Sauvegarde déjà prévue.");
	s.cash -= item.price;
	s.purchases.push({
		id: nid(s, "po"),
		catalogId: item.id,
		arrivesAt: s.minute + item.leadDays * 1440,
		paid: item.price
	});
	notify(s, `${item.name} commandé. ${item.leadDays === 0 ? "Déjà là" : `${item.leadDays} j`}.`, "info");
	return done(s);
}
function placeServer(s, stockId, uStart) {
	const item = s.stock.find((i) => i.id === stockId && i.kind === "server");
	if (!item) return fail("Pas ce carton.");
	const cat = CATALOG.find((c) => c.id === item.catalogId);
	if (!cat) return fail("Fiche produit inconnue.");
	if (!rangeFree(s, uStart, cat.u ?? 1)) return fail("Ça ne rentre pas à cet endroit.");
	s.stock = s.stock.filter((i) => i.id !== item.id);
	const srv = makeServer(s, cat, uStart, cat.name.slice(0, 18), cat.condition === "used" ? .22 : .02, Math.round(cat.price * .4));
	s.servers.push(srv);
	if (cat.condition === "used") s.techDebt += 2;
	bump(s, "rack");
	notify(s, `${srv.name} est sur l'étagère. Il ne fait rien tant qu'il est éteint.`, "info");
	return done(s);
}
function sellServer(s, id) {
	const srv = s.servers.find((sv) => sv.id === id);
	if (!srv) return fail("Serveur introuvable.");
	if (s.vms.some((v) => v.hostId === id)) return fail("Retire les VM d'abord.");
	if (s.diskJob?.serverId === id) return fail("Disque en cours de changement.");
	s.cash += srv.sellCents;
	s.servers = s.servers.filter((sv) => sv.id !== id);
	notify(s, `${srv.name} revendu ${Math.round(srv.sellCents / 100)} €.`, "info");
	return done(s);
}
function sellStock(s, id) {
	const item = s.stock.find((i) => i.id === id);
	if (!item) return fail("Introuvable.");
	const cat = CATALOG.find((c) => c.id === item.catalogId);
	const price = Math.round((cat?.price ?? 0) * .4);
	s.stock = s.stock.filter((i) => i.id !== id);
	s.cash += price;
	notify(s, `Revendu ${Math.round(price / 100)} €.`, "info");
	return done(s);
}
function placeAc(s) {
	const item = s.stock.find((i) => i.kind === "ac");
	if (!item) return fail("Pas de climatiseur en stock.");
	s.stock = s.stock.filter((i) => i.id !== item.id);
	s.ac.owned = true;
	s.ac.on = false;
	notify(s, "Climatiseur posé. Éteint, il ne change rien. Allumé, 800 W.", "info");
	return done(s);
}
function wireProbe(s) {
	const item = s.stock.find((i) => i.kind === "probe");
	if (!item) return fail("Pas de sonde en stock.");
	s.stock = s.stock.filter((i) => i.id !== item.id);
	s.probeWired = true;
	notify(s, "Sonde SMART sur le LAN. Les disques peuvent prévenir.", "info");
	return done(s);
}
function wireBackup(s) {
	const item = s.stock.find((i) => i.kind === "backup");
	if (!item) return fail("Pas de disque de sauvegarde en stock.");
	s.stock = s.stock.filter((i) => i.id !== item.id);
	s.backupWired = true;
	notify(s, "Disque de sauvegarde branché. Lance une copie, ou attends cette nuit.", "info");
	return done(s);
}
function backupNow(s, serverId) {
	if (!s.backupWired) return fail("Rien n'est branché pour recevoir la copie.");
	const srv = s.servers.find((sv) => sv.id === serverId);
	if (!srv || !srv.powered || srv.diskDead) return fail("La machine doit être allumée, disque vivant.");
	srv.backupReadyAt = s.minute + 20;
	notify(s, `Sauvegarde de ${srv.name} : 20 min.`, "info");
	return done(s);
}
function placeRouter(s, uStart) {
	const item = s.stock.find((i) => i.kind === "router");
	if (!item) return fail("Pas de routeur en stock.");
	if (s.router.racked) return fail("Déjà racké.");
	if (!rangeFree(s, uStart, 1)) return fail("Pas la place.");
	s.stock = s.stock.filter((i) => i.id !== item.id);
	s.router.owned = true;
	s.router.racked = true;
	s.router.uStart = uStart;
	s.router.powered = false;
	bump(s, "rack");
	notify(s, "Routeur racké. Sans câble, sans NAT, c'est une brique.", "info");
	return done(s);
}
function patchRouter(s, patch) {
	if (!s.router.racked) return fail("Racke le routeur d'abord.");
	if (patch.powered !== void 0) s.router.powered = patch.powered;
	if (patch.lan !== void 0) s.router.lan = patch.lan;
	if (patch.nat !== void 0) s.router.nat = patch.nat;
	if (patch.wanId) {
		if (s.router.wan.includes(patch.wanId)) s.router.wan = s.router.wan.filter((id) => id !== patch.wanId);
		else s.router.wan = [...s.router.wan, patch.wanId];
	}
	return done(s);
}
function bridgeBox(s, on) {
	s.boxBridged = on;
	notify(s, on ? "Box en pont. Le NAT de la box est mort. Seul un routeur raccordé peut reprendre." : "La box refait le NAT.", on ? "warn" : "info");
	return done(s);
}
function setIpv6(s, on) {
	s.boxIpv6 = on;
	notify(s, on ? "IPv6 activé sur la box." : "IPv6 coupé.", "info");
	return done(s);
}
function activateLine(s, id) {
	const line = s.lines.find((l) => l.id === id);
	if (!line) return fail("Ligne introuvable.");
	if (line.status !== "delivered") return fail(line.status === "active" ? "Déjà en service." : "Pas encore livrée.");
	line.status = "active";
	const extra = line.blockBase ? " La route du bloc n'est pas posée." : "";
	notify(s, `${line.name} en service.${extra}`, "info");
	return done(s);
}
function setRouted(s, id, on) {
	const line = s.lines.find((l) => l.id === id);
	if (!line || !line.blockBase) return fail("Cette ligne n'a pas de bloc.");
	if (line.status !== "active") return fail("Mets-la en service d'abord.");
	line.routed = on;
	notify(s, on ? `Route posée : ${line.name}.` : `Route retirée : ${line.name}.`, "info");
	return done(s);
}
function setLineRole(s, id, role) {
	const line = s.lines.find((l) => l.id === id);
	if (!line || line.kind === "ftth") return fail("La box du salon reste la ligne principale.");
	line.role = role;
	if (role === "balance") {
		notify(s, "Répartition sans session stable : les jeux vont décrocher.", "warn");
		for (const d of s.deliveries) {
			const vm = s.vms.find((v) => v.id === d.vmId);
			if (d.active && vm?.image === "game") d.satisfaction = Math.max(0, d.satisfaction - 14);
		}
	} else notify(s, `${line.name} en ${role === "backup" ? "secours" : "rôle simple"}.`, "info");
	return done(s);
}
function rebootBox(s) {
	if (s.rebootReadyAt && s.rebootReadyAt > s.minute) return fail("Elle redémarre déjà.");
	const wait = s.mods.fastReboot ? 8 : 20;
	s.rebootReadyAt = s.minute + wait;
	notify(s, `Redémarrage de la box. ${wait} min.`, "info");
	return done(s);
}
function resetBreaker(s) {
	if (!s.breakerTripped) return fail("Déjà fermé.");
	if (connectedWatts(s) > 3500) return fail("Encore au-dessus de 3 500 W. Coupe une machine ou la clim.");
	s.breakerTripped = false;
	notify(s, "Disjoncteur réarmé.", "info");
	closeIncident(s, "breaker");
	return done(s);
}
function replaceDisk(s, serverId) {
	const srv = s.servers.find((sv) => sv.id === serverId);
	if (!srv) return fail("Serveur introuvable.");
	if (!srv.diskDead && srv.wear < .7) return fail("Ce disque tient encore.");
	if (s.diskJob) return fail("Un remplacement est déjà en cours.");
	const spare = s.stock.find((i) => i.kind === "disk");
	if (!spare) return fail("Pas de disque de rechange en stock.");
	s.stock = s.stock.filter((i) => i.id !== spare.id);
	srv.powered = false;
	const mins = srv.backedUp ? 30 : s.mods.fastRestore ? 180 : 360;
	s.diskJob = {
		serverId,
		readyAt: s.minute + mins
	};
	notify(s, `Changement de disque sur ${srv.name}. ${mins} min, machine coupée.`, "info");
	return done(s);
}
function installMirror(s, serverId) {
	if (!hasTalent(s, "hw-2")) return fail("Il faut le talent Miroir.");
	const srv = s.servers.find((sv) => sv.id === serverId);
	if (!srv) return fail("Serveur introuvable.");
	if (srv.mirror) return fail("Déjà miroir.");
	const spare = s.stock.find((i) => i.kind === "disk");
	if (!spare) return fail("Un disque de rechange doit être en stock.");
	s.stock = s.stock.filter((i) => i.id !== spare.id);
	srv.mirror = true;
	notify(s, `Miroir armé sur ${srv.name}. Une panne sera absorbée, une seule.`, "info");
	return done(s);
}
function burnIn(s, serverId) {
	if (!hasTalent(s, "hw-3")) return fail("Il faut le talent Burn-in.");
	const srv = s.servers.find((sv) => sv.id === serverId);
	if (!srv || !srv.powered) return fail("La machine doit être allumée.");
	if (s.vms.some((v) => v.hostId === serverId && v.status !== "stopped")) return fail("Arrête les VM d'abord.");
	srv.burnUntil = s.minute + 2880;
	notify(s, `${srv.name} en burn-in 48 h. Pas de nouvelle VM pendant ce temps.`, "info");
	return done(s);
}
function snapVm(s, id) {
	if (!hasTalent(s, "sys-3")) return fail("Il faut le talent Instantané.");
	const vm = s.vms.find((v) => v.id === id);
	if (!vm) return fail("VM introuvable.");
	const day = Math.floor(s.minute / 1440);
	if (s.lastSnapDay === day) return fail("Déjà un instantané aujourd'hui.");
	vm.snap = {
		ip: vm.ip,
		prefix: vm.prefix,
		gateway: vm.gateway,
		defaultRoute: vm.defaultRoute,
		mtu: vm.mtu,
		day
	};
	s.lastSnapDay = day;
	notify(s, `Instantané réseau de ${vm.name}.`, "info");
	return done(s);
}
function restoreVm(s, id) {
	const vm = s.vms.find((v) => v.id === id);
	if (!vm?.snap) return fail("Pas d'instantané.");
	vm.ip = vm.snap.ip;
	vm.prefix = vm.snap.prefix;
	vm.gateway = vm.snap.gateway;
	vm.defaultRoute = vm.snap.defaultRoute;
	vm.mtu = vm.snap.mtu;
	notify(s, `Réseau de ${vm.name} restauré.`, "info");
	return done(s);
}
function creditClient(s, deliveryId) {
	if (!hasTalent(s, "cli-3")) return fail("Il faut le talent Avoir.");
	const d = s.deliveries.find((dl) => dl.id === deliveryId && dl.active);
	if (!d) return fail("Client introuvable.");
	if (d.credited) return fail("Déjà un avoir ce contrat.");
	const cost = Math.max(100, Math.round(d.monthlyCents * .15));
	if (s.cash < cost) return fail("Pas assez pour l'avoir.");
	s.cash -= cost;
	d.credited = true;
	d.satisfaction = Math.max(d.satisfaction, 72);
	d.unhappySince = 0;
	notify(s, `Avoir envoyé à ${d.client}.`, "info");
	return done(s);
}
function spendTalent(s, id) {
	const def = TALENTS.find((t) => t.id === id);
	if (!def) return fail("Talent inconnu.");
	if (s.talents.includes(id)) return fail("Déjà pris.");
	if (s.talentPoints < 1) return fail("Pas de point de talent.");
	for (const req of def.requires) if (!s.talents.includes(req)) return fail("Le rang d'avant manque.");
	s.talentPoints -= 1;
	s.talents.push(id);
	notify(s, `Talent : ${def.name}.`, "info");
	return done(s);
}
function startChantier(s) {
	if (s.techDebt < 4) return fail("Pas grand-chose à remettre à plat.");
	if (s.cash < 4e3) return fail("Le chantier coûte 40 €.");
	if (s.chantierUntil > s.minute) return fail("Déjà en cours.");
	s.cash -= 4e3;
	s.chantierUntil = s.minute + 240;
	notify(s, "Remise à plat lancée. 4 h.", "info");
	return done(s);
}
function pickPostmortem(s, incidentId, optionId) {
	const inc = s.incidents.find((i) => i.id === incidentId);
	if (!inc || !inc.closedAt || inc.postmortem) return fail("Rien à trancher.");
	if (!POSTMORTEMS[inc.kind]?.options.some((o) => o.id === optionId)) return fail("Choix inconnu.");
	inc.postmortem = optionId;
	if (optionId === "extractor") s.mods.extractor = true;
	if (optionId === "clim") s.mods.climContract = true;
	if (optionId === "sequence" || optionId === "ups-habit") s.mods.sequence = true;
	if (optionId === "efficient") s.mods.efficient = true;
	if (optionId === "weekly") s.mods.weeklySmart = true;
	if (optionId === "fast") s.mods.fastRestore = true;
	if (optionId === "fastboot") s.mods.fastReboot = true;
	if (optionId === "ups") s.mods.ups = true;
	notify(s, "Noté. C'est une amélioration permanente.", "info");
	return done(s);
}
function openIncident(s, kind, title, detail) {
	if (s.incidents.some((i) => i.kind === kind && !i.closedAt)) return;
	const openCrit = s.incidents.filter((i) => !i.closedAt && i.kind !== "upload").length;
	const cap = dayIndex(s.minute) < 40 ? 2 : 3;
	if (kind !== "upload" && openCrit >= cap) return;
	s.incidents.unshift({
		id: nid(s, "inc"),
		kind,
		title,
		detail,
		openedAt: s.minute,
		closedAt: null,
		postmortem: null
	});
}
function closeIncident(s, kind) {
	const inc = s.incidents.find((i) => i.kind === kind && !i.closedAt);
	if (!inc) return;
	inc.closedAt = s.minute;
	if (POSTMORTEMS[kind]) notify(s, `À trancher : ${inc.title}. Trois façons de ne plus le subir pareil.`, "info");
}
function objectiveDone(s, id) {
	const healthy = s.deliveries.filter((d) => {
		if (!d.active) return false;
		const vm = s.vms.find((v) => v.id === d.vmId);
		return !!vm && serviceOk(diagnoseVm(s, vm));
	}).length;
	if (id === "power") return s.did.power;
	if (id === "hyper") return s.servers.some((sv) => sv.hypervisor);
	if (id === "reach") return s.did.vmReach || healthy > 0;
	if (id === "four") return healthy >= 4;
	if (id === "exit") return secondExit(s);
	if (id === "rep") return s.reputation >= 50;
	if (id === "cash") return s.stats.revenueCents >= 12e3 && s.cash > 0;
	return false;
}
function secondExit(s) {
	if (s.lines.some((l) => l.kind !== "ftth" && l.status === "active")) return true;
	return s.boxBridged && s.router.racked && s.router.powered && s.router.lan && s.router.wan.length > 0 && s.router.nat;
}
function bonusDone(s, id) {
	if (id === "v6") return s.deliveries.some((d) => {
		if (!d.active) return false;
		const order = s.orders.find((o) => o.id === d.orderId);
		const vm = s.vms.find((v) => v.id === d.vmId);
		return !!order && !order.needsV4 && !!vm && vm.ip.includes(":") && serviceOk(diagnoseVm(s, vm));
	});
	if (id === "mtu") return s.vms.some((vm) => {
		const loc = locate(s, vm.ip);
		return loc?.kind === "block" && loc.mtu <= 1420 && vm.mtu <= loc.mtu && serviceOk(diagnoseVm(s, vm));
	});
	if (id === "heat") return s.did.heatResolved && !s.did.heatFailed;
	if (id === "tickets") return s.stats.ticketsClosed >= 5;
	if (id === "know") return Object.values(s.knowhow).some((n) => n >= 5);
	return false;
}
function checklist(s) {
	const hostConfigured = s.servers.some((sv) => {
		if (!sv.ip) return false;
		const issues = diagnoseHost(s, sv.id);
		return !issues.includes("bad_gateway") && !issues.includes("no_route") && !issues.includes("no_ip");
	});
	const forwarded = s.servers.some((sv) => s.forwards.some((f) => f.destIp === sv.ip && f.destPort === sv.servicePort));
	return [
		{
			id: "on",
			label: "Allumer un serveur",
			done: s.did.power
		},
		{
			id: "ip",
			label: "Poser IP, masque, passerelle, route",
			done: hostConfigured
		},
		{
			id: "fw",
			label: "Rediriger un port vers ce serveur",
			done: forwarded
		},
		{
			id: "hy",
			label: "Finir l'installation de l'hyperviseur",
			done: s.servers.some((sv) => sv.hypervisor)
		},
		{
			id: "vm",
			label: "Créer la VM de la commande",
			done: s.vms.some((v) => v.status === "running" || v.status === "creating")
		},
		{
			id: "test",
			label: "Lancer un test depuis Internet",
			done: s.did.tested
		},
		{
			id: "go",
			label: "Livrer",
			done: s.stats.delivers > 0
		}
	];
}
function latch(s) {
	if (s.deliveries.some((d) => d.active && s.vms.some((v) => v.id === d.vmId && serviceOk(diagnoseVm(s, v))))) s.did.vmReach = true;
	if (s.servers.some((sv) => pingOk(diagnoseHost(s, sv.id)))) s.did.hostReach = true;
	if (!s.did.era && OBJECTIVES.filter((o) => o.required).every((o) => objectiveDone(s, o.id))) {
		s.did.era = true;
		grantXp(s, 150);
		notify(s, "Le garage bloque. Plus de courant, une seule vraie sortie, aucun SLA. La colocation n'est pas dans cette version — tu peux continuer.", "info");
	}
}
function effects(s) {
	let changed = false;
	if (s.env.watts > 3500 && !s.breakerTripped) {
		s.breakerTripped = true;
		changed = true;
		notify(s, "16 A. Tout saute, la box comprise.", "bad");
		openIncident(s, "breaker", "Disjoncteur", "L'appel a dépassé 3 500 W. Rien ne repart tant que la charge n'a pas baissé.");
	}
	if (hasTalent(s, "pwr-2")) {
		if (s.env.watts >= 2800 && !s.did.warned80 && !s.breakerTripped) {
			s.did.warned80 = true;
			notify(s, "80 % du disjoncteur. Encore un gros appel et ça saute.", "warn");
		}
		if (s.env.watts < 2500) s.did.warned80 = false;
	}
	if (s.env.indoor >= 40 && s.servers.some((sv) => sv.powered)) {
		if (!s.events.thermalLatch) {
			for (const sv of s.servers) sv.powered = false;
			s.events.thermalLatch = true;
			s.did.heatFailed = true;
			changed = true;
			notify(s, "40 °C. Les machines se coupent pour ne pas griller.", "bad");
			openIncident(s, "heat", "Coupure thermique", "Le garage a dépassé 40 °C. La clim ou moins de machines, avant de réallumer.");
		}
	} else if (s.env.indoor < 35) s.events.thermalLatch = false;
	return changed;
}
function touch(s) {
	derive(s);
	if (effects(s)) derive(s);
	latch(s);
	let level = 1;
	while (level < 40 && s.xp >= xpToReach(level + 1)) level += 1;
	if (level > s.level) {
		const gain = level - s.level;
		s.level = level;
		s.talentPoints += gain;
		notify(s, `Niveau ${level}. ${gain} point${gain > 1 ? "s" : ""} de talent.`, "info");
	}
	s.reputation = Math.max(0, Math.min(100, s.reputation));
}
function stepMinute(prev) {
	const s = structuredClone(prev);
	if (!s.started || s.speed === 0) return prev;
	s.minute += 1;
	completions(s);
	if (s.minute % 60 === 0) hourly(s);
	if (s.minute % 1440 === 0) daily(s);
	deadlines(s);
	firePending(s);
	sweepSla(s);
	autoFailover(s);
	maybeSpawn(s);
	touch(s);
	return s;
}
function completions(s) {
	for (const srv of s.servers) {
		if (srv.hyperReadyAt && s.minute >= srv.hyperReadyAt) {
			srv.hyperReadyAt = null;
			srv.hypervisor = true;
			bump(s, "hyper");
			notify(s, `Hyperviseur prêt sur ${srv.name}.`, "info");
		}
		if (srv.backupReadyAt && s.minute >= srv.backupReadyAt) {
			srv.backupReadyAt = null;
			srv.backedUp = true;
			notify(s, `Copie terminée : ${srv.name}.`, "info");
		}
		if (srv.burnUntil && s.minute >= srv.burnUntil) {
			srv.burnUntil = null;
			srv.burned = true;
			notify(s, `Burn-in terminé : ${srv.name}. Moins de pannes de jeunesse.`, "info");
		}
	}
	for (const vm of s.vms) if (vm.readyAt && s.minute >= vm.readyAt && vm.status === "creating") {
		vm.readyAt = null;
		vm.status = "running";
		bump(s, "vm");
		notify(s, `${vm.name} est démarrée. Le réseau, c'est encore à toi.`, "info");
	}
	const due = s.purchases.filter((p) => s.minute >= p.arrivesAt);
	if (due.length) {
		s.purchases = s.purchases.filter((p) => s.minute < p.arrivesAt);
		for (const p of due) materialize(s, p.catalogId);
	}
	if (s.rebootReadyAt && s.minute >= s.rebootReadyAt) {
		s.rebootReadyAt = null;
		for (const line of s.lines) if (line.kind === "ftth" || line.kind === "ftth2") line.downUntil = Math.min(line.downUntil, s.minute);
		notify(s, "La box a repris.", "info");
		closeIncident(s, "box");
	}
	const ftth = s.lines.find((l) => l.kind === "ftth");
	if (ftth && ftth.downUntil <= s.minute && s.incidents.some((i) => i.kind === "box" && !i.closedAt)) closeIncident(s, "box");
	if (s.diskJob && s.minute >= s.diskJob.readyAt) {
		const srv = s.servers.find((sv) => sv.id === s.diskJob.serverId);
		s.diskJob = null;
		if (srv) {
			srv.diskDead = false;
			srv.wear = .04;
			srv.diskKind = "ssd-enterprise";
			srv.smartSent = false;
			notify(s, `Disque neuf sur ${srv.name}. Réallume-la.`, "info");
		}
		closeIncident(s, "disk");
	}
	if (s.chantierUntil && s.minute >= s.chantierUntil && s.chantierUntil !== 0) {
		s.chantierUntil = 0;
		s.techDebt = Math.max(0, s.techDebt - 8);
		notify(s, "Chantier fini. La tension du parc redescend.", "info");
	}
	if (s.uploadUntil && s.minute >= s.uploadUntil) {
		s.uploadUntil = 0;
		closeIncident(s, "upload");
	}
}
function materialize(s, catalogId) {
	const item = CATALOG.find((c) => c.id === catalogId);
	if (!item) return;
	if (item.kind === "line") {
		if (item.id === "line2") s.lines.push({
			id: nid(s, "line"),
			kind: "ftth2",
			name: "Deuxième FTTH",
			status: "delivered",
			monthlyCents: item.monthly ?? 2900,
			downUntil: 0,
			publicIp: LINE2_IP,
			blockBase: "",
			prefix: 32,
			gateway: LAN_GW,
			usable: [],
			prefixRep: 30,
			mtu: 1500,
			port25: false,
			routed: false,
			role: "backup"
		});
		else if (item.id === "pro") s.lines.push({
			id: nid(s, "line"),
			kind: "pro",
			name: "Fibre pro",
			status: "delivered",
			monthlyCents: item.monthly ?? 4900,
			downUntil: 0,
			publicIp: "",
			blockBase: PRO.base,
			prefix: PRO.prefix,
			gateway: PRO.gateway,
			usable: [...PRO.usable],
			prefixRep: 74,
			mtu: 1500,
			port25: true,
			routed: false,
			role: "primary"
		});
		else s.lines.push({
			id: nid(s, "line"),
			kind: "tunnel",
			name: "Tunnel /29",
			status: "delivered",
			monthlyCents: item.monthly ?? 1800,
			downUntil: 0,
			publicIp: "",
			blockBase: TUN.base,
			prefix: TUN.prefix,
			gateway: TUN.gateway,
			usable: [...TUN.usable],
			prefixRep: 58,
			mtu: 1420,
			port25: true,
			routed: false,
			role: "primary"
		});
		notify(s, `${item.name} est livré. À mettre en service — ce n'est pas automatique.`, "info");
		return;
	}
	s.stock.push({
		id: nid(s, "stk"),
		catalogId: item.id,
		kind: item.kind ?? "disk"
	});
	notify(s, `Carton livré : ${item.name}.`, "info");
}
function hourly(s) {
	s.tempHistory.push(Math.round(s.env.indoor));
	if (s.tempHistory.length > 24) s.tempHistory.shift();
	for (const d of s.deliveries) {
		if (!d.active) continue;
		const vm = s.vms.find((v) => v.id === d.vmId);
		if (!vm) continue;
		const issues = diagnoseVm(s, vm);
		const up = serviceOk(issues);
		if (up && !issues.some((i) => SOFT.has(i))) {
			d.satisfaction = Math.min(100, d.satisfaction + 1);
			d.unhappySince = 0;
		} else if (!up) {
			d.satisfaction = Math.max(0, d.satisfaction - 4);
			if (!d.unhappySince) d.unhappySince = s.minute;
		} else d.satisfaction = Math.max(0, d.satisfaction - 1);
		if (d.satisfaction < 22 && d.unhappySince && s.minute - d.unhappySince > 2160) {
			d.active = false;
			s.reputation -= repLoss(s, 5);
			for (const t of s.tickets) if (t.deliveryId === d.id && t.status === "open") t.status = "closed";
			notify(s, `${d.client} résilie.`, "bad");
			continue;
		}
		const primary = primaryIssue(issues);
		const pending = s.pending.some((p) => p.deliveryId === d.id);
		if (primary && !pending && !s.tickets.some((t) => t.deliveryId === d.id && t.status === "open")) {
			if (!up || SOFT.has(primary)) openTicket(s, d, vm, primary);
		}
	}
}
function daily(s) {
	const rev = Math.round(mrr(s) / 30);
	const cost = Math.round(monthlyCost(s) / 30);
	s.cash += rev - cost;
	s.stats.revenueCents += rev;
	s.cashHistory.push(s.cash);
	if (s.cashHistory.length > 32) s.cashHistory.shift();
	if (s.backupWired) {
		for (const srv of s.servers) if (srv.powered && !srv.diskDead) srv.backedUp = true;
	}
	const day = dayIndex(s.minute);
	if (hasTalent(s, "biz-3")) {
		if (s.deliveries.filter((d) => d.active).length >= 3 && !s.tickets.some((t) => t.status === "open") && day - s.did.cleanBillDay >= 5) {
			s.did.cleanBillDay = day;
			s.reputation += 1;
			notify(s, "Cinq jours sans ticket ouvert. +1 réputation.", "info");
		}
	}
	for (const srv of s.servers) {
		srv.ageDays += 1;
		if (srv.warrantyDays > 0) srv.warrantyDays -= 1;
		if (!srv.powered) continue;
		const load = s.vms.some((v) => v.hostId === srv.id && v.status === "running");
		let gain = .004;
		if (load && srv.diskKind === "ssd-consumer") gain += .03;
		if (load && srv.condition === "used") gain += .006;
		srv.wear = Math.min(1, srv.wear + gain);
		if ((s.probeWired || hasTalent(s, "hw-1") || s.mods.weeklySmart) && srv.wear >= .72 && !srv.smartSent) {
			srv.smartSent = true;
			notify(s, `SMART — ${srv.name} : le disque lâche bientôt.`, "warn");
		}
		if (!srv.diskDead && srv.wear > .84) {
			let p = (srv.wear - .8) * .85;
			if (srv.condition === "used") p *= 1.45;
			if (srv.condition === "new") p *= .55;
			if (srv.burned) p *= .5;
			if (s.env.indoor >= 34) p *= 1.3;
			p *= 1 + Math.min(1, s.techDebt / 20);
			if (s.difficulty === "calm") p *= .5;
			if (s.difficulty === "oncall") p *= 1.5;
			if (rng(s) < p) killDisk(s, srv);
		}
	}
	script(s, day);
}
function killDisk(s, srv) {
	if (srv.mirror) {
		srv.mirror = false;
		srv.wear = .12;
		srv.smartSent = false;
		notify(s, `Le miroir de ${srv.name} a pris la panne. Il n'y a plus de copie.`, "warn");
		return;
	}
	srv.diskDead = true;
	srv.powered = false;
	for (const d of s.deliveries) {
		const vm = s.vms.find((v) => v.id === d.vmId);
		if (d.active && vm?.hostId === srv.id) d.satisfaction = Math.max(0, d.satisfaction - (srv.backedUp ? 10 : 30));
	}
	notify(s, `${srv.name} : disque mort.`, "bad");
	openIncident(s, "disk", "Disque mort", `${srv.name} ne redémarrera pas sans un disque de rechange. Une sauvegarde raccourcit la remise en route.`);
}
function script(s, day) {
	if (day >= 5 && !s.did.upload) {
		s.did.upload = true;
		s.uploadUntil = s.minute + 360;
		notify(s, "Le voisin sature l'upload de la box. Environ 6 h.", "warn");
		openIncident(s, "upload", "Upload saturé", "Les jeux derrière la box rame. Une fibre pro ou un tunnel n'empruntent pas ce tuyau.");
	}
	if (day >= 9 && !s.did.heatAnnounced) {
		s.did.heatAnnounced = true;
		notify(s, "Canicule annoncée dans deux jours. Le garage va chauffer.", "warn");
	}
	if (day >= 11 && !s.did.heatStarted) {
		s.did.heatStarted = true;
		s.heatUntil = s.minute + 2880;
		notify(s, "La canicule est là.", "bad");
		openIncident(s, "heat", "Canicule", "Deux jours de chaleur. Sans clim, les machines peuvent se couper toutes seules.");
	}
	if (s.did.heatStarted && !s.did.heatResolved && s.heatUntil && s.minute >= s.heatUntil) {
		s.did.heatResolved = true;
		closeIncident(s, "heat");
		if (!s.did.heatFailed) {
			grantXp(s, 40);
			notify(s, "La canicule retombe. Rien ne s'est coupé.", "info");
		} else notify(s, "La canicule retombe. Il y a eu une coupure thermique.", "warn");
	}
	if (day >= 15 && !s.did.box) {
		s.did.box = true;
		const ftth = s.lines.find((l) => l.kind === "ftth");
		if (ftth) {
			ftth.downUntil = s.minute + (s.mods.ups ? 40 : 120);
			notify(s, "La box ne répond plus. Personne ne viendra. Un redémarrage, de ta main.", "bad");
			openIncident(s, "box", "Box morte", "Le FAI grand public ne garantit rien. Redémarre la box, ou bascule si tu as une autre sortie.");
		}
	}
}
function deadlines(s) {
	for (const order of s.orders) if (order.status === "open" && s.minute > order.dueAt) {
		order.status = "expired";
		s.reputation -= repLoss(s, 4);
		notify(s, `${order.client} n'a pas attendu. Commande perdue.`, "warn");
	}
}
function firePending(s) {
	const due = s.pending.filter((p) => s.minute >= p.at);
	if (!due.length) return;
	s.pending = s.pending.filter((p) => s.minute < p.at);
	for (const p of due) {
		const d = s.deliveries.find((dl) => dl.id === p.deliveryId && dl.active);
		const vm = s.vms.find((v) => v.id === p.vmId);
		if (!d || !vm) continue;
		const issue = primaryIssue(diagnoseVm(s, vm));
		if (!issue) continue;
		openTicket(s, d, vm, issue);
	}
}
function sweepSla(s) {
	for (const t of s.tickets) {
		if (t.status !== "open" || t.breached) continue;
		if (s.minute > t.openedAt + t.slaMinutes) {
			t.breached = true;
			s.reputation -= repLoss(s, 6);
			const d = s.deliveries.find((dl) => dl.id === t.deliveryId);
			if (d) d.satisfaction = Math.max(0, d.satisfaction - 12);
			notify(s, `SLA dépassé — ${t.client}.`, "bad");
		}
	}
}
function autoFailover(s) {
	if (!hasTalent(s, "net-2")) return;
	const backup = s.lines.find((l) => l.role === "backup" && l.status === "active" && edgeUp(s, l.id));
	if (!backup) return;
	let moved = false;
	for (const f of s.forwards) if (f.lineId !== backup.id && !edgeUp(s, f.lineId)) {
		f.lineId = backup.id;
		moved = true;
	}
	if (moved) notify(s, `Bascule : redirections reprises par ${backup.name}.`, "info");
}
function hasPublic(s) {
	return s.lines.some((l) => l.blockBase && l.status === "active");
}
function maybeSpawn(s) {
	if (s.minute < s.nextOrderAt) return;
	if (s.orders.filter((o) => o.status === "open").length >= 3) {
		s.nextOrderAt = s.minute + 360;
		return;
	}
	const day = dayIndex(s.minute);
	const usable = TEMPLATES.filter((t) => day >= t.minDay && s.reputation >= t.minRep && (!t.needsPublic || hasPublic(s))).filter((t) => !s.orders.some((o) => o.status === "open" && o.templateId === t.id));
	if (!usable.length) {
		s.nextOrderAt = s.minute + 600;
		return;
	}
	const total = usable.reduce((a, t) => a + t.weight, 0);
	let r = rng(s) * total;
	let pick = usable[0];
	for (const t of usable) {
		r -= t.weight;
		if (r <= 0) {
			pick = t;
			break;
		}
	}
	pushOrder(s, pick);
	const gap = s.difficulty === "calm" ? 30 : s.difficulty === "oncall" ? 14 : 20;
	s.nextOrderAt = s.minute + Math.round(gap * 60 * (.75 + rng(s) * .5));
}
var KEY = "uptime-save-v1";
var BAK = "uptime-save-bak";
function readSave() {
	if (typeof localStorage === "undefined") return null;
	try {
		return parseSave(localStorage.getItem(KEY) ?? "");
	} catch {
		return null;
	}
}
function parseSave(raw) {
	try {
		const data = JSON.parse(raw);
		if (!data || data.version !== 1 || !Array.isArray(data.servers) || !Array.isArray(data.lines)) return null;
		return data;
	} catch {
		return null;
	}
}
function writeSave(save) {
	if (typeof localStorage === "undefined") return;
	try {
		const prev = localStorage.getItem(KEY);
		if (prev) localStorage.setItem(BAK, prev);
		localStorage.setItem(KEY, JSON.stringify(save));
	} catch {}
}
function downloadSave(save) {
	const blob = new Blob([JSON.stringify(save)], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = "uptime-partie.json";
	a.click();
	URL.revokeObjectURL(url);
}
var cursor = createGame({
	name: "Atelier Nord",
	difficulty: "normal",
	guided: true,
	seed: 1
});
cursor.started = false;
var acc = 0;
var writing = 0;
var pubAt = 0;
var trail = null;
var toasted = "";
function armToast() {
	toasted = cursor.alerts[0]?.id ?? "";
}
var useGame = create(() => ({
	save: cursor,
	booted: false,
	view: "dash",
	toast: null,
	resume: 1,
	menu: false,
	bell: false,
	focusOrder: null
}));
function publish() {
	const fresh = cursor.alerts[0];
	if (fresh && fresh.id !== toasted) {
		toasted = fresh.id;
		useGame.setState({
			save: cursor,
			toast: {
				text: fresh.text,
				level: fresh.level
			}
		});
		return;
	}
	useGame.setState({ save: cursor });
}
function queueWrite() {
	const now = Date.now();
	if (now - writing < 2e3) return;
	writing = now;
	writeSave(cursor);
}
function bootGame() {
	const loaded = readSave();
	if (loaded?.started) cursor = loaded;
	else {
		cursor = createGame({
			name: "Atelier Nord",
			difficulty: "normal",
			guided: true,
			seed: 1
		});
		cursor.started = false;
	}
	acc = 0;
	armToast();
	useGame.setState({
		save: cursor,
		booted: true,
		view: "dash"
	});
}
function beginGame(opts) {
	cursor = createGame(opts);
	acc = 0;
	armToast();
	writeSave(cursor);
	useGame.setState({
		save: cursor,
		view: "dash",
		toast: null,
		menu: false,
		focusOrder: cursor.orders.find((o) => o.status === "open")?.id ?? null
	});
}
function replaceGame(save) {
	cursor = save;
	acc = 0;
	armToast();
	writeSave(cursor);
	useGame.setState({
		save: cursor,
		view: "dash",
		menu: false,
		toast: null
	});
}
function act(fn) {
	const next = structuredClone(cursor);
	const result = fn(next);
	if (!result.ok) {
		useGame.setState({ toast: {
			text: result.error ?? "Refusé.",
			level: "warn"
		} });
		return false;
	}
	cursor = next;
	publish();
	queueWrite();
	return true;
}
function chooseSpeed(speed) {
	if (speed > 0) useGame.setState({ resume: speed });
	else useGame.setState({ resume: cursor.speed || useGame.getState().resume || 1 });
	act((s) => setSpeed(s, speed));
}
function togglePause() {
	if (cursor.speed === 0) chooseSpeed(useGame.getState().resume || 1);
	else chooseSpeed(0);
}
function go(view, focusOrder) {
	useGame.setState({
		view,
		menu: false,
		bell: false,
		focusOrder: focusOrder === void 0 ? useGame.getState().focusOrder : focusOrder
	});
}
function setToast(toast) {
	useGame.setState({ toast: toast ? {
		text: toast,
		level: "warn"
	} : null });
}
function advance(realSeconds) {
	if (!cursor.started || cursor.speed === 0) return;
	acc += realSeconds;
	let guard = 0;
	let stepped = false;
	while (guard < 2880) {
		const speed = cursor.speed;
		if (!speed) break;
		const secondsPerMinute = 600 / 1440 / speed;
		if (acc < secondsPerMinute) break;
		acc -= secondsPerMinute;
		cursor = stepMinute(cursor);
		stepped = true;
		guard += 1;
	}
	if (!stepped) return;
	const now = performance.now();
	if (now - pubAt > 240) {
		pubAt = now;
		publish();
	} else if (!trail) trail = setTimeout(() => {
		trail = null;
		pubAt = performance.now();
		publish();
	}, 260);
	queueWrite();
}
function flushSave() {
	if (!cursor.started) return;
	writing = Date.now();
	writeSave(cursor);
}
function catchUp(realSeconds) {
	advance(Math.min(realSeconds, 600));
	publish();
	flushSave();
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var field = "min-h-11 w-full border border-line bg-bg px-3 text-sm text-fg outline-none focus:border-amber";
function Button({ variant = "ghost", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40", variant === "primary" && "bg-amber text-ink hover:opacity-90", variant === "ghost" && "border border-line bg-raised text-fg hover:border-amber", variant === "danger" && "border border-danger text-danger hover:bg-raised", variant === "ok" && "bg-ok text-ink", className),
		...props
	});
}
function Panel({ title, aside, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("border border-line bg-surface", className),
		children: [title ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center justify-between gap-3 border-b border-line px-3 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: title
			}), aside]
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-3",
			children
		})]
	});
}
function Meter({ value, max, tone = "amber" }) {
	const pct = Math.max(0, Math.min(100, max <= 0 ? 0 : value / max * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-2 bg-raised",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full", tone === "amber" && "bg-amber", tone === "ok" && "bg-ok", tone === "danger" && "bg-danger"),
			style: { width: `${pct}%` }
		})
	});
}
function Kicker({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "font-mono text-xs uppercase tracking-widest text-muted",
		children
	});
}
function ProbeCard({ probe, layers }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border border-line bg-bg p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("text-sm", probe.service ? "text-ok" : probe.ping ? "text-amber" : "text-danger"),
				children: probe.note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-2",
				children: probe.hops.map((hop) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid grid-cols-[2.5rem_auto_1fr] items-baseline gap-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("font-mono", hop.ok ? "text-ok" : "text-danger"),
							children: hop.ok ? "ok" : "ko"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-medium",
							children: [layers ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mr-2 font-mono text-xs text-amber",
								children: hop.layer
							}) : null, hop.name]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: hop.detail
						})
					]
				}, hop.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 font-mono text-xs text-muted",
				children: [
					"ping ",
					probe.ping ? "ok" : "échec",
					" · service ",
					probe.service ? "ok" : "échec",
					" · gros paquet ",
					probe.big ? "ok" : "échec"
				]
			})
		]
	});
}
function Dash() {
	const save = useGame((s) => s.save);
	const rate = mrr(save) - monthlyCost(save);
	const items = checklist(save);
	const openOrders = save.orders.filter((o) => o.status === "open");
	const openTickets = save.tickets.filter((t) => t.status === "open");
	const pendingPm = save.incidents.filter((i) => i.closedAt && !i.postmortem && POSTMORTEMS[i.kind]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				save.checklistHides < 3 && items.some((i) => !i.done) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "À faire, dans l'ordre",
					aside: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "min-h-11 text-sm text-muted",
						onClick: () => act((s) => hideChecklist(s)),
						children: [
							"Masquer (",
							3 - save.checklistHides,
							")"
						]
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "space-y-2",
						children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: item.done ? "text-muted line-through" : "",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: item.done ? "text-ok" : "text-amber",
									children: [item.done ? "ok" : "·", " "]
								}), item.label]
							}), !item.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => go(item.id === "fw" ? "net" : item.id === "vm" || item.id === "test" || item.id === "go" ? "orders" : "room"),
								children: "Voir"
							}) : null]
						}, item.id))
					})
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Courant",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-2xl",
								children: [save.env.watts.toLocaleString("fr-FR"), " W"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-2 text-sm text-muted",
								children: [
									"sur ",
									BREAKER_W.toLocaleString("fr-FR"),
									" W · 16 A"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
								value: save.env.watts,
								max: BREAKER_W,
								tone: save.env.watts > 2800 ? "danger" : "amber"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-muted",
								children: [
									"Tension du parc : ",
									tensionLabel(save.techDebt),
									". Les raccourcis se paient en pannes."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Garage",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-2xl",
								children: [save.env.indoor.toFixed(1), " °C"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-2 text-sm text-muted",
								children: [
									"dehors ",
									save.env.outdoor.toFixed(1),
									" °C",
									save.env.throttle < 1 ? " · machines bridées" : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
								value: save.env.indoor,
								max: 45,
								tone: save.env.indoor >= 34 ? "danger" : "ok"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: save.ac.owned ? save.ac.on ? "Clim allumée, 800 W." : "Clim posée, éteinte." : "Pas de clim. L'été, ça compte."
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Objectifs du garage",
					aside: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-muted",
						children: "ère 1"
					}),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: OBJECTIVES.map((o) => {
								const done = objectiveDone(save, o.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: done ? "text-ok" : "text-amber",
											children: [done ? "fait" : "à faire", " — "]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: o.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-muted",
											children: o.detail
										})
									]
								}, o.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 border-t border-line pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Bonus" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-1 text-sm text-muted",
								children: BONUSES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: bonusDone(save, b.id) ? "text-ok" : "",
									children: bonusDone(save, b.id) ? "ok · " : "· "
								}), b.name] }, b.id))
							})]
						}),
						save.techDebt >= 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-3",
							onClick: () => act((s) => startChantier(s)),
							children: "Remise à plat · 40 € · 4 h"
						}) : null
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "En cours",
					aside: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-xs text-muted",
						children: [euro(rate), "/mois"]
					}),
					children: [openOrders.length === 0 && openTickets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Rien dans la file. Le temps amène la suite."
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-2",
						children: [openOrders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "w-full border border-line px-3 py-2 text-left hover:border-amber",
							onClick: () => go("orders", o.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium",
								children: o.client
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-xs text-muted",
								children: [
									o.title,
									" · ",
									remain(save.minute, o.dueAt),
									" · ",
									euro(o.setupCents),
									" + ",
									euro(o.monthlyCents),
									"/mois"
								]
							})]
						}) }, o.id)), openTickets.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "w-full border border-danger px-3 py-2 text-left",
							onClick: () => go("clients"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium",
								children: t.client
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-xs text-danger",
								children: ["ticket · ", remain(save.minute, t.openedAt + t.slaMinutes)]
							})]
						}) }, t.id))]
					})]
				}),
				pendingPm.map((inc) => {
					const table = POSTMORTEMS[inc.kind];
					if (!table) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: inc.title,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-sm text-muted",
							children: "Une amélioration, permanente. Tu n'en gardes qu'une."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: table.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "block w-full border border-line px-3 py-2 text-left hover:border-amber",
								onClick: () => act((s) => pickPostmortem(s, inc.id, o.id)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium",
									children: o.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted",
									children: o.detail
								})]
							}, o.id))
						})]
					}, inc.id);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Journal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: save.log.slice(0, 10).map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mr-2 font-mono text-xs text-muted",
								children: clock(line.m)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: line.level === "bad" ? "text-danger" : line.level === "warn" ? "text-amber" : "",
								children: line.text
							})]
						}, `${line.m}-${i}`))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-xs text-muted",
					children: [
						save.deliveries.filter((d) => d.active).length,
						" clients · ",
						ram(save.servers.reduce((a, sv) => a + sv.ramMb, 0)),
						" de RAM"
					]
				})
			]
		})]
	});
}
function NetEditor({ kind, id, needsV4 }) {
	const save = useGame((s) => s.save);
	const machine = kind === "vm" ? save.vms.find((v) => v.id === id) : save.servers.find((sv) => sv.id === id);
	if (!machine) return null;
	const choices = netChoices(save, needsV4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-xs text-muted",
			children: machine.ip ? `${machine.ip}/${machine.prefix} via ${machine.gateway || "—"} · MTU ${machine.mtu}${machine.defaultRoute ? " · route défaut" : " · sans route"}` : "Pas d'adresse."
		}), save.guided ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [
				choices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Aucune option. Active une ligne ou l'IPv6."
				}) : null,
				choices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => act((s) => applyChoice(s, kind, id, choice.id, needsV4)),
					className: "block w-full border border-line bg-bg px-3 py-2 text-left hover:border-amber",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm font-medium",
						children: choice.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `mt-1 block text-sm ${choice.warn ? "text-amber" : "text-muted"}`,
						children: choice.detail
					})]
				}, choice.id)),
				!save.boxIpv6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "L'IPv6 de la box est éteint. Ça se fait dans Réseau."
				}) : null
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Manual, {
			ip: machine.ip,
			prefix: machine.prefix,
			gateway: machine.gateway,
			mtu: machine.mtu,
			route: machine.defaultRoute,
			onApply: (fields) => act((s) => applyManual(s, kind, id, fields))
		}, id + machine.ip)]
	});
}
function Manual({ ip, prefix, gateway, mtu, route, onApply }) {
	const [addr, setAddr] = (0, import_react.useState)(ip);
	const [mask, setMask] = (0, import_react.useState)(prefix ? `/${prefix}` : "/24");
	const [gw, setGw] = (0, import_react.useState)(gateway);
	const [size, setSize] = (0, import_react.useState)(String(mtu || 1500));
	const [def, setDef] = (0, import_react.useState)(route);
	(0, import_react.useEffect)(() => {
		setAddr(ip);
		setMask(prefix ? `/${prefix}` : "/24");
		setGw(gateway);
		setSize(String(mtu || 1500));
		setDef(route);
	}, [
		ip,
		prefix,
		gateway,
		mtu,
		route
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["Adresse", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: field,
					value: addr,
					onChange: (e) => setAddr(e.target.value),
					spellCheck: false
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["Masque", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: field,
					value: mask,
					onChange: (e) => setMask(e.target.value),
					spellCheck: false
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["Passerelle", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: field,
					value: gw,
					onChange: (e) => setGw(e.target.value),
					spellCheck: false
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["MTU", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: field,
					value: size,
					onChange: (e) => setSize(e.target.value),
					inputMode: "numeric"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex min-h-11 items-center gap-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: def,
					onChange: (e) => setDef(e.target.checked)
				}), "Route par défaut"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "primary",
				onClick: () => onApply({
					ip: addr,
					mask,
					gateway: gw,
					mtu: Number(size) || 1500,
					defaultRoute: def
				}),
				children: "Appliquer"
			})
		]
	});
}
function ForwardBox({ destIp, destPort }) {
	const save = useGame((s) => s.save);
	const [ext, setExt] = (0, import_react.useState)(String(destPort));
	const [lineId, setLineId] = (0, import_react.useState)(save.lines.find((l) => l.status === "active")?.id ?? "");
	const mine = save.forwards.filter((f) => f.destIp === destIp && f.destPort === destPort);
	const lines = save.lines.filter((l) => l.status === "active" && !l.blockBase);
	if (!destIp || destIp.includes(":") || !destIp.startsWith("192.168.")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "Pas de NAT sur cette adresse. Un bloc public se route, il ne se redirige pas."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Aucune redirection vers ",
					destIp,
					":",
					destPort,
					"."
				]
			}) : null,
			mine.map((f) => {
				const line = save.lines.find((l) => l.id === f.lineId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 border border-line px-3 py-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono",
						children: [
							line?.publicIp || line?.name,
							":",
							f.extPort,
							" → ",
							f.destIp,
							":",
							f.destPort
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => act((s) => removeForward(s, f.id)),
						children: "Retirer"
					})]
				}, f.id);
			}),
			save.guided ? lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "primary",
				onClick: () => act((s) => addForward(s, {
					lineId: line.id,
					extPort: destPort,
					destIp,
					destPort
				})),
				children: [
					"Rediriger ",
					line.publicIp,
					":",
					destPort,
					" vers cette machine"
				]
			}, line.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 sm:grid-cols-[1fr_8rem_auto]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: field,
						value: lineId,
						onChange: (e) => setLineId(e.target.value),
						children: lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: l.id,
							children: l.name
						}, l.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: field,
						value: ext,
						onChange: (e) => setExt(e.target.value),
						inputMode: "numeric"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "primary",
						onClick: () => act((s) => addForward(s, {
							lineId,
							extPort: Number(ext),
							destIp,
							destPort
						})),
						children: "Ajouter"
					})
				]
			})
		]
	});
}
function Infra() {
	const save = useGame((s) => s.save);
	const [hostId, setHostId] = (0, import_react.useState)(save.servers.find((sv) => sv.hypervisor)?.id ?? save.servers[0]?.id ?? "");
	const [name, setName] = (0, import_react.useState)("vm");
	const [vcpu, setVcpu] = (0, import_react.useState)(1);
	const [mem, setMem] = (0, import_react.useState)(1024);
	const [disk, setDisk] = (0, import_react.useState)(20);
	const [image, setImage] = (0, import_react.useState)("web");
	const [port, setPort] = (0, import_react.useState)(80);
	const [over, setOver] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: save.servers.map((srv) => {
					const use = hostUse(save, srv.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: srv.name,
						aside: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-muted",
							children: srv.powered ? "on" : "off"
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-2 text-sm text-muted",
								children: [
									"CPU ",
									use.cpu,
									"/",
									srv.cpu,
									save.env.throttle < 1 && srv.powered ? ` · utile ~${Math.round(srv.cpu * save.env.throttle)}` : "",
									" · RAM ",
									ram(use.ram),
									"/",
									ram(srv.ramMb),
									" · disque ",
									use.disk,
									"/",
									srv.diskGb,
									" Go"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
									value: use.cpu,
									max: Math.max(srv.cpu, 1),
									tone: use.cpu > srv.cpu ? "danger" : "amber"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
									value: use.ram,
									max: srv.ramMb,
									tone: "ok"
								})]
							}),
							!srv.hypervisor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-3",
								onClick: () => act((s) => installHyper(s, srv.id)),
								children: srv.hyperReadyAt ? `Installation · ${remain(save.minute, srv.hyperReadyAt)}` : "Installer l'hyperviseur"
							}) : null
						]
					}, srv.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Nouvelle VM",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["Hôte", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: field,
									value: hostId,
									onChange: (e) => setHostId(e.target.value),
									children: save.servers.map((sv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: sv.id,
										children: sv.name
									}, sv.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["Nom", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: field,
									value: name,
									onChange: (e) => setName(e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["vCPU", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: field,
									type: "number",
									min: 1,
									value: vcpu,
									onChange: (e) => setVcpu(Number(e.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["RAM (Mo)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: field,
									type: "number",
									min: 256,
									step: 256,
									value: mem,
									onChange: (e) => setMem(Number(e.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["Disque (Go)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: field,
									type: "number",
									min: 5,
									value: disk,
									onChange: (e) => setDisk(Number(e.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["Image", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: field,
									value: image,
									onChange: (e) => setImage(e.target.value),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "web",
											children: "web"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "game",
											children: "jeu"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "mail",
											children: "mail"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "plain",
											children: "nue"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["Port", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: field,
									type: "number",
									value: port,
									onChange: (e) => setPort(Number(e.target.value))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 flex min-h-11 items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: over,
							onChange: (e) => setOver(e.target.checked)
						}), "Surallouer les cœurs — raccourci, dette technique"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-2",
						variant: "primary",
						onClick: () => act((s) => createVm(s, {
							hostId,
							name,
							vcpu,
							ramMb: mem,
							diskGb: disk,
							image,
							port,
							oversell: over
						})),
						children: "Créer"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [save.vms.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Aucune VM. Les commandes s'installent ici, à la main."
				}) : null, save.vms.map((vm) => {
					const host = save.servers.find((sv) => sv.id === vm.hostId);
					const client = save.deliveries.find((d) => d.active && d.vmId === vm.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: vm.name,
						aside: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-muted",
							children: vm.status
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									host?.name,
									" · ",
									vm.vcpu,
									" vCPU · ",
									ram(vm.ramMb),
									" · ",
									vm.diskGb,
									" Go · ",
									vm.image,
									" · :",
									vm.port,
									client ? ` · ${client.client}` : "",
									vm.readyAt && vm.status === "creating" ? ` · prêt dans ${remain(save.minute, vm.readyAt)}` : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetEditor, {
									kind: "vm",
									id: vm.id,
									needsV4: false
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [
									vm.status !== "creating" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => act((s) => setVmRun(s, vm.id, vm.status !== "running")),
										children: vm.status === "running" ? "Arrêter" : "Démarrer"
									}) : null,
									hasTalent(save, "sys-3") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => act((s) => snapVm(s, vm.id)),
										children: "Instantané"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => act((s) => restoreVm(s, vm.id)),
										children: "Restaurer"
									})] }) : null,
									!client ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "danger",
										onClick: () => act((s) => deleteVm(s, vm.id)),
										children: "Supprimer"
									}) : null
								]
							}),
							client ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-xs text-muted",
								children: [
									"Liée à ",
									client.client,
									" · ",
									euro(client.monthlyCents),
									"/mois"
								]
							}) : null
						]
					}, vm.id);
				})]
			})
		]
	});
}
function Market() {
	return useGame((s) => s.view) === "stock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stock, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shop, {});
}
function Shop() {
	const save = useGame((s) => s.save);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "max-w-2xl text-sm text-muted",
			children: [
				"Caisse ",
				euro(save.cash),
				". Rien de livré n'est en service tout seul : un routeur se câble, une ligne se raccorde, une sonde se branche."
			]
		}), [
			"Serveurs",
			"Réseau",
			"Énergie",
			"Stockage"
		].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: cat }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 grid gap-3 md:grid-cols-2",
			children: CATALOG.filter((c) => c.cat === cat).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: item.name,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: item.blurb
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 font-mono text-sm",
						children: [
							item.price ? euro(item.price) : "sans frais",
							item.monthly ? ` + ${euro(item.monthly)}/mois` : "",
							" · ",
							item.leadDays,
							" j",
							item.cpu ? ` · ${item.cpu}c ${item.ramMb ? ram(item.ramMb) : ""} ${item.watts ?? ""} W` : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-3",
						variant: "primary",
						disabled: save.cash < item.price,
						onClick: () => act((s) => buy(s, item.id)),
						children: "Commander"
					})
				]
			}, item.id))
		})] }, cat))]
	});
}
function Stock() {
	const save = useGame((s) => s.save);
	const [pick, setPick] = (0, import_react.useState)(null);
	const item = save.stock.find((i) => i.id === pick) ?? null;
	const cat = CATALOG.find((c) => c.id === item?.catalogId);
	const u = cat?.u ?? 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "En stock",
			children: [
				save.stock.length === 0 && save.purchases.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "L'étagère de pièces est vide."
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: save.stock.map((it) => {
						const info = CATALOG.find((c) => c.id === it.catalogId);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-wrap items-center justify-between gap-2 border border-line px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: info?.name ?? it.kind
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => {
										if (it.kind === "server" || it.kind === "router") setPick(it.id);
										else if (it.kind === "ac") act((s) => placeAc(s));
										else if (it.kind === "probe") act((s) => wireProbe(s));
										else if (it.kind === "backup") act((s) => wireBackup(s));
									},
									children: it.kind === "server" || it.kind === "router" ? "Placer" : it.kind === "disk" ? "Pièce" : "Brancher"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "danger",
									onClick: () => act((s) => sellStock(s, it.id)),
									children: "Vendre"
								})]
							})]
						}, it.id);
					})
				}),
				save.purchases.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "En livraison" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1 text-sm text-muted",
						children: save.purchases.map((p) => {
							const info = CATALOG.find((c) => c.id === p.catalogId);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								info?.name,
								" · ",
								remain(save.minute, p.arrivesAt)
							] }, p.id);
						})
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted",
					children: [
						save.probeWired ? "Sonde SMART branchée. " : "",
						save.backupWired ? "Disque de sauvegarde branché. " : "",
						save.ac.owned ? "Clim dans le garage." : ""
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Emplacement",
			children: item && (item.kind === "server" || item.kind === "router") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-3 text-sm text-muted",
				children: [
					cat?.name,
					" occupe ",
					u,
					"U. Les cases libres sont cliquables."
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: Array.from({ length: 12 }, (_, i) => i + 1).map((slot) => {
					const free = rangeFree(save, slot, u);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: !free,
						variant: free ? "primary" : "ghost",
						onClick: () => {
							if (item.kind === "router" ? act((s) => placeRouter(s, slot)) : act((s) => placeServer(s, item.id, slot))) setPick(null);
						},
						children: ["U", slot]
					}, slot);
				})
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Choisis un serveur ou le routeur pour le poser sur l'étagère. Les disques restent des pièces."
			})
		})]
	});
}
function Net() {
	const save = useGame((s) => s.save);
	const [target, setTarget] = (0, import_react.useState)(save.vms[0] ? `vm:${save.vms[0].id}` : save.servers[0] ? `host:${save.servers[0].id}` : "");
	const [ran, setRan] = (0, import_react.useState)(false);
	const probe = target.startsWith("vm:") ? probeVm(save, target.slice(3)) : target.startsWith("host:") ? probeHost(save, target.slice(5)) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Box du salon",
					aside: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-muted",
						children: BOX_IP
					}),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: ["Une IPv4, du NAT, pas de SLA. Le port 25 ne sort pas. L'upload est partagé avec la maison.", save.boxBridged ? " Elle est en pont : son NAT est coupé." : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => act((s) => setIpv6(s, !s.boxIpv6)),
									children: save.boxIpv6 ? "Couper IPv6" : "Activer IPv6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => act((s) => rebootBox(s)),
									children: save.rebootReadyAt && save.rebootReadyAt > save.minute ? `Redémarre · ${remain(save.minute, save.rebootReadyAt)}` : "Redémarrer la box"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: save.boxBridged ? "primary" : "ghost",
									onClick: () => act((s) => bridgeBox(s, !s.boxBridged)),
									children: save.boxBridged ? "Rendre le NAT à la box" : "Passer la box en pont"
								})
							]
						}),
						save.lines.filter((l) => l.status === "active" && l.downUntil > save.minute).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-danger",
							children: [
								l.name,
								" coupée · encore ",
								remain(save.minute, l.downUntil)
							]
						}, l.id))
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Lignes",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: save.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineCard, { line }, line.id))
					}), save.lines.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Une seconde sortie s'achète à la boutique : autre FTTH, fibre pro, ou tunnel."
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Routeur",
					children: !save.router.racked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Pas de routeur en rack. Acheté, il ne route rien tant qu'il n'est pas posé et câblé."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => act((s) => patchRouter(s, { powered: !s.router.powered })),
										children: save.router.powered ? "Éteindre" : "Allumer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: () => act((s) => patchRouter(s, { lan: !s.router.lan })),
										children: ["LAN ", save.router.lan ? "branché" : "à brancher"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: () => act((s) => patchRouter(s, { nat: !s.router.nat })),
										children: ["NAT ", save.router.nat ? "actif" : "inactif"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "WAN" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: save.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: save.router.wan.includes(l.id) ? "primary" : "ghost",
									onClick: () => act((s) => patchRouter(s, { wanId: l.id })),
									children: l.name
								}, l.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: "En mode pont, seules les lignes cochées ici ressortent."
							})
						]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Test depuis Internet",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 flex flex-col gap-2 sm:flex-row",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: field,
								value: target,
								onChange: (e) => {
									setTarget(e.target.value);
									setRan(false);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choisir une machine"
									}),
									save.servers.map((sv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: `host:${sv.id}`,
										children: [sv.name, " · hôte :22"]
									}, sv.id)),
									save.vms.map((vm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: `vm:${vm.id}`,
										children: [
											vm.name,
											" · :",
											vm.port
										]
									}, vm.id))
								]
							})
						}),
						probe && ran ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProbeCard, {
							probe,
							layers: hasTalent(save, "net-1")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Le test ne devine pas. Il suit le chemin réel."
						}),
						target ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-3",
							variant: "primary",
							onClick: () => {
								setRan(true);
								act((s) => markTested(s));
							},
							children: "Lancer le test"
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Redirections",
					children: [
						save.forwards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "La box jette ce qui n'a pas de règle."
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: save.forwards.map((f) => {
								const line = save.lines.find((l) => l.id === f.lineId);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "font-mono text-sm",
									children: [
										line?.name,
										" ",
										line?.publicIp,
										":",
										f.extPort,
										" → ",
										f.destIp,
										":",
										f.destPort
									]
								}, f.id);
							})
						}),
						save.lines.some((l) => l.kind !== "ftth" && l.status === "active") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: save.lines.filter((l) => l.status === "active").map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => act((s) => shiftForwards(s, l.id)),
								children: ["Tout basculer sur ", l.name]
							}, l.id))
						}) : null
					]
				}),
				save.servers[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Rappel hôte",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetEditor, {
						kind: "host",
						id: save.servers.find((sv) => sv.id === target.slice(5))?.id ?? save.servers[0].id,
						needsV4: false
					})
				}) : null
			]
		})]
	});
}
function LineCard({ line }) {
	useGame((s) => s.save);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "border border-line p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: line.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-xs text-muted",
					children: [
						line.status === "active" ? "en service" : line.status === "delivered" ? "livrée, pas branchée" : line.status,
						" · rép. ",
						line.prefixRep
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 font-mono text-xs text-muted",
				children: [
					line.publicIp || (line.blockBase ? `${line.blockBase}/${line.prefix}` : "—"),
					line.monthlyCents ? ` · ${euro(line.monthlyCents)}/mois` : " · déjà payée",
					line.mtu < 1500 ? ` · MTU ${line.mtu}` : "",
					line.port25 ? " · port 25 ouvert" : " · port 25 bloqué"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [
					line.status === "delivered" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "primary",
						onClick: () => act((s) => activateLine(s, line.id)),
						children: "Mettre en service"
					}) : null,
					line.blockBase && line.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => act((s) => setRouted(s, line.id, !line.routed)),
						children: line.routed ? "Retirer la route du bloc" : "Poser la route du bloc"
					}) : null,
					line.kind !== "ftth" && line.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: line.role === "backup" ? "primary" : "ghost",
						onClick: () => act((s) => setLineRole(s, line.id, "backup")),
						children: "Secours"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: line.role === "balance" ? "primary" : "ghost",
						onClick: () => act((s) => setLineRole(s, line.id, "balance")),
						children: "Répartition"
					})] }) : null
				]
			}),
			line.blockBase && !line.routed && line.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-amber",
				children: "Les adresses existent sur le papier. Sans route, Internet ne les voit pas."
			}) : null
		]
	});
}
var STEPS = [
	"Hôte",
	"VM",
	"Réseau",
	"Entrée",
	"Test",
	"Livrer"
];
function Orders() {
	const save = useGame((s) => s.save);
	const focus = useGame((s) => s.focusOrder);
	const open = save.orders.filter((o) => o.status === "open");
	const [orderId, setOrderId] = (0, import_react.useState)(focus ?? open[0]?.id ?? null);
	const [step, setStep] = (0, import_react.useState)(0);
	const [hostId, setHostId] = (0, import_react.useState)("");
	const [vmId, setVmId] = (0, import_react.useState)("");
	const [saw, setSaw] = (0, import_react.useState)(false);
	const [over, setOver] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (focus) {
			setOrderId(focus);
			setStep(0);
			setSaw(false);
		}
	}, [focus]);
	(0, import_react.useEffect)(() => {
		if (step === 4 && orderId) {
			setSaw(true);
			act((s) => markOrderTested(s, orderId));
		}
	}, [step, orderId]);
	const order = save.orders.find((o) => o.id === orderId) ?? null;
	const hosts = save.servers.filter((sv) => sv.hypervisor && sv.powered && !sv.diskDead);
	const vm = save.vms.find((v) => v.id === vmId) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [
				open.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "File vide."
				}) : null,
				open.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setOrderId(o.id);
						setStep(0);
						setSaw(false);
						setVmId("");
					},
					className: cn("block w-full border px-3 py-2 text-left", o.id === orderId ? "border-amber bg-surface" : "border-line"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm font-medium",
						children: o.client
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-xs text-muted",
						children: [
							o.title,
							" · ",
							remain(save.minute, o.dueAt)
						]
					})]
				}, o.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Past, {})
			]
		}), order && order.status === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: `${order.client} — ${order.title}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: order.blurb
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 font-mono text-sm",
					children: [
						order.vcpu,
						" vCPU · ",
						ram(order.ramMb),
						" · ",
						order.diskGb,
						" Go · ",
						order.image,
						" · port ",
						order.port,
						order.needsV4 ? " · IPv4 exigée" : " · IPv6 accepté"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 font-mono text-sm text-amber",
					children: [
						euro(order.setupCents),
						" à la livraison · ",
						euro(order.monthlyCents),
						"/mois · délai ",
						remain(save.minute, order.dueAt)
					]
				}),
				hasTalent(save, "biz-1") && hosts[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						"Marge estimée ",
						euro(Math.round(order.monthlyCents - hosts[0].watts * order.vcpu / hosts[0].cpu / 1e3 * 24 * 30 * 22)),
						"/mois, électricité seulement, sur ",
						hosts[0].name,
						"."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex gap-2 overflow-x-auto",
					children: STEPS.map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: cn("min-h-11 shrink-0 px-2 font-mono text-xs", i === step ? "text-amber" : "text-muted"),
						onClick: () => setStep(i),
						children: [
							i + 1,
							" ",
							label
						]
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [
						step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [hosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Aucun hyperviseur allumé. Ça se prépare dans la salle."
							}) : null, hosts.map((h) => {
								const use = hostUse(save, h.id);
								const fit = h.cpu - use.cpu >= order.vcpu && h.ramMb - use.ram >= order.ramMb && h.diskGb - use.disk >= order.diskGb;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setHostId(h.id);
										setStep(1);
									},
									className: cn("block w-full border px-3 py-2 text-left", hostId === h.id ? "border-amber" : "border-line"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium",
										children: h.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-1 block text-sm text-muted",
										children: [
											"libre ",
											Math.max(0, h.cpu - use.cpu),
											"c · ",
											ram(Math.max(0, h.ramMb - use.ram)),
											" · ",
											Math.max(0, h.diskGb - use.disk),
											" Go",
											fit ? "" : " — trop juste sans surallocation"
										]
									})]
								}, h.id);
							})]
						}) : null,
						step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "primary",
									disabled: !hostId,
									onClick: () => {
										const before = new Set(save.vms.map((v) => v.id));
										if (!act((s) => createVm(s, {
											hostId,
											name: order.client.slice(0, 18),
											vcpu: order.vcpu,
											ramMb: order.ramMb,
											diskGb: order.diskGb,
											image: order.image,
											port: order.port,
											oversell: over
										}))) return;
										const created = useGame.getState().save.vms.find((v) => !before.has(v.id));
										if (created) {
											setVmId(created.id);
											setStep(2);
										}
									},
									children: "Créer la VM du devis"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex min-h-11 items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: over,
										onChange: (e) => setOver(e.target.checked)
									}), "Surallouer si les cœurs manquent"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "Ou reprendre une VM déjà là, sans client."
								}),
								save.vms.filter((v) => !save.deliveries.some((d) => d.active && d.vmId === v.id)).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "block w-full border border-line px-3 py-2 text-left text-sm",
									onClick: () => {
										setVmId(v.id);
										setHostId(v.hostId);
										setStep(2);
									},
									children: [
										v.name,
										" · ",
										v.status,
										" · ",
										v.image,
										" · :",
										v.port
									]
								}, v.id))
							]
						}) : null,
						step === 2 && vm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								vm.status === "creating" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-amber",
									children: [
										"Installation en cours · ",
										remain(save.minute, vm.readyAt ?? save.minute),
										". Le réseau peut se poser pendant ce temps."
									]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetEditor, {
									kind: "vm",
									id: vm.id,
									needsV4: order.needsV4
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "primary",
									onClick: () => setStep(3),
									children: "Continuer"
								})
							]
						}) : null,
						step === 2 && !vm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Choisis ou crée la VM d'abord."
						}) : null,
						step === 3 && vm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForwardBox, {
								destIp: vm.ip,
								destPort: vm.port
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "primary",
								onClick: () => setStep(4),
								children: "Continuer"
							})]
						}) : null,
						step === 4 && vm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProbeCard, {
								probe: probeVm(save, vm.id, order),
								layers: hasTalent(save, "net-1")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "primary",
								onClick: () => setStep(5),
								children: "Vers la livraison"
							})]
						}) : null,
						step === 5 && vm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Deliver, {
							orderId: order.id,
							vmId: vm.id,
							saw
						}) : null,
						step === 5 && !vm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Pas de VM à livrer."
						}) : null
					]
				}),
				hasTalent(save, "biz-2") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4",
					variant: "danger",
					onClick: () => act((s) => refuseOrder(s, order.id)),
					children: "Refuser la commande"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "Sans le talent Refuser, une commande se livre ou elle expire."
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Commandes",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Choisis une commande ouverte. Le client attend un service réel, pas une case cochée."
			})
		})]
	});
}
function Deliver({ orderId, vmId, saw }) {
	const save = useGame((s) => s.save);
	const order = save.orders.find((o) => o.id === orderId);
	const vm = save.vms.find((v) => v.id === vmId);
	if (!order || !vm) return null;
	const good = serviceOk(probeVm(save, vm.id, order).issues);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: good ? "Le test est vert. Tu peux livrer." : "Le test n'est pas vert. Livrer quand même crée un ticket."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "primary",
			onClick: () => act((s) => deliver(s, orderId, vmId, saw || good)),
			children: good ? "Valider et livrer" : "Livrer quand même"
		})]
	});
}
function Past() {
	const done = useGame((s) => s.save).orders.filter((o) => o.status !== "open").slice(0, 6);
	if (!done.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-1 font-mono text-xs uppercase tracking-widest text-muted",
			children: "Passées"
		}), done.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-muted",
			children: [
				o.client,
				" · ",
				o.status === "delivered" ? "livrée" : o.status === "expired" ? "expirée" : "refusée"
			]
		}, o.id))]
	});
}
function People() {
	const save = useGame((s) => s.save);
	const open = save.tickets.filter((t) => t.status === "open");
	const [id, setId] = (0, import_react.useState)(open[0]?.id ?? "");
	const [force, setForce] = (0, import_react.useState)(false);
	const ticket = save.tickets.find((t) => t.id === id) ?? open[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Clients",
				children: [save.deliveries.filter((d) => d.active).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Personne ne paie encore."
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: save.deliveries.filter((d) => d.active).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border border-line p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: d.client
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-xs text-muted",
									children: [euro(d.monthlyCents), "/mois"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: d.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
									value: d.satisfaction,
									max: 100,
									tone: d.satisfaction < 40 ? "danger" : "ok"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 font-mono text-xs text-muted",
									children: ["satisfaction ", d.satisfaction]
								})]
							}),
							hasTalent(save, "cli-3") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-2",
								onClick: () => act((s) => creditClient(s, d.id)),
								children: "Avoir 15 %"
							}) : null
						]
					}, d.id))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Tickets",
				aside: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-xs text-muted",
					children: [open.length, " ouverts"]
				}),
				children: [open.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Aucun ticket. Ça ne durera pas."
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: open.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setId(t.id);
							setForce(false);
						},
						className: "w-full border border-line px-3 py-2 text-left hover:border-amber",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: t.client
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `font-mono text-xs ${t.breached ? "text-danger" : "text-muted"}`,
							children: [
								"SLA ",
								remain(save.minute, t.openedAt + t.slaMinutes),
								t.breached ? " · dépassé" : ""
							]
						})]
					}) }, t.id))
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: ticket && ticket.status === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: ticket.client,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [
						"« ",
						SYMPTOM[ticket.issue],
						" »"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-mono text-xs text-muted",
					children: "Aide : le symptôme est gratuit. La suite réduit l'XP. L'expert coûte 80 € et n'apprend rien."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => act((s) => consultHelp(s, ticket.id, 2)),
							children: "Couche · −15 % XP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => act((s) => consultHelp(s, ticket.id, 3)),
							children: "Fiche · −50 % XP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "danger",
							onClick: () => act((s) => expertTicket(s, ticket.id)),
							children: "Expert · 80 €"
						})
					]
				}),
				ticket.help >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-amber",
						children: [HELP[ticket.issue].layer, ". "]
					}), ticket.help >= 3 ? HELP[ticket.issue].sheet : "La fiche détaille le mécanisme, pas le geste."]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProbeCard, {
						probe: probeVm(save, ticket.vmId),
						layers: hasTalent(save, "net-1") || ticket.help >= 2
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "primary",
						onClick: () => act((s) => closeTicket(s, ticket.id, false)),
						children: "Clôturer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						onClick: () => force ? act((s) => closeTicket(s, ticket.id, true)) : setForce(true),
						children: force ? "Confirmer : clore sans corriger" : "Forcer la clôture"
					})]
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Diagnostic",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Ouvre un ticket pour voir ce que le client voit, puis ce que le chemin dit vraiment."
			})
		}) })]
	});
}
var useFocus = create((set) => ({
	id: null,
	pick: (id) => set({ id })
}));
function Room() {
	const save = useGame((s) => s.save);
	const id = useFocus((s) => s.id);
	const pick = useFocus((s) => s.pick);
	(0, import_react.useEffect)(() => {
		if (id && !save.servers.some((sv) => sv.id === id)) pick(null);
	}, [
		id,
		pick,
		save.servers
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("pointer-events-auto absolute bottom-3 left-3 w-64 border border-line bg-surface/92 p-3 backdrop-blur-sm", id && "max-md:hidden"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "/power" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-muted",
						children: wattsLabel(save.env.watts)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
					value: save.env.watts,
					max: 3500,
					tone: save.breakerTripped || save.env.watts > 2800 ? "danger" : "amber"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 font-mono text-xs text-muted",
					children: [
						save.env.indoor.toFixed(1),
						" °C · disjoncteur ",
						save.breakerTripped ? "ouvert" : "fermé"
					]
				}),
				save.breakerTripped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-2",
					variant: "primary",
					onClick: () => act((s) => resetBreaker(s)),
					children: "Réarmer"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-muted",
					children: "Glisse pour tourner autour du garage. Clique une machine."
				})
			]
		}), id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "pointer-events-auto absolute inset-x-2 bottom-2 max-h-[58%] overflow-y-auto border border-line bg-surface/95 p-2 backdrop-blur-md md:inset-x-auto md:bottom-auto md:right-3 md:top-3 md:max-h-[calc(100%-1.5rem)] md:w-[26rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => pick(null),
					children: "Fermer"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, { id }, id)]
		}) : null]
	});
}
function Detail({ id }) {
	const save = useGame((s) => s.save);
	const srv = save.servers.find((sv) => sv.id === id);
	const [name, setName] = (0, import_react.useState)(srv?.name ?? "");
	if (!srv) return null;
	const installing = srv.hyperReadyAt && srv.hyperReadyAt > save.minute;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: srv.name,
			aside: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-xs text-muted",
				children: srv.condition === "used" ? "occasion" : srv.condition === "refurb" ? "reconditionné" : "neuf"
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						srv.cpu,
						" cœurs · ",
						ram(srv.ramMb),
						" · ",
						srv.diskGb,
						" Go ",
						srv.diskKind === "ssd-consumer" ? "SSD grand public" : srv.diskKind === "ssd-enterprise" ? "SSD entreprise" : "HDD",
						" · ",
						srv.watts,
						" W · ",
						srv.u,
						"U"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex justify-between text-xs text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Usure disque" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono",
							children: [Math.round(srv.wear * 100), " %"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
						value: srv.wear,
						max: 1,
						tone: srv.wear > .72 ? "danger" : "amber"
					})]
				}),
				srv.powered && save.env.throttle < 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-amber",
					children: "Bridée par la chaleur. Moins de marge CPU."
				}) : null,
				srv.diskDead ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-danger",
					children: "Disque mort."
				}) : null,
				srv.mirror ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-ok",
					children: "Miroir armé."
				}) : null,
				srv.backedUp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-ok",
					children: "Sauvegarde à jour."
				}) : null,
				srv.warrantyDays > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						"Garantie ",
						srv.warrantyDays,
						" j."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: srv.powered ? "danger" : "primary",
							onClick: () => act((s) => powerServer(s, srv.id, !srv.powered)),
							children: srv.powered ? "Éteindre" : "Allumer"
						}),
						!srv.hypervisor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => act((s) => installHyper(s, srv.id)),
							disabled: !!installing,
							children: installing ? `Hyperviseur · ${remain(save.minute, srv.hyperReadyAt)}` : "Installer l'hyperviseur"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex min-h-11 items-center text-sm text-ok",
							children: "Hyperviseur en place"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => act((s) => replaceDisk(s, srv.id)),
							children: "Changer le disque"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => act((s) => installMirror(s, srv.id)),
							children: "Miroir"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => act((s) => burnIn(s, srv.id)),
							children: "Burn-in"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => act((s) => backupNow(s, srv.id)),
							children: "Sauvegarder"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "danger",
							onClick: () => act((s) => sellServer(s, srv.id)),
							children: ["Revendre ", euro(srv.sellCents)]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-3 flex gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						act((s) => renameServer(s, srv.id, name));
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "min-h-11 flex-1 border border-line bg-bg px-3 font-mono text-sm",
						value: name,
						onChange: (e) => setName(e.target.value)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Renommer"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Réseau de l'hôte",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted",
					children: "Adresse fixe, passerelle, route. Le port 22 sert à le joindre depuis dehors."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetEditor, {
					kind: "host",
					id: srv.id,
					needsV4: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Entrée" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForwardBox, {
							destIp: srv.ip,
							destPort: srv.servicePort
						})
					})]
				})
			]
		})]
	});
}
function Talents() {
	const save = useGame((s) => s.save);
	const branches = [...new Set(TALENTS.map((t) => t.branch))];
	const next = xpToReach(save.level + 1);
	const prev = xpToReach(save.level);
	const span = Math.max(1, next - prev);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Progression",
				aside: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-sm text-amber",
					children: [
						save.talentPoints,
						" point",
						save.talentPoints > 1 ? "s" : ""
					]
				}),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-sm",
						children: [
							"Niveau ",
							save.level,
							" · ",
							save.xp,
							" XP"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
							value: save.xp - prev,
							max: span
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"Prochain niveau à ",
							next,
							" XP. Les rangs 4 et 5 de chaque branche arrivent avec la colocation — pas dans cette version."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2 xl:grid-cols-3",
				children: branches.map((branch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: branch,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: TALENTS.filter((t) => t.branch === branch).map((t) => {
							const owned = hasTalent(save, t.id);
							const ready = !owned && t.requires.every((r) => hasTalent(save, r)) && save.talentPoints > 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: t.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: t.desc
								}),
								owned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-ok",
									children: "Pris"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-2",
									variant: ready ? "primary" : "ghost",
									disabled: !ready,
									onClick: () => act((s) => spendTalent(s, t.id)),
									children: "Dépenser 1"
								})
							] }, t.id);
						})
					})
				}, branch))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Savoir-faire",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted",
					children: "Cinq fois à la main, le geste est connu. L'automatiser n'est pas possible dans le garage."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: Object.entries(KNOW_LABEL).map(([key, label]) => {
						const n = save.knowhow[key] ?? 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1 flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-muted",
								children: [Math.min(5, n), "/5"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
							value: Math.min(5, n),
							max: 5,
							tone: n >= 5 ? "ok" : "amber"
						})] }, key);
					})
				})]
			})
		]
	});
}
var U = .22;
var RACK = [
	0,
	0,
	.15
];
var DATA_PATH = [
	[3.55, -3.55],
	[3.55, -1.45],
	[.12, -1.45],
	[.12, -.2]
];
var POWER_PATH = [
	[-4.72, -.35],
	[-4.72, 1.2],
	[-.12, 1.2],
	[-.12, .05]
];
var LAN_LOOP = [
	[-.85, -.7],
	[.85, -.7],
	[.85, .95],
	[-.85, .95],
	[-.85, -.7]
];
function GarageScene({ poster = false }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-full bg-bg" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "scene-frame",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
			flat: true,
			orthographic: true,
			dpr: [1, 1.75],
			gl: {
				antialias: true,
				alpha: false,
				powerPreference: "high-performance"
			},
			camera: {
				position: [
					7.4,
					7.6,
					7.4
				],
				zoom: 78,
				near: .1,
				far: 140
			},
			style: {
				width: "100%",
				height: "100%",
				touchAction: "none"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
				attach: "background",
				args: ["#07090f"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scene, { poster })]
		})
	});
}
function Scene({ poster }) {
	const save = useGame((s) => s.save);
	const pick = useFocus((s) => s.pick);
	const focus = useFocus((s) => s.id);
	const ftth = save.lines.find((l) => l.kind === "ftth");
	const lineUp = Boolean(ftth && ftth.status === "active" && ftth.downUntil <= save.minute && !save.breakerTripped);
	const dataColor = save.breakerTripped || !lineUp ? "#ff5b6a" : save.boxBridged ? "#ffb15a" : "#3ee0c2";
	const packets = save.deliveries.filter((d) => d.active).length;
	const powered = save.servers.some((srv) => srv.powered && srv.uStart && !srv.diskDead);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rig, { poster }),
		!poster ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
			makeDefault: true,
			enablePan: false,
			enableDamping: true,
			dampingFactor: .08,
			minPolarAngle: .42,
			maxPolarAngle: 1.08,
			minAzimuthAngle: Math.PI / 4 - .7,
			maxAzimuthAngle: Math.PI / 4 + .7,
			minZoom: 36,
			maxZoom: 170,
			target: [
				0,
				1.05,
				.15
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floor, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomFrame, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ribbon, {
			points: DATA_PATH,
			color: dataColor,
			width: .11
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ribbon, {
			points: POWER_PATH,
			color: save.breakerTripped ? "#ff5b6a" : "#ff9a3c",
			width: .085
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Riser, {
			at: DATA_PATH[0],
			color: dataColor
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Riser, {
			at: POWER_PATH[0],
			color: save.breakerTripped ? "#ff5b6a" : "#ff9a3c"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Joints, {
			points: DATA_PATH,
			color: dataColor
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Joints, {
			points: POWER_PATH,
			color: save.breakerTripped ? "#ff5b6a" : "#ff9a3c"
		}),
		lineUp && powered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanLoop, {}) : null,
		lineUp && packets > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Packets, {
			points: DATA_PATH,
			count: Math.min(4, packets),
			color: "#e8fff8"
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ont, {
			live: lineUp,
			bridged: save.boxBridged,
			tripped: save.breakerTripped,
			quiet: poster
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breaker, {
			tripped: save.breakerTripped,
			watts: save.env.watts
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rack, {
			save,
			focus,
			onPick: pick
		}),
		save.router.owned && !save.router.racked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LooseRouter, {}) : null,
		save.ac.owned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ac, { on: save.ac.on && !save.breakerTripped }) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bench, {
			backup: save.backupWired,
			probe: save.probeWired
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorMark, {
			text: "GARAGE",
			position: [
				1.35,
				.03,
				2.55
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorMark, {
			text: "UPLINK",
			position: [
				2.15,
				.03,
				-2.35
			],
			color: "rgba(62,224,194,0.7)"
		})
	] });
}
function Rig({ poster }) {
	const { camera, size } = useThree();
	const t = (0, import_react.useRef)(0);
	(0, import_react.useLayoutEffect)(() => {
		const cam = camera;
		const span = poster ? 10.2 : 6.3;
		cam.zoom = MathUtils.clamp(size.height / span, 26, 160);
		cam.position.set(7.4, 7.6, 7.4);
		cam.lookAt(0, 1.05, .15);
		cam.updateProjectionMatrix();
	}, [
		camera,
		poster,
		size.height,
		size.width
	]);
	useFrame((_, delta) => {
		if (!poster) return;
		t.current += Math.min(delta, .1);
		const cam = camera;
		const ang = Math.PI / 4 + Math.sin(t.current * .22) * .07;
		cam.position.set(Math.sin(ang) * 10.2, 7.5, Math.cos(ang) * 10.2);
		cam.lookAt(0, 1.05, .15);
	});
	return null;
}
function Floor() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position: [
			0,
			-.06,
			0
		],
		onClick: (e) => {
			e.stopPropagation();
			useFocus.getState().pick(null);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
			48,
			.08,
			40
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color: "#070b12",
			toneMapped: false
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, {
		position: [
			0,
			.015,
			0
		],
		args: [40, 32],
		cellSize: .5,
		cellThickness: .65,
		cellColor: "#16384a",
		sectionSize: 2,
		sectionThickness: 1.15,
		sectionColor: "#2a8eab",
		fadeDistance: 28,
		fadeStrength: 1.15,
		infiniteGrid: true
	})] });
}
function RoomFrame() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		[
			[-4.9, -3.75],
			[4.9, -3.75],
			[4.9, 3.45],
			[-4.9, 3.45]
		].map(([x, z], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			position: [
				x,
				1.28,
				z
			],
			size: [
				.07,
				2.56,
				.07
			],
			color: "#3ec8de"
		}, i)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			position: [
				-2.55,
				2.52,
				-3.75
			],
			size: [
				4.5,
				.05,
				.05
			],
			color: "#2a9eb4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			position: [
				2.55,
				2.52,
				-3.75
			],
			size: [
				4.5,
				.05,
				.05
			],
			color: "#2a9eb4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			position: [
				4.9,
				2.52,
				-.15
			],
			size: [
				.05,
				.05,
				6.9
			],
			color: "#2a9eb4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			position: [
				-4.9,
				2.52,
				-.15
			],
			size: [
				.05,
				.05,
				6.9
			],
			color: "#2a9eb4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			position: [
				0,
				2.52,
				3.45
			],
			size: [
				9.6,
				.05,
				.05
			],
			color: "#2a9eb4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-1.7,
				2.42,
				-.6
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				2.6,
				.035,
				.08
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: "#bffff4",
				toneMapped: false
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				2.3,
				2.42,
				.4
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				1.7,
				.035,
				.08
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: "#7ee7ff",
				toneMapped: false
			})]
		}),
		Array.from({ length: 8 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.55 + i * .22,
				-3.68
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				1.7,
				.045,
				.04
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: i % 2 ? "#163040" : "#1c3c4c",
				toneMapped: false
			})]
		}, i)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			position: [
				0,
				2.35,
				-3.68
			],
			size: [
				1.85,
				.05,
				.05
			],
			color: "#5cefff"
		})
	] });
}
function NeonBox({ position, size, color = "#7af6ff", dim = false }) {
	const [w, h, d] = size;
	const pad = dim ? .012 : .02;
	const shell = [
		1 + pad * 2 / Math.max(w, .02),
		1 + pad * 2 / Math.max(h, .02),
		1 + pad * 2 / Math.max(d, .02)
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: size }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color: "#070b12",
			toneMapped: false
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			scale: shell,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: size }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color,
				side: 1,
				toneMapped: false
			})]
		})]
	});
}
function Bays({ w, h, z, color }) {
	const n = Math.max(2, Math.min(7, Math.round(h / .055)));
	const gap = h / (n + 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: Array.from({ length: n }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position: [
			w * -.06,
			-h / 2 + gap * (i + 1),
			z
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
			w * .62,
			Math.min(.016, gap * .38),
			.012
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color,
			toneMapped: false
		})]
	}, i)) });
}
function ribbonFromPoints(points, width, y) {
	const vert = [];
	const idx = [];
	const hw = width / 2;
	for (let i = 0; i < points.length - 1; i++) {
		const p0 = points[i] ?? [0, 0];
		const p1 = points[i + 1] ?? p0;
		const dx = p1[0] - p0[0];
		const dz = p1[1] - p0[1];
		const len = Math.hypot(dx, dz) || 1;
		const ux = dx / len;
		const uz = dz / len;
		const extend = hw * .9;
		const sx = -uz * hw;
		const sz = ux * hw;
		const ax = p0[0] - ux * (i === 0 ? 0 : extend);
		const az = p0[1] - uz * (i === 0 ? 0 : extend);
		const bx = p1[0] + ux * (i === points.length - 2 ? 0 : extend);
		const bz = p1[1] + uz * (i === points.length - 2 ? 0 : extend);
		const base = vert.length / 3;
		vert.push(ax + sx, y, az + sz, ax - sx, y, az - sz, bx + sx, y, bz + sz, bx - sx, y, bz - sz);
		idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
	}
	const geo = new BufferGeometry();
	geo.setAttribute("position", new Float32BufferAttribute(vert, 3));
	geo.setIndex(idx);
	return geo;
}
function Ribbon({ points, color, width, y = .028 }) {
	const core = (0, import_react.useMemo)(() => ribbonFromPoints(points, width, y), [
		points,
		width,
		y
	]);
	const glow = (0, import_react.useMemo)(() => ribbonFromPoints(points, width * 2.5, y - .006), [
		points,
		width,
		y
	]);
	(0, import_react.useEffect)(() => () => {
		core.dispose();
		glow.dispose();
	}, [core, glow]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
		geometry: glow,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color,
			transparent: true,
			opacity: .28,
			depthWrite: false,
			toneMapped: false,
			blending: 2,
			side: 2
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
		geometry: core,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color,
			toneMapped: false,
			side: 2
		})
	})] });
}
function Riser({ at, color }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position: [
			at[0],
			.58,
			at[1]
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
			.045,
			1.16,
			.045
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color,
			toneMapped: false
		})]
	});
}
function Joints({ points, color }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: points.slice(1, -1).map(([x, z], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position: [
			x,
			.04,
			z
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
			.12,
			.025,
			.12
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color,
			toneMapped: false
		})]
	}, i)) });
}
function LanLoop() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ribbon, {
		points: LAN_LOOP,
		color: "#7dffb0",
		width: .03,
		y: .022
	});
}
function Ont({ live, bridged, tripped, quiet }) {
	const color = tripped || !live ? "#ff5b6a" : bridged ? "#ffb15a" : "#5cefff";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			3.55,
			1.15,
			-3.55
		],
		onClick: (e) => {
			e.stopPropagation();
			if (!quiet) go("net");
		},
		onPointerOver: () => {
			document.body.style.cursor = "pointer";
		},
		onPointerOut: () => {
			document.body.style.cursor = "";
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				size: [
					.42,
					.62,
					.1
				],
				color
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bays, {
				w: .42,
				h: .4,
				z: .06,
				color
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
				position: [
					.12,
					.18,
					.07
				],
				color,
				on: live && !tripped
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
				position: [
					.12,
					.02,
					.07
				],
				color: "#7dffb0",
				on: live && !tripped
			})
		]
	});
}
function Breaker({ tripped, watts }) {
	const color = tripped ? "#ff5b6a" : watts > 2800 ? "#ffb15a" : "#7dffb0";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			-4.72,
			1.2,
			-.35
		],
		onClick: (e) => {
			e.stopPropagation();
			if (tripped) act((s) => resetBreaker(s));
		},
		onPointerOver: () => {
			document.body.style.cursor = "pointer";
		},
		onPointerOut: () => {
			document.body.style.cursor = "";
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			size: [
				.1,
				.55,
				.38
			],
			color
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
			position: [
				.06,
				.14,
				0
			],
			color,
			on: !tripped
		})]
	});
}
function Rack({ save, focus, onPick }) {
	const hot = save.env.indoor >= 34 || save.env.throttle < 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: RACK,
		children: [
			[
				[-.5, -.58],
				[.5, -.58],
				[-.5, .62],
				[.5, .62]
			].map(([x, z], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					x,
					1.32,
					z
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.045,
					2.64,
					.045
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: "#9befff",
					toneMapped: false
				})]
			}, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				position: [
					0,
					2.62,
					.02
				],
				size: [
					1.08,
					.05,
					1.28
				],
				color: "#5cefff"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				position: [
					0,
					.03,
					.02
				],
				size: [
					1.08,
					.04,
					1.28
				],
				color: "#2a8eab"
			}),
			save.servers.filter((srv) => srv.uStart).map((srv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerUnit, {
				srv,
				hot,
				selected: focus === srv.id,
				onPick: () => onPick(srv.id)
			}, srv.id)),
			save.router.racked && save.router.uStart ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Appliance, {
				uStart: save.router.uStart,
				on: save.router.powered && !save.breakerTripped,
				label: "RTR"
			}) : null
		]
	});
}
function ServerUnit({ srv, hot, selected, onPick }) {
	const h = Math.max(.28, srv.u * U - .03);
	const y = .08 + ((srv.uStart ?? 1) - 1) * U + h / 2;
	const dead = srv.diskDead;
	const on = srv.powered && !dead;
	const edge = selected ? "#f7fffb" : dead ? "#ff5b6a" : hot && on ? "#ffb15a" : on ? "#d8fff8" : "#5cefff";
	const bay = dead ? "#ff5b6a" : hot && on ? "#ff9a3c" : on ? "#7dffb0" : "#3ee0c2";
	const vms = useGame((s) => s.save.vms.filter((v) => v.hostId === srv.id && v.status === "running").length);
	const plate = useLabel(srv.name, on ? "#d8fff6" : "#6d8494");
	const wave = useWave(on ? hot ? "#ffb15a" : "#7dffb0" : "#245868", on);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			y,
			.04
		],
		onClick: (e) => {
			e.stopPropagation();
			onPick();
		},
		onPointerOver: (e) => {
			e.stopPropagation();
			document.body.style.cursor = "pointer";
		},
		onPointerOut: () => {
			document.body.style.cursor = "";
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				size: [
					.9,
					h,
					1.05
				],
				color: edge
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bays, {
				w: .9,
				h: h * .7,
				z: .56,
				color: bay
			}),
			plate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					-.08,
					h * .28,
					.57
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [.46, .1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					map: plate,
					transparent: true,
					toneMapped: false
				})]
			}) : null,
			wave ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					-.16,
					-h * .02,
					.57
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [.28, .1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					map: wave,
					transparent: true,
					toneMapped: false
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
				position: [
					.34,
					h * .28,
					.57
				],
				color: on ? "#7dffb0" : "#245868",
				on
			}),
			srv.hypervisor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
				position: [
					.32,
					h * .1,
					.53
				],
				color: "#7ee7ff",
				on
			}) : null,
			Array.from({ length: Math.min(5, vms) }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					-.28 + i * .07,
					-h * .32,
					.53
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.04,
					.018,
					.01
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: "#7dffb0",
					toneMapped: false
				})]
			}, i))
		]
	});
}
function Appliance({ uStart, on, label }) {
	const h = .185;
	const y = .08 + (uStart - 1) * U + h / 2;
	const plate = useLabel(label, on ? "#d8fff6" : "#6d8494", 128, 64);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			y,
			.04
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				size: [
					.86,
					h,
					1.02
				],
				color: on ? "#7ee7ff" : "#1d4e60",
				dim: !on
			}),
			plate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					-.12,
					0,
					.53
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [.28, .08] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					map: plate,
					transparent: true,
					toneMapped: false
				})]
			}) : null,
			[
				0,
				1,
				2,
				3
			].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
				position: [
					.1 + i * .08,
					0,
					.53
				],
				color: "#7dffb0",
				on
			}, i))
		]
	});
}
function LooseRouter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			-2.7,
			.62,
			2.15
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
			size: [
				.62,
				.12,
				.36
			],
			color: "#24566a",
			dim: true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
			position: [
				.2,
				.02,
				.19
			],
			color: "#24566a",
			on: false
		})]
	});
}
function Ac({ on }) {
	const fan = (0, import_react.useRef)(null);
	useFrame((_, delta) => {
		if (fan.current && on) fan.current.rotation.z += Math.min(delta, .1) * 6;
	});
	const color = on ? "#5ef2d0" : "#245066";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			3.05,
			0,
			1.7
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				position: [
					0,
					.55,
					0
				],
				size: [
					1.15,
					.85,
					.7
				],
				color,
				dim: !on
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					1,
					0
				],
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
					.22,
					.38,
					28
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color,
					toneMapped: false,
					side: 2
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
				ref: fan,
				position: [
					0,
					1.02,
					0
				],
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				children: [
					0,
					1,
					2
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					rotation: [
						0,
						0,
						i * (Math.PI / 3)
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
						.62,
						.05,
						.02
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
						color: "#d5fff4",
						toneMapped: false
					})]
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
				position: [
					0,
					.55,
					.36
				],
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bays, {
					w: .9,
					h: .55,
					z: 0,
					color: on ? "#3ee0c2" : "#143848"
				})
			})
		]
	});
}
function Bench({ backup, probe }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			-3.15,
			0,
			2.2
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				position: [
					0,
					.4,
					0
				],
				size: [
					1.7,
					.06,
					.62
				],
				color: "#3a4e5c",
				dim: true
			}),
			[-.72, .72].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					x,
					.18,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.05,
					.36,
					.5
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: "#121820",
					toneMapped: false
				})]
			}, x)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				position: [
					.42,
					.58,
					0
				],
				size: [
					.42,
					.26,
					.04
				],
				color: backup ? "#3ee0c2" : "#1d4e60",
				dim: !backup
			}),
			probe ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonBox, {
				position: [
					-.42,
					.5,
					.08
				],
				size: [
					.22,
					.07,
					.16
				],
				color: "#7ee7ff"
			}) : null
		]
	});
}
function Packets({ points, count, color }) {
	const refs = (0, import_react.useRef)([]);
	const samples = (0, import_react.useMemo)(() => samplePath(points, 96), [points]);
	useFrame((state) => {
		const time = state.clock.elapsedTime;
		for (let i = 0; i < count; i++) {
			const mesh = refs.current[i];
			if (!mesh) continue;
			const p = samples[Math.floor((time * .18 + i / count) % 1 * samples.length) % samples.length] ?? samples[0];
			if (!p) continue;
			mesh.position.set(p[0], .08, p[1]);
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: Array.from({ length: count }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		ref: (node) => {
			refs.current[i] = node;
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
			.07,
			.035,
			.07
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color,
			toneMapped: false
		})]
	}, i)) });
}
function samplePath(points, steps) {
	const lengths = [0];
	for (let i = 1; i < points.length; i++) {
		const prev = points[i - 1] ?? [0, 0];
		const cur = points[i] ?? prev;
		lengths.push(lengths[i - 1] + Math.hypot(cur[0] - prev[0], cur[1] - prev[1]));
	}
	const total = lengths[lengths.length - 1] || 1;
	const out = [];
	for (let s = 0; s < steps; s++) {
		const dist = s / steps * total;
		let seg = 1;
		while (seg < lengths.length - 1 && (lengths[seg] ?? 0) < dist) seg++;
		const a = lengths[seg - 1] ?? 0;
		const span = (lengths[seg] ?? a) - a || 1;
		const t = (dist - a) / span;
		const p0 = points[seg - 1] ?? [0, 0];
		const p1 = points[seg] ?? p0;
		out.push([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t]);
	}
	return out;
}
function FloorMark({ text, position, color = "rgba(120,255,230,0.8)" }) {
	const tex = useLabel(text, color, 512, 128);
	if (!tex) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position,
		rotation: [
			-Math.PI / 2,
			0,
			Math.PI / 4
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [2.4, .48] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			map: tex,
			transparent: true,
			depthWrite: false,
			toneMapped: false
		})]
	});
}
function Led({ position, color, on }) {
	const mat = (0, import_react.useRef)(null);
	useFrame((state) => {
		if (!mat.current) return;
		mat.current.opacity = on ? .55 + Math.sin(state.clock.elapsedTime * 4) * .45 : .2;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
			.028,
			10,
			10
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			ref: mat,
			color,
			transparent: true,
			toneMapped: false
		})]
	});
}
function useLabel(text, color, w = 256, h = 64) {
	const tex = (0, import_react.useMemo)(() => {
		const canvas = document.createElement("canvas");
		canvas.width = w;
		canvas.height = h;
		const g = canvas.getContext("2d");
		if (!g) return null;
		g.clearRect(0, 0, w, h);
		g.fillStyle = color;
		g.font = `600 ${Math.floor(h * .46)}px monospace`;
		g.textAlign = "center";
		g.textBaseline = "middle";
		g.fillText(text, w / 2, h / 2 + 2);
		const map = new CanvasTexture(canvas);
		map.needsUpdate = true;
		return map;
	}, [
		text,
		color,
		w,
		h
	]);
	(0, import_react.useEffect)(() => () => tex?.dispose(), [tex]);
	return tex;
}
function useWave(color, on) {
	const tex = (0, import_react.useMemo)(() => {
		const canvas = document.createElement("canvas");
		canvas.width = 160;
		canvas.height = 48;
		const g = canvas.getContext("2d");
		if (!g) return null;
		g.clearRect(0, 0, 160, 48);
		g.strokeStyle = color;
		g.lineWidth = 2;
		g.beginPath();
		for (let x = 0; x < 160; x++) {
			const y = 24 + Math.sin(x * .28) * (on ? 12 : 2) + Math.sin(x * .09) * (on ? 5 : 1);
			if (x === 0) g.moveTo(x, y);
			else g.lineTo(x, y);
		}
		g.stroke();
		const map = new CanvasTexture(canvas);
		map.needsUpdate = true;
		return map;
	}, [color, on]);
	(0, import_react.useEffect)(() => () => tex?.dispose(), [tex]);
	return tex;
}
var NAV = [
	{
		id: "dash",
		label: "Tableau de bord",
		short: "Bord",
		icon: LayoutDashboard
	},
	{
		id: "room",
		label: "Salle",
		short: "Salle",
		icon: Server
	},
	{
		id: "net",
		label: "Réseau",
		short: "Réseau",
		icon: Network
	},
	{
		id: "infra",
		label: "Infra",
		short: "Infra",
		icon: Cpu
	},
	{
		id: "clients",
		label: "Clients",
		short: "Clients",
		icon: Users
	},
	{
		id: "orders",
		label: "Commandes",
		short: "Commandes",
		icon: ClipboardList
	},
	{
		id: "stock",
		label: "Stock",
		short: "Stock",
		icon: Package
	},
	{
		id: "shop",
		label: "Boutique",
		short: "Boutique",
		icon: ShoppingCart
	},
	{
		id: "talents",
		label: "Talents",
		short: "Talents",
		icon: Sparkles
	}
];
function Game() {
	const booted = useGame((s) => s.booted);
	const started = useGame((s) => s.save.started);
	const hiddenAt = (0, import_react.useRef)(null);
	const audio = (0, import_react.useRef)(null);
	const lastBad = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		bootGame();
		const onVis = () => {
			if (document.visibilityState === "hidden") {
				hiddenAt.current = performance.now();
				flushSave();
			} else if (hiddenAt.current) {
				catchUp((performance.now() - hiddenAt.current) / 1e3);
				hiddenAt.current = null;
			}
		};
		const onHide = () => flushSave();
		document.addEventListener("visibilitychange", onVis);
		window.addEventListener("pagehide", onHide);
		return () => {
			document.removeEventListener("visibilitychange", onVis);
			window.removeEventListener("pagehide", onHide);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		let last = performance.now();
		let frame = 0;
		const loop = (now) => {
			const dt = Math.min(.1, (now - last) / 1e3);
			last = now;
			advance(dt);
			frame = requestAnimationFrame(loop);
		};
		frame = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(frame);
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
			if (e.code === "Space") {
				e.preventDefault();
				togglePause();
			} else if (e.key === "1") chooseSpeed(1);
			else if (e.key === "2") chooseSpeed(2);
			else if (e.key === "3") chooseSpeed(3);
			else if (e.key === "5") chooseSpeed(5);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const badId = useGame((s) => s.save.alerts.find((a) => a.level === "bad")?.id ?? null);
	(0, import_react.useEffect)(() => {
		if (!badId || badId === lastBad.current) return;
		lastBad.current = badId;
		if (!booted || !started) return;
		const Ctx = window.AudioContext;
		if (!Ctx) return;
		if (!audio.current) audio.current = new Ctx();
		const ctx = audio.current;
		if (ctx.state === "suspended") ctx.resume();
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.frequency.value = 392;
		gain.gain.value = .03;
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start();
		gain.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + .18);
		osc.stop(ctx.currentTime + .2);
	}, [
		badId,
		booted,
		started
	]);
	if (!started) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boot, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {});
}
function Boot() {
	const hasSave = (0, import_react.useRef)(false);
	const [name, setName] = (0, import_react.useState)("Atelier Nord");
	const [difficulty, setDifficulty] = (0, import_react.useState)("normal");
	const [guided, setGuidedMode] = (0, import_react.useState)(true);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		hasSave.current = Boolean(parseSave(localStorage.getItem("uptime-save-v1") ?? "")?.started);
		setReady(true);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "grid min-h-dvh bg-bg lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "order-2 flex flex-col justify-center px-5 py-8 lg:order-1 lg:px-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs uppercase tracking-widest text-amber",
					children: "Ère 1 · Garage"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "glow-title mt-2 text-5xl font-medium tracking-tight",
					children: "UPTIME"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-md text-base text-muted",
					children: "Fais grandir un hébergeur. Rien ne marche tout seul : tu poses l'adresse, la route, le port. Si tu sautes une étape, le client revient."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-8 max-w-md space-y-4",
					onSubmit: (e) => {
						e.preventDefault();
						beginGame({
							name,
							difficulty,
							guided
						});
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm text-muted",
							children: ["Enseigne", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: field,
								value: name,
								onChange: (e) => setName(e.target.value),
								maxLength: 32
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-2 text-sm text-muted",
							children: "Difficulté"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-2 sm:grid-cols-3",
							children: [
								[
									"calm",
									"Tranquille",
									"Pannes rares, délais larges"
								],
								[
									"normal",
									"Normal",
									"Le rythme du métier"
								],
								[
									"oncall",
									"Astreinte",
									"Plus de pannes, clients pressés"
								]
							].map(([id, label, hint]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDifficulty(id),
								className: cn("border px-3 py-2 text-left", difficulty === id ? "border-amber bg-surface" : "border-line"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium",
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted",
									children: hint
								})]
							}, id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "mb-2 text-sm text-muted",
								children: "Lecture"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setGuidedMode(true),
									className: cn("min-h-11 border px-3 text-sm", guided ? "border-amber" : "border-line"),
									children: "Guidé"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setGuidedMode(false),
									className: cn("min-h-11 border px-3 text-sm", !guided ? "border-amber" : "border-line"),
									children: "Sysadmin"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: guided ? "Des options prêtes, avec ce qu'elles coûtent." : "Tu écris l'adresse, le masque, la passerelle."
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								variant: "primary",
								children: "Ouvrir le garage"
							}), ready && hasSave.current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => {
									const saved = parseSave(localStorage.getItem("uptime-save-v1") ?? "");
									if (saved?.started) replaceGame(saved);
								},
								children: "Continuer"
							}) : null]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative order-1 h-64 border-b border-line lg:order-2 lg:h-auto lg:border-b-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarageScene, { poster: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute bottom-3 left-4 font-mono text-xs text-amber/80",
				children: "garage · 16 A · box du salon"
			})]
		})]
	});
}
function Shell() {
	const save = useGame((s) => s.save);
	const view = useGame((s) => s.view);
	const toast = useGame((s) => s.toast);
	const menu = useGame((s) => s.menu);
	const bell = useGame((s) => s.bell);
	const [wipe, setWipe] = (0, import_react.useState)(false);
	const rate = mrr(save) - monthlyCost(save);
	const next = xpToReach(Math.min(40, save.level + 1));
	const prev = xpToReach(save.level);
	const unread = save.alerts.filter((a) => !a.read).length;
	const tickets = save.tickets.filter((t) => t.status === "open").length;
	const orders = save.orders.filter((o) => o.status === "open").length;
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		const t = window.setTimeout(() => setToast(null), 4200);
		return () => window.clearTimeout(t);
	}, [toast]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative z-20 border-b border-line bg-surface/95 backdrop-blur-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 px-3 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: save.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs text-muted",
								children: [
									longDate(save.minute),
									" · ",
									clock(save.minute)
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-[10px] uppercase tracking-widest text-amber",
									children: "/caisse"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-base text-ok",
									children: euro(save.cash)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: cn("font-mono text-xs", rate >= 0 ? "text-ok" : "text-danger"),
									children: [euro(rate), "/mois"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "w-24 text-left",
							onClick: () => go("talents"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs",
								children: [
									"Niv. ",
									save.level,
									save.talentPoints > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-amber",
										children: [" · ", save.talentPoints]
									}) : null
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
								value: save.xp - prev,
								max: Math.max(1, next - prev)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "relative inline-flex size-11 items-center justify-center border border-line",
							onClick: () => {
								useGame.setState({
									bell: !bell,
									menu: false
								});
								act((s) => readAlerts(s));
							},
							"aria-label": "Alertes",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-1 top-1 size-2 rounded-full bg-amber" }) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex h-11 items-center border border-line px-3 text-sm",
							onClick: () => useGame.setState({
								menu: !menu,
								bell: false
							}),
							children: "Partie"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 overflow-x-auto px-3 pb-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 border border-line",
							children: [
								0,
								1,
								2,
								3,
								5
							].map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: cn("min-h-11 min-w-11 font-mono text-sm", save.speed === sp ? "bg-amber text-ink" : "text-fg"),
								onClick: () => chooseSpeed(sp),
								children: sp === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "mx-auto size-4" }) : sp === 1 && save.speed === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "mx-auto size-4" }) : `×${sp}`
							}, sp))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 shrink-0 px-2 text-sm text-muted",
							onClick: togglePause,
							children: save.speed === 0 ? "Temps figé" : "Pause"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn("min-h-11 shrink-0 border px-3 text-sm", save.guided ? "border-amber text-amber" : "border-line"),
							onClick: () => act((s) => setGuided(s, !s.guided)),
							children: save.guided ? "Guidé" : "Sysadmin"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn("min-h-11 shrink-0 px-2 text-sm", save.autoSlow ? "text-amber" : "text-muted"),
							onClick: () => act((s) => setAutoSlow(s, !s.autoSlow)),
							children: "×1 si critique"
						})
					]
				})]
			}),
			save.breakerTripped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "bg-danger px-3 py-2 text-sm text-ink",
				children: "Disjoncteur ouvert. Tout est coupé, box comprise. Baisse l'appel, puis réarme dans la salle."
			}) : null,
			save.did.era && !save.did.eraSeen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 border-b border-amber bg-surface px-3 py-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le garage a atteint son mur. La colocation n'est pas encore jouable — la partie continue." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => act((s) => seeEra(s)),
					children: "Compris"
				})]
			}) : null,
			toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("border-b px-3 py-2 text-sm", toast.level === "bad" ? "border-danger bg-raised text-danger" : toast.level === "warn" ? "border-heat bg-raised text-heat" : "border-line bg-raised text-fg"),
				children: toast.text
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "relative z-20 flex gap-1 overflow-x-auto border-b border-line bg-surface/90 px-2 backdrop-blur-sm",
				children: NAV.map((item) => {
					const Icon = item.icon;
					const badge = item.id === "clients" ? tickets : item.id === "orders" ? orders : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => go(item.id),
						className: cn("inline-flex min-h-11 shrink-0 items-center gap-2 px-3 text-sm", view === item.id ? "border-b-2 border-amber text-amber" : "text-muted"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "md:hidden",
								children: item.short
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden md:inline",
								children: item.label
							}),
							badge > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-amber",
								children: badge
							}) : null
						]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 z-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarageScene, {})
					}),
					menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
						wipe,
						setWipe
					}) : null,
					bell ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alerts, {}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("relative z-10 h-full", view === "room" ? "pointer-events-none" : "overflow-y-auto"),
						children: view === "room" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Room, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto w-full max-w-6xl p-3 md:p-4",
							children: [
								view === "dash" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dash, {}) : null,
								view === "net" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Net, {}) : null,
								view === "infra" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Infra, {}) : null,
								view === "clients" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(People, {}) : null,
								view === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orders, {}) : null,
								view === "stock" || view === "shop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Market, {}) : null,
								view === "talents" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Talents, {}) : null
							]
						})
					})
				]
			})
		]
	});
}
function Menu({ wipe, setWipe }) {
	const save = useGame((s) => s.save);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute right-3 top-3 z-20 w-72 border border-line bg-surface p-3 shadow-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-sm font-medium",
			children: "Partie"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => downloadSave(save),
					children: "Exporter"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "inline-flex min-h-11 cursor-pointer items-center justify-center border border-line px-3 text-sm",
					children: ["Importer", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: "application/json",
						className: "sr-only",
						onChange: async (e) => {
							const file = e.target.files?.[0];
							if (!file) return;
							const parsed = parseSave(await file.text());
							if (!parsed?.started) {
								setToast("Fichier illisible.");
								return;
							}
							replaceGame(parsed);
						}
					})]
				}),
				wipe ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "danger",
					onClick: () => beginGame({
						name: save.name,
						difficulty: save.difficulty,
						guided: save.guided
					}),
					children: "Confirmer la nouvelle partie"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "danger",
					onClick: () => setWipe(true),
					children: "Nouvelle partie"
				})
			]
		})]
	});
}
function Alerts() {
	const save = useGame((s) => s.save);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute right-3 top-3 z-20 max-h-80 w-80 overflow-y-auto border border-line bg-surface p-3",
		children: [save.alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Rien à signaler."
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-2",
			children: save.alerts.slice(0, 12).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: cn("text-sm", a.level === "bad" ? "text-danger" : a.level === "warn" ? "text-amber" : ""),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mr-2 font-mono text-xs text-muted",
					children: clock(a.minute)
				}), a.text]
			}, a.id))
		})]
	});
}
var SplitComponent = Game;
export { SplitComponent as component };
