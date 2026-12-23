import type { Localized, RichText } from './types.ts';

interface Feature {
  tag: string;
  title: string;
  text: string;
  alt: string;
}

interface Screen {
  alt: string;
  title: string;
  text: string;
}

interface Faq {
  q: string;
  a: RichText;
}

interface Home {
  eyebrow: string;
  /** Before, highlighted word, after. */
  heroTitle: [string, string, string];
  lead: string;
  tryFirst: string;
  downloadNote: string;
  iosNote: string;
  installTitle: string;
  installSteps: string[];
  heroAlt: string;
  facts: string[];
  featuresEyebrow: string;
  featuresTitle: string;
  features: [Feature, Feature, Feature, Feature];
  categoriesEyebrow: string;
  categoriesTitle: string;
  categoryLabels: [string, string, string, string];
  screensEyebrow: string;
  screensTitle: string;
  screens: [Screen, Screen, Screen, Screen, Screen];
  faqEyebrow: string;
  faqTitle: string;
  faq: Faq[];
  cta: string;
}

export const home: Localized<Home> = {
  en: {
    eyebrow: 'Free on Android',
    heroTitle: ['Can you spot the ', 'flick', ' behind these emojis?'],
    lead: 'A few emojis, and it’s up to you to name the title. A movie, a show, a song, a book… Some jump right out at you, others will drive you up the wall.',
    tryFirst: 'Try before you install',
    downloadNote: 'For Android · latest version · no Google Play needed',
    iosNote: 'Emoji Quiz is only on Android for now. You can still try a puzzle right here.',
    installTitle: 'How do I install the APK?',
    installSteps: [
      'Download the file on your Android phone.',
      'Open it. If Android asks, allow your browser to install apps.',
      'Tap Install, then open Emoji Quiz.',
    ],
    heroAlt: 'Emoji Quiz puzzle screen: lion and crown emojis with letter tiles spelling THE LION',
    facts: ['650+ puzzles', '4 categories', 'A challenge every day', 'Light & dark mode'],
    featuresEyebrow: 'Why people come back',
    featuresTitle: 'It takes two minutes. And tomorrow, you’ll be back.',
    features: [
      {
        tag: 'Daily challenge',
        title: 'Every day, a fresh puzzle',
        text: 'You have until the countdown runs out to crack it. Get it right and you earn XP, and your streak lives on.',
        alt: 'Home screen with today’s challenge',
      },
      {
        tag: 'Streaks',
        title: 'It’d be a shame to stop now',
        text: 'The more days in a row you play, the longer your streak gets, with bonus XP at every milestone.',
        alt: 'Streak calendar showing a 26-day streak',
      },
      {
        tag: 'Badges & levels',
        title: 'Level up to Director’s Cut',
        text: 'Every right answer earns you XP. You level up and pick up badges along the way, like Week Warrior or Flawless.',
        alt: 'Result screen: The Lion King solved, Flawless badge unlocked',
      },
      {
        tag: 'Leaderboards',
        title: 'So, where do you rank?',
        text: 'See how you measure up against other players, this week or since day one. First place won’t come easy.',
        alt: 'Weekly leaderboard podium',
      },
    ],
    categoriesEyebrow: 'Something for everyone',
    categoriesTitle: 'Over 650 puzzles in four categories.',
    categoryLabels: ['Movies', 'TV shows', 'Music', 'Books'],
    screensEyebrow: 'Inside the app',
    screensTitle: 'Come take a peek.',
    screens: [
      { alt: 'Home screen', title: 'Today', text: 'Where you’re at, and today’s challenge' },
      { alt: 'Puzzle screen', title: 'The puzzle', text: 'Build the answer letter by letter' },
      { alt: 'Categories screen', title: 'Browse', text: 'Movies, TV, music, books' },
      { alt: 'Profile with badges', title: 'Your profile', text: 'Your stats and badges' },
      { alt: 'Puzzle screen in dark mode', title: 'Dark mode', text: 'For playing under the covers' },
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'You might be wondering…',
    faq: [
      {
        q: 'Is it really free?',
        a: 'Yep, really. Download it and play. There’s nothing to buy.',
      },
      {
        q: 'Do I have to sign up?',
        a: 'No email, no password: pick a username and an avatar, and you’re in. We give you a secret code. Keep it safe, because it’s how you get everything back if you switch phones.',
      },
      {
        q: 'What’s the daily challenge?',
        a: 'A new puzzle that lands on your home screen every day, with a countdown. Solve it to earn XP and keep your streak going.',
      },
      {
        q: 'What if I miss a day?',
        a: 'Your streak goes back to zero, but you keep your level, XP and badges. If you tend to forget, turn on the daily reminder at whatever time suits you.',
      },
      {
        q: 'What are the coins for?',
        a: 'Getting you unstuck. You trade them for hints: a letter, the category, the length of the answer… They aren’t worth any money, and you can absolutely solve puzzles without them.',
      },
      {
        q: 'I got a new phone. Did I lose everything?',
        a: ["Not if you have your secret code: enter it on the welcome screen and your profile comes right back. Stuck? ", { page: "support", label: "Drop us a line" }, "."],
      },
      {
        q: 'I installed the APK. Can I switch to Google Play later?',
        a: 'Yes, but save your secret code first (it’s in Profile). The Google Play version can’t install over the APK, because they aren’t signed the same way. Uninstall the APK, install the app from Google Play, then enter your code to get everything back.',
      },
      {
        q: 'How do I delete my account?',
        a: ["Delete it from your profile in the app, or email us if you no longer have the app. ", { page: "deleteAccount", label: "Here’s how it works" }, "."],
      },
    ],
    cta: 'So, shall we start that streak?',
  },
  fr: {
    eyebrow: 'Gratuit sur Android',
    heroTitle: ['Tu reconnais le ', 'film', ' derrière ces emojis ?'],
    lead: 'Quelques emojis, et à toi de trouver le titre. Un film, une série, une chanson, un livre… Certains sautent aux yeux, d’autres vont te rendre fou.',
    tryFirst: 'Essayer avant d’installer',
    downloadNote: 'Pour Android · dernière version · sans passer par Google Play',
    iosNote: 'Emoji Quiz n’existe que sur Android pour l’instant. Tu peux quand même tester une énigme ici.',
    installTitle: 'Comment installer l’APK ?',
    installSteps: [
      'Télécharge le fichier sur ton téléphone Android.',
      'Ouvre-le. Si Android te le demande, autorise ton navigateur à installer des applications.',
      'Touche « Installer », puis ouvre Emoji Quiz.',
    ],
    heroAlt: 'Écran d’énigme Emoji Quiz : emojis de lion et de couronne avec des tuiles de lettres formant LE ROI LION',
    facts: ['650+ énigmes', '4 catégories', 'Un défi tous les jours', 'Mode clair et sombre'],
    featuresEyebrow: 'Pourquoi on y retourne',
    featuresTitle: 'Ça prend deux minutes. Et demain, tu reviens.',
    features: [
      {
        tag: 'Défi du jour',
        title: 'Chaque jour, sa nouvelle énigme',
        text: 'Tu as jusqu’à la fin du compte à rebours pour la trouver. À la clé : de l’XP, et ta série qui continue.',
        alt: 'Écran d’accueil avec le défi du jour',
      },
      {
        tag: 'Séries',
        title: 'Ce serait dommage de s’arrêter là',
        text: 'Plus tu joues de jours d’affilée, plus ta série grimpe, avec de l’XP en bonus à chaque palier.',
        alt: 'Calendrier de série montrant une série de 26 jours',
      },
      {
        tag: 'Badges et niveaux',
        title: 'Monte jusqu’à « Réalisateur »',
        text: 'Chaque bonne réponse te rapporte de l’XP. Tu montes de niveau et tu ramasses des badges au passage, comme Guerrier de la semaine ou Sans faute.',
        alt: 'Écran de résultat : Le Roi Lion résolu, badge Sans faute débloqué',
      },
      {
        tag: 'Classements',
        title: 'Et toi, tu es combien ?',
        text: 'Compare-toi aux autres joueurs, sur la semaine ou depuis le tout début. La première place se mérite.',
        alt: 'Podium du classement de la semaine',
      },
    ],
    categoriesEyebrow: 'Chacun son truc',
    categoriesTitle: 'Plus de 650 énigmes, dans quatre catégories.',
    categoryLabels: ['Films', 'Séries TV', 'Musique', 'Livres'],
    screensEyebrow: 'Dans l’app',
    screensTitle: 'Viens jeter un œil.',
    screens: [
      { alt: 'Écran d’accueil', title: 'Aujourd’hui', text: 'Où tu en es, et le défi qui t’attend' },
      { alt: 'Écran d’énigme', title: 'L’énigme', text: 'Compose la réponse lettre par lettre' },
      { alt: 'Écran des catégories', title: 'Parcourir', text: 'Films, séries, musique, livres' },
      { alt: 'Profil avec badges', title: 'Ton profil', text: 'Tes stats et tes badges' },
      { alt: 'Écran d’énigme en mode sombre', title: 'Mode sombre', text: 'Pour jouer sous la couette' },
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Tu te demandes peut-être…',
    faq: [
      {
        q: 'C’est vraiment gratuit ?',
        a: 'Oui, vraiment. Tu télécharges, tu joues, et il n’y a rien à acheter.',
      },
      {
        q: 'Il faut créer un compte ?',
        a: 'Pas d’e-mail, pas de mot de passe : un pseudo, un avatar, et c’est parti. On te donne un code secret. Garde-le bien, c’est lui qui te permettra de tout retrouver si tu changes de téléphone.',
      },
      {
        q: 'C’est quoi, le défi du jour ?',
        a: 'Une nouvelle énigme qui arrive chaque jour sur l’écran d’accueil, avec un compte à rebours. Si tu la trouves, tu gagnes de l’XP et ta série continue.',
      },
      {
        q: 'Et si je rate un jour ?',
        a: 'Ta série repart de zéro, mais tu gardes ton niveau, ton XP et tes badges. Si tu as tendance à oublier, active le rappel quotidien à l’heure qui t’arrange.',
      },
      {
        q: 'Les pièces, ça sert à quoi ?',
        a: 'À te débloquer. Tu les échanges contre des indices : une lettre, la catégorie, la longueur de la réponse… Elles ne valent pas d’argent, et on peut très bien trouver sans.',
      },
      {
        q: 'J’ai changé de téléphone, j’ai tout perdu ?',
        a: ["Pas si tu as ton code secret : saisis-le sur l’écran de bienvenue et tu retrouves ton profil. Tu coinces ? ", { page: "support", label: "Écris-nous" }, "."],
      },
      {
        q: 'J’ai installé l’APK. Je pourrai passer à Google Play ?',
        a: 'Oui, mais note d’abord ton code secret (dans Profil). La version Google Play ne peut pas s’installer par-dessus l’APK, parce qu’elles ne sont pas signées pareil. Désinstalle l’APK, installe l’app depuis Google Play, puis entre ton code pour tout récupérer.',
      },
      {
        q: 'Comment je supprime mon compte ?',
        a: ["Supprime-le depuis ton profil dans l’application, ou écris-nous si tu ne l’as plus. ", { page: "deleteAccount", label: "On t’explique comment faire" }, "."],
      },
    ],
    cta: 'Allez, on commence ta série ?',
  },
};
