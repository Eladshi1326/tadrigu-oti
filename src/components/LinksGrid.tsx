import { reviewLinks } from '../data/links';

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
            aria-label={`דרגו אותי ב${link.name}`}
            className={`group relative overflow-hidden rounded-2xl p-5 sm:p-6 bg-gradient-to-br ${link.gradient} shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-white/60`}
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl sm:text-5xl drop-shadow-md group-hover:scale-110 transition-transform">
                {link.emoji}
              </div>
              <div className="flex-1 text-right">
                <div className="text-white font-black text-xl sm:text-2xl drop-shadow-sm">
                  {link.name}
                </div>
                <div className="text-white/90 text-sm sm:text-base font-medium">
                  {link.subtitle}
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
