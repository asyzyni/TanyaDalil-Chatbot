export type Reference = {
  type: 'quran' | 'hadith';
  title: string;
  metadata?: string;
  arabic: string;
  translation: string;
};

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  references?: Reference[];
};
