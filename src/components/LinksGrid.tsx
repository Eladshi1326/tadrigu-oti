import { reviewLinks } from '../data/links';
import PlatformIcon from './PlatformIcon';

function LinksGrid() {
  return (
    <section className="w-full max-w-3xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {reviewLinks.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`דרגו אותי ב${link.name} - נפתח בחלון חדש`}
            className={`group relative overflow-hidden rounded-2xl p-5 sm:p-6 bg-gradient-to-br ${link.gradient} shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-white/60`}
          >
            <div className="flex items-center gap-4">
              <div className="group-hover:scale-110 transition-transform">
                <PlatformIcon type={link.iconType} />
              </div>
              <div className="flex-1 text-right">
                <div className="text-white font-black text-xl sm:text-2xl drop-shadow-sm leading-tight">
                  {link.name}
                </div>
                {/* כוכבים - מבליטים את פעולת הדירוג */}
                <div
                  className="text-yellow-200 text-base sm:text-lg drop-shadow-sm tracking-tight mt-0.5"
                  aria-hidden="true"
                >
                  {'\u2605\u2605\u2605\u2605\u2605'}
                </div>
                <div className="text-white/95 text-xs sm:text-sm font-bold mt-1 inline-flex items-center gap-1">
                  <span>לחצו לדירוג</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </div>
              </div>
            </div>
            {/* shine effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />
          </a>
        ))}
      </div>
    </section>
  );
}

export default LinksGrid;
