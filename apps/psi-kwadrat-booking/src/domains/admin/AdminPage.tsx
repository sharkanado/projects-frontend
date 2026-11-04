import { AdminNav } from "@/domains/admin/components/AdminNav";
import { ADMIN_SECTIONS } from "@/domains/admin/sections";
import { Container, PageHeader } from "@/domains/site/components/ui";

/** `section` is the URL after /admin, e.g. "rezerwacje" or "klienci/abc123". */
export function AdminPage({ section }: { section: string }) {
  const [segment = "", ...rest] = section.split("/").filter(Boolean);
  const current = ADMIN_SECTIONS.find((item) => item.path === segment);

  return (
    <>
      <PageHeader
        eyebrow="Panel salki"
        title="Zarządzanie salką"
        intro="Rezerwacje, blokady terminów i klienci w jednym miejscu."
      />

      <Container className="pt-8 pb-20">
        <div className="grid gap-6 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-10">
          <AdminNav sections={ADMIN_SECTIONS} current={segment} />

          <div className="min-w-0">
            {current && (
              <>
                <header className="mb-6">
                  <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-ink">
                    {current.title}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
                    {current.description}
                  </p>
                </header>
                {current.render(rest)}
              </>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
