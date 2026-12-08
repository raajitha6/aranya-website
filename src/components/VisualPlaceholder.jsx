import { Image } from 'lucide-react';

const TONE_STYLES = {
  dawn: 'bg-[radial-gradient(circle_at_70%_28%,rgba(255,87,0,0.28),transparent_55%),radial-gradient(circle_at_25%_75%,rgba(255,241,214,0.16),transparent_60%),linear-gradient(160deg,#2a0749_0%,#19042c_100%)] text-gold/85 border-gold/15',
  warm: 'bg-[radial-gradient(circle_at_25%_25%,rgba(255,241,214,0.9),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(255,87,0,0.12),transparent_55%),linear-gradient(155deg,#fff8ec_0%,#f7e7ca_100%)] text-violet-ink/75 border-amarklor-violet/15',
  sky: 'bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.85),transparent_55%),radial-gradient(circle_at_20%_85%,rgba(197,236,255,0.9),transparent_60%),linear-gradient(160deg,#eaf7ff_0%,#c5ecff_100%)] text-violet-ink/80 border-amarklor-violet/15',
  violet: 'bg-[radial-gradient(circle_at_50%_30%,rgba(255,87,0,0.2),transparent_58%),radial-gradient(circle_at_20%_80%,rgba(197,236,255,0.12),transparent_55%),linear-gradient(165deg,#540d91_0%,#2a0749_100%)] text-gold/85 border-gold/20',
  light: 'bg-[radial-gradient(circle_at_60%_30%,rgba(255,241,214,0.7),transparent_60%),linear-gradient(160deg,#fffdf9_0%,#f5efe4_100%)] text-violet-ink/75 border-amarklor-violet/15',
};

/**
 * Editorial placeholder frame representing upcoming photography or video slots.
 * Uses official Aranya tones without inventing product packaging.
 */
export default function VisualPlaceholder({
  label,
  note,
  tone = 'warm',
  aspect = 'aspect-[16/10]',
  className = '',
}) {
  const toneClass = TONE_STYLES[tone] || TONE_STYLES.warm;

  return (
    <div
      className={`relative overflow-hidden border ${aspect} ${toneClass} ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Subtle architectural framing lines */}
      <div className="pointer-events-none absolute inset-4 border border-current/10" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 py-10 text-center">
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-current/20">
          <Image className="h-4 w-4 opacity-75" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] opacity-85">
          {label}
        </p>
        {note && (
          <p className="mt-2 max-w-xs text-xs opacity-65">
            {note}
          </p>
        )}
      </div>
    </div>
  );
}
