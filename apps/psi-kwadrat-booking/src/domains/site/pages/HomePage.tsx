import { Link } from "react-router-dom";
import { Container, CtaLink, PhotoSlot } from "@/domains/site/components/ui";
import { BUSINESS, ROUTES } from "@/domains/site/config";
import { IMAGES } from "@/domains/site/images";
import { usePageTitle } from "@/domains/site/usePageTitle";
import { Arrow, Panel } from "@/shared/ui";

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address)}`;

/** Italic serif word used to add a human touch to headings. */
function Accent({ children }: { children: string }) {
  return (
    <span className="font-[Georgia,serif] font-medium text-cta italic">
      {children}
    </span>
  );
}

function Kicker({
  children,
  className = "",
}: {
  children: string;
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

const FEATURES = [
  {
    icon: "♡",
    tone: "bg-[#fff0f2] text-coral",
    title: "Tylko Wy dwoje",
    text: "Salka na wyłączność. Bez obcych psów i przypadkowych rozproszeń.",
  },
  {
    icon: "✳",
    tone: "bg-[#fff6d9] text-[#a8800f]",
    title: "Sprzęt już czeka",
    text: "Nosework, fitness, obedience, bieżnia i duże lustra. Wybieracie, co dziś gracie.",
  },
  {
    icon: "↗",
    tone: "bg-[#eaf5f8] text-[#2f7f97]",
    title: "Wasz rytm",
    text: "Rezerwujesz pełną godzinę. Trenujecie, bawicie się i odpoczywacie po swojemu.",
  },
];

const ACTIVITIES = [
  {
    image: IMAGES.nosework,
    tag: "Węszenie · skupienie",
    title: "Nosework",
    text: "Nos do góry. Świat zapachów do odkrycia.",
    large: true,
  },
  {
    image: IMAGES.fitness,
    tag: "Ruch · równowaga",
    title: "Psi fitness",
    text: "Małe kroki, wielka psia pewność siebie.",
  },
  {
    image: IMAGES.obedience,
    tag: "Współpraca · radość",
    title: "Obedience",
    text: "Wasza komunikacja w najlepszej formie.",
  },
];

export function HomePage() {
  usePageTitle("Wynajem salki treningowej dla psów");

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-60 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,#fff0eb_0%,#fff7f1_38%,transparent_72%)]"
        />
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-10 px-5 py-12 sm:px-10 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-[72px]">
          <div className="max-w-[540px]">
            <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] text-[#77747c] uppercase">
              <span className="h-[7px] w-[7px] rounded-full bg-cta" />
              Prywatna salka treningowa · Łódź
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.7rem,5vw,4rem)] leading-[1.08] font-extrabold tracking-[-0.05em] text-ink">
              Więcej skupienia.
              <br />
              Więcej <span className="text-cta">węszenia.</span>
              <br />
              Więcej Was.
            </h1>
            <p className="mt-5 max-w-[460px] text-[15px] leading-7 text-muted sm:leading-8">
              Kameralna przestrzeń do treningu, zabawy i wspólnego odkrywania.
              Tylko Ty, Twój pies i {BUSINESS.areaM2} m² całkowicie dla Was.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CtaLink
                to={ROUTES.book}
                className="w-full justify-between sm:w-auto"
              >
                Zarezerwuj swoją godzinę
              </CtaLink>
              <Link
                to={ROUTES.about}
                className="inline-flex items-center gap-2 text-[13px] font-bold text-ink hover:text-cta"
              >
                Poznaj Psi Kwadrat
                <span aria-hidden="true" className="text-lg text-cta">
                  ↓
                </span>
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#77737c]">
              <span>Wynajem salki</span>
              <span className="font-display text-lg font-extrabold text-ink">
                {BUSINESS.pricePerHour} zł{" "}
                <small className="text-xs font-medium text-[#77737c]">
                  / godz.
                </small>
              </span>
              <i className="hidden h-6 w-px bg-[#e8dddc] sm:block" />
              <span>
                <span className="inline-block first-letter:uppercase">
                  {BUSINESS.openingHours.split(" ")[0]}
                </span>{" "}
                <b className="text-ink">
                  {BUSINESS.openingHours.split(" ").slice(1).join(" ")}
                </b>
              </span>
            </div>
          </div>

          <div className="relative pb-6">
            <PhotoSlot
              image={IMAGES.hero}
              aspect="h-[290px] sm:h-[405px]"
              radius="rounded-[25px]"
              className="shadow-[0_24px_55px_rgba(52,38,49,0.11)]"
            />
            <div className="absolute bottom-10 left-3 rounded-xl border border-[#f4e7e2] bg-[#fffefa] px-5 py-3.5 text-xs leading-5 text-[#65606b] shadow-[0_8px_26px_rgba(57,42,37,0.08)] sm:-left-6 sm:bottom-12">
              Wasza przestrzeń.
              <br />
              <b className="text-[13px] text-ink">Wasze tempo.</b>
            </div>
            <p className="absolute right-0 bottom-0 flex items-center gap-2.5 text-xs font-semibold text-[#68646d]">
              <span className="h-px w-6 bg-cta" />
              {BUSINESS.areaM2} m² · tylko dla Was
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Kicker>01 / Dobrze Wam tu będzie</Kicker>
          <div className="mt-5 grid items-end gap-6 lg:grid-cols-[1fr_0.7fr] lg:gap-16">
            <h2 className="font-display text-[clamp(2.2rem,4vw,2.8rem)] leading-[1.14] font-extrabold tracking-[-0.045em] text-ink">
              Trening, który
              <br />
              jest <Accent>naprawdę Wasz.</Accent>
            </h2>
            <div>
              <p className="text-sm leading-8 text-muted">
                Znacie to: chcecie poćwiczyć, a dookoła tyle się dzieje. Tutaj
                możecie złapać oddech, skupić się na sobie i zrobić dokładnie
                to, czego dziś potrzebuje Wasz pies.
              </p>
              <a
                href="#trening"
                className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-cta hover:text-cta-hover"
              >
                Zobacz, co możecie robić <Arrow />
              </a>
            </div>
          </div>
          <div className="mt-12 grid gap-3.5 sm:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="rounded-[20px] border border-line bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(76,41,48,0.07)] sm:p-6"
              >
                <div
                  aria-hidden="true"
                  className={`mb-5 grid h-10 w-10 place-items-center rounded-[14px] text-xl ${feature.tone}`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-display text-base font-bold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[13px] leading-6 text-muted">
                  {feature.text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="trening" className="scroll-mt-24 bg-blush py-16 sm:py-24">
        <Container>
          <Kicker>02 / Łapcie za nos</Kicker>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h2 className="font-display text-[clamp(2.2rem,4vw,2.8rem)] leading-[1.14] font-extrabold tracking-[-0.045em] text-ink">
              Każdy pies ma
              <br />
              swój <Accent>superzmysł.</Accent>
            </h2>
            <p className="text-sm text-muted">
              Wybierzcie aktywność, która merda ogonem.
            </p>
          </div>
          <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
            {ACTIVITIES.map((activity, index) => (
              <Link
                key={activity.title}
                to={ROUTES.book}
                className={`group relative block overflow-hidden rounded-[22px] bg-[#392c39] text-white ${
                  activity.large
                    ? "h-[300px] sm:col-span-2 sm:h-[340px] lg:col-span-1 lg:h-[360px]"
                    : "h-[260px] sm:h-[320px] lg:h-[340px]"
                }`}
              >
                {activity.image.src && (
                  <img
                    src={activity.image.src}
                    alt={activity.image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-x-0 top-[20%] bottom-0 bg-gradient-to-t from-[#1c1722]/90 to-transparent" />
                <span className="absolute top-5 left-5 grid h-8 w-8 place-items-center rounded-full border border-white/60 text-[11px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="absolute right-6 bottom-6 left-6">
                  <small className="text-[10px] font-bold tracking-[0.16em] text-[#ffd56a] uppercase">
                    {activity.tag}
                  </small>
                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em]">
                    {activity.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#f3e9eb]">
                    {activity.text}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-5 bottom-7 text-xl"
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="relative grid overflow-hidden rounded-[28px] bg-brand-700 text-white md:grid-cols-[1fr_0.7fr]">
            <div className="relative z-10 px-6 pt-9 pb-8 sm:px-12 sm:pt-12 sm:pb-10">
              <p className="text-xs font-bold tracking-[0.16em] text-[#bfc9f0] uppercase">
                03 / Prosto i bez spiny
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.3rem,4vw,2.7rem)] leading-[1.08] font-extrabold tracking-[-0.045em]">
                Gotowi na
                <br />
                dobrą <span className="text-[#ffd668]">godzinę?</span>
              </h2>
              <p className="mt-4 max-w-[380px] text-sm leading-7 text-[#dce2f8]">
                Wybierasz dzień, zaznaczasz godzinę i gotowe. Salka czeka na
                Was.
              </p>
              <CtaLink to={ROUTES.book} variant="light" className="mt-6">
                Umów Wasz trening
              </CtaLink>
              <p className="mt-6 flex gap-2.5 text-xs text-[#d1d8f0]">
                <span>{BUSINESS.areaM2} m² na wyłączność</span>
                <i aria-hidden="true" className="text-[#ffcb57] not-italic">
                  ·
                </i>
                <span>{BUSINESS.pricePerHour} zł / godz.</span>
              </p>
            </div>
            <div
              aria-hidden="true"
              className="relative hidden min-h-[330px] md:block"
            >
              <div className="absolute top-[52%] left-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />
              <div className="absolute top-[52%] left-1/2 h-[225px] w-[225px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />
              <div className="absolute top-[52%] left-1/2 grid h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 -rotate-6 place-items-center rounded-full border-[9px] border-white/15 bg-[linear-gradient(140deg,#4b64af,#df5e87_60%,#f9b758)] shadow-[0_20px_50px_rgba(17,25,64,0.4)]">
                <img
                  src="/images/icon-256.png"
                  alt=""
                  className="h-24 w-24 rounded-full"
                />
              </div>
              <span className="absolute top-12 right-7 text-3xl text-[#ffda77]">
                ✳
              </span>
              <span className="absolute bottom-14 left-7 text-3xl text-[#ff9caf]">
                ♡
              </span>
              <span className="absolute right-5 bottom-12 -rotate-[8deg] font-[Georgia,serif] text-base leading-tight text-[#ffda77] italic">
                dobra robota,
                <br />
                dobry pies!
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-24">
        <Container className="grid items-center gap-8 md:grid-cols-[1fr_1fr_auto]">
          <div>
            <Kicker>04 / Tu jesteśmy</Kicker>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,2.5rem)] leading-[1.14] font-extrabold tracking-[-0.045em] text-ink">
              Wasza baza
              <br />
              <Accent>w Łodzi.</Accent>
            </h2>
          </div>
          <div className="flex gap-3.5">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fff0f2] text-xl text-cta"
            >
              ⌖
            </span>
            <div>
              <p className="text-sm leading-7 text-muted">
                {BUSINESS.address.split(",")[0]}
                <br />
                <b className="text-ink">
                  {BUSINESS.address.split(",").slice(1).join(",").trim()}
                </b>
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold text-cta hover:text-cta-hover"
              >
                Otwórz mapę <Arrow />
              </a>
            </div>
          </div>
          <Panel className="!rounded-full !px-4 !py-3 text-xs whitespace-nowrap text-muted">
            <span className="mr-2 inline-block h-[7px] w-[7px] rounded-full bg-[#70c697] shadow-[0_0_0_3px_rgba(112,198,151,0.15)]" />
            Dziś też trenujemy{" "}
            <b className="text-ink">
              {BUSINESS.openingHours.split(" ").slice(1).join(" ")}
            </b>
          </Panel>
        </Container>
      </section>
    </>
  );
}
