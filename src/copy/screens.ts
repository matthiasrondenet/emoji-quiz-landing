import type { Localized } from './types.ts';

interface Badge {
  emoji: string;
  name: string;
  text: string;
}

interface ScreensCopy {
  /** Bottom tab labels: home, browse, ranks, you. */
  tabs: [string, string, string, string];
  home: {
    greeting: string;
    name: string;
    level: string;
    challenge: string;
    challengeText: string;
    play: string;
    pick: string;
    seeAll: string;
    solved: (done: number, total: number) => string;
    categories: [string, string, string, string];
  };
  puzzle: {
    guess: string;
    category: string;
    level: string;
    difficulty: string;
    /** Solved words, then the word still to find. */
    solvedWords: string[];
    missing: string;
    lengths: string;
    keys: string[];
    keysDark: string[];
    hint: string;
    skip: string;
    submit: string;
  };
  browse: {
    eyebrow: string;
    title: string;
    subtitle: string;
    search: string;
    solved: (done: number, total: number) => string;
    categories: [string, string, string, string];
    tags: [string[], string[], string[], string[]];
  };
  profile: {
    name: string;
    level: string;
    stats: [string, string, string, string];
    streakValue: string;
    next: string;
    toGo: string;
    badges: string;
    earned: string;
    badgeList: Badge[];
    statsTitle: string;
    bestStreak: string;
    bestStreakValue: string;
    hintFree: string;
  };
  result: {
    kicker: string;
    title: string;
    meta: string;
    solvedIn: string;
    stats: [string, string, string];
    streakValue: string;
    badgeKicker: string;
    badge: string;
    badgeText: string;
    next: string;
    share: string;
  };
  streak: {
    label: string;
    month: string;
    weekdays: string[];
    rewards: string;
    reward: { n: number; title: string; day: string; icon: string }[];
  };
  ranks: {
    eyebrow: string;
    title: string;
    tabs: [string, string, string];
    you: string;
  };
}

