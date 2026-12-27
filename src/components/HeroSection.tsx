import { ASSETS, COPY, LINKS } from '../data/content';
import { ActionButton } from './ActionButton';
import { CloudDivider } from './CloudDivider';

export function HeroSection() {
  return (
    <header className="relative bg-sky overflow-x-clip">
      {/* Desktop full-bleed sky illustration */}
      <div className="hidden md:block relative min-h-[82svh] max-h-[840px] w-full overflow-hidden">
        <img
          src={ASSETS.hero.src}
          width={ASSETS.hero.width}
          height={ASSETS.hero.height}
          alt={ASSETS.hero.alt}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-[78%_28%] select-none"
        />
        {/* Gentle readability veil strictly on the left text side */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-paper/82 via-paper/52 to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-12 pt-12 lg:pt-16 pb-28 flex flex-col justify-center min-h-[82svh] max-h-[840px]">
          <div className="max-w-[580px]">
            <div className="inline-block mb-6">
              <span className="font-display font-extrabold text-3xl lg:text-4xl text-navy tracking-tight leading-none">
                {COPY.brand}
              </span>
              <span
                aria-hidden="true"
                className="block h-1 w-full bg-hair rounded-full mt-0.5"
              />
            </div>

            <h1 className="font-display font-extrabold text-navy text-[clamp(2.35rem,3.8vw,3.45rem)] leading-[1.06] tracking-[-0.02em]">
              <span className="block whitespace-nowrap">{COPY.hero.titleLine1}</span>
              <span className="block whitespace-nowrap">{COPY.hero.titleLine2}</span>
            </h1>

            <p className="mt-5 text-navy font-semibold text-xl leading-[1.45] max-w-[46ch]">
              {COPY.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ActionButton href={LINKS.add}>{COPY.hero.primaryCta}</ActionButton>
              <a
                href={LINKS.support}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-navy underline decoration-navy decoration-2 underline-offset-4 hover:decoration-hair whitespace-nowrap shrink-0 py-2"
              >
                {COPY.hero.supportLink}
              </a>
            </div>
          </div>
        </div>

        {/* Cloud transition peeks Section 2 slightly inside the initial desktop viewport */}
        <div className="absolute bottom-0 inset-x-0 z-20">
          <CloudDivider topColor="transparent" bottomColor="#FFFFFF" variant="gentle" transparentTop />
        </div>
      </div>

      {/* Mobile layout: cropped art focusing Leah's face and waving hand, text below */}
      <div className="md:hidden">
        <div className="relative w-full aspect-[4/3] max-h-[380px] overflow-hidden bg-sky">
          <img
            src={ASSETS.hero.src}
            width={ASSETS.hero.width}
            height={ASSETS.hero.height}
            alt={ASSETS.hero.alt}
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-[72%_6%]"
          />
          <div className="absolute bottom-0 inset-x-0">
            <CloudDivider topColor="transparent" bottomColor="#8CC0EE" variant="gentle" transparentTop />
          </div>
        </div>

        <div className="bg-sky px-5 pt-4 pb-10">
          <div className="inline-block mb-4">
            <span className="font-display font-extrabold text-3xl text-navy tracking-tight leading-none">
              {COPY.brand}
            </span>
            <span aria-hidden="true" className="block h-1 w-full bg-hair rounded-full mt-0.5" />
          </div>

          <h1 className="font-display font-extrabold text-navy text-[clamp(1.75rem,8vw,2.2rem)] leading-[1.08] tracking-[-0.015em]">
            <span className="block">{COPY.hero.titleLine1}</span>
            <span className="block">{COPY.hero.titleLine2}</span>
          </h1>

          <p className="mt-3 text-navy font-semibold text-lg leading-[1.45]">
            {COPY.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-col items-start gap-4">
            <ActionButton href={LINKS.add} className="w-full sm:w-auto">
              {COPY.hero.primaryCta}
            </ActionButton>
            <a
              href={LINKS.support}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-navy underline decoration-navy decoration-2 underline-offset-4 py-2 min-h-[44px] inline-flex items-center"
            >
              {COPY.hero.supportLink}
            </a>
          </div>
        </div>

        <CloudDivider topColor="#8CC0EE" bottomColor="#FFFFFF" variant="puffy" />
      </div>
    </header>
  );
}
