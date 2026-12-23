import type { Localized, RichText } from './types.ts';

interface DeleteAccount {
  documentTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  developer: string;
  step1: string;
  step1Title: string;
  step1Items: RichText[];
  step1Note: string;
  step2: string;
  step2Title: string;
  step2Text: string;
  /** Pre-filled email, line by line. */
  template: string;
  step2Note: string;
  keepTitle: string;
  deletedTitle: string;
  deleted: string[];
  keptTitle: string;
  kept: RichText[];
  closing: RichText;
}

export const deleteAccount: Localized<DeleteAccount> = {
  en: {
    documentTitle: 'Delete your account — Emoji Quiz',
    description: 'How to delete your Emoji Quiz account and its data, in the app or by email.',
    eyebrow: 'Account & data',
    title: 'Delete your Emoji Quiz account',
    lead: 'Delete your profile and its data at any time: in the app, or by email if you no longer have it.',
    developer: 'Developer:',
    step1: 'Option 1',
    step1Title: 'In the app',
    step1Items: [
      ["Open Emoji Quiz and tap the ", { strong: "You" }, " tab."],
      ["Scroll to the bottom and tap ", { strong: "Delete my account" }, "."],
      'Confirm.',
    ],
    step1Note: 'Deletion is immediate.',
    step2: 'Option 2',
    step2Title: 'By email',
    step2Text:
      'Already uninstalled the app? Send us your request with the username you remember. Your profile has no email attached and usernames are not unique: the username helps us find it, so add what sets it apart (avatar, approximate XP or level, roughly when you created it), or your secret code if you noted it.',
    template: 'Subject: Delete my Emoji Quiz account\nPlease delete my profile and its data.\nUsername: your_username\nAvatar: your_avatar\nXP or level (approximate): …\nCreated around: …\nSecret code (if you noted it): …',
    step2Note:
      'We may ask a question only the profile owner can answer. We confirm by email and finish within 30 days.',
    keepTitle: 'What gets deleted, and what we keep',
    deletedTitle: 'Deleted at once in the app, within 30 days by email',
    deleted: [
      'Profile: username, avatar, secret code',
      'Progress: XP, level, streak, badges, coins',
      'Puzzle answers and hints used',
      'Your leaderboard entries',
      'Notification settings',
    ],
    keptTitle: 'Kept, and why',
    kept: [
      [{ strong: "Backups" }, ": overwritten within 30 days"],
      [{ strong: "Crash reports" }, ": expire on their own after 90 days"],
    ],
    closing:
      ["Deleted progress and coins can’t be restored. Uninstalling the app does not delete your profile. Want to keep your profile but change something? ", { page: "support", label: "Contact support" }, "."],
  },
  fr: {
    documentTitle: 'Supprimer ton compte — Emoji Quiz',
    description:
      'Comment supprimer ton compte Emoji Quiz et ses données, dans l’application ou par e-mail.',
    eyebrow: 'Compte et données',
    title: 'Supprimer ton compte Emoji Quiz',
    lead: 'Supprime ton profil et ses données à tout moment : dans l’application, ou par e-mail si tu ne l’as plus.',
    developer: 'Éditeur :',
    step1: 'Option 1',
    step1Title: 'Dans l’application',
    step1Items: [
      ["Ouvre Emoji Quiz et touche l’onglet ", { strong: "Toi" }, "."],
      ["Va tout en bas et touche ", { strong: "Supprimer mon compte" }, "."],
      'Confirme.',
    ],
    step1Note: 'La suppression est immédiate.',
    step2: 'Option 2',
    step2Title: 'Par e-mail',
    step2Text:
      'Tu as déjà désinstallé l’application ? Envoie-nous ta demande avec le pseudo dont tu te souviens. Ton profil n’est associé à aucune adresse e-mail et les pseudos ne sont pas uniques : le pseudo aide à le retrouver, ajoute donc ce qui le distingue (avatar, XP ou niveau approximatif, période de création), ou ton code secret si tu l’as noté.',
    template: 'Objet : Supprimer mon compte Emoji Quiz\nMerci de supprimer mon profil et ses données.\nPseudo : ton_pseudo\nAvatar : ton_avatar\nXP ou niveau (approximatif) : …\nCréé vers : …\nCode secret (si tu l’as noté) : …',
    step2Note:
      'Nous pouvons te poser une question à laquelle seul le propriétaire du profil sait répondre. Nous confirmons par e-mail et terminons sous 30 jours.',
    keepTitle: 'Ce qui est supprimé, et ce que nous conservons',
    deletedTitle: 'Supprimé immédiatement dans l’application, sous 30 jours par e-mail',
    deleted: [
      'Profil : pseudo, avatar, code secret',
      'Progression : XP, niveau, série, badges, pièces',
      'Réponses aux énigmes et indices utilisés',
      'Tes entrées dans les classements',
      'Réglages de notifications',
    ],
    keptTitle: 'Conservé, et pourquoi',
    kept: [
      [{ strong: "Sauvegardes" }, " : écrasées sous 30 jours"],
      [{ strong: "Rapports de plantage" }, " : expirent d’eux-mêmes après 90 jours"],
    ],
    closing:
      ["La progression et les pièces supprimées ne peuvent pas être restaurées. Désinstaller l’application ne supprime pas ton profil. Tu veux garder ton profil mais modifier quelque chose ? ", { page: "support", label: "Contacte l’assistance" }, "."],
  },
};
