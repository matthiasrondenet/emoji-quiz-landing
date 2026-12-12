export type Lang = 'en' | 'fr';

export type Localized<T> = Record<Lang, T>;

export type Inline =
  | string
  | { strong: string }
  | { page: 'home' | 'privacy' | 'terms' | 'deleteAccount' | 'support'; label: string };

export type RichText = string | Inline[];
