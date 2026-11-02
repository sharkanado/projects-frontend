import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { isPlaceholder } from "@/domains/site/config";
import type { PhotoSlotConfig } from "@/domains/site/images";
import { Arrow, Eyebrow, Panel, buttonClass } from "@/shared/ui";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1156px] px-5 sm:px-10 ${className}`}>
      {children}
    </div>
  );
}

type CtaProps = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  size?: "md" | "sm";
  className?: string;
};

export function CtaLink({
  to,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: CtaProps) {
  const styled = variant === "secondary" ? "outline" : variant;
  return (
    <Link to={to} className={buttonClass(styled, size, className)}>
      {children}
      {variant !== "secondary" && <Arrow />}
    </Link>
  );
}

/** Page title block used on inner pages: eyebrow, large title, short intro. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  action?: ReactNode;
}) {
  return (
    <Container className="pt-12 sm:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,2.9rem)] leading-[1.1] font-extrabold tracking-[-0.04em] text-ink">
            {title}
          </h1>
          {intro && (
            <p className="mt-3 max-w-[650px] text-[15px] leading-7 text-muted">
              {intro}
            </p>
          )}
        </div>
        {action}
      </div>
    </Container>
  );
}

/** Renders a business value; unfilled placeholders are visibly highlighted. */
export function Value({ children }: { children: string }) {
  if (isPlaceholder(children)) {
    return (
      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-sm font-medium text-amber-900">
        {children}
      </span>
    );
  }
  return <>{children}</>;
}

/** Kept for existing imports; same look as Panel. */
export const Card = Panel;

/** A photo, or a labelled placeholder until the real file is added in images.ts. */
export function PhotoSlot({
  image,
  aspect = "aspect-[3/2]",
  radius = "rounded-[22px]",
  className = "",
}: {
  image: PhotoSlotConfig;
  aspect?: string;
  radius?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (image.src && !failed) {
    return (
      <img
        src={image.src}
        onError={() => setFailed(true)}
        alt={image.alt}
        loading="lazy"
        className={`${aspect} w-full ${radius} object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Miejsce na zdjęcie: ${image.label}`}
      className={`${aspect} flex w-full flex-col items-center justify-center gap-1 ${radius} border-2 border-dashed border-line bg-blush p-4 text-center ${className}`}
    >
      <span className="text-sm font-semibold text-ink">{image.label}</span>
      <span className="text-xs text-muted">{image.brief}</span>
    </div>
  );
}
