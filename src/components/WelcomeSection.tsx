import { useState } from 'react';
import { ASSETS, AVATAR_OPTIONS, COPY } from '../data/content';
import {
  formatWelcomeMessage,
  getMemberInitials,
  sanitizeMemberName,
} from '../utils/leahLogic';
import { GenericAvatarSvg, InlineCommand } from './Marks';
import { StickerFrame } from './StickerFrame';

export function WelcomeSection() {
  const [rawName, setRawName] = useState<string>(COPY.welcome.defaultName);
  const [selectedAvatarId, setSelectedAvatarId] = useState<string>(AVATAR_OPTIONS[0].id);

  const memberName = sanitizeMemberName(rawName, COPY.welcome.defaultName);
  const initials = getMemberInitials(memberName);
  const activeAvatar =
    AVATAR_OPTIONS.find((opt) => opt.id === selectedAvatarId) ?? AVATAR_OPTIONS[0];

  const welcomeMessage = formatWelcomeMessage(
    COPY.welcome.messageTemplate,
    memberName,
    COPY.welcome.sampleGuild,
    COPY.welcome.sampleTotal
  );
  const footerMessage = formatWelcomeMessage(
    COPY.welcome.footerTemplate,
    memberName,
    COPY.welcome.sampleGuild,
    COPY.welcome.sampleTotal
  );

  return (
    <section
      id="boas-vindas"
      aria-labelledby="boas-vindas-heading"
      className="relative bg-paper text-navy pt-12 md:pt-16 pb-20 md:pb-28"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: loose tilted sticker, 30% larger */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start lg:-mt-6">
          <StickerFrame
            src={ASSETS.welcome.src}
            width={ASSETS.welcome.width}
            height={ASSETS.welcome.height}
            alt={ASSETS.welcome.alt}
            angle={-3.2}
            className="w-[312px] sm:w-[377px] lg:w-[429px]"
          />
        </div>

        {/* Right: copy + live interactive welcome preview */}
        <div className="lg:col-span-7">
          <h2
            id="boas-vindas-heading"
            className="font-display font-extrabold text-navy text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.015em]"
          >
            {COPY.welcome.title}
          </h2>

          <p className="mt-4 text-navy text-lg leading-[1.6] max-w-[56ch]">
            Configure entrada com <InlineCommand>/bemvindo config</InlineCommand> e despedida
            com <InlineCommand>/saida config</InlineCommand>. Os recados aceitam{' '}
            <strong className="font-extrabold">{'{user}'}</strong>,{' '}
            <strong className="font-extrabold">{'{guild}'}</strong> e{' '}
            <strong className="font-extrabold">{'{total}'}</strong> pra preencher na hora.{' '}
            {COPY.welcome.colorNote}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-5 items-end">
            <div>
              <label
                htmlFor="welcome-demo-name"
                className="block font-bold text-navy text-base mb-1.5"
              >
                {COPY.welcome.inputLabel}
              </label>
              <input
                id="welcome-demo-name"
                type="text"
                maxLength={32}
                value={rawName}
                onChange={(e) => setRawName(e.target.value)}
                placeholder={COPY.welcome.inputPlaceholder}
                className="w-full min-h-[48px] px-4 py-2.5 bg-paper text-navy border-2 border-navy rounded-[12px_16px_12px_16px] font-semibold text-base placeholder:text-navy/50"
              />
            </div>

            <fieldset className="m-0 p-0 border-0">
              <legend className="font-bold text-navy text-base mb-1.5">
                {COPY.welcome.colorPickerLabel}
              </legend>
              <div className="flex items-center gap-2.5 min-h-[48px]">
                {AVATAR_OPTIONS.map((option) => {
                  const active = option.id === activeAvatar.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedAvatarId(option.id)}
                      aria-label={`Usar cor ${option.label}`}
                      aria-pressed={active}
                      className={`w-9 h-9 rounded-full cursor-pointer transition-transform ${
                        active
                          ? 'ring-2 ring-navy ring-offset-2 scale-105'
                          : 'border-2 border-navy hover:scale-105'
                      }`}
                      style={{ backgroundColor: option.color }}
                    />
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Live Discord-style embed preview with dynamic colored side bar */}
          <div
            className="mt-6 bg-paper border-2 border-navy rounded-[14px_20px_16px_14px] overflow-hidden"
            style={{
              boxShadow: '5px 5px 0 #16224F',
              borderLeftWidth: '10px',
              borderLeftColor: activeAvatar.color,
            }}
            data-testid="welcome-preview"
          >
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 text-sm text-navy/80 mb-4">
                <span className="font-bold">
                  {COPY.welcome.channelLabel}
                  <span aria-hidden="true"> · </span>
                  <span className="font-semibold">{COPY.welcome.exampleTag}</span>
                </span>
                <span className="font-bold text-navy">{COPY.welcome.sampleGuild}</span>
              </div>

              <div className="flex items-start gap-4">
                <GenericAvatarSvg
                  accentColor={activeAvatar.color}
                  shirtColor={activeAvatar.shirt}
                  initials={initials}
                />
                <div className="min-w-0">
                  <p className="font-display font-bold text-navy text-xl leading-snug">
                    Boas-vindas, {memberName}
                  </p>
                  <p className="mt-1 text-navy text-[17px] leading-relaxed" data-testid="welcome-message">
                    {welcomeMessage}
                  </p>
                </div>
              </div>

              <p className="mt-4 pt-3 border-t border-navy/15 text-sm font-semibold text-navy/80 tabular-nums">
                {footerMessage}
                <span aria-hidden="true"> · </span>
                <span>Exemplo</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
