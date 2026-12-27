import { COPY } from '../data/content';
import { InlineCommand } from './Marks';

export function SecuritySection() {
  return (
    <section
      id="seguranca"
      aria-labelledby="seguranca-heading"
      className="bg-paper text-navy pt-16 md:pt-28 pb-16 md:pb-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-[68ch]">
          <h2
            id="seguranca-heading"
            className="font-display font-extrabold text-navy text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.015em]"
          >
            {COPY.security.title}
          </h2>

          <p className="mt-5 text-navy text-lg leading-[1.7]">
            {COPY.security.lead}
          </p>

          <dl className="mt-10 divide-y divide-navy/15 border-t border-b border-navy/15">
            {COPY.security.items.map((item) => (
              <div
                key={item.command}
                className="py-6 grid grid-cols-1 sm:grid-cols-[230px_1fr] gap-2 sm:gap-6 items-baseline"
              >
                <dt>
                  <InlineCommand>{item.command}</InlineCommand>
                </dt>
                <dd className="m-0 text-navy text-lg leading-[1.6]">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