export const screens: Localized<ScreensCopy> = {
  en: {
    tabs: ['Home', 'Browse', 'Ranks', 'You'],
    home: {
      greeting: 'Good evening',
      name: 'Alex',
      level: 'Level 24 · Director’s Cut',
      challenge: 'Today’s challenge',
      challengeText: 'A hard one today. +150 XP bonus if you nail it first try.',
      play: 'Play now →',
      pick: 'Pick a category',
      seeAll: 'See all →',
      solved: (done, total) => `${done}/${total} solved`,
      categories: ['Movies', 'TV Shows', 'Music', 'Books'],
    },
    puzzle: {
      guess: 'Guess the movie',
      category: 'Movie',
      level: 'Level 24',
      difficulty: 'Hard',
      solvedWords: ['THE', 'LION'],
      missing: 'KING',
      lengths: '3 · 4 · 4 letters',
      keys: ['L', 'E', 'N', 'O', 'G', 'K', 'T', 'N', 'U', 'I', 'I', 'H'],
      keysDark: ['O', 'H', 'I', 'E', 'T', 'L', 'K', 'G', 'N', 'I', 'G', 'N'],
      hint: 'Hint (-20)',
      skip: 'Skip',
      submit: 'Submit',
    },
    browse: {
      eyebrow: 'Browse',
      title: 'Pick your poison.',
      subtitle: '656 puzzles · 4 categories',
      search: 'Search puzzles, actors, artists…',
      solved: (done, total) => `${done} of ${total} solved`,
      categories: ['Movies', 'TV Shows', 'Music', 'Books'],
      tags: [
        ['Blockbusters', 'Oscar', 'Animated', '90s', 'Horror'],
        ['Sitcoms', 'Drama', 'Reality', 'Anime'],
        ['Pop', 'Rock', 'Hip-Hop', 'Classical'],
        ['Fantasy', 'Classics', 'Thriller'],
      ],
    },
    profile: {
      name: 'Alex Morgan',
      level: 'Director’s Cut · Level 24',
      stats: ['XP', 'Streak', 'Solved', 'Rank'],
      streakValue: '26d',
      next: 'Next: Auteur (Lv 25)',
      toGo: '520 XP to go',
      badges: 'Badges',
      earned: '4 / 8 earned',
      badgeList: [
        { emoji: '🔥', name: 'Week Warrior', text: '7-day streak' },
        { emoji: '🎬', name: 'Cinephile', text: '50 movies solved' },
        { emoji: '💎', name: 'Flawless', text: '10 in a row, no hints' },
        { emoji: '⚡', name: 'Lightning', text: 'Solve under 10s' },
        { emoji: '🎧', name: 'DJ', text: '50 music solved' },
        { emoji: '📖', name: 'Bookworm', text: '30 books solved' },
        { emoji: '🦉', name: 'Night Owl', text: 'Play after midnight' },
        { emoji: '💯', name: 'Century', text: 'Reach level 100' },
      ],
      statsTitle: 'Stats',
      bestStreak: 'Best streak',
      bestStreakValue: '31 days',
      hintFree: 'Hint-free runs',
    },
    result: {
      kicker: 'Nailed it!',
      title: 'The Lion King',
      meta: 'Movie · 1994',
      solvedIn: 'Solved in 34s · No hints used',
      stats: ['XP', 'Bonus', 'Streak'],
      streakValue: '26d',
      badgeKicker: 'Badge unlocked',
      badge: 'Flawless',
      badgeText: '10 in a row, no hints used.',
      next: 'Next puzzle →',
      share: 'Share result',
    },
    streak: {
      label: 'Day streak',
      month: 'March',
      weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
      rewards: 'Streak rewards',
      reward: [
        { n: 7, title: '+50 XP', day: 'Day 7', icon: '⚡' },
        { n: 14, title: 'Lightning badge', day: 'Day 14', icon: '🏅' },
        { n: 30, title: '+200 XP', day: 'Day 30', icon: '🎁' },
      ],
    },
    ranks: {
      eyebrow: 'Global rank',
      title: 'The big board.',
      tabs: ['Weekly', 'All-time', 'Friends'],
      you: 'You',
    },
  },
  fr: {
    tabs: ['Accueil', 'Parcourir', 'Classement', 'Toi'],
    home: {
      greeting: 'Bonsoir',
      name: 'Alex',
      level: 'Niveau 24 · Réalisateur',
      challenge: 'Défi du jour',
      challengeText: 'Une difficile aujourd’hui. +150 XP bonus si tu la trouves du premier coup.',
      play: 'Jouer →',
      pick: 'Choisis une catégorie',
      seeAll: 'Tout voir →',
      solved: (done, total) => `${done}/${total} résolues`,
      categories: ['Films', 'Séries TV', 'Musique', 'Livres'],
    },
    puzzle: {
      guess: 'Devine le film',
      category: 'Film',
      level: 'Niveau 24',
      difficulty: 'Difficile',
      solvedWords: ['LE', 'ROI'],
      missing: 'LION',
      lengths: '2 · 3 · 4 lettres',
      keys: ['S', 'A', 'N', 'O', 'M', 'L', 'T', 'U', 'I', 'E', 'P', 'D'],
      keysDark: ['O', 'M', 'I', 'E', 'T', 'L', 'D', 'U', 'N', 'S', 'A', 'P'],
      hint: 'Indice (-20)',
      skip: 'Passer',
      submit: 'Valider',
    },
    browse: {
      eyebrow: 'Parcourir',
      title: 'Choisis ton poison.',
      subtitle: '656 énigmes · 4 catégories',
      search: 'Énigmes, acteurs, artistes…',
      solved: (done, total) => `${done} sur ${total} résolues`,
      categories: ['Films', 'Séries TV', 'Musique', 'Livres'],
      tags: [
        ['Blockbusters', 'Oscars', 'Animation', 'Années 90', 'Horreur'],
        ['Sitcoms', 'Drame', 'Télé-réalité', 'Anime'],
        ['Pop', 'Rock', 'Hip-hop', 'Classique'],
        ['Fantasy', 'Classiques', 'Thriller'],
      ],
    },
    profile: {
      name: 'Alex Morgan',
      level: 'Réalisateur · Niveau 24',
      stats: ['XP', 'Série', 'Résolus', 'Rang'],
      streakValue: '26 j',
      next: 'Suivant : Auteur (Niv. 25)',
      toGo: 'Encore 520 XP',
      badges: 'Badges',
      earned: '4 / 8 obtenus',
      badgeList: [
        { emoji: '🔥', name: 'Guerrier de la semaine', text: '7 jours d’affilée' },
        { emoji: '🎬', name: 'Cinéphile', text: '50 films résolus' },
        { emoji: '💎', name: 'Sans faute', text: '10 d’affilée, sans indice' },
        { emoji: '⚡', name: 'Éclair', text: 'Résous en moins de 10 s' },
        { emoji: '🎧', name: 'DJ', text: '50 musiques résolues' },
        { emoji: '📖', name: 'Rat de biblio', text: '30 livres résolus' },
        { emoji: '🦉', name: 'Oiseau de nuit', text: 'Joue après minuit' },
        { emoji: '💯', name: 'Centenaire', text: 'Atteins le niveau 100' },
      ],
      statsTitle: 'Statistiques',
      bestStreak: 'Meilleure série',
      bestStreakValue: '31 jours',
      hintFree: 'Parties sans indice',
    },
    result: {
      kicker: 'Bien joué !',
      title: 'Le Roi Lion',
      meta: 'Film · 1994',
      solvedIn: 'Résolu en 34 s · Aucun indice utilisé',
      stats: ['XP', 'Bonus', 'Série'],
      streakValue: '26 j',
      badgeKicker: 'Badge débloqué',
      badge: 'Sans faute',
      badgeText: '10 d’affilée, sans indice.',
      next: 'Énigme suivante →',
      share: 'Partager le résultat',
    },
    streak: {
      label: 'Jours d’affilée',
      month: 'Mars',
      weekdays: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
      rewards: 'Récompenses de série',
      reward: [
        { n: 7, title: '+50 XP', day: 'Jour 7', icon: '⚡' },
        { n: 14, title: 'Badge Éclair', day: 'Jour 14', icon: '🏅' },
        { n: 30, title: '+200 XP', day: 'Jour 30', icon: '🎁' },
      ],
    },
    ranks: {
      eyebrow: 'Classement mondial',
      title: 'Le grand classement.',
      tabs: ['Cette semaine', 'Tous les temps', 'Amis'],
      you: 'Toi',
    },
  },
};
