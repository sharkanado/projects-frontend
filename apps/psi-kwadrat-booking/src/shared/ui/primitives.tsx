import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "light";
type ButtonSize = "md" | "sm";

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-4 rounded-full font-bold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-cta text-white shadow-[0_8px_20px_rgba(201,65,57,0.22)] hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_12px_24px_rgba(201,65,57,0.3)] disabled:hover:translate-y-0",
  outline:
    "border border-[#e5d8d5] bg-white text-ink hover:border-cta hover:text-cta",
  light: "bg-white text-brand-700 hover:-translate-y-0.5",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  md: "min-h-12 px-6 text-sm",
  sm: "min-h-10 px-[18px] text-[13px]",
};

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  extra = "",
): string {
  return `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${extra}`.trim();
}

/** The decorative arrow used on calls to action in the design. */
export function Arrow() {
  return (
    <span aria-hidden="true" className="text-lg leading-none font-normal">
      ↗
    </span>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-xs font-bold tracking-[0.16em] text-cta uppercase ${className}`}
    >
      {children}
    </p>
  );
}

/** Small uppercase label above a heading or field. */
export function Label({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`block text-[11px] font-bold tracking-[0.12em] text-[#7d7681] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[18px] border border-line bg-white p-5 shadow-[0_8px_28px_rgba(57,43,39,0.04)] sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

type TagTone = "green" | "yellow" | "indigo" | "red" | "teal" | "gray";

const TAG_TONES: Record<TagTone, string> = {
  green: "bg-[#eef7f2] text-[#37785a]",
  yellow: "bg-[#fff6d9] text-[#7c5f0f]",
  indigo: "bg-[#eef0fb] text-[#43518d]",
  red: "bg-[#fce8e3] text-[#a44c42]",
  teal: "bg-[#e9f5f5] text-[#2b6f75]",
  gray: "bg-[#f3efee] text-muted",
};

export function Tag({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: TagTone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${TAG_TONES[tone]}`}
    >
      {children}
    </span>
  );
}

export const FIELD_CLASS =
  "block h-11 w-full rounded-[10px] border border-[#e6dcda] bg-white px-3 text-sm text-ink placeholder:text-[#a39ca2] focus:border-cta focus:outline-none";

/** Label + value pair separated by a hairline, used in info panels. */
export function DataRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-[#f2ebea] py-3.5 first:pt-0 last:border-0 last:pb-0">
      <Label>{label}</Label>
      <div className="mt-1.5 text-sm font-semibold text-ink">{children}</div>
    </div>
  );
}

/** Soft yellow note for details still to be filled in or caveats. */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-[10px] bg-[#fff5dc] px-4 py-3 text-[13px] leading-6 text-[#705b20]">
      {children}
    </p>
  );
}
