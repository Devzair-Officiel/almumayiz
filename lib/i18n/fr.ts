import type { Dictionary } from "./types";

const fr: Dictionary = {
  localeName: "Français", direction: "ltr",
  metadata: {
    title: "AL-MUMAYYIZ Chéchia : grossiste et fabricant en Égypte",
    description: "Chéchias pour homme en gros, fabriquées en Égypte par AL-MUMAYYIZ (Al Mumayiz). Prix d'usine et expédition à l'international.",
  },
  nav: { products: "Produits", factory: "Notre usine", why: "Pourquoi nous", faq: "FAQ", blog: "Blog", quote: "Demander un devis", about: "À propos" },
  topbar: "Commande minimum 100 pièces · Production en usine — Égypte",
  hero: {
    eyebrow: "Grossiste & fabricant de chéchias", before: "La chéchia ", accent: "en gros", after: ", directement de notre usine.",
    body: "AL-MUMAYYIZ fabrique et exporte des chéchias pour homme en grande quantité depuis l'Égypte. Qualité artisanale, capacité élevée et prix d'usine pour les professionnels.",
    quote: "Demander un devis en gros", whatsapp: "Discuter sur WhatsApp",
  },
  stats: [{ value: "20K+", label: "pièces / mois" }, { value: "100", label: "commande minimum" }, { value: "10", label: "pays livrés" }],
  markets: { title: "Nous livrons les professionnels du monde entier", items: ["France & Europe", "Maghreb", "Moyen-Orient & Golfe", "Afrique", "International"] },
  products: {
    eyebrow: "Notre gamme", title: "Chéchias tricotées, en gros", body: "Des modèles homme en maille de coton aux finitions brodées, disponibles en plusieurs coloris, tailles et quantités.", minimum: "Commande minimum : 100 pièces par modèle.",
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
    eyebrow: "Prix d'usine", title: "Tarifs de gros des chéchias", zonesLabel: "Zone de livraison", pieces: "{n} pièces",
    tier: "Votre palier", tierLine: "{quantity} : {total}", perUnit: "soit {price} la pièce", tierCta: "Demander ce devis",
    columns: { quantity: "Quantité", unit: "Prix / pièce", total: "Total", discount: "Remise" },
    zones: {
      europe: {
        tab: "Europe & Amérique", head: "Europe et Amérique · prix TTC · frais de transport en sus",
        body: "Plus la quantité est grande, plus le prix à la pièce baisse. Lots assortis en couleurs, modèles et tailles, ou composition à votre demande.",
        note: "Prix TTC, transport en plus. En France : de {deliveryMinNumber} à {deliveryMax} pour {deliveryMinQuantity} à {deliveryMaxQuantity} pièces, selon la quantité.",
      },
      cairo: {
        tab: "Retrait au Caire", head: "Retrait au Caire · en livres égyptiennes · sans frais de livraison",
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
    eyebrow: "Pourquoi AL-MUMAYYIZ", title: "Le partenaire de votre approvisionnement",
    items: [
      { title: "Capacité de production", body: "Une usine intégrée capable de produire en grands volumes et de tenir vos délais." },
      { title: "Prix d'usine", body: "Fabricant direct, sans intermédiaire, pour optimiser vos marges B2B." },
      { title: "Qualité constante", body: "Coton sélectionné et contrôle qualité à chaque étape de fabrication." },
      { title: "Export mondial", body: "Expédition en colis ou conteneur et accompagnement documentaire." },
      { title: "MOQ accessible", body: "À partir de 100 pièces pour tester un modèle avant de monter en volume." },
    ],
  },
  factory: {
    eyebrow: "Notre usine", title: "AL-MUMAYYIZ, fabriqué en Égypte", imageAlt: "Trois chéchias au crochet sur une table d'atelier", body: "Notre usine maîtrise toute la chaîne, du fil à la chéchia finie. Tricotage, broderie, contrôle qualité et conditionnement sont réunis sous un même toit.",
    stats: [{ value: "20K+", label: "pièces / mois" }, { value: "15+", label: "ans de savoir-faire" }, { value: "30+", label: "collaborateurs" }, { value: "10", label: "pays exportés" }],
  },
  seo: { title: "Votre grossiste en chéchia de confiance", body: "AL-MUMAYYIZ fournit boutiques, importateurs et distributeurs en chéchias homme tricotées. En tant que fabricant direct, nous garantissons qualité, capacité et régularité sur chaque commande en gros." },
  form: {
    title: "Demandez votre devis en gros", body: "Indiquez les modèles et quantités recherchés. Notre équipe étudiera votre demande.", response: "Réponse sous 24 à 48 h", direct: "Vous préférez parler directement ?", directBody: "Écrivez-nous sur WhatsApp pour une réponse rapide.", whatsapp: "Ouvrir WhatsApp",
    fields: { name: "Nom complet", company: "Société", country: "Pays", email: "E-mail", phone: "Téléphone / WhatsApp", product: "Modèle(s) souhaité(s)", quantity: "Quantité estimée", message: "Votre message" },
    productOptions: [{ value: "beige", label: "Chéchia beige" }, { value: "olive", label: "Chéchia olive" }, { value: "black", label: "Chéchia noire" }, { value: "mixed", label: "Assortiment de modèles" }],
    quantityOptions: [{ value: "100", label: "100 pièces" }, { value: "250", label: "250 pièces" }, { value: "500", label: "500 pièces" }, { value: "1000", label: "1 000 pièces" }, { value: "2500", label: "2 500 pièces" }, { value: "5000+", label: "5 000 pièces ou plus" }],
    selectPlaceholder: "Sélectionner", privacyNotice: "En envoyant ce formulaire, vous acceptez que vos informations soient utilisées pour traiter votre demande de devis.", privacyLink: "Politique de confidentialité",
    submit: "Envoyer la demande", pending: "Envoi en cours…", success: "Merci ! Votre demande a été enregistrée et envoyée.", error: "Impossible de traiter la demande.", errorValidation: "Vérifiez les champs obligatoires.", errorDatabase: "La demande n'a pas pu être enregistrée. Réessayez plus tard.", errorEmail: "La demande est enregistrée, mais l'e-mail n'a pas pu être envoyé. Nous la traiterons dès que possible.", errorCaptcha: "La vérification anti-robot a échoué. Actualisez-la puis réessayez.", errorRateLimit: "Trop de demandes ont été envoyées. Réessayez dans une heure.",
  },
  faq: { title: "Questions fréquentes", items: [
    { question: "Quelle est la commande minimum ?", answer: "La commande minimum est de 100 pièces par modèle." },
    { question: "Livrez-vous à l'international ?", answer: "Oui, nous exportons dans le monde entier avec les documents adaptés." },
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
      { title: "Qualité", body: "Un coton sélectionné et un contrôle à chaque étape pour une finition irréprochable sur chaque pièce." },
      { title: "Capacité", body: "Une usine intégrée, dimensionnée pour les commandes en gros et le respect de vos délais." },
      { title: "Confiance", body: "Un partenaire B2B fiable, transparent et engagé sur le long terme." },
    ],
    ctaTitle: "Travaillons ensemble", ctaSub: "Vous cherchez un fournisseur fiable de chéchia en gros ? Parlons de votre projet et recevez votre devis.",
  },
};

export default fr;
