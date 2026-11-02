import type { ReactNode } from "react";
import { AuthForm, FirebaseSetupNotice, useAuth } from "@/domains/auth";
import { Container } from "@/domains/site/components/ui";
import { IMAGES } from "@/domains/site/images";
import { Eyebrow } from "@/shared/ui";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { configured, user, loading } = useAuth();

  if (user && configured) {
    return <>{children}</>;
  }

  return (
    <Container className="py-12 sm:py-16">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_0.9fr] md:gap-14">
        <section className="max-w-[440px]">
          <Eyebrow>Miło Cię widzieć</Eyebrow>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,2.9rem)] leading-[1.1] font-extrabold tracking-[-0.04em] text-ink">
            Zaloguj się
            <br />i wybierzcie termin.
          </h1>
          <p className="mt-3 text-[15px] leading-7 text-muted">
            Zaloguj się, aby zarezerwować termin i zarządzać rezerwacjami.
          </p>
          {!configured && <FirebaseSetupNotice />}
          {configured && loading && (
            <p className="mt-8 text-muted">Sprawdzanie sesji...</p>
          )}
          {configured && !loading && <AuthForm />}
        </section>

        <div
          aria-hidden="true"
          className="relative hidden min-h-[390px] overflow-hidden rounded-[25px] bg-[linear-gradient(140deg,#f5d4ca,#f6b7a7_45%,#c94139)] md:block"
        >
          {IMAGES.hero.src && (
            <img
              src={IMAGES.hero.src}
              alt=""
              className="absolute right-[-3%] bottom-0 h-[90%] w-[86%] rounded-[200px_200px_25px_25px] object-cover mix-blend-multiply"
            />
          )}
        </div>
      </div>
    </Container>
  );
}
