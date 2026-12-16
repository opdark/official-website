import type { en } from './en';

/**
 * French copy, translated from en.ts.
 * Brand names stay as they are: Opdark, Digital World, Farms, Finance,
 * Logistics, Real Estate. "Builder(s)" is rendered "Bâtisseur(s)".
 * TODO: have a fluent French speaker review before launch.
 */
export const fr: typeof en = {
  meta: {
    siteName: 'Opdark',
    defaultDescription:
      'Opdark est un groupe africain, né au Ghana, qui mobilise la technologie et l’entreprise pour aider les Africains à bâtir l’Afrique, former de jeunes leaders et être fiers de qui nous sommes.',
  },

  common: {
    skipToContent: 'Aller au contenu',
    menu: 'Menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    theme: 'Thème de couleur',
    themeLight: 'Passer en mode clair',
    themeDark: 'Passer en mode sombre',
    switchTo: 'Read in English',
    learnMore: 'En savoir plus',
    comingAfter2030: 'Après 2030',
    relaunching: 'Relance en février 2027',
    active: 'En activité',
    live: 'Disponible',
    comingSoon: 'Bientôt',
    getUpdates: 'Être informé',
    tagline: 'Bâtir ce que nous possédons. Posséder ce que nous bâtissons.',
    legalDraft:
      'Cette page est une version provisoire en attente de relecture juridique. Elle décrit la manière dont nous entendons traiter vos informations.',
  },

  nav: {
    about: 'À propos',
    arms: 'Nos pôles',
    armsOverview: 'Tous nos pôles',
    armsOverviewDesc: 'Cinq entreprises, une seule mission.',
    foundation: 'Fondation',
    careers: 'Carrières',
    news: 'Actualités',
    contact: 'Contact',
  },

  armsList: {
    digital: {
      name: 'Digital World',
      short: 'Digital',
      tagline: 'Experts du monde numérique',
      card: 'Une technologie qui fait avancer entreprises et institutions : IA, cloud, données et plateformes.',
      status: 'Relance en février 2027',
    },
    farms: {
      name: 'Farms',
      short: 'Farms',
      tagline: 'Une alimentation saine sur chaque table.',
      card: 'Produire, relier les agriculteurs aux marchés et transformer les récoltes, pour que l’Afrique se nourrisse elle-même.',
      status: 'En activité',
    },
    finance: {
      name: 'Finance',
      short: 'Finance',
      tagline: 'Votre argent, entre de bonnes mains.',
      card: 'Épargne, paiements, applications de trading et autres services financiers, dûment agréés.',
      status: 'Après 2030',
    },
    logistics: {
      name: 'Logistics',
      short: 'Logistics',
      tagline: 'En sécurité et à l’heure, à chaque fois.',
      card: 'Transporter personnes et marchandises : transport de passagers, transport routier, fret, entreposage et livraison.',
      status: 'Après 2030',
    },
    realEstate: {
      name: 'Real Estate',
      short: 'Real Estate',
      tagline: 'Bâtisseurs de communautés',
      card: 'Des cités abordables qui font revivre la vie communautaire africaine.',
      status: 'Après 2030',
    },
    foundation: {
      name: 'Foundation',
      short: 'Foundation',
      tagline: 'Former les Bâtisseurs',
      card: 'Notre branche à but non lucratif : former de jeunes leaders africains et offrir aux décideurs des solutions concrètes.',
      status: '',
    },
  },

  pillars: {
    build: { title: 'Bâtir', theme: 'Autonomie', adinkra: 'Fawohodie, l’indépendance', short: 'Des Africains qui développent l’Afrique avec leurs propres idées, leurs propres mains et leurs propres ressources.', long: 'Des Africains qui développent l’Afrique avec leurs propres ressources et leurs propres idées.' },
    raise: { title: 'Élever', theme: 'Leadership', adinkra: 'Nyansapo, la sagesse', short: 'Des jeunes intègres qui aiment leur pays et le servent.', long: 'Des jeunes aux valeurs morales élevées, intègres et attachés à leur pays.' },
    celebrate: { title: 'Célébrer', theme: 'Dignité culturelle', adinkra: 'Sankofa, retourner chercher', short: 'La fierté de l’identité et de l’histoire africaines, et de notre manière de vivre ensemble.', long: 'La fierté de l’identité et de l’histoire africaines, et le retour de la vie communautaire africaine dans nos foyers.' },
  },

  newsletter: {
    title: 'Bâtissez avec nous.',
    copy: 'Un court e-mail par mois sur ce que nous bâtissons. Pas de spam.',
    emailLabel: 'Adresse e-mail',
    placeholder: 'vous@exemple.com',
    button: 'S’abonner',
    success: 'Merci. Vous êtes inscrit.',
  },

  forms: {
    name: 'Nom',
    email: 'E-mail',
    phone: 'Téléphone',
    phoneHint: 'Indiquez l’indicatif du pays, par ex. +233 24 123 4567',
    topic: 'À quel sujet ?',
    message: 'Message',
    send: 'Envoyer',
    sending: 'Envoi…',
    required: 'Obligatoire',
    errorGeneric: 'Désolé, l’envoi a échoué. Réessayez, ou écrivez-nous à',
    mailtoNote: 'Votre messagerie s’ouvrira avec votre message prêt à être envoyé.',
    topics: {
      digital: 'Digital',
      farms: 'Farms',
      foundation: 'Fondation',
      careers: 'Carrières',
      partnerships: 'Partenariats',
      media: 'Médias',
      other: 'Autre',
    },
  },

  footer: {
    group: 'Groupe',
    armsCol: 'Pôles',
    foundationCol: 'Fondation',
    contactCol: 'Contact',
    programmes: 'Programmes',
    getInvolved: 'S’impliquer',
    privacy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation',
    rights: 'Tous droits réservés.',
    social: 'Suivez-nous',
  },

  home: {
    title: 'Opdark | Bâtir ce que nous possédons. Posséder ce que nous bâtissons.',
    description:
      'Opdark est un groupe africain, né au Ghana, qui mobilise la technologie et l’entreprise pour aider les Africains à bâtir l’Afrique, former de jeunes leaders et être fiers de qui nous sommes.',
    hero: {
      eyebrow: 'Né au Ghana, au service de l’Afrique',
      title: 'Bâtir ce que nous possédons. Posséder ce que nous bâtissons.',
      sub: 'Nous sommes un groupe africain, né au Ghana, qui utilise la technologie pour aider les Africains à bâtir l’Afrique, former de jeunes leaders dignes du continent et être fiers de qui nous sommes.',
      ctaPrimary: 'Découvrir nos pôles',
      ctaSecondary: 'Devenir Bâtisseur',
    },
    pillarsTitle: 'Trois piliers, dans cet ordre.',
    armsTitle: 'Un groupe. Cinq pôles. Une seule mission.',
    foundation: {
      title: 'Former les Bâtisseurs',
      copy: 'Notre branche à but non lucratif forme de jeunes leaders africains et offre aux décideurs des solutions concrètes, grâce à un Policy Lab non partisan, un Fonds pour le patrimoine et la création, ainsi que des parrainages et des bourses. Elle n’accepte que des soutiens sans conditions.',
      button: 'Découvrir la Fondation',
    },
    stats: [
      { value: '100 000', label: 'jeunes Africains formés à la technologie, au leadership et au patriotisme d’ici 2040' },
      { value: '5', label: 'pôles d’activité au service d’une même mission' },
      { value: 'Né au Ghana', label: 'pour toute l’Afrique' },
    ],
    cta: {
      title: 'Un problème qui mérite d’être résolu ? Bâtissons la solution ensemble.',
      primary: 'Parlons-en',
      secondary: 'Voir les carrières',
    },
  },

  about: {
    title: 'À propos d’Opdark | Les Bâtisseurs',
    description:
      'Opdark est une société holding africaine fondée à Takoradi, au Ghana. Nous bâtissons ce que nous possédons et possédons ce que nous bâtissons, guidés par l’intégrité, l’appropriation et l’ambition tenue.',
    hero: {
      eyebrow: 'À propos',
      title: 'Nous sommes les Bâtisseurs.',
      sub: 'Opdark est une société holding africaine, née à Takoradi, au Ghana. Nous bâtissons ce que nous possédons, et nous possédons ce que nous bâtissons.',
    },
    story: {
      title: 'Notre histoire',
      paragraphs: [
        'L’Afrique a les terres, les ressources minières, les talents et la jeunesse pour se bâtir elle-même. Trop souvent, nous attendons que d’autres le fassent à notre place, et trop souvent, ils prennent plus qu’ils ne laissent.',
        'Opdark a été fondé pour inverser cette tendance. Nous avons commencé au Ghana avec la technologie et l’agriculture, et nous bâtissons pour tout le continent, en nous développant vers la finance, la logistique et l’immobilier. Chaque entreprise que nous créons doit résoudre un vrai problème pour des gens ordinaires, et prouver que les Africains peuvent posséder et diriger ce qui fait avancer notre avenir.',
        'Opdark est né d’une conviction partagée par ses fondateurs : les Africains peuvent bâtir, posséder et faire fonctionner les systèmes dont dépend notre avenir. Nous avons commencé modestement, avec du logiciel et une exploitation de cultures et de volailles, et nous grandissons un pôle à la fois.',
      ],
    },
    purpose: {
      title: 'Notre raison d’être',
      text: 'Utiliser la technologie pour aider les Africains à bâtir l’Afrique, former de jeunes leaders dignes du continent et être fiers de qui nous sommes.',
    },
    mission: {
      title: 'Notre mission',
      text: 'Nous mobilisons la technologie et l’entreprise pour aider les Africains à bâtir l’Afrique avec nos propres ressources et nos propres idées, former des personnes intègres qui inspirent et servent leur communauté, et redonner fierté aux valeurs, à la culture et à la vie communautaire africaines. Le profit est le moyen ; la mission est la fin.',
    },
    vision: {
      title: 'Notre vision',
      text: 'Une Afrique qui bâtit ce qu’elle possède, dirigée par des personnes intègres, et fière de ce qu’elle est.',
    },
    pillarsTitle: 'Nos piliers',
    values: {
      title: 'Nos valeurs',
      items: [
        { title: 'Intégrité', text: 'Nous sommes droits en toute chose, même quand cela nous coûte. Nous disons la vérité, tenons des comptes honnêtes et ne donnons ni n’acceptons jamais de pot-de-vin. Nous préférons renoncer à un profit, un contrat ou un marché public plutôt que de l’obtenir par des moyens douteux.' },
        { title: 'Appropriation', text: 'Chaque Bâtisseur est partie prenante, pas un simple employé. Nous prenons nos responsabilités, agissons sans attendre qu’on nous le demande et parlons quand quelque chose ne va pas, même hors de notre domaine. L’appropriation va dans les deux sens : ceux qui vivent nos valeurs reçoivent une vraie part de ce qu’ils créent.' },
        { title: 'L’ambition, tenue', text: 'Nous voyons grand, nous lançons des projets audacieux et nous les menons à bien avec discipline : dans les délais, bien du premier coup, et avec la même exigence, que quelqu’un regarde ou non.' },
      ],
      note: 'Quand nos valeurs tirent dans des directions différentes, l’Intégrité passe en premier.',
    },
    decide: {
      title: 'Comment nous décidons',
      items: [
        { title: 'La mission avant le profit.', text: 'Chaque pôle doit être rentable, car le profit finance la mission. Mais aucun marché qui trahit un pilier ou une valeur ne vaut la peine.' },
        { title: 'De l’argent propre ou pas d’argent.', text: 'Nous n’acceptons aucun financement assorti de conditions qui compromettraient nos valeurs ou notre vision.' },
        { title: 'Toujours non partisans.', text: 'Nous servons chaque gouvernement et chaque parti de la même manière. Nous bâtissons ; nous ne faisons jamais campagne contre qui que ce soit.' },
        { title: 'Pour toute l’Afrique.', text: 'Le Ghana est notre berceau ; l’Afrique est celle que nous servons.' },
      ],
    },
    ambition: {
      title: 'Notre ambition pour 2040',
      items: [
        'Former 100 000 jeunes Africains à la technologie, au leadership et à l’amour de leur pays, avec nos partenaires.',
        'Équiper les entreprises africaines de plateformes que nous bâtissons et possédons, en commençant par l’agriculture, la logistique, les paiements et le recrutement.',
        'Aider les gouvernements à résoudre de vrais problèmes nationaux grâce au Policy Lab.',
      ],
      onTheWayLabel: 'En chemin :',
      onTheWay: 'd’ici 2030, Digital et Farms sont pleinement opérationnels et financent leur propre croissance. Ensuite, nous lançons Finance, Logistics et Real Estate.',
    },
    who: {
      title: 'Qui nous sommes',
      text: 'Opdark est dirigé par ses fondateurs : des ingénieurs et entrepreneurs africains qui le bâtissent en parallèle de leur carrière. Pour l’instant, nous laissons notre travail parler en premier. Vous nous connaîtrez par nos noms à mesure qu’Opdark grandira.',
    },
  },

  armsPage: {
    title: 'Nos pôles | Groupe Opdark',
    description: 'Digital, Farms, Finance, Logistics et Real Estate : cinq entreprises, une seule mission, pour bâtir ce dont l’Afrique a besoin.',
    hero: {
      eyebrow: 'Groupe',
      title: 'Cinq pôles. Une seule mission.',
      sub: 'Chaque entreprise Opdark répond à un vrai besoin de vraies personnes. Ensemble, elles équipent, nourrissent, financent, transportent et logent les communautés que nous servons, et financent le travail de la Fondation Opdark.',
    },
    together: {
      title: 'Comment les pôles travaillent ensemble',
      text: 'Nos pôles sont conçus pour se renforcer mutuellement. Digital bâtit la technologie sur laquelle tourne chaque pôle, à commencer par l’agritech d’Opdark Farms. Farms produit de la nourriture et relie les agriculteurs aux marchés. Finance aidera agriculteurs, entreprises et familles à épargner, payer et prospérer. Logistics transportera les personnes et les produits de nos agriculteurs. Real Estate bâtira des communautés où l’on vit et travaille ensemble. Les bénéfices du Groupe soutiennent la Fondation, qui forme les prochains Bâtisseurs.',
      hubCenter: 'Groupe',
    },
    roadmap: {
      title: 'Notre feuille de route',
      items: [
        { when: 'D’ici 2030', text: 'Nous faisons de Digital et Farms des entreprises pleinement opérationnelles.' },
        { when: 'Après 2030', text: 'Nous ouvrons Finance, Logistics et Real Estate.' },
      ],
    },
    cardsTitle: 'Découvrez les pôles',
  },

  digital: {
    title: 'Opdark Digital World | Experts du monde numérique',
    description: 'La transformation numérique pour les entreprises et institutions africaines : IA, cloud, données, logiciels sur mesure et agritech, conçus par des ingénieurs africains.',
    hero: {
      eyebrow: 'Relance en février 2027',
      title: 'Experts du monde numérique.',
      sub: 'Nous aidons les entreprises et institutions africaines à travailler plus intelligemment grâce à la technologie, du premier tableur devenu trop petit jusqu’à l’IA déployée à grande échelle.',
      ctaPrimary: 'Lancer un projet',
      ctaSecondary: 'Nos services',
    },
    whatTitle: 'Ce que nous faisons',
    what: [
      { title: 'Transformation numérique', text: 'Nous étudions le fonctionnement actuel de votre activité et la faisons passer à des systèmes qui font gagner du temps, réduisent le gaspillage et vous montrent vos chiffres.' },
      { title: 'Logiciels et plateformes sur mesure', text: 'Applications web et mobiles, systèmes de gestion et API, conçus pour s’adapter à votre façon de travailler.' },
      { title: 'IA et données', text: 'Tableaux de bord, rapports et assistants IA qui répondent à vos questions à partir de vos propres données, en toute sécurité.' },
      { title: 'Cloud et infrastructure', text: 'Hébergement, migration, sécurité et assistance, pour que vos systèmes restent disponibles.' },
      { title: 'Agritech', text: 'Gestion d’exploitation, places de marché agricoles et outils de gestion de la main-d’œuvre pour les fermes africaines, éprouvés d’abord chez Opdark Farms.' },
    ],
    whoTitle: 'Qui nous servons',
    who: [
      'Les petites entreprises et entreprises en croissance à travers l’Afrique',
      'Écoles, églises, associations et institutions publiques',
      'Exploitations agricoles, coopératives et entreprises agroalimentaires',
    ],
    platformsTitle: 'Nos plateformes',
    platformsIntro: 'Nous développons aussi nos propres produits.',
    platforms: {
      agriErp: { title: 'Agri ERP', text: 'Gérez votre exploitation depuis un seul endroit : registres, stocks, main-d’œuvre et ventes, avec une place de marché pour vos produits.' },
      pos: { title: 'Point de vente', text: 'Vendez, encaissez et suivez vos stocks depuis une caisse simple, conçue pour les boutiques et petites entreprises africaines.' },
      rentals: { title: 'Location de logements', text: 'Trouvez, proposez et gérez des chambres et des logements à louer.' },
      savings: { title: 'Application d’épargne', text: 'Mettez de l’argent de côté pour vos objectifs, petit à petit.' },
    },
    processTitle: 'Notre méthode',
    process: [
      { title: 'Écouter', text: 'Nous apprenons à connaître votre activité et le problème qui mérite d’être résolu.' },
      { title: 'Concevoir', text: 'Nous proposons une solution, un calendrier et une estimation des coûts.' },
      { title: 'Bâtir', text: 'Nous livrons par petites étapes, pour que vous voyiez des progrès toutes les une à deux semaines.' },
      { title: 'Accompagner', text: 'Nous formons votre équipe et restons à vos côtés après le lancement.' },
    ],
    cta: { title: 'Dites-nous ce qui freine votre activité.', button: 'Réserver une consultation gratuite' },
  },

  farms: {
    title: 'Opdark Farms | Une alimentation saine sur chaque table',
    description: 'Opdark Farms produit de la nourriture et relie les agriculteurs aux marchés pour aider l’Afrique à se nourrir. Commandez des cultures et volailles fraîches, ou inscrivez-vous comme agriculteur.',
    hero: {
      eyebrow: 'En activité',
      title: 'Une alimentation saine sur chaque table.',
      sub: 'Nous produisons de la nourriture, relions les agriculteurs aux marchés et valorisons ce que l’Afrique produit, pour que notre continent puisse se nourrir lui-même.',
      ctaPrimary: 'Commander',
      ctaSecondary: 'Devenir partenaire',
    },
    whatTitle: 'Ce que nous faisons',
    what: {
      farm: { title: 'Nous cultivons.', text: 'Nous exploitons nos propres fermes, en commençant par le chou, le gingembre et le poivron du côté des cultures, et la volaille du côté de l’élevage, et nous continuons de grandir.' },
      connect: { title: 'Nous relions.', text: 'Nous mettons en relation agriculteurs et coopératives avec des acheteurs qui paient équitablement et à temps.' },
      process: { title: 'Nous transformons.', text: 'Nous transformons les produits bruts en produits qui se conservent plus longtemps et rapportent davantage.' },
    },
    produceTitle: 'Nos produits',
    produceIntro: 'Nos premiers produits : chou, gingembre et poivron issus de nos cultures, et volaille issue de notre élevage.',
    produce: [
      { name: 'Chou', kind: 'Cultures' },
      { name: 'Gingembre', kind: 'Cultures' },
      { name: 'Poivron', kind: 'Cultures' },
      { name: 'Volaille', kind: 'Élevage' },
    ],
    orderTitle: 'Comment commander',
    orderText: 'Achetez nos produits dans notre application de vente, disponible en 2027. En attendant son lancement, dites-nous ce dont vous avez besoin et nous vous répondrons.',
    orderTextNamed: 'Achetez nos produits dans l’application {app}, disponible en 2027. En attendant son lancement, dites-nous ce dont vous avez besoin et nous vous répondrons.',
    notifyButton: 'Me prévenir du lancement',
    getAppButton: 'Télécharger l’application',
    orderNowButton: 'Commander par message',
    buyersTitle: 'Pour les acheteurs',
    buyersText: 'Hôtels, restaurants, écoles, commerces et familles : dites-nous ce dont vous avez besoin chaque semaine et nous vous livrerons selon le calendrier convenu.',
    buyersButton: 'Demander un devis',
    farmersTitle: 'Pour les agriculteurs',
    farmersText: 'Grandissez avec nous. Nous vous offrons un débouché pour vos produits, des conseils pour de meilleurs rendements et, à mesure que notre plateforme se développe, des outils pour gérer votre exploitation. Les inscriptions des agriculteurs ouvrent fin janvier 2027.',
    farmersButton: 'Rejoindre la liste d’attente',
    whyText: 'L’Afrique possède certaines des meilleures terres agricoles du monde, et pourtant nous importons encore des aliments que nous pouvons produire. Opdark Farms existe pour changer cela, une ferme à la fois.',
    notifyFormTitle: 'Soyez le premier informé',
    notifyFormText: 'Laissez votre e-mail et nous vous préviendrons dès que l’application de vente sera disponible.',
    waitlistFormTitle: 'Liste d’attente des agriculteurs',
    waitlistFormText: 'Laissez vos coordonnées et nous vous contacterons à l’ouverture des inscriptions.',
    farmLocation: 'Où se trouve votre exploitation ? (ville, région)',
    whatYouGrow: 'Que cultivez-vous ou élevez-vous ?',
    join: 'Rejoindre la liste',
    notify: 'Me prévenir',
  },

  finance: {
    title: 'Opdark Finance | Votre argent, entre de bonnes mains',
    headline: 'Votre argent, entre de bonnes mains.',
    copy: 'Opdark Finance aidera les familles et les entreprises à épargner, payer et faire fructifier leur argent, grâce à des applications d’épargne et de paiement, des outils de trading et d’autres services financiers. Nous ne proposerons chaque service qu’avec l’agrément exigé par le régulateur de chaque pays, ou par l’intermédiaire d’un partenaire agréé.',
  },
  logistics: {
    title: 'Opdark Logistics | En sécurité et à l’heure, à chaque fois',
    headline: 'En sécurité et à l’heure, à chaque fois.',
    copy: 'Opdark Logistics transportera personnes et marchandises à travers l’Afrique : transport de passagers, transport routier, fret, entreposage et livraison du dernier kilomètre, avec la discipline sur laquelle nos clients peuvent compter.',
  },
  realEstate: {
    title: 'Opdark Real Estate | Bâtisseurs de communautés',
    headline: 'Bâtisseurs de communautés.',
    copy: 'Nous bâtirons des cités à l’africaine. Des cours partagées, une place communautaire à l’ombre d’un grand arbre, un marché, et des espaces pour les fêtes et les rassemblements, pour que les voisins se connaissent à nouveau. Et des logements au prix d’une famille moyenne, pas seulement de quelques-uns. Nous bâtirons aussi des hôtels et des sites touristiques conçus pour célébrer l’Afrique : son art, ses cultures et sa cuisine, pour que les visiteurs vivent le continent, et pas seulement le voient.',
  },
  futureArm: {
    updatesTitle: 'Soyez informé de l’ouverture',
    updatesText: 'Laissez votre e-mail et nous vous préviendrons de l’ouverture de ce pôle. Aucun service n’est encore proposé.',
    otherArms: 'Nos autres pôles',
  },

  foundation: {
    title: 'Fondation Opdark | Former les Bâtisseurs',
    description: 'La Fondation Opdark forme les futurs leaders de l’Afrique grâce à un travail politique non partisan, au patrimoine et aux arts, et à des parrainages.',
    hero: {
      eyebrow: 'À but non lucratif',
      title: 'Former les Bâtisseurs.',
      sub: 'Une fondation à but non lucratif et non partisane qui forme de jeunes Africains intègres, appelés à bâtir, diriger et servir.',
      ctaPrimary: 'Nos programmes',
      ctaSecondary: 'Rester en contact',
    },
    programmesTitle: 'Nos programmes',
    programmes: [
      { title: 'Policy Lab', text: 'Un think tank non partisan qui tient un répertoire public des problèmes nationaux et de solutions concrètes à l’intention des décideurs.' },
      { title: 'Fonds pour le patrimoine et la création', text: 'Un soutien à la musique, à l’art, au cinéma et au tourisme qui racontent l’Afrique par elle-même.' },
      { title: 'Parrainages et bourses', text: 'Un appui aux jeunes prometteurs pour étudier, bâtir et servir leur communauté.' },
    ],
    fundedTitle: 'Notre financement',
    fundedText: 'Nous sommes financés par les dons de particuliers, d’organisations et de la diaspora africaine, ainsi que par le soutien du Groupe Opdark.',
    promisesTitle: 'Nos engagements',
    promises: [
      { title: 'Uniquement de l’argent propre.', text: 'Nous n’acceptons aucun don assorti de conditions qui compromettraient nos valeurs ou notre vision.' },
      { title: 'Toujours non partisans.', text: 'Nous servons le pays, pas un parti.' },
      { title: 'Une séparation stricte avec le Groupe.', text: 'Un conseil indépendant, une politique de prévention des conflits d’intérêts, des comptes séparés et des audits annuels. Les dons ne profitent jamais aux entreprises d’Opdark.' },
    ],
    involvedTitle: 'S’impliquer',
    involved: [
      { title: 'Mentors', text: 'Accompagnez des jeunes dans nos programmes de parrainages et de bourses.' },
      { title: 'Experts', text: 'Apportez problèmes et solutions au Policy Lab.' },
      { title: 'Soutiens', text: 'Promettez votre soutien dès aujourd’hui ; nous vous contacterons quand nous pourrons recevoir des dons.' },
    ],
    pledgeTitle: 'Promettre votre soutien',
    pledgeText: 'Nous finalisons notre enregistrement en tant qu’organisation à but non lucratif. D’ici là, nous recueillons uniquement des promesses et des marques d’intérêt, pas de dons.',
    pledgeAs: 'Je souhaite aider en tant que',
    pledgeRoles: { mentor: 'Mentor', expert: 'Expert', supporter: 'Soutien' },
    pledgeButton: 'Promettre mon soutien',
  },

  careers: {
    title: 'Carrières | Devenez Bâtisseur',
    description: 'Rejoignez Opdark et bâtissez ce dont l’Afrique a besoin. Nous recherchons des personnes ambitieuses, intègres et responsables. Postes en télétravail d’abord, partout en Afrique.',
    hero: {
      eyebrow: 'Carrières',
      title: 'Devenez Bâtisseur.',
      sub: 'Nous n’embauchons pas des employés. Nous accueillons des Bâtisseurs : des personnes qui voient grand, s’approprient leur travail et livrent.',
      cta: 'Voir les postes',
    },
    meansTitle: 'Être Bâtisseur, c’est…',
    means: [
      { title: 'Jouer franc jeu.', text: 'De l’argent propre ou pas d’argent. Pas de raccourcis, pas de pots-de-vin, pas d’excuses.' },
      { title: 'Être partie prenante.', text: 'Si vous le voyez, vous en êtes responsable. Vous agissez sans attendre qu’on vous le demande et parlez quand quelque chose ne va pas, même si ce n’est pas « votre » travail.' },
      { title: 'Voir grand et livrer.', text: 'Vous relevez des défis audacieux et les menez à terme : dans les délais, bien du premier coup.' },
      { title: 'Partager ce que vous bâtissez.', text: 'Les Bâtisseurs qui vivent nos valeurs reçoivent une vraie part de ce qu’ils créent.' },
    ],
    howTitle: 'Notre façon de travailler',
    how: [
      'Flexible et en télétravail d’abord, avec des engagements clairs que chacun doit tenir.',
      'Un mentorat par des personnes qui ont bâti de vrais systèmes.',
      'Un travail qui compte pour les Africains ordinaires.',
    ],
    launchTitle: 'Conçu pour vous lancer',
    launchText: 'Nous ne nous attendons pas à ce que vous passiez des décennies chez Opdark. Nous attendons de vous que vous appreniez, grandissiez, et qu’un jour vous lanciez votre propre entreprise pour servir votre communauté avec intégrité. Pour nous, c’est une réussite.',
    pledgeTitle: 'L’engagement du Bâtisseur',
    pledge: [
      'Je suis un Bâtisseur Opdark.',
      'Je bâtis ce que je possède, et je possède ce que je bâtis.',
      'Ma parole m’engage, et mes mains sont propres.',
      'Je n’attends pas qu’on me le demande : si je le vois, j’en suis responsable.',
      'Je vois grand, et je livre ce que je promets, quand je le promets.',
      'Quand je quitte Opdark, je pars bâtir pour ma communauté et mon pays.',
    ],
    rolesTitle: 'Postes ouverts',
    noRoles: 'Aucun poste ouvert pour le moment. Envoyez-nous votre CV et dites-nous ce que vous bâtiriez.',
    sendCv: 'Envoyer votre CV',
    cvSubject: 'CV : ce que je bâtirais chez Opdark',
  },

  news: {
    title: 'Actualités | Opdark',
    description: 'Ce que nous bâtissons, ce que nous apprenons et où nous allons.',
    hero: {
      eyebrow: 'Actualités',
      title: 'Des nouvelles des Bâtisseurs.',
      sub: 'Ce que nous bâtissons, ce que nous apprenons et où nous allons.',
    },
    empty: 'D’autres récits bientôt. Abonnez-vous à notre lettre d’information pour être les premiers informés.',
  },

  contact: {
    title: 'Contacter Opdark',
    description: 'Dites-nous ce dont vous avez besoin et le bon pôle vous répondra.',
    hero: {
      eyebrow: 'Contact',
      title: 'Parlons-en.',
      sub: 'Dites-nous ce dont vous avez besoin et le bon pôle vous répondra sous {days} jours ouvrés.',
    },
    detailsTitle: 'Nous joindre',
    address: 'Adresse',
    email: 'E-mail',
    phone: 'Téléphone',
    whatsapp: 'WhatsApp',
    formTitle: 'Écrivez-nous',
    success: 'Merci. Nous avons bien reçu votre message et vous répondrons sous {days} jours ouvrés.',
  },

  privacy: {
    title: 'Politique de confidentialité | Opdark',
    heading: 'Politique de confidentialité',
    updated: 'Dernière mise à jour',
    sections: [
      { h: 'Qui sommes-nous', p: ['Ce site est exploité par Opdark, une société holding basée à Takoradi, au Ghana. Quand nous disons « nous », nous désignons Opdark et ses pôles. Nous respectons la loi ghanéenne sur la protection des données de 2012 (Act 843).'] },
      { h: 'Ce que nous collectons', p: ['Nous ne collectons que ce que vous choisissez de nous envoyer via ce site : vos nom, adresse e-mail, numéro de téléphone et le message que vous écrivez dans le formulaire de contact ; votre adresse e-mail lorsque vous vous abonnez à notre lettre d’information ou demandez à être informé d’un lancement ; et les informations que vous donnez lorsque vous rejoignez une liste d’attente, promettez votre soutien ou envoyez votre CV.', 'Nous n’utilisons ni cookies publicitaires ni pixels de suivi sur ce site.'] },
      { h: 'Pourquoi nous les collectons', p: ['Pour répondre à votre message, vous envoyer la lettre d’information ou les annonces que vous avez demandées, étudier votre candidature, ou vous contacter au sujet de votre promesse de soutien ou de votre inscription. Nous ne vendons pas vos informations et ne les utilisons pour rien que vous n’ayez demandé.'] },
      { h: 'Combien de temps nous les conservons', p: ['Nous conservons les messages et candidatures uniquement le temps nécessaire pour traiter votre demande. Les adresses de la lettre d’information sont conservées jusqu’à votre désabonnement, et chaque envoi vous indique comment le faire.'] },
      { h: 'Avec qui nous les partageons', p: ['Uniquement avec les services que nous utilisons pour faire fonctionner ce site et notre messagerie, et seulement pour qu’ils accomplissent cette tâche pour nous. Nous ne partageons rien avec personne d’autre, sauf si la loi l’exige.'] },
      { h: 'Vos droits', p: ['Vous pouvez à tout moment nous demander de vous montrer les informations que nous détenons à votre sujet, de les corriger ou de les supprimer. Écrivez-nous à l’adresse ci-dessous et nous donnerons suite à votre demande comme la loi l’exige.'] },
      { h: 'Contact', p: ['Pour toute question sur vos informations, écrivez-nous à'] },
    ],
  },

  terms: {
    title: 'Conditions d’utilisation | Opdark',
    heading: 'Conditions d’utilisation',
    updated: 'Dernière mise à jour',
    sections: [
      { h: 'Utilisation du site', p: ['En utilisant opdark.com, vous acceptez ces conditions. Si vous ne les acceptez pas, merci de ne pas utiliser le site.'] },
      { h: 'Notre contenu', p: ['Les textes, images, logos et la police Opdark Display présents sur ce site appartiennent à Opdark. Vous pouvez partager des liens vers nos pages et citer de courts passages en mentionnant la source, mais vous ne pouvez pas copier notre marque ni présenter notre contenu comme le vôtre.'] },
      { h: 'Informations sur ce site', p: ['Nous décrivons ce que nous bâtissons et nos projets aussi honnêtement que possible. Les projets peuvent évoluer, et les pôles indiqués « Après 2030 » ne proposent encore aucun service. Rien sur ce site ne constitue une offre de services financiers ou d’investissement.'] },
      { h: 'Liens vers d’autres sites', p: ['Lorsque nous renvoyons vers d’autres sites, nous ne sommes pas responsables de leur contenu ni de la manière dont ils traitent vos informations.'] },
      { h: 'Responsabilité', p: ['Nous fournissons ce site en l’état. Dans les limites permises par la loi, nous ne sommes pas responsables des pertes résultant de son utilisation.'] },
      { h: 'Droit applicable', p: ['Ces conditions sont régies par le droit de la République du Ghana.'] },
      { h: 'Contact', p: ['Une question sur ces conditions ? Écrivez-nous à'] },
    ],
  },

  notFound: {
    title: 'Cette page n’a pas encore été bâtie.',
    copy: 'Désolé, nous ne trouvons pas cette page. Retournez à l’accueil, ou dites-nous ce que vous cherchiez.',
    home: 'Accueil',
    contact: 'Nous contacter',
  },
};
