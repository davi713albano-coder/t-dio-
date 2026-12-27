import { useState } from 'react';
import { ASSETS, COPY } from '../data/content';
import { rollDailyStars } from '../utils/leahLogic';
import { ActionButton } from './ActionButton';
import { InlineCommand, StarMark } from './Marks';
import { StickerFrame } from './StickerFrame';

export function EconomySection() {
  const [lastRoll, setLastRoll] = useState<number | null>(null);
  const [totalStars, setTotalStars] = useState(0);
  const [rollCount, setRollCount] = useState(0);

  const handleDaily = () => {
    const reward = rollDailyStars(Math.random());
    setLastRoll(reward);
    setTotalStars((prev) => prev + reward);
    setRollCount((prev) => prev + 1);
  };

  return (
    <section
      id="economia"
      aria-labelledby="economia-heading"
      className="relative bg-sky text-navy pt-12 md:pt-20 pb-20 md:pb-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left: title, /daily simulator, running prose */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <h2
            id="economia-heading"
            className="font-display font-extrabold text-navy text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.06] tracking-[-0.015em]"
          >
            {COPY.economy.title}
          </h2>

          <p className="mt-4 text-navy text-lg leading-[1.6] max-w-[52ch]">
            {COPY.economy.intro}
          </p>

          {/* Interactive /daily button + animated stars */}
          <div className="mt-7 relative flex flex-wrap items-center gap-5">
            <div className="relative inline-block">
              <ActionButton onClick={handleDaily} data-testid="daily-button">
                <StarMark className="w-5 h-5" />
                {COPY.economy.dailyButton}
              </ActionButton>

              {rollCount > 0 && (
                <div
                  key={rollCount}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 flex gap-3"
                >
                  <StarMark className="w-6 h-6 animate-star-hop" />
                  <StarMark className="w-5 h-5 animate-star-hop [animation-delay:20ms]" />
                  <StarMark className="w-6 h-6 animate-star-hop [animation-delay:40ms]" />
                </div>
              )}
            </div>

            <div className="text-sm font-bold text-navy leading-snug">
              <span>{COPY.economy.simulationLabel}</span>
              <span aria-hidden="true"> · </span>
              <span>{COPY.economy.dailyNote}</span>
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-5 pb-5 border-b-2 border-navy/20 min-h-[72px]"
            data-testid="daily-result"
          >
            {lastRoll === null ? (
              <p className="text-navy/90 font-semibold text-lg">
                {COPY.economy.dailyEmptyPrompt}
              </p>
            ) : (
              <div>
                <p className="font-display font-extrabold text-navy text-2xl sm:text-3xl tabular-nums">
                  {COPY.economy.dailyResultPrefix} {lastRoll} {COPY.economy.dailyResultUnit}
                </p>
                <p className="text-sm font-bold text-navy/85 mt-1 tabular-nums">
                  {COPY.economy.collectedLabel}: {totalStars} {COPY.economy.dailyResultUnit}
                </p>
              </div>
            )}
          </div>

          {/* Running prose listing remaining economy commands (no 3-card grid) */}
          <p className="mt-6 text-navy text-lg leading-[1.68] max-w-[54ch]">
            Depois de juntar suas estrelas, a brincadeira continua com{' '}
            <InlineCommand>/raspadinha</InlineCommand> (custa 120 estrelas pra raspar na hora),{' '}
            <InlineCommand>/mines</InlineCommand> pra arriscar no campo minado,{' '}
            <InlineCommand>/estrelas_rank</InlineCommand> pra ver quem tá guardando mais e{' '}
            <InlineCommand>/perfil ver</InlineCommand> pra mostrar sua ficha pro servidor.
          </p>
        </div>

        {/* Right: large loose economia sticker, 30% larger */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end lg:-mb-16 relative z-10">
          <StickerFrame
            src={ASSETS.economy.src}
            width={ASSETS.economy.width}
            height={ASSETS.economy.height}
            alt={ASSETS.economy.alt}
            angle={-2.1}
            className="w-[340px] sm:w-[460px] lg:w-[540px]"
          />
        </div>
      </div>
    </section>
  );
}
