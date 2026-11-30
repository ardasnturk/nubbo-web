import type { BaseDictionary } from "./types";

export const fr: BaseDictionary = {
  meta: {
    title: "{app} – Jeux, histoires et sons pour dormir pour enfants, sur iPhone et iPad",
    description:
      "{app} est une appli calme et sans pub pour les enfants de 2 à 10 ans : 14 jeux de réflexion, 52 histoires lues à voix haute, des histoires du soir, des berceuses et de vrais sons pour dormir, un coin des questions et une fabrique à histoires IA. Six langues, un mode enfant verrouillé, et tout reste sur votre appareil.",
  },
  nav: {
    features: "Fonctionnalités",
    games: "Jeux",
    stories: "Histoires",
    sleep: "Dodo",
    pro: "Pro",
    privacy: "Sécurité",
    faq: "FAQ",
    download: "Télécharger",
    comingSoon: "Bientôt disponible",
    language: "Langue",
    menu: "Menu",
    skip: "Aller au contenu",
  },
  appStore: { small: "Télécharger dans l’", large: "App Store", soonSmall: "Bientôt dans l’", soonLarge: "App Store" },
  footer: {
    tagline: "Des jeux, des histoires et des sons pour dormir pour les enfants de 2 à 10 ans, avec Nubbo, le chiot-nuage. Pas de pub, pas de compte, pas de pistage.",
    product: "Produit",
    legal: "Informations légales",
    privacy: "Politique de confidentialité",
    terms: "Conditions d’utilisation",
    support: "Assistance",
    rights: "Tous droits réservés.",
    trademarks: "Apple, iPhone, iPad, Face ID, Apple Intelligence et App Store sont des marques d’Apple Inc.",
  },
  legal: {
    updated: "Dernière mise à jour : 28 novembre 2026",
    back: "Retour à l’accueil",
    privacyTitle: "Politique de confidentialité",
    privacyIntro:
      "La présente politique explique comment l’application {app} pour iPhone et iPad (« {app} », « l’application »), développée par {developer}, traite les informations. {app} s’adresse aux enfants de 2 à 10 ans et aux adultes qui s’en occupent. En bref : tout ce qui concerne vos enfants reste sur votre appareil. L’application n’a ni compte, ni publicité, ni outil d’analyse, ni pistage, et le développeur n’exploite aucun serveur. Des informations ne quittent l’appareil que pour les achats de {app} Pro et lorsqu’un adulte télécharge la voix naturelle facultative.",
    privacySections: [
      {
        title: "1. Données collectées",
        paragraphs: [
          "Le développeur ne collecte ni ne reçoit aucune donnée personnelle, ni des enfants ni des adultes. {app} n’a pas d’inscription, pas de comptes utilisateur, pas de publicité, pas d’outil d’analyse ni de pistage, et n’utilise pas l’identifiant publicitaire.",
          "Ce que vous saisissez dans l’application reste dans une base de données sur votre appareil : le prénom ou le surnom de chaque enfant, son âge et son avatar, ce à quoi il a joué, ce qu’il a lu et écouté, ses autocollants, ses dessins, ses histoires enregistrées et les règles que vous fixez (limites quotidiennes, heure du coucher, mondes accessibles). Le code parental est stocké uniquement sous forme de hachage salé dans le trousseau (Keychain) de l’appareil. Face ID est géré par iOS ; {app} n’a jamais accès à vos données faciales.",
        ],
      },
      {
        title: "2. Confidentialité des enfants",
        paragraphs: [
          "{app} figure dans la catégorie Enfants de l’App Store. Les enfants ne peuvent rien acheter, ni ouvrir de liens, ni modifier les réglages, ni quitter le mode enfant : tout cela se trouve dans l’espace parents, protégé par Face ID ou le code parental. La partie destinée aux enfants ne comporte ni chat, ni partage, ni fonction sociale, ni lien vers l’extérieur de l’application.",
          "Comme nous ne collectons aucune information personnelle auprès des enfants, nous n’avons rien à partager, à vendre ni à supprimer. Un parent peut à tout moment supprimer un enfant et toute sa progression dans l’espace parents.",
        ],
      },
      {
        title: "3. Apple Intelligence",
        paragraphs: [
          "Sur les appareils compatibles avec Apple Intelligence, les nouvelles histoires de la Fabrique à histoires et les réponses de « Pourquoi, {app} ? » peuvent être rédigées par le modèle d’Apple qui fonctionne sur l’appareil. Les choix et les questions de l’enfant sont traités sur l’appareil et ne sont envoyés ni au développeur ni à qui que ce soit d’autre. La saisie libre de questions est désactivée, sauf si un adulte l’active. Tout ce que rédige le modèle passe par un filtre de sécurité pour enfants sur l’appareil ; sur les autres appareils, l’application utilise son propre livre d’histoires hors ligne.",
        ],
      },
      {
        title: "4. Voix naturelle",
        paragraphs: [
          "{app} peut lire à voix haute avec les voix intégrées de l’iPhone ou avec une voix naturelle facultative. Si un adulte télécharge la voix naturelle, l’application télécharge un fichier de modèle vocal public depuis GitHub (github.com), où le projet k2-fsa/sherpa-onnx le publie. Aucune information vous concernant, vous ou vos enfants, n’est envoyée avec cette requête ; comme pour tout téléchargement, GitHub peut voir votre adresse IP. La voix est générée sur votre appareil.",
        ],
      },
      {
        title: "5. Achats et RevenueCat",
        paragraphs: [
          "{app} Pro est proposé sous forme d’achat intégré : un abonnement mensuel ou annuel à renouvellement automatique, ou un achat unique à vie. Les achats sont traités par Apple via votre compte Apple ; le développeur ne reçoit jamais vos informations de paiement.",
          "Pour savoir si Pro est actif, l’application utilise RevenueCat, un service d’achat tiers. RevenueCat reçoit les informations d’achat et de transaction ainsi qu’un identifiant utilisateur anonyme propre à l’application. Il ne reçoit ni noms, ni âges, ni ce que font vos enfants dans l’application, ni rien d’autre de ce que vous saisissez, et il n’est utilisé ni à des fins publicitaires ni pour du pistage. Politique de confidentialité de RevenueCat : https://www.revenuecat.com/privacy",
          "Les essais gratuits de chaque monde sont comptabilisés sur votre appareil.",
        ],
      },
      {
        title: "6. Sauvegardes et suppression des données",
        paragraphs: [
          "{app} n’utilise pas la synchronisation iCloud. Comme pour les autres applications, ses données peuvent être incluses dans les sauvegardes iCloud ou sur ordinateur de votre appareil, si vous les avez activées ; ces sauvegardes sont gérées par Apple.",
          "Dans l’espace parents, vous pouvez supprimer un enfant avec toute sa progression, supprimer la voix téléchargée ou effacer toutes les données (tous les enfants, leur progression, leurs histoires et leurs dessins, ainsi que le code). Supprimer l’application efface aussi tout ce qu’elle a enregistré sur votre appareil. Les abonnements se gèrent et se résilient dans les réglages de votre compte Apple.",
        ],
      },
      {
        title: "7. Modifications et contact",
        paragraphs: ["Si cette politique change, nous mettrons à jour cette page et la date ci-dessus. Des questions ? Écrivez-nous à {email}."],
      },
    ],
    termsTitle: "Conditions d’utilisation",
    termsIntro:
      "La licence d’utilisation de {app} vous est concédée en vertu du Contrat de licence de l’utilisateur final (CLUF) standard d’Apple pour les applications sous licence, ainsi que des conditions ci-dessous, y compris les restrictions d’utilisation du modèle de voix naturelle.",
    termsSections: [
      {
        title: "1. Licence",
        paragraphs: ["Votre utilisation de {app} est régie par le CLUF standard d’Apple : https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"],
      },
      {
        title: "2. {app} Pro, abonnements et achats",
        paragraphs: [
          "Chaque monde (Jeux, Histoires, Créer, Curiosité et Dodo) peut être essayé gratuitement trois fois sur chaque appareil. {app} Pro débloque tout : tous les jeux et tous les niveaux, toute la bibliothèque d’histoires, la Fabrique à histoires, tous les sons pour dormir et toutes les berceuses.",
          "Pro est disponible sous forme d’abonnement mensuel ou annuel à renouvellement automatique, ou d’achat unique à vie. L’abonnement annuel peut commencer par une semaine gratuite. Le prix de chaque offre est affiché dans l’application avant l’achat, et le paiement est prélevé sur votre compte Apple lorsque vous confirmez. Toute partie inutilisée d’un essai gratuit prend fin lorsque vous souscrivez un abonnement.",
          "Les abonnements se renouvellent automatiquement à la fin de chaque période jusqu’à leur résiliation. Pour ne pas être facturé pour la période suivante, résiliez au moins 24 heures avant sa fin, dans les réglages de votre compte Apple. Supprimer l’application ne résilie pas l’abonnement. Les remboursements sont gérés par Apple. Dans l’espace parents, « Restaurer les achats » rétablit Pro sur un appareil connecté au même compte Apple.",
        ],
      },
      {
        title: "3. À l’attention des adultes",
        paragraphs: [
          "{app} est conçu pour être utilisé par des enfants en présence d’un adulte. Ce sont les adultes qui décident quels mondes sont ouverts, combien de temps et à quel moment un enfant peut jouer, et si les fonctionnalités d’IA sont activées. Les réponses et les histoires sont écrites pour les enfants et simplifiées ; elles ne constituent pas des conseils médicaux, de sécurité ou pédagogiques. Les histoires et les réponses créées avec Apple Intelligence sont générées et filtrées sur l’appareil, mais peuvent tout de même contenir des erreurs.",
        ],
      },
      {
        title: "4. Voix naturelle et licence",
        paragraphs: [
          "La voix naturelle facultative est produite par un modèle d’IA, Supertonic 3 de Supertone Inc., exécuté sur votre appareil avec sherpa-onnx. La voix est générée par ordinateur ; il ne s’agit pas de l’enregistrement d’une personne. Le modèle est distribué sous la licence BigScience OpenRAIL-M, et l’utilisation que vous en faites via {app} est soumise à cette licence, y compris à ses restrictions d’utilisation. Une copie complète de la licence figure dans l’application, sous Parents › À propos et confidentialité.",
          "En vertu de ces restrictions, vous ne pouvez pas utiliser le modèle ni ce qu’il produit : d’une manière qui enfreint la législation applicable ; pour exploiter des mineurs ou leur nuire, ou tenter de les exploiter ou de leur nuire ; pour générer ou diffuser des informations dont la fausseté est vérifiable et qui visent à nuire à autrui ; pour générer ou diffuser des informations personnelles susceptibles d’être utilisées pour nuire à une personne ; pour diffamer, dénigrer ou harceler autrui ; pour des décisions entièrement automatisées qui affectent défavorablement les droits légaux d’une personne ou créent des obligations contraignantes ; pour discriminer des personnes ou leur nuire en raison de leur comportement social ou de leurs caractéristiques personnelles ; pour exploiter les vulnérabilités d’un groupe particulier de personnes, en raison de son âge ou de ses caractéristiques sociales, physiques ou mentales, d’une manière qui cause un préjudice ; pour discriminer sur la base de caractéristiques protégées par la loi ; pour fournir des conseils médicaux ou interpréter des résultats médicaux ; ou pour générer ou diffuser des informations destinées à être utilisées dans l’administration de la justice, par les forces de l’ordre ou dans les procédures d’immigration ou d’asile.",
        ],
      },
      {
        title: "5. Contenus et crédits",
        paragraphs: [
          "Les jeux, les histoires de Nubbo et les réponses de Curiosité ont été écrits pour {app}. Les contes classiques sont des histoires du domaine public (des frères Grimm, de Hans Christian Andersen, d’Ésope et des contes populaires de nombreux pays) racontées à nouveau pour les petits, avec de nouvelles illustrations. Les albums du monde entier sont sous licence libre CC BY 4.0 et ont été adaptés et traduits pour {app} ; chaque livre indique ses auteurs, ses illustrateurs et sa source. Les films nature de l’heure du repas utilisent des photos du domaine public ou sous licence libre, créditées dans l’app. Les berceuses et les chansons sont des mélodies traditionnelles du domaine public arrangées pour l’app et jouées avec des instruments échantillonnés sous licence libre (GeneralUser GS). Les sons de la nature sont des enregistrements publiés sous la dédicace au domaine public CC0. Tous les crédits figurent dans l’app, dans Parents › À propos et confidentialité › Crédits des histoires, photos et musiques.",
        ],
      },
      { title: "6. Contact", paragraphs: ["Questions sur les présentes conditions : {email}."] },
    ],
  },
  support: {
    title: "Assistance",
    intro: "Quelque chose ne fonctionne pas, ou vous avez une idée pour rendre {app} encore mieux pour votre famille ? Écrivez-nous, nous serons ravis de vous lire.",
    emailLabel: "Nous écrire",
    emailHint: "Si vous signalez un problème, merci d’indiquer le modèle de votre appareil, la version d’iOS et la tranche d’âge de votre enfant.",
    topics: [
      { title: "Quitter le mode enfant", text: "Touchez le cadenas en haut de l’écran d’accueil de l’enfant, puis utilisez Face ID ou votre code parental. Les enfants ne peuvent pas quitter le mode enfant seuls, même après avoir fermé l’application ou redémarré l’appareil." },
      { title: "Code parental oublié", text: "Après plusieurs essais erronés, l’application attend un moment avant d’autoriser le suivant. Si Face ID est configuré, vous pouvez l’utiliser à la place, puis choisir un nouveau code dans Parents › Sécurité." },
      { title: "Garder mon enfant dans l’application", text: "Une application ne peut pas bloquer seule le geste d’accueil. Activez l’Accès guidé dans l’app Réglages › Accessibilité, puis appuyez trois fois sur le bouton latéral dans {app}. Les étapes sont détaillées dans Parents › Sécurité." },
      { title: "Ajouter un autre enfant", text: "Ouvrez Parents et ajoutez un enfant avec son prénom et son âge. {app} choisit les jeux, les histoires et la difficulté en fonction de l’âge de chaque enfant." },
      { title: "Limites de temps et heure du coucher", text: "Définissez une limite quotidienne et une heure du coucher pour chaque enfant dans Parents › l’enfant › Règles. Quand le temps est écoulé, Nubbo dit gentiment au revoir et les mondes restent fermés jusqu’au lendemain ou jusqu’à ce que vous les déverrouilliez." },
      { title: "La voix naturelle", text: "Téléchargez-la une fois dans Parents › Réglages › La voix de Nubbo. Elle fonctionne ensuite sans connexion. Tant qu’elle n’est pas téléchargée, {app} lit avec la voix de l’appareil." },
      { title: "La Fabrique à histoires sans Apple Intelligence", text: "Sur les appareils sans Apple Intelligence, ou dans une langue qu’Apple Intelligence ne prend pas encore en charge, la Fabrique à histoires crée ses histoires à partir du livre d’histoires hors ligne de Nubbo, écrit à la main." },
      { title: "Les sons continuent de jouer", text: "Les sons pour dormir et les berceuses continuent de jouer quand l’écran se verrouille. Réglez un minuteur de sommeil dans le monde Dodo pour qu’ils s’arrêtent en douceur d’eux-mêmes." },
      { title: "Restaurer les achats", text: "Dans Parents › {app} Pro, touchez « Restaurer les achats » en étant connecté au compte Apple avec lequel vous avez acheté Pro." },
      { title: "Gérer ou résilier un abonnement", text: "Ouvrez l’app Réglages › votre nom › Abonnements. Supprimer l’application ne résilie pas l’abonnement. Pour un remboursement, contactez Apple." },
    ],
  },
};
