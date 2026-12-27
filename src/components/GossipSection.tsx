import { useState } from 'react';
import { ASSETS, COPY } from '../data/content';
import { getNextLetterIndex } from '../utils/leahLogic';
import { ActionButton } from './ActionButton';
import { InlineCommand } from './Marks';
import { StickerFrame } from './StickerFrame';

export function GossipSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [letterIndex, setLetterIndex] = useState(0);

  const currentLetter = COPY.gossip.sampleLetters[letterIndex];

  const handleToggleEnvelope = () => {
    setIsOpen((prev) => !prev);
  };

  const handleNextLetter = () => {
    setLetterIndex((prev) => getNextLetterIndex(prev, COPY.gossip.sampleLetters.length));
  };

  return (
    <section
      id="fofoca"
      aria-labelledby="fofoca-heading"
      className="relative bg-navy text-paper pt-12 md:pt-20 pb-20 md:pb-28"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-10 items-start">
        {/* Left column on desktop, row 1 on mobile */}
        <div className="lg:col-span-6 lg:row-span-2 lg:pt-6 order-1">
          <h2
            id="fofoca-heading"
            className="font-display font-extrabold text-paper text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.06] tracking-[-0.015em]"
          >
            {COPY.gossip.title}
          </h2>

          <p className="mt-5 text-paper/95 text-lg leading-[1.65] max-w-[52ch]">
            {COPY.gossip.intro}
          </p>

          <p className="mt-5 text-paper/95 text-lg leading-[1.65] max-w-[52ch]">
            Use <InlineCommand tone="dark">/fofocar</InlineCommand> pra soltar aquele papo
            anônimo, <InlineCommand tone="dark">/cartinha enviar</InlineCommand> pra deixar um
            recado fofo ou misterioso, e <InlineCommand tone="dark">/fakenews</InlineCommand>{' '}
            pra inventar manchete absurda, só brincadeira, tá?
          </p>

          <p className="mt-6 pt-5 border-t border-paper/20 text-paper/90 text-[17px] leading-[1.6] max-w-[52ch]">
            {COPY.gossip.logNote}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ActionButton
              variant="onDark"
              onClick={handleToggleEnvelope}
              aria-expanded={isOpen}
              aria-controls="cartinha-papel"
            >
              {isOpen ? COPY.gossip.envelopeOpenLabel : COPY.gossip.envelopeClosedLabel}
            </ActionButton>

            {isOpen && (
              <button
                type="button"
                onClick={handleNextLetter}
                className="font-bold text-paper underline decoration-sun decoration-2 underline-offset-4 hover:text-sun py-2 min-h-[44px] cursor-pointer whitespace-nowrap"
              >
                {COPY.gossip.nextLetterLabel}
              </button>
            )}
          </div>
        </div>

        {/* Sticker: row 3 on mobile (below envelope), top-right on desktop */}
        <div className="lg:col-span-6 lg:col-start-7 flex justify-center lg:justify-end order-3 lg:order-2">
          <StickerFrame
            src={ASSETS.gossip.src}
            width={ASSETS.gossip.width}
            height={ASSETS.gossip.height}
            alt={ASSETS.gossip.alt}
            angle={2.8}
            onDark
            className="w-[273px] sm:w-[312px]"
          />
        </div>

        {/* Envelope: row 2 on mobile (right below text!), bottom-right on desktop */}
        <div className="lg:col-span-6 lg:col-start-7 flex justify-center lg:justify-end order-2 lg:order-3">
          <div className="w-full max-w-[430px] pt-28 sm:pt-36">
            <button
              type="button"
              onClick={handleToggleEnvelope}
              aria-expanded={isOpen}
              aria-controls="cartinha-papel"
              aria-label={isOpen ? 'Fechar cartinha aberta' : 'Abrir cartinha anônima'}
              className="envelope-stage group relative block w-full text-left cursor-pointer rounded-[14px] focus-visible:outline-sun"
            >
              <div
                className="relative w-full aspect-[16/10] min-h-[210px] rounded-[14px] bg-[#E8EEF7] border-2 border-navy"
                style={{ boxShadow: '6px 6px 0 #FFD45C' }}
              >
                {/* Top triangular flap rotating open in 3D (400ms) */}
                <div
                  aria-hidden="true"
                  className="envelope-flap absolute inset-x-0 top-0 h-[56%]"
                  style={{
                    transform: isOpen ? 'rotateX(178deg)' : 'rotateX(0deg)',
                    zIndex: isOpen ? 5 : 30,
                  }}
                >
                  <svg
                    viewBox="0 0 400 128"
                    preserveAspectRatio="none"
                    className="block w-full h-full overflow-visible"
                  >
                    <path
                      d="M0,0 L400,0 L200,122 Z"
                      fill="#FFD45C"
                      stroke="#16224F"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {/* Seal attached to closed flap tip */}
                  <span
                    className={`absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-11 h-11 rounded-full bg-hair border-2 border-navy flex items-center justify-center font-display font-extrabold text-paper text-lg transition-opacity duration-200 ${
                      isOpen ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    L
                  </span>
                </div>

                {/* Sliding paper letter sheet (emerges from pocket in 400ms) */}
                <div
                  id="cartinha-papel"
                  data-testid="letter-sheet"
                  aria-hidden={!isOpen}
                  className={`envelope-sheet absolute inset-x-8 sm:inset-x-10 top-2 min-h-[188px] bg-[#FFFDF4] border-2 border-navy rounded-[10px] px-5 pt-4 pb-6 flex flex-col justify-between ${
                    isOpen
                      ? 'opacity-100 -translate-y-[78%] z-20'
                      : 'opacity-0 translate-y-4 z-10 pointer-events-none'
                  }`}
                >
                  <div>
                    <p className="text-xs font-extrabold text-hair">
                      {COPY.gossip.letterHeader}
                    </p>
                    <p className="mt-1.5 font-display font-bold text-navy text-lg sm:text-[19px] leading-snug">
                      “{currentLetter}”
                    </p>
                  </div>
                  <p className="text-xs font-bold text-navy/75 pt-2">
                    {COPY.gossip.letterFooter}
                  </p>
                </div>

                {/* Envelope front pocket (side & bottom folds) */}
                <svg
                  viewBox="0 0 400 250"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full pointer-events-none rounded-[12px] z-20"
                >
                  <polygon points="0,0 0,250 200,128" fill="#F2F6FC" stroke="#16224F" strokeWidth="2.5" strokeLinejoin="round" />
                  <polygon points="400,0 400,250 200,128" fill="#E8EFF9" stroke="#16224F" strokeWidth="2.5" strokeLinejoin="round" />
                  <polygon points="0,250 400,250 200,118" fill="#FFFFFF" stroke="#16224F" strokeWidth="2.5" strokeLinejoin="round" />
                </svg>

                {/* Hint caption anchored cleanly on the front pocket */}
                <span className="absolute inset-x-4 bottom-3 z-30 text-center font-display font-bold text-navy text-base sm:text-lg leading-tight">
                  {isOpen ? 'Clique pra dobrar e guardar' : COPY.gossip.envelopeHint}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
