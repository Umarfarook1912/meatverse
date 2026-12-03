import { Minus, Plus } from 'lucide-react';
import { COPY } from '@/constants/copy';
import { ORDER_LIMITS } from '@/constants/order';

type QtyStepperProps = {
  name: string;
  value: number;
  onChange: (next: number) => void;
};

const buttonClass =
  'inline-flex size-11 items-center justify-center text-foreground transition hover:bg-neon-deep/60 active:bg-neon-deep disabled:cursor-not-allowed disabled:text-muted disabled:hover:bg-transparent';

export function QtyStepper({ name, value, onChange }: QtyStepperProps) {
  return (
    <span
      role="group"
      aria-label={`${COPY.bulkQty}: ${name}`}
      className="inline-flex shrink-0 items-center overflow-hidden rounded-full border border-neon bg-background"
    >
      <button type="button" className={buttonClass} onClick={() => onChange(value - 1)} aria-label={`${COPY.bulkDecrease}: ${name}`}>
        <Minus className="size-4" aria-hidden />
      </button>
      <output className="min-w-9 text-center text-sm font-bold tabular-nums" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value + 1)}
        disabled={value >= ORDER_LIMITS.maxQty}
        aria-label={`${COPY.bulkIncrease}: ${name}`}
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </span>
  );
}
