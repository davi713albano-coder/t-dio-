import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type CommonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'onDark';
  className?: string;
};

type ButtonVariantProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkVariantProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function ActionButton(props: ButtonVariantProps | LinkVariantProps) {
  const { children, variant = 'primary', className = '', ...rest } = props;

  const variantClasses =
    variant === 'onDark'
      ? 'leah-btn-on-dark bg-sun text-navy hover:bg-[#ffdf7e]'
      : variant === 'secondary'
        ? 'leah-btn bg-paper text-navy hover:bg-[#f4f8fd]'
        : 'leah-btn bg-sun text-navy hover:bg-[#ffdf7e]';

  const baseClasses =
    `inline-flex items-center justify-center gap-2 font-display font-bold text-[19px] leading-none ` +
    `px-7 py-3.5 min-h-[48px] rounded-[16px_12px_18px_12px] whitespace-nowrap shrink-0 cursor-pointer ` +
    variantClasses +
    (className ? ` ${className}` : '');

  if ('href' in props && props.href) {
    const linkHref = props.href;
    const { href: _ignoredHref, target, rel, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    const isExternal = linkHref.startsWith('http');
    return (
      <a
        href={linkHref}
        target={target ?? (isExternal ? '_blank' : undefined)}
        rel={rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
        className={baseClasses}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={(rest as ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
      className={baseClasses}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
