import type { IconType } from '../data/links';

type Props = {
  type: IconType;
};

/**
 * אייקון של פלטפורמה בתוך ריבוע לבן מעוגל, כדי להבליט את הזיהוי
 * של כל מותג (גוגל/פייסבוק/איזי/B144/דפי זהב).
 */
function PlatformIcon({ type }: Props) {
  return (
    <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] bg-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
      {renderIcon(type)}
    </div>
  );
}

function renderIcon(type: IconType) {
  const svgClass = 'w-10 h-10 sm:w-11 sm:h-11';
  switch (type) {
    case 'google':
      return (
        <svg viewBox="0 0 48 48" className={svgClass} aria-hidden="true">
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
        </svg>
      );

    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={svgClass} aria-hidden="true" fill="#1877F2">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );

    case 'easy':
      return (
        <div
          className={`${svgClass} rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white shadow-inner`}
          aria-hidden="true"
        >
          <span className="font-black text-base sm:text-lg leading-none tracking-tighter">
            easy
          </span>
        </div>
      );

    case 'b144':
      return (
        <div
          className={`${svgClass} rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex flex-col items-center justify-center shadow-inner`}
          aria-hidden="true"
        >
          <span className="text-yellow-300 font-black text-xl sm:text-2xl leading-none tracking-tight">
            144
          </span>
          <span className="text-white/80 font-bold text-[8px] sm:text-[9px] leading-none mt-0.5 tracking-wider">
            B
          </span>
        </div>
      );

    case 'dapey-zahav':
      return (
        <div
          className={`${svgClass} rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 flex items-center justify-center shadow-inner`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1.02 1.02 0 0 0-1.02.24l-2.2 2.2a15.07 15.07 0 0 1-6.59-6.58l2.2-2.21a.98.98 0 0 0 .25-1.02A11.36 11.36 0 0 1 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z" />
          </svg>
        </div>
      );
  }
}

export default PlatformIcon;
