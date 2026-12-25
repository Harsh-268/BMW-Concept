import { useState, type ReactNode } from "react";

type NavLink = {
  label: string;
  href: string;
};

type ActionLink = NavLink & {
  icon: ReactNode;
};

const links: NavLink[] = [
  { label: "Models", href: "/models.html" },
  { label: "Electric", href: "/electric.html" },
  { label: "Configurator", href: "/config.html" },
  { label: "Visit online shop", href: "/visit.html" },
  { label: "More BMW", href: "/more.html" },
];

const actions: ActionLink[] = [
  {
    label: "Account",
    href: "/register.html",
    icon: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </>
    ),
  },
  {
    label: "Shopping cart",
    href: "/cart.html",
    icon: (
      <>
        <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6" />
        <circle cx="10" cy="19" r="1" />
        <circle cx="17" cy="19" r="1" />
      </>
    ),
  },
  {
    label: "Saved vehicles",
    href: "/like.html",
    icon: (
      <path d="M20.8 8.8c0 5.1-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z" />
    ),
  },
  {
    label: "Find a dealer",
    href: "/dealer.html",
    icon: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
  },
];

function ActionIcon({ action }: { action: ActionLink }) {
  return (
    <a
      href={action.href}
      aria-label={action.label}
      title={action.label}
      className="text-white transition-colors hover:text-[#1c69d4]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[21px] w-[21px]"
      >
        {action.icon}
      </svg>
    </a>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <header className="relative z-20 bg-black text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-6 border-b border-white/25 px-5 sm:px-8 lg:px-12"
      >
        <a href="/" aria-label="BMW home" className="shrink-0">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/BMW_logo_%28gray%29.svg/1200px-BMW_logo_%28gray%29.svg.png"
            alt="BMW"
            className="h-11 w-11 object-contain"
          />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-white transition-colors hover:text-[#1c69d4]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-5 sm:flex">
          {actions.map((action) => (
            <ActionIcon key={action.href} action={action} />
          ))}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-sm text-white hover:bg-white/10 lg:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="h-6 w-6"
          >
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-white/20 bg-black px-5 py-5 shadow-xl lg:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-3 text-sm font-semibold hover:text-[#1c69d4]"
              >
                {link.label}
              </a>
            ))}

            <div className="flex gap-6 pt-5 sm:hidden">
              {actions.map((action) => (
                <ActionIcon key={action.href} action={action} />
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}