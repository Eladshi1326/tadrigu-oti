hexport type ReviewLink = {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  url: string;
  gradient: string;
};

// סדר הקישורים - גוגל ראשון לפי בקשת המשתמש
export const reviewLinks: ReviewLink[] = [
  {
    id: 'google',
    name: 'גוגל',
    subtitle: 'לחצו לדירוג ⭐⭐⭐⭐⭐',
    emoji: '🔍',
    url: 'https://share.google/78alZKFDP6kUWXUH7',
    gradient: 'from-blue-500 via-red-500 to-yellow-400',
  },
  {
    id: 'easy',
    name: 'איזי',
    subtitle: 'דירוג באתר easy.co.il',
    emoji: '💚',
    url: 'https://share.google/Hmmn3ZJZ7896qdULb',
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    id: 'b144',
    name: 'בזק 144',
    subtitle: 'דירוג ב-B144',
    emoji: '📞',
    url: 'https://share.google/7wbZaNL0BBhpjnC0G',
    gradient: 'from-sky-500 to-indigo-600',
  },
  {
    id: 'dapey-zahav',
    name: 'דפי זהב',
    subtitle: 'דירוג ב-d.co.il',
    emoji: '📖',
    url: 'https://share.google/f2JgMc8PgvxbWmYgZ',
    gradient: 'from-amber-400 via-yellow-500 to-orange-500',
  },
  {
    id: 'facebook',
    name: 'פייסבוק',
    subtitle: 'ביקורות בעמוד הפייסבוק',
    emoji: '👍',
    url: 'https://www.facebook.com/share/1Cpea1wTwk/',
    gradient: 'from-blue-500 to-blue-700',
  },
];
