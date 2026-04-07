type BrandTone = 'navy' | 'light' | 'gold';
type BrandLayout = 'horizontal' | 'stacked' | 'mark';
type BrandSize = 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  className?: string;
  layout?: BrandLayout;
  size?: BrandSize;
  tone?: BrandTone;
}

function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 156 192"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="72" y="6" width="12" height="20" rx="6" fill="currentColor" />
      <circle cx="78" cy="48" r="17" stroke="currentColor" strokeWidth="3.5" />
      <rect x="72" y="48" width="12" height="108" rx="6" fill="currentColor" />
      <path d="M78 154L88 182L78 192L68 182L78 154Z" fill="currentColor" />

      <path
        d="M18 56V94L50 126V98L18 56Z"
        fill="currentColor"
      />
      <path
        d="M18 30V48L58 88L76 70V92L56 112L18 74V30Z"
        fill="currentColor"
      />
      <path
        d="M36 116V140L52 156V132L36 116Z"
        fill="currentColor"
      />
      <rect x="49" y="126" width="3" height="38" rx="1.5" fill="currentColor" opacity="0.75" />

      <path
        d="M138 56V94L106 126V98L138 56Z"
        fill="currentColor"
      />
      <path
        d="M138 30V48L98 88L80 70V92L100 112L138 74V30Z"
        fill="currentColor"
      />
      <path
        d="M120 116V140L104 156V132L120 116Z"
        fill="currentColor"
      />
      <rect x="104" y="126" width="3" height="38" rx="1.5" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

export default function BrandLogo({
  className = '',
  layout = 'horizontal',
  size = 'md',
  tone = 'navy',
}: BrandLogoProps) {
  const toneClass =
    tone === 'light'
      ? 'text-white'
      : tone === 'gold'
        ? 'text-brand-gold'
        : 'text-brand-navy';

  const sizeMap = {
    sm: {
      gap: 'gap-3',
      mark: 'w-10 sm:w-11',
      eyebrow: 'text-[0.52rem] sm:text-[0.58rem]',
      name: 'text-sm sm:text-base',
    },
    md: {
      gap: 'gap-4',
      mark: 'w-14 sm:w-16',
      eyebrow: 'text-[0.6rem] sm:text-[0.66rem]',
      name: 'text-lg sm:text-xl',
    },
    lg: {
      gap: 'gap-5',
      mark: 'w-24 sm:w-28',
      eyebrow: 'text-[0.68rem] sm:text-[0.76rem]',
      name: 'text-2xl sm:text-3xl',
    },
  }[size];

  const wordmark = (
    <div className={layout === 'stacked' ? 'text-center' : 'text-left'}>
      <p className={`brand-eyebrow font-medium ${sizeMap.eyebrow}`}>Instituto</p>
      <p className={`brand-wordmark font-extrabold leading-none ${sizeMap.name}`}>Felipe Matos</p>
    </div>
  );

  if (layout === 'mark') {
    return (
      <div className={`${toneClass} ${className}`.trim()}>
        <BrandMark className={sizeMap.mark} />
      </div>
    );
  }

  if (layout === 'stacked') {
    return (
      <div className={`flex flex-col items-center ${sizeMap.gap} ${toneClass} ${className}`.trim()}>
        {wordmark}
        <BrandMark className={sizeMap.mark} />
      </div>
    );
  }

  return (
    <div className={`flex items-center ${sizeMap.gap} ${toneClass} ${className}`.trim()}>
      <BrandMark className={`${sizeMap.mark} shrink-0`} />
      {wordmark}
    </div>
  );
}
