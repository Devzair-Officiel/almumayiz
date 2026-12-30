import type { Dictionary } from "./types";

const fr: Dictionary = {
  localeName: "Français", direction: "ltr",
  metadata: {
    title: "AL-MUMAYYIZ Chéchia : grossiste et fabricant en Égypte",
    description: "Chéchias pour homme fabriquées en Égypte par AL-MUMAYYIZ (Al Mumayiz). En gros dès 50 pièces, au détail en France dès 1 pièce.",
  },
  nav: {
    home: "Accueil", collection: "Collection", wholesale: "Tarifs de gros", retail: "Au détail", blog: "Blog", quote: "Demander un devis", about: "À propos",
    menu: "Menu principal", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu", quickActions: "Actions rapides", barWholesale: "Tarifs gros", barRetail: "Détail",
  },
  topbar: ["Stock en France et en Égypte", "Gros dès 50 pièces", "Détail en France dès 1 pièce", "Devis sous 24 à 48 h"],
  hero: {
    eyebrow: "Grossiste & fabricant de chéchias", before: "La chéchia ", accent: "en gros", after: ", directement de notre usine.",
    body: "AL-MUMAYYIZ fabrique et exporte des chéchias pour homme en grande quantité depuis l'Égypte. Qualité artisanale, capacité élevée et prix d'usine pour les professionnels. Stock en France et en Égypte, vente au détail en France.",
    wholesale: "Tarifs de gros", retail: "Acheter au détail", priceLine: "En gros dès {wholesaleFrom} · au détail dès {retailFrom} la pièce, TTC",
    quote: "Demander un devis en gros", quoteShort: "Devis en gros", whatsapp: "Discuter sur WhatsApp",
  },
  stats: [{ value: "20K+", label: "pièces par mois" }, { value: "50", label: "pièces minimum en gros" }, { value: "15+", label: "ans de savoir-faire" }, { value: "10", label: "pays livrés" }],
  markets: { title: "Nous livrons les professionnels du monde entier", items: ["France & Europe", "Maghreb", "Moyen-Orient & Golfe", "Afrique", "International"] },
  products: {
    eyebrow: "Notre gamme", title: "Chéchias tricotées, en gros",
    names: {
      "chechia-bandeau-bleu-marine": "Bleu marine",
      "chechia-crochet-beige": "Beige",
      "chechia-bandeau-beige-noir": "Beige et noir",
      "chechia-crochet-marine": "Marine",
      "chechia-bandeau-bordeaux": "Bordeaux",
      "chechia-crochet-noir": "Noir",
      "chechia-bandeau-blanc": "Blanc",
      "chechia-crochet-olive": "Olive",
      "chechia-bandeau-olive-noir": "Olive et noir",
      "chechia-crochet-taupe": "Taupe",
      "chechia-bandeau-blanc-beige": "Blanc et beige",
      "chechia-crochet-marron": "Marron",
      "chechia-bandeau-gris-clair": "Gris clair",
      "chechia-crochet-blanc": "Blanc",
      "chechia-bandeau-anthracite": "Anthracite",
      "chechia-bandeau-noir-uni": "Noir uni",
      "chechia-bandeau-blanc-noir": "Blanc et noir",
      "chechia-bandeau-ecru": "Écru",
      "chechia-bandeau-olive-anthracite": "Olive et anthracite",
      "chechia-bandeau-noir-brode": "Noir brodé",
    },
    ranges: { bandeau: "Avec bandeau", crochet: "Tout crochet" },
    filterAll: "Tous", filtersLabel: "Filtrer les modèles", showAll: "Voir tous les modèles", showLess: "Réduire",
    alts: { bandeau: "Chéchia homme à bandeau, coloris {name}", crochet: "Chéchia homme au crochet, coloris {name}" },
  },
  pricing: {
    eyebrow: "Prix d'usine", title: "Tarifs de gros des chéchias", zonesLabel: "Choisissez votre destination", pieces: "{n} pièces",
    tier: "Votre palier", tierLine: "{quantity} : {total}", perUnit: "soit {price} la pièce", tierCta: "Demander ce devis",
    columns: { quantity: "Quantité", unit: "Prix / pièce", total: "Total", discount: "Remise" },
    zones: {
      europe: {
        tab: "Europe & Amérique", name: "Europe et Amérique", head: "Europe et Amérique · prix TTC · frais de transport en sus",
        body: "Plus la quantité est grande, plus le prix à la pièce baisse. Lots assortis en couleurs, modèles et tailles, ou composition à votre demande.",
        note: "Prix TTC, transport en plus. En France : de {deliveryMinNumber} à {deliveryMax} pour {deliveryMinQuantity} à {deliveryMaxQuantity} pièces, selon la quantité.",
      },
      cairo: {
        tab: "Retrait au Caire", name: "Retrait au Caire", head: "Retrait au Caire · en livres égyptiennes · sans frais de livraison",
        body: "Vous récupérez la commande sur place, au Caire. À partir de 100 pièces, en lots assortis ou à votre demande.",
        note: "Retrait sur place uniquement.",
      },
      quote: {
        tab: "Afrique & Moyen-Orient", head: "Afrique et Moyen-Orient", body: "Le tarif dépend de la destination et de la quantité.",
        cardTitle: "Tarif sur devis", cardBody: "Indiquez le pays, la quantité et les modèles.", cta: "Demander un devis",
      },
    },
  },
  retail: {
    eyebrow: "Particuliers en France", title: "La chéchia au détail",
    body: "De 1 à 49 pièces. Prix TTC. Livraison en France : {retailDelivery}. Commande par WhatsApp ou par le formulaire.",
    cta: "Commander sur WhatsApp", ranges: ["De {min} à {max} pièces", "De {min} à {max} pièces"], unit: "la pièce, TTC",
  },
  why: {
    title: "Le partenaire de votre approvisionnement",
    items: [
      { title: "Capacité de production", body: "Une usine intégrée capable de produire en grands volumes et de tenir vos délais." },
      { title: "Prix d'usine", body: "Fabricant direct, sans intermédiaire, pour optimiser vos marges." },
      { title: "Qualité constante", body: "Contrôle qualité à chaque étape de fabrication." },
      { title: "Export mondial", body: "Stock en France et en Égypte. Expédition en colis ou conteneur, avec les documents." },
      { title: "Minimum accessible", body: "Dès 50 pièces en gros, et à l'unité en France." },
    ],
  },
  factory: {
    title: "Fabriqué en Égypte", imageAlt: "Trois chéchias au crochet sur une table d'atelier", body: "Notre usine maîtrise toute la chaîne, du fil à la chéchia finie. Tricotage, broderie, contrôle qualité et conditionnement sont réunis sous un même toit.",
    stats: [{ value: "20K+", label: "pièces / mois" }, { value: "15+", label: "ans de savoir-faire" }, { value: "30+", label: "collaborateurs" }, { value: "10", label: "pays exportés" }],
  },
  seo: { title: "Votre grossiste en chéchia de confiance", body: "AL-MUMAYYIZ fournit boutiques, importateurs et distributeurs en chéchias homme tricotées. En tant que fabricant direct, nous garantissons qualité, capacité et régularité sur chaque commande en gros." },
  form: {
    title: "Commande ou devis", body: "Indiquez les modèles et quantités recherchés. Réponse sous 24 à 48 h.",
    fields: { name: "Nom complet", company: "Société", country: "Pays", email: "E-mail", phone: "Téléphone / WhatsApp", product: "Modèle souhaité", quantity: "Quantité", delivery: "Livraison ou retrait", message: "Votre message" },
    productOptions: { band: "Avec bandeau", crochet: "Tout crochet (Al Baraka)", mixed: "Assortiment" },
    quantityOptions: { "1-9": "1 à 9 pièces (détail)", "10-49": "10 à 49 pièces (détail)", "50": "50 pièces", "100": "100 pièces", "200": "200 pièces", "250": "250 pièces (retrait au Caire)", "500": "500 pièces", "1000": "1 000 pièces", "1000+": "Plus de 1 000 pièces" },
    deliveryOptions: { france: "Livraison en France", "europe-americas": "Livraison en Europe ou Amérique", cairo: "Retrait au Caire", "africa-middle-east": "Afrique ou Moyen-Orient (sur devis)" },
    selectPlaceholder: "Sélectionner", privacyNotice: "En envoyant ce formulaire, vous acceptez que vos informations soient utilisées pour traiter votre commande ou votre demande de devis.", privacyLink: "Politique de confidentialité",
    submit: "Envoyer la demande", pending: "Envoi en cours…", success: "Merci ! Votre demande a été enregistrée et envoyée.", error: "Impossible de traiter la demande.", errorValidation: "Vérifiez les champs obligatoires.", errorDatabase: "La demande n'a pas pu être enregistrée. Réessayez plus tard.", errorEmail: "La demande est enregistrée, mais l'e-mail n'a pas pu être envoyé. Nous la traiterons dès que possible.", errorCaptcha: "La vérification anti-robot a échoué. Actualisez-la puis réessayez.", errorRateLimit: "Trop de demandes ont été envoyées. Réessayez dans une heure.",
  },
  faq: { title: "Questions fréquentes", items: [
    { question: "Quelle est la commande minimum ?", answer: "Au détail en France, dès 1 pièce. En gros, dès 50 pièces, en lot assorti (couleurs, modèles, tailles) ou selon votre demande." },
    { question: "Livrez-vous à l'international ?", answer: "Oui. Europe et Amérique : tarifs de gros affichés, plus le transport. Afrique et Moyen-Orient : sur devis. Retrait possible au Caire." },
    { question: "D'où partent les commandes ?", answer: "De notre stock en France ou en Égypte, selon la disponibilité et la destination." },
    { question: "Quels sont les délais de production ?", answer: "Ils varient selon le volume et sont confirmés avec le devis." },
  ] },
  footer: { tagline: "Fabricant & grossiste de chéchias, basé en Égypte.", rights: "Tous droits réservés.", legal: "Mentions légales", privacy: "Confidentialité" },
  about: {
    eyebrow: "À propos d'AL-MUMAYYIZ", title: "Le spécialiste de la chéchia en gros",
    sub: "AL-MUMAYYIZ est un fabricant et grossiste de chéchias pour homme, basé en Égypte. Nous fournissons grossistes, détaillants et distributeurs partout dans le monde, directement depuis notre usine.",
    storyEyebrow: "Notre histoire", storyTitle: "Du fil à la chéchia, sous un même toit",
    storyP1: "Spécialisés dans la chéchia depuis nos débuts, nous avons bâti une usine intégrée en Égypte qui maîtrise chaque étape : tricotage, broderie, contrôle qualité et conditionnement.",
    storyP2: "Cette maîtrise complète nous permet d'offrir des prix d'usine, une qualité constante et une capacité de production adaptée aux commandes en gros, du premier carton jusqu'au conteneur.",
    mission: "Offrir aux professionnels une chéchia de qualité, en grande quantité et à prix juste, directement du fabricant.",
    valuesEyebrow: "Nos valeurs", valuesTitle: "Ce qui nous guide",
    values: [
      { title: "Qualité", body: "Un contrôle à chaque étape pour une finition irréprochable sur chaque pièce." },
      { title: "Capacité", body: "Une usine intégrée, dimensionnée pour les commandes en gros et le respect de vos délais." },
      { title: "Confiance", body: "Un partenaire B2B fiable, transparent et engagé sur le long terme." },
    ],
    ctaTitle: "Travaillons ensemble", ctaSub: "Vous cherchez un fournisseur fiable de chéchia en gros ? Parlons de votre projet et recevez votre devis.",
  },
};

export default fr;
