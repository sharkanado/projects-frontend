import { useEffect, useState } from "react";
import { ROUTES } from "@/domains/site/config";
import { buttonClass } from "@/shared/ui";

const STORAGE_KEY = "psi-kwadrat-cookie-notice";
const REMEMBER_MS = 365 * 24 * 60 * 60 * 1000;

function wasDismissed(): boolean {
  try {
    const savedAt = Number(localStorage.getItem(STORAGE_KEY));
    return savedAt > 0 && Date.now() - savedAt < REMEMBER_MS;
  } catch {
    return false;
  }
}

/**
 * Cookie information. The site only stores data strictly necessary for login,
 * so there is nothing to consent to. When analytics or other optional tools
 * are added, turn this into a consent banner (equal accept/reject buttons,
 * per-category choice, nothing optional loaded before consent).
 */
export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!wasDismissed());
  }, []);

  if (!visible) {
    return null;
  }

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // storage blocked: the notice just shows again next visit
    }
    setVisible(false);
  }

  return (
    <div
      role="region"
      aria-label="Informacja o plikach cookies"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[760px] rounded-2xl border border-line bg-white p-4 shadow-[0_12px_40px_rgba(39,36,59,0.18)] sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <p className="text-[13px] leading-6 text-muted">
          <b className="text-ink">Cookies tylko te niezbędne.</b> Zapisujemy
          w przeglądarce wyłącznie dane potrzebne do logowania. Bez reklam,
          bez śledzenia, bez zewnętrznych czcionek.{" "}
          <a
            href={ROUTES.cookies}
            className="font-semibold text-cta underline underline-offset-4"
          >
            Szczegóły
          </a>{" "}
          ·{" "}
          <a
            href={ROUTES.privacy}
            className="font-semibold text-cta underline underline-offset-4"
          >
            Polityka prywatności
          </a>
        </p>
        <button
          type="button"
          onClick={dismiss}
          className={buttonClass("primary", "sm", "shrink-0")}
        >
          Rozumiem
        </button>
      </div>
    </div>
  );
}
