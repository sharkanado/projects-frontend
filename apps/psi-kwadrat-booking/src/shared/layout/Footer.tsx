import { Link } from "react-router-dom";
import { Arrow } from "@/shared/ui";

export type FooterLink = { label: string; to: string };

type FooterProps = {
  links: FooterLink[];
  contactLine: string;
  hoursLine: string;
  bookPath: string;
};

export function Footer({
  links,
  contactLine,
  hoursLine,
  bookPath,
}: FooterProps) {
  return (
    <footer className="mt-auto bg-night text-white">
      <div className="mx-auto w-full max-w-[1156px] px-5 sm:px-10">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-b border-white/15 py-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-lg font-extrabold"
          >
            <img
              src="/images/icon-256.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-full"
            />
            Psi Kwadrat
          </Link>
          <p className="text-[13px] text-[#c8c9d8]">
            Bo Psi Kwadrat to miejsce dla Ciebie i Twojego psa.
          </p>
          <Link
            to={bookPath}
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#ffe080] hover:text-white sm:ml-auto"
          >
            Zarezerwuj termin
            <Arrow />
          </Link>
        </div>

        <nav
          aria-label="Stopka"
          className="flex flex-wrap gap-x-6 gap-y-2 py-4 text-[13px] font-medium text-[#c8c9d8]"
        >
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/10 py-4 text-xs text-[#a7a9be]">
          <span>© {new Date().getFullYear()} Psi Kwadrat · Łódź</span>
          <span>
            {hoursLine} · {contactLine}
          </span>
          <span>
            Stworzone z myślą o merdających ogonach{" "}
            <b aria-hidden="true" className="text-[#ff8ca4]">
              ♡
            </b>
          </span>
        </div>
      </div>
    </footer>
  );
}
