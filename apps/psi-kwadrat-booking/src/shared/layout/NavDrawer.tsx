export type NavItem = {
  key: string;
  label: string;
  active?: boolean;
  onSelect: () => void;
};

type NavDrawerProps = {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
};

export function NavDrawer({ open, onClose, items }: NavDrawerProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-stone-900/40 transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 right-0 z-50 flex h-full w-72 flex-col border-l border-stone-200 bg-white p-6 shadow-xl transition-transform duration-200 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
            Menu
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij menu"
            className="rounded-lg p-2 text-stone-700 hover:bg-stone-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="mt-6 flex flex-col gap-1">
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                item.onSelect();
                onClose();
              }}
              className={`rounded-lg px-3 py-2 text-left text-sm font-medium ${
                item.active
                  ? "bg-stone-900 text-white"
                  : "text-stone-700 hover:bg-stone-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
