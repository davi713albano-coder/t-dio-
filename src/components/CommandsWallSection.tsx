import { useState, type CSSProperties } from 'react';
import { COPY, type CommandWallItem } from '../data/content';

function getTagSizeClasses(size: CommandWallItem['size']): string {
  switch (size) {
    case 'lg':
      return 'text-xl sm:text-2xl px-7 py-4';
    case 'md':
      return 'text-lg sm:text-xl px-6 py-3.5';
    case 'sm':
      return 'text-base sm:text-lg px-6 py-3';
  }
}

function getTagToneClasses(tone: CommandWallItem['tone']): string {
  switch (tone) {
    case 'sun':
      return 'bg-sun text-navy';
    case 'hair':
      return 'bg-hair text-navy';
    case 'white':
      return 'bg-paper text-navy';
  }
}

export function CommandsWallSection() {
  const [selectedId, setSelectedId] = useState<string>(COPY.commandsWall.items[0].id);

  const selected =
    COPY.commandsWall.items.find((item) => item.id === selectedId) ??
    COPY.commandsWall.items[0];

  return (
    <section
      id="comandos"
      aria-labelledby="comandos-heading"
      className="bg-sky text-navy pt-14 md:pt-20 pb-16 md:pb-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-[54ch]">
          <h2
            id="comandos-heading"
            className="font-display font-extrabold text-navy text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.015em]"
          >
            {COPY.commandsWall.title}
          </h2>
          <p className="mt-3 text-navy font-semibold text-lg leading-[1.5]">
            {COPY.commandsWall.subtitle}
          </p>
        </div>

        {/* Varied-size tilted label wall balanced in two lively organic rows */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-7 max-w-[780px]">
          {COPY.commandsWall.items.map((item) => {
            const isSelected = item.id === selected.id;
            const style = {
              '--tag-angle': item.angle,
            } as CSSProperties;

            return (
              <button
                key={item.id}
                type="button"
                style={style}
                aria-pressed={isSelected}
                onMouseEnter={() => setSelectedId(item.id)}
                onFocus={() => setSelectedId(item.id)}
                onClick={() => setSelectedId(item.id)}
                className={`wall-tag font-display font-bold leading-none min-h-[48px] cursor-pointer whitespace-nowrap ${
                  item.radiusClass
                } ${getTagSizeClasses(item.size)} ${getTagToneClasses(item.tone)}`}
              >
                {item.command}
              </button>
            );
          })}
        </div>

        {/* Pinned description readout for hovered/tapped command */}
        <div
          aria-live="polite"
          data-testid="command-detail"
          className="mt-10 bg-paper text-navy border-2 border-navy rounded-[12px_20px_14px_18px] px-6 py-5 max-w-[62ch]"
          style={{ boxShadow: '5px 5px 0 #16224F' }}
        >
          <p className="font-display font-bold text-navy text-xl leading-tight">
            {selected.command}
          </p>
          <p className="mt-1.5 text-navy text-lg leading-[1.55]">{selected.phrase}</p>
        </div>
      </div>
    </section>
  );
}
