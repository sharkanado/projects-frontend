import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AdminNav } from "@/domains/admin/components/AdminNav";
import { ADMIN_SECTIONS } from "@/domains/admin/sections";
import { Container, PageHeader } from "@/domains/site/components/ui";
import { ROUTES } from "@/domains/site/config";

const FIRST_SECTION = ADMIN_SECTIONS[0]?.path ?? "rezerwacje";

export function AdminPage() {
  const { pathname } = useLocation();
  const segment = pathname.slice(ROUTES.admin.length).split("/")[1] ?? "";
  const current = ADMIN_SECTIONS.find((section) => section.path === segment);

  return (
    <>
      <PageHeader
        eyebrow="Panel salki"
        title="Zarządzanie salką"
        intro="Rezerwacje, blokady terminów i klienci w jednym miejscu."
      />

      <Container className="pt-8 pb-20">
        <div className="grid gap-6 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-10">
          <AdminNav sections={ADMIN_SECTIONS} />

          <div className="min-w-0">
            {current && (
              <header className="mb-6">
                <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-ink">
                  {current.title}
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
                  {current.description}
                </p>
              </header>
            )}

            <Routes>
              <Route index element={<Navigate to={FIRST_SECTION} replace />} />
              {ADMIN_SECTIONS.flatMap((section) =>
                section.routes.map((route) => (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={route.element}
                  />
                )),
              )}
              <Route
                path="*"
                element={<Navigate to={FIRST_SECTION} replace />}
              />
            </Routes>
          </div>
        </div>
      </Container>
    </>
  );
}
