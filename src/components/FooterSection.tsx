import { ASSETS, COPY, LINKS } from '../data/content';
import { ActionButton } from './ActionButton';
import { CloudDivider } from './CloudDivider';

export function FooterSection() {
  return (
    <footer className="bg-navy text-paper">
      {/* Cloud transition from sky command wall directly into sleeping clouds banner */}
      <CloudDivider topColor="#8CC0EE" bottomColor="#C0E0EF" variant="sleepy" />

      {/* Full-bleed 21:9 sleeping-on-clouds strip, no frame, no shadow */}
      <div className="w-full overflow-hidden">
        <img
          src={ASSETS.footer.src}
          width={ASSETS.footer.width}
          height={ASSETS.footer.height}
          alt={ASSETS.footer.alt}
          loading="lazy"
          decoding="async"
          className="block w-full h-[240px] md:h-auto md:aspect-[1493/640] object-cover select-none"
        />
      </div>

      {/* Transition into navy footer band */}
      <div className="relative z-10 -mt-12 sm:-mt-16 md:-mt-[76px]">
        <CloudDivider topColor="transparent" bottomColor="#16224F" variant="wavy" transparentTop />
      </div>

      <div className="relative z-20 w-full bg-navy -mt-1">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-11 pb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-paper/20">
            <div className="max-w-[46ch]">
              <h2 className="font-display font-extrabold text-paper text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.015em]">
                {COPY.footer.title}
              </h2>
            </div>

            <ActionButton variant="onDark" href={LINKS.add}>
              {COPY.footer.cta}
            </ActionButton>
          </div>

          <nav
            aria-label="Links da Leah"
            className="pt-8 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {COPY.footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-paper hover:text-sun underline decoration-paper/40 hover:decoration-sun decoration-2 underline-offset-4 py-1 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="mt-8 text-sm font-semibold text-paper/75">
            {COPY.footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
