type TopBarProps = {
  onMenuClick: () => void;
};

export function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-stone-200 bg-white/90 px-6 py-3 backdrop-blur">
      <span className="text-lg font-semibold tracking-tight text-stone-900">
        Psi Kwadrat
      </span>
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Otwórz menu"
        className="rounded-lg p-2 text-stone-700 hover:bg-stone-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
          />
        </svg>
      </button>
    </header>
  );
}
