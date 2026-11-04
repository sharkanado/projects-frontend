import { useEffect, useState } from "react";

/**
 * Current URL path. The header island is kept alive across page navigations
 * (Astro view transitions), so it re-reads the path after every navigation.
 */
export function usePathname(initialPath: string): string {
  const [pathname, setPathname] = useState(initialPath);

  useEffect(() => {
    const update = () => setPathname(window.location.pathname);
    update();
    document.addEventListener("astro:page-load", update);
    window.addEventListener("popstate", update);
    return () => {
      document.removeEventListener("astro:page-load", update);
      window.removeEventListener("popstate", update);
    };
  }, []);

  return pathname;
}
