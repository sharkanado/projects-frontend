import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/domains/auth";
import { Container, PageHeader } from "@/domains/site/components/ui";
import { ROUTES } from "@/domains/site/config";
import { Panel, buttonClass } from "@/shared/ui";

/** Admin-only pages. The API checks the permission again on every request. */
export function RequireAdmin({ children }: { children: ReactNode }) {
  const { isAdmin, refreshPermissions } = useAuth();
  const [checking, setChecking] = useState(false);
  const [stillDenied, setStillDenied] = useState(false);

  async function recheck() {
    setChecking(true);
    setStillDenied(false);
    try {
      setStillDenied(!(await refreshPermissions()));
    } catch {
      setStillDenied(true);
    } finally {
      setChecking(false);
    }
  }

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <PageHeader eyebrow="Panel salki" title="Brak dostępu" />
      <Container className="pt-8 pb-20">
        <Panel className="max-w-xl text-sm leading-7 text-muted">
          To konto nie ma uprawnień administratora. Jeśli powinno je mieć,
          poproś osobę, która zarządza stroną, o ich nadanie. Jeśli uprawnienia
          zostały już nadane, kliknij poniższy przycisk.
          <span className="mt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => void recheck()}
              disabled={checking}
              className={buttonClass("primary", "sm")}
            >
              {checking ? "Sprawdzanie..." : "Sprawdź uprawnienia ponownie"}
            </button>
            <Link
              to={ROUTES.home}
              className="font-bold text-cta underline underline-offset-4"
            >
              Wróć na stronę główną
            </Link>
          </span>
          {stillDenied && (
            <span role="status" className="mt-3 block text-red-700">
              Nadal brak uprawnień. Jeśli właśnie je nadano, wyloguj się i
              zaloguj ponownie.
            </span>
          )}
        </Panel>
      </Container>
    </>
  );
}
